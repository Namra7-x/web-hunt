#!/usr/bin/env python3
"""
Web-Hunt v5 — Beast Deep-Dig 4-Stage Automated Reverse-Engineering Engine (1-3 min per target).

Stage 1: Stealth Fetch (curl_cffi) + Next.js RSC Hydration + inline <script> capture +
         Patchright CDP (HAR-lite bodies + service-worker harvest) -> Camoufox/Scrapling fallback
         on Cloudflare/low chunks + Katana DUAL-PASS crawl (standard -jc depth3 fast + headless depth2)
         + Fast Subdomains (crt.sh ∥ subfinder parallel, dnsx wordlist brute-force, alterx permutations)
Stage 2: Chunk Graph BFS (chunk -> URLs inside -> fetch -> new chunks, 4 hops, provenance manifest)
         + Node acorn AST Decompiler (template literals, env-hash resolution, peer arrays, api_calls,
         proxy hosts) + Sourcemap Unpack (original sources) + webcrack Unpack/Deobfuscate (top chunks)
         + TruffleHog offline secret scan + httpx bulk verification (Stage 3 entry)
Stage 3: Active Smart Prober (httpx bulk verify, Feroxbuster targeted recursive discovery on
         live API roots, Flag SDK Replay incl. custom proxy hosts, apex-aware host swaps,
         zero-slop gate, static GET routes with raw-body saving, subdomains)
Stage 4: Inside-Out Ranker -> LEAKS.md (JSON-summarized) + leaks.json + agent_context.json + top_chunks/
         + chunk_manifest.jsonl (provenance graph) + raw_responses/ (artifact pack) + REPORT.md + context.json

Rules: GitHub-Actions-first, every optional tool degrades instead of failing, checkpoint save
after every stage, no Wayback, no diff engine.
"""
from __future__ import annotations

import argparse
import asyncio
import collections
import json
import os
import re
import shutil
import signal
import ssl
import sys
import threading
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from typing import Any
from urllib.parse import urljoin, urlparse

SCRIPTS_DIR = Path(__file__).resolve().parent
if str(SCRIPTS_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPTS_DIR))

import hunt_utils as hu  # noqa: E402

SCRIPT_SRC_RE = re.compile(r"<script[^>]+src=[\"'`]([^\"'`]+)[\"'`]", re.I)
INLINE_SCRIPT_RE = re.compile(r"<script([^>]*?)>(.*?)</script>", re.I | re.S)
CHUNK_CLUE_RE = re.compile(
    rb"(gpt-|claude|gemini|llama|codex|opus|fable|statsig|posthog|growthbook|launchdarkly|experiment|feature[-_]?flag|/api/|graphql|pricing|model)",
    re.I,
)
LINK_JS_RE = re.compile(r"<link[^>]+href=[\"'`]([^\"'`]+\.(?:js|mjs|json))[\"'`]", re.I)
NEXT_DATA_RE = re.compile(r'<script[^>]+id=["\']__NEXT_DATA__["\'][^>]*>(.*?)</script>', re.I | re.S)
NEXT_F_PUSH_RE = re.compile(r'self\.__next_f\.push\(\[1,"(.*?)"\]\)', re.S)
RSC_FLAG_RE = re.compile(
    r'(?:feature[-_]?[fF]lags?|experiments?|models?|codename|slug|isEnabled|statsig|posthog|growthbook|launchdarkly)\b[^"\'\n]{0,40}["\']([A-Za-z0-9_./:-]{3,80})["\']',
    re.I,
)
INTERESTING_SUB_RE = re.compile(r"(?:^|\.)(?:dev|staging|stage|edge|api|platform|beta|alpha|preview|canary|internal|admin|models?)(?:\.|-)", re.I)

# Curated subdomain brute words (dnsx-resolved; small on purpose for Actions time caps)
SUB_BRUTE_WORDS = [
    "api", "app", "www", "dev", "staging", "stage", "stg", "beta", "alpha", "admin", "mail", "cdn", "static",
    "assets", "docs", "doc", "blog", "help", "support", "auth", "login", "accounts", "cloud", "console",
    "dashboard", "portal", "gateway", "edge", "cache", "media", "files", "file", "download", "downloads",
    "uploads", "upload", "test", "testing", "qa", "uat", "preprod", "prod", "production", "internal",
    "private", "secure", "vpn", "git", "ci", "jenkins", "grafana", "kibana", "sentry", "status", "monitoring",
    "metrics", "logs", "log", "data", "db", "database", "redis", "kafka", "queue", "worker", "workers", "jobs",
    "billing", "payments", "payment", "checkout", "user", "users", "account", "accounts2", "profile", "settings",
    "config", "api2", "api-v1", "v1", "v2", "ws", "wss", "stream", "streams", "live", "chat", "bot", "ai", "ml",
    "model", "models", "openai", "platform", "studio", "lab", "labs", "sandbox", "demo", "playground", "preview",
    "canary", "nightly", "edge2", "origin", "control", "panel", "cms", "crm", "erp", "hr", "pay", "shop", "store",
    "market", "marketplace", "partner", "partners", "clients", "client", "customer", "customers", "enterprise",
    "business", "corp", "internal-api", "api-internal", "gateway2", "lb", "loadbalancer", "proxy", "relay",
    "webhook", "webhooks", "events", "event", "track", "tracking", "analytics", "search", "index", "solr",
    "elastic", "es", "opensearch", "images", "img", "video", "videos", "audio", "voice", "tts", "stt", "ocr",
    "translate", "translation", "i18n", "l10n", "news", "press", "careers", "jobs-board", "hiring", "legal",
]

# Curated endpoint seed words for targeted Feroxbuster (mined segments are merged at runtime)
FEROX_SEED_WORDS = [
    "api", "api/v1", "api/v2", "api/v3", "v1", "v2", "rest", "graphql", "graphiql", "admin", "internal",
    "config", "debug", "metrics", "health", "ready", "live", "status", "swagger", "swagger.json", "openapi.json",
    "openapi.yaml", "docs", "doc", "redoc", "actuator", "actuator/health", "env", ".env", "robots.txt",
    "sitemap.xml", "manifest.json", "asset-manifest.json", "build-manifest.json", "version", "versions",
    "releases", "release", "changelog", "updates", "models", "model", "catalog", "pricing", "billing", "plans",
    "features", "flags", "experiments", "config.json", "settings", "settings.json", "well-known", ".well-known",
    "security.txt", "llms.txt", "llms-full.txt", "openapi", "public", "private", "staging", "beta", "alpha",
    "canary", "preview", "internal-api", "backend", "services", "users", "accounts", "auth", "login", "signup",
    "register", "webhook", "webhooks", "assets", "static", "uploads", "files", "download", "downloads",
]


class HuntV2Runner:
    def __init__(self, target_url: str, out_root: Path, settings: dict[str, Any], budget_min: float | None) -> None:
        self.base_url = hu.normalize_url(target_url) or target_url.strip()
        if not self.base_url.startswith(("http://", "https://")):
            self.base_url = "https://" + self.base_url
        parsed = urlparse(self.base_url)
        self.origin = f"{parsed.scheme}://{parsed.netloc}"
        self.exact_host, self.subfinder_domain, self.scope_apex = hu.extract_apex_domain(parsed.netloc)

        self.target_dir = out_root / self.exact_host
        self.logs_dir = self.target_dir / "logs"
        self.chunks_dir = self.target_dir / "chunks_unique"
        self.raw_dir = self.target_dir / "raw_responses"
        self.maps_dir = self.target_dir / "sourcemaps_unpacked"
        self.target_dir.mkdir(parents=True, exist_ok=True)
        self.logs_dir.mkdir(parents=True, exist_ok=True)
        self.chunks_dir.mkdir(parents=True, exist_ok=True)
        self.raw_dir.mkdir(parents=True, exist_ok=True)
        self.maps_dir.mkdir(parents=True, exist_ok=True)

        self.settings = settings
        budget_sec = int(budget_min * 60) if budget_min else int(settings.get("target_budget_seconds", 210))
        reserve_sec = int(settings.get("save_reserve_seconds", 25))
        self.timer = hu.BudgetTimer(budget_sec, reserve_seconds=reserve_sec)

        self._lock = threading.Lock()
        self.cookies: dict[str, str] = {}
        self.user_agent = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"

        self.chunk_urls: set[str] = set()
        self.discovered_routes: set[str] = set()
        self.data_urls: set[str] = set()
        self.cdp_json_hits: list[dict[str, Any]] = []
        self.rsc_findings: list[dict[str, Any]] = []
        self.live_subdomains: list[str] = []
        self.tool_statuses: list[dict[str, Any]] = []
        self.soft_404_sigs: list[dict[str, Any]] = []
        self.cf_challenged: bool = False
        self.inline_files: list[Path] = []
        self._inline_by_digest: dict[str, Path] = {}
        self._top_chunks_cache: tuple[Any, list[dict[str, Any]]] | None = None
        self.manifest: list[dict[str, Any]] = []
        self.katana_urls: list[str] = []
        self.brute_subs_count: int = 0
        self.alterx_subs_count: int = 0
        self.ferox_findings: list[dict[str, Any]] = []
        self.trufflehog_findings: list[dict[str, Any]] = []
        self.httpx_live: list[dict[str, Any]] = []
        self.gitleaks_findings: list[dict[str, Any]] = []
        self.retire_findings: list[dict[str, Any]] = []
        self.graphql_ops: list[dict[str, Any]] = []
        self.osv_findings: list[dict[str, Any]] = []
        self.nuclei_findings: list[dict[str, Any]] = []
        self.historical_seeds: dict[str, set[str]] = {}
        self.historical_source_counts: dict[str, int] = {}
        self.jsuice_findings: list[dict[str, Any]] = []
        self.linkfinder_urls: list[str] = []
        self.unpacked_count: int = 0
        self.webcrack_count: int = 0

    def enabled(self, key: str) -> bool:
        return bool(self.settings.get(key, True))

    def _pd_binary(self, name: str) -> str | None:
        """Resolve a pinned ProjectDiscovery/tool binary: $TOOLS_BIN first (beats PATH shadows like Python httpx)."""
        candidates: list[Path] = []
        env_bin = (os.environ.get("TOOLS_BIN") or "").strip()
        if env_bin:
            candidates.append(Path(env_bin) / name)
        candidates.append(Path.home() / "tools" / "bin" / name)
        which_bin = hu.which(name)
        if which_bin:
            candidates.append(Path(which_bin))
        for c in candidates:
            if c.is_file():
                return str(c)
        return which_bin

    def _node_tool_bin(self, name: str) -> str | None:
        """Resolve an npm CLI shim installed under ~/tools/node/node_modules/.bin (not on PATH in hunt jobs)."""
        bases: list[Path] = []
        node_path = (os.environ.get("NODE_PATH") or "").strip()
        if node_path:
            bases.append(Path(node_path.split(os.pathsep)[0]).parent)
        bases.append(Path.home() / "tools" / "node" / "node_modules")
        for b in bases:
            for cand in (b / ".bin" / name, b / name / "node_modules" / ".bin" / name):
                if cand.is_file():
                    return str(cand)
        w = hu.which(name)
        return w

    def record_status(self, tool: str, exit_code: int, duration_s: float, detail: str) -> None:
        with self._lock:
            self.tool_statuses.append({
                "tool": tool,
                "exit_code": exit_code,
                "duration_s": round(duration_s, 1),
                "detail": detail,
            })

    def _http_req(
        self,
        url: str,
        method: str = "GET",
        timeout: int = 8,
        headers: dict[str, str] | None = None,
        json_body: dict[str, Any] | None = None,
    ) -> tuple[int, dict[str, str], bytes]:
        hdrs = {"User-Agent": self.user_agent, "Accept": "application/json, text/html, */*"}
        if self.cookies:
            hdrs["Cookie"] = "; ".join(f"{k}={v}" for k, v in self.cookies.items())
        if headers:
            hdrs.update(headers)

        # Prefer Chrome TLS impersonation via curl_cffi when available
        try:
            from curl_cffi import requests as cffi_req  # type: ignore[import-not-found]
            resp = cffi_req.request(
                method,
                url,
                headers=hdrs,
                json=json_body,
                timeout=timeout,
                impersonate="chrome",
                allow_redirects=True,
            )
            return int(resp.status_code), dict(resp.headers), bytes(resp.content or b"")[:4 * 1024 * 1024]
        except ImportError:
            pass
        except Exception:  # noqa: BLE001
            return 0, {}, b""

        data_bytes = json.dumps(json_body).encode("utf-8") if json_body is not None else None
        if data_bytes is not None:
            hdrs.setdefault("Content-Type", "application/json")
        req = urllib.request.Request(url, data=data_bytes, headers=hdrs, method=method)
        ctx = ssl.create_default_context()
        try:
            with urllib.request.urlopen(req, timeout=timeout, context=ctx) as resp:
                return int(resp.status), dict(resp.headers), resp.read(4 * 1024 * 1024)
        except urllib.error.HTTPError as err:
            body = b""
            try:
                body = err.read(256 * 1024)
            except Exception:  # noqa: BLE001
                pass
            return int(err.code), dict(err.headers or {}), body
        except Exception:  # noqa: BLE001
            return 0, {}, b""

    def _add_chunk_url(self, raw: str, base: str | None = None) -> None:
        norm = hu.normalize_url(raw, base or self.base_url)
        if not norm or hu.is_noise_url(norm):
            return
        if hu.is_first_party(norm, self.exact_host, self.scope_apex) and hu.is_js_or_map_url(norm):
            with self._lock:
                self.chunk_urls.add(norm)

    def _add_route(self, raw: str, base: str | None = None) -> None:
        norm = hu.normalize_url(raw, base or self.base_url)
        if not norm or hu.is_noise_url(norm) or hu.is_asset(norm):
            return
        if hu.is_first_party(norm, self.exact_host, self.scope_apex):
            with self._lock:
                self.discovered_routes.add(norm)

    def _save_inline_script(self, body_text: str, tag: str) -> Path | None:
        """Persist an inline <script> body as chunks_unique/inline_*.js for AST."""
        txt = (body_text or "").strip()
        if len(txt) < 20 or len(txt) > 2 * 1024 * 1024:
            return None
        raw = txt.encode("utf-8", "replace")
        digest = hu.sha256_bytes(raw)
        if digest in self._inline_by_digest:
            return self._inline_by_digest[digest]
        dst = self.chunks_dir / f"inline_{hu.safe_filename(tag)}_{digest[:10]}.js"
        try:
            dst.write_bytes(raw)
        except OSError:
            return None
        self._inline_by_digest[digest] = dst
        self.inline_files.append(dst)
        return dst

    def _save_raw(self, url: str, status: int, body: bytes, parent: str, hop: int, content_type: str = "") -> Path | None:
        """Save a fetched body under raw_responses/ with a provenance manifest entry."""
        if not body:
            return None
        cap = max(1024, int(self.settings.get("raw_response_max_bytes", 1048576)))
        data = bytes(body[:cap])
        digest = hu.sha256_bytes(data)
        name_part = Path(urlparse(url).path).name or "response"
        if not re.search(r'\.[A-Za-z0-9]{2,5}$', name_part):
            name_part += ".txt"
        dst = self.raw_dir / f"{digest[:12]}_{hu.safe_filename(name_part)}"
        try:
            if not dst.exists():
                dst.write_bytes(data)
        except OSError:
            return None
        with self._lock:
            self.manifest.append({
                "url": url, "parent": parent, "hop": hop, "status": int(status),
                "content_type": content_type[:80], "bytes": len(data), "sha256": digest,
                "file": f"raw_responses/{dst.name}",
            })
        return dst

    def _follow_urls_from_texts(self, texts: list[str]) -> tuple[set[str], set[str]]:
        """Extract fetchable chunk/data URLs from JS/JSON text (BFS expansion)."""
        chunk_urls: set[str] = set()
        data_urls: set[str] = set()
        follow_re = re.compile(r'https?://[^\s"\'`<>\\]+|["\'`](/(?:[A-Za-z0-9._\-]+/)*[A-Za-z0-9._\-]+\.(?:js|mjs|cjs|json|map|txt|csv|xml|yml|yaml))["\'`]')
        for text in texts:
            for m in follow_re.finditer(text or ""):
                raw = m.group(0).strip("\"'`")
                is_abs = raw.startswith("http")
                norm = hu.normalize_url(raw, self.base_url)
                if not norm or hu.is_noise_url(norm):
                    continue
                low = norm.lower().split("?", 1)[0]
                if low.endswith((".js", ".mjs", ".cjs", ".map")):
                    if hu.is_first_party(norm, self.exact_host, self.scope_apex):
                        chunk_urls.add(norm)
                elif low.endswith((".json", ".txt", ".csv", ".xml", ".yml", ".yaml")):
                    if is_abs and not hu.is_first_party(norm, self.exact_host, self.scope_apex):
                        continue
                    data_urls.add(norm)
        return chunk_urls, data_urls

    def _ingest_browser_capture(self, data: dict[str, Any], source: str) -> None:
        if data.get("user_agent"):
            self.user_agent = str(data["user_agent"])
        if isinstance(data.get("cookies"), dict):
            self.cookies.update({str(k): str(v) for k, v in data["cookies"].items()})
        if data.get("cf_challenged"):
            self.cf_challenged = True
        for s in data.get("scripts") or []:
            self._add_chunk_url(str(s))
        for hit in data.get("xhr_hits") or []:
            u = str(hit.get("url") or "")
            if u:
                self._add_route(u)
                if hit.get("status_code") == 200 and hit.get("sample") is not None:
                    self.cdp_json_hits.append({
                        "url": u,
                        "status_code": 200,
                        "source": f"{source}_xhr",
                        "sample": hit["sample"],
                    })
        for b in data.get("inline_scripts") or []:
            if isinstance(b, str):
                self._save_inline_script(b, source)
        # HAR-lite bodies: save raw responses; JSON bodies join tier-1 feeds if new
        seen_feed_urls = {str(x.get("url") or "") for x in self.cdp_json_hits}
        for hit in data.get("bodies") or []:
            u = str(hit.get("url") or "")
            body_text = hit.get("body") if isinstance(hit.get("body"), str) else ""
            if not u or not body_text:
                continue
            raw = body_text.encode("utf-8", "replace")
            self._save_raw(u, int(hit.get("status_code") or 200), raw, source, 0, str(hit.get("content_type") or ""))
            if u not in seen_feed_urls and ("json" in str(hit.get("content_type") or "") or body_text.lstrip()[:1] in ("{", "[")):
                try:
                    parsed = json.loads(body_text)
                    self.cdp_json_hits.append({"url": u, "status_code": int(hit.get("status_code") or 200), "source": f"{source}_body", "sample": parsed})
                    seen_feed_urls.add(u)
                except Exception:  # noqa: BLE001
                    pass
        # Service workers: script text becomes inline chunks for AST
        for sw in data.get("service_workers") or []:
            if isinstance(sw, dict) and isinstance(sw.get("text"), str) and sw.get("text"):
                saved = self._save_inline_script(str(sw["text"]), "sw")
                if saved is not None:
                    with self._lock:
                        self.manifest.append({
                            "url": str(sw.get("script_url") or ""), "parent": source, "hop": 0,
                            "status": 200, "content_type": "service-worker",
                            "bytes": len(str(sw["text"]).encode("utf-8", "replace")),
                            "sha256": hu.sha256_bytes(str(sw["text"]).encode("utf-8", "replace")),
                            "file": f"chunks_unique/{saved.name}", "scope": str(sw.get("scope") or "")[:200],
                        })

    # ------------------------------------------------------------------
    # STAGE 1: Stealth Fetch + RSC Hydration + CDP Interceptor + Fast Subdomains
    # ------------------------------------------------------------------
    # ------------------------------------------------------------------
    # STAGE 0: Historical + passive seed discovery (DeepScope-style)
    # Seeds only: everything still needs live verification in later stages.
    # ------------------------------------------------------------------
    def _hist_classify(self, url: str) -> str:
        path = (urlparse(url).path or "").lower()
        if path.endswith((".js", ".mjs", ".cjs")):
            return "javascript"
        if path.endswith(".map"):
            return "sourcemap"
        if path.endswith((".json", ".txt", ".xml")):
            return "data"
        if path.endswith((".css",)):
            return "css"
        return "page"

    def _hist_ingest(self, raw: str, source: str) -> bool:
        cap = int(self.settings.get("historical_max_urls", 20000))
        if len(self.historical_seeds) >= cap:
            return False
        norm = hu.normalize_url(str(raw or ""), self.base_url)
        if not norm or hu.is_noise_url(norm):
            return False
        if not hu.is_first_party(norm, self.exact_host, self.scope_apex):
            return False
        kind = self._hist_classify(norm)
        with self._lock:
            self.historical_seeds.setdefault(norm, set()).add(source)
        if kind in ("javascript", "sourcemap"):
            self._add_chunk_url(norm)
        elif kind == "data":
            with self._lock:
                self.data_urls.add(norm)
        else:
            self._add_route(norm)
        return True

    def _hist_ingest_many(self, urls: list[str], source: str) -> int:
        n = 0
        for u in urls:
            if self._hist_ingest(u, source):
                n += 1
        if n:
            self.historical_source_counts[source] = self.historical_source_counts.get(source, 0) + n
        return n

    def _stage0_historical(self, deadline: float) -> None:
        """Wayback CDX + Common Crawl (+bounded WARC JS recovery) + waymore + urlfinder + waybackurls + urlscan + OTX."""
        if not self.enabled("enable_historical") or self.timer.stopped():
            self.record_status("stage0_historical", 0, 0.0, "disabled")
            return
        t0 = time.monotonic()
        apex = self.scope_apex.lower()
        counts: dict[str, int] = {}
        warc_records: list[tuple[str, int, int, str]] = []

        def time_left() -> float:
            return max(0.0, deadline - time.monotonic())

        # Wayback CDX (direct)
        if time_left() > 8 and not self.timer.stopped():
            try:
                cdx_url = f"https://web.archive.org/cdx/search/cdx?url={apex}/*&output=json&fl=original&collapse=urlkey&filter=statuscode%3A200&limit=5000"
                req = urllib.request.Request(cdx_url, headers={"User-Agent": self.user_agent, "Accept": "application/json"})
                with urllib.request.urlopen(req, timeout=max(4, min(45, int(time_left())))) as resp:
                    rows = json.loads(resp.read(16 * 1024 * 1024).decode("utf-8", "replace"))
                urls = [str(r[0]) for r in (rows[1:] if isinstance(rows, list) and rows else []) if isinstance(r, (list, tuple)) and r]
                counts["wayback"] = self._hist_ingest_many(urls, "wayback")
            except Exception:  # noqa: BLE001
                counts["wayback"] = 0

        # Common Crawl indexes (direct) + collect WARC pointers for JS
        if time_left() > 8 and not self.timer.stopped():
            cc_total = 0
            try:
                req = urllib.request.Request("https://index.commoncrawl.org/collinfo.json", headers={"User-Agent": self.user_agent})
                with urllib.request.urlopen(req, timeout=max(4, min(15, int(time_left())))) as resp:
                    colls = json.loads(resp.read(2 * 1024 * 1024).decode("utf-8", "replace"))
                n_idx = max(1, min(4, int(self.settings.get("cc_indexes", 2))))
                for coll in (colls or [])[:n_idx]:
                    if time_left() <= 8 or self.timer.stopped():
                        break
                    cid = str(coll.get("id") or "")
                    if not cid:
                        continue
                    q = f"https://index.commoncrawl.org/{cid}-index?url={apex}/*&output=json&limit=8000"
                    req = urllib.request.Request(q, headers={"User-Agent": self.user_agent})
                    with urllib.request.urlopen(req, timeout=max(4, min(25, int(time_left())))) as resp:
                        for ln in resp.read(16 * 1024 * 1024).decode("utf-8", "replace").splitlines():
                            ln = ln.strip()
                            if not ln.startswith("{"):
                                continue
                            try:
                                rec = json.loads(ln)
                            except Exception:  # noqa: BLE001
                                continue
                            u = str(rec.get("url") or "")
                            if u and self._hist_ingest(u, "commoncrawl"):
                                cc_total += 1
                            if u.lower().split("?")[0].endswith(".js") and rec.get("filename") and rec.get("offset") and rec.get("length"):
                                try:
                                    warc_records.append((str(rec["filename"]), int(rec["offset"]), int(rec["length"]), u))
                                except Exception:  # noqa: BLE001
                                    pass
            except Exception:  # noqa: BLE001
                pass
            counts["commoncrawl"] = cc_total
            if cc_total:
                self.historical_source_counts["commoncrawl"] = self.historical_source_counts.get("commoncrawl", 0) + cc_total

        # Bounded Common Crawl WARC recovery: resurrect a few historical JS bodies
        recovered = 0
        max_files = max(0, int(self.settings.get("warc_max_files", 15)))
        max_bytes = max(65536, int(self.settings.get("warc_max_bytes", 2097152)))
        if warc_records and max_files and time_left() > 10 and not self.timer.stopped():
            import gzip as _gzip
            try:
                self.chunks_dir.mkdir(parents=True, exist_ok=True)
            except OSError:
                pass
            for fname, off, length, u in warc_records[:max_files]:
                if time_left() <= 6 or self.timer.stopped():
                    break
                try:
                    req = urllib.request.Request(f"https://data.commoncrawl.org/{fname}",
                                                 headers={"User-Agent": self.user_agent, "Range": f"bytes={off}-{off + length - 1}"})
                    with urllib.request.urlopen(req, timeout=max(4, min(20, int(time_left())))) as resp:
                        blob = resp.read(length + 65536)
                    try:
                        body = _gzip.decompress(blob)
                    except Exception:  # noqa: BLE001
                        body = blob
                    body = body[:max_bytes]
                    if len(body) < 20:
                        continue
                    digest = hu.sha256_bytes(body)
                    dst = self.chunks_dir / f"cc_{digest[:10]}_{hu.safe_filename(Path(urlparse(u).path).name or 'warc.js')}"
                    try:
                        dst.write_bytes(body)
                    except OSError:
                        continue
                    with self._lock:
                        self.manifest.append({
                            "url": u, "parent": "commoncrawl-warc", "hop": 0, "status": 200,
                            "content_type": "text/javascript", "bytes": len(body),
                            "sha256": digest, "file": f"chunks_unique/{dst.name}",
                        })
                    recovered += 1
                    try:
                        nc, nd = self._follow_urls_from_texts([body.decode("utf-8", "replace")])
                        for x in nc:
                            self._add_chunk_url(x)
                        self.data_urls.update(nd)
                    except Exception:  # noqa: BLE001
                        pass
                except Exception:  # noqa: BLE001
                    continue
            if recovered:
                self.historical_source_counts["commoncrawl_warc"] = recovered


        # waymore (pip aggregator; replaces gau whose release has known output-corruption races)
        # waymore writes results to files in cwd (stdout is mostly logs) — run in target_dir and harvest new files.
        if time_left() > 10 and not self.timer.stopped():
            wm_bin = self._pd_binary("waymore")
            n_wm = 0
            if wm_bin:
                try:
                    before_files = {p for p in self.target_dir.rglob("*") if p.is_file()}
                    _rc, out = hu.run_cmd([wm_bin, "-i", apex], self.logs_dir / "waymore.log", cwd=self.target_dir,
                                          timeout=self.timer.cap(60, deadline), stop_event=self.timer.stop_event,
                                          read_stdout=True, max_rss_mb=1200)
                    urls = [ln.strip() for ln in (out or "").splitlines() if ln.strip().startswith("http")]
                    after_files = {p for p in self.target_dir.rglob("*") if p.is_file()}
                    for nf in (after_files - before_files):
                        try:
                            for ln in nf.read_text(encoding="utf-8", errors="replace").splitlines():
                                s = ln.strip()
                                if s.startswith("http"):
                                    urls.append(s)
                            nf.unlink()
                        except OSError:
                            pass
                    n_wm = self._hist_ingest_many(urls, "waymore")
                except Exception:  # noqa: BLE001
                    n_wm = 0
            counts["waymore"] = n_wm

        # urlfinder (PD passive; verified maintained)
        if time_left() > 8 and not self.timer.stopped():
            uf_bin = self._pd_binary("urlfinder")
            n_uf = 0
            if uf_bin:
                try:
                    _rc, out = hu.run_cmd([uf_bin, "-d", apex, "-silent"], self.logs_dir / "urlfinder.log",
                                          timeout=self.timer.cap(45, deadline), stop_event=self.timer.stop_event,
                                          read_stdout=True, max_rss_mb=1200)
                    urls = [ln.strip() for ln in (out or "").splitlines() if ln.strip().startswith("http")]
                    n_uf = self._hist_ingest_many(urls, "urlfinder")
                except Exception:  # noqa: BLE001
                    n_uf = 0
            counts["urlfinder"] = n_uf

        # waybackurls (simple Wayback fallback)
        if time_left() > 8 and not self.timer.stopped():
            wb_bin = self._pd_binary("waybackurls")
            n_wb = 0
            if wb_bin:
                try:
                    _rc, out = hu.run_cmd([wb_bin, apex], self.logs_dir / "waybackurls.log",
                                          timeout=self.timer.cap(45, deadline), stop_event=self.timer.stop_event,
                                          read_stdout=True, max_rss_mb=1200)
                    urls = [ln.strip() for ln in (out or "").splitlines() if ln.strip().startswith("http")]
                    n_wb = self._hist_ingest_many(urls, "waybackurls")
                except Exception:  # noqa: BLE001
                    n_wb = 0
            counts["waybackurls"] = n_wb

        # URLScan search (no key needed for limited search; degrades on 401)
        if self.enabled("enable_urlscan") and time_left() > 8 and not self.timer.stopped():
            n_us = 0
            try:
                q = urllib.parse.quote(f"domain:{apex}", safe="")
                req = urllib.request.Request(f"https://urlscan.io/api/v1/search/?q={q}&size=100",
                                             headers={"User-Agent": self.user_agent, "Accept": "application/json"})
                with urllib.request.urlopen(req, timeout=max(4, min(15, int(time_left())))) as resp:
                    data = json.loads(resp.read(4 * 1024 * 1024).decode("utf-8", "replace"))
                urls = []
                for res in (data.get("results") or []):
                    if isinstance(res, dict):
                        for kk in ("page", "task"):
                            u = str(((res.get(kk) or {}).get("url")) or "")
                            if u:
                                urls.append(u)
                n_us = self._hist_ingest_many(urls, "urlscan")
            except Exception:  # noqa: BLE001
                n_us = 0
            counts["urlscan"] = n_us

        # OTX passive URLs (only with env API key)
        if self.enabled("enable_otx") and time_left() > 8 and not self.timer.stopped():
            n_otx = 0
            otx_key = (os.environ.get("OTX_API_KEY") or "").strip()
            if otx_key:
                try:
                    req = urllib.request.Request(f"https://otx.alienvault.com/api/v1/indicators/domain/{apex}/url_list?limit=500",
                                                 headers={"User-Agent": self.user_agent, "X-OTX-API-KEY": otx_key, "Accept": "application/json"})
                    with urllib.request.urlopen(req, timeout=max(4, min(15, int(time_left())))) as resp:
                        data = json.loads(resp.read(4 * 1024 * 1024).decode("utf-8", "replace"))
                    urls = [str(r.get("url") or "") for r in (data.get("url_list") or []) if isinstance(r, dict) and r.get("url")]
                    n_otx = self._hist_ingest_many(urls, "otx")
                except Exception:  # noqa: BLE001
                    n_otx = 0
            counts["otx"] = n_otx

        detail = " ".join(f"{k}={v}" for k, v in counts.items()) + f" warc_recovered={recovered} total_seeds={len(self.historical_seeds)}"
        self.record_status("stage0_historical", 0, time.monotonic() - t0, detail)

    def _stage0_sitemap_robots(self, deadline: float) -> None:
        """Recursive sitemap mining + robots Disallow path candidates (live, first-party only)."""
        if not self.enabled("enable_sitemap") or self.timer.stopped():
            self.record_status("stage0_sitemap", 0, 0.0, "disabled")
            return
        t0 = time.monotonic()
        found = 0
        robots_sitemaps: list[str] = []
        # robots.txt: sitemap lines + Disallow candidates
        try:
            code, _h, body = self._http_req(self.origin + "/robots.txt", timeout=8)
            if code == 200 and body:
                for ln in body.decode("utf-8", "replace").splitlines():
                    s = ln.strip()
                    low = s.lower()
                    if low.startswith("sitemap:"):
                        u = s.split(":", 1)[1].strip()
                        if u:
                            robots_sitemaps.append(u)
                    elif low.startswith("disallow:"):
                        pth = s.split(":", 1)[1].strip()
                        if pth and pth != "/" and "*" not in pth:
                            self._add_route(self.origin + pth)
                            found += 1
        except Exception:  # noqa: BLE001
            pass
        # Sitemap BFS (Scrapling used opportunistically for HTML-ish sitemaps; stdlib regex fallback)
        queue: list[str] = []
        for u in robots_sitemaps + [self.origin + "/sitemap.xml", self.origin + "/sitemap_index.xml"]:
            if u not in queue:
                queue.append(u)
        seen_sm: set[str] = set()
        files_done = 0
        while queue and files_done < 5 and time.monotonic() < deadline and not self.timer.stopped():
            sm_url = queue.pop(0)
            if sm_url in seen_sm:
                continue
            seen_sm.add(sm_url)
            files_done += 1
            try:
                code, _h, body = self._http_req(sm_url, timeout=10)
            except Exception:  # noqa: BLE001
                continue
            if code != 200 or not body:
                continue
            text = body.decode("utf-8", "replace")
            locs = re.findall(r"<loc>\s*([^<]+?)\s*</loc>", text, re.I)
            if not locs:
                locs = re.findall(r"https?://[^\s\"'<>]+", text)
            for u in locs[:4000]:
                u = u.strip()
                if not u:
                    continue
                if u.lower().split("?")[0].endswith((".xml", ".xml.gz")):
                    if u not in seen_sm and len(queue) < 8:
                        queue.append(u)
                    continue
                norm = hu.normalize_url(u, self.base_url)
                if not norm or hu.is_noise_url(norm):
                    continue
                kind = self._hist_classify(norm)
                if kind in ("javascript", "sourcemap"):
                    self._add_chunk_url(norm)
                elif kind == "data":
                    with self._lock:
                        self.data_urls.add(norm)
                else:
                    self._add_route(norm)
                found += 1
        self.record_status("stage0_sitemap", 0, time.monotonic() - t0, f"sitemaps={files_done} urls_found={found}")

    def _stage1_static_and_rsc(self, deadline: float) -> None:
        t0 = time.monotonic()
        code, _hdrs, body = self._http_req(self.base_url, timeout=8)
        if code in (403, 503) and hu.looks_like_cloudflare_challenge(body, _hdrs):
            self.cf_challenged = True
        if code == 200 and body:
            html = body.decode("utf-8", "replace")
            for pat in (SCRIPT_SRC_RE, LINK_JS_RE):
                for m in pat.findall(html):
                    self._add_chunk_url(m)

            # Inline <script> bodies -> chunks_unique/inline_*.js (AST input in Stage 2)
            for attrs, body_text in INLINE_SCRIPT_RE.findall(html):
                low_attrs = attrs.lower()
                if "json" in low_attrs or "importmap" in low_attrs:
                    continue
                self._save_inline_script(body_text, "static")

            # Parse __NEXT_DATA__
            m_nd = NEXT_DATA_RE.search(html)
            if m_nd:
                try:
                    nd = json.loads(m_nd.group(1))
                    nd_str = json.dumps(nd)
                    for hit in RSC_FLAG_RE.findall(nd_str):
                        self.rsc_findings.append({"source": "__NEXT_DATA__", "value": hit})
                except json.JSONDecodeError:
                    pass

            # Parse self.__next_f.push(...) RSC hydration chunks
            for chunk_raw in NEXT_F_PUSH_RE.findall(html):
                unescaped = chunk_raw.replace('\\"', '"').replace("\\n", "\n")
                for hit in RSC_FLAG_RE.findall(unescaped):
                    if not hu.is_noise_url(hit):
                        self.rsc_findings.append({"source": "next_f_rsc", "value": hit})
                for r_match in re.findall(r'"(/(?:rest|api|v1|v2|models|edge-api)/[A-Za-z0-9_./-]{2,120})"', unescaped):
                    self._add_route(r_match)

        # Fetch robots.txt, sitemap.xml, manifest.json, and status.<apex> components
        static_paths = [
            (self.origin + "/robots.txt", "robots"),
            (self.origin + "/sitemap.xml", "sitemap"),
            (self.origin + "/manifest.json", "manifest"),
            (f"https://status.{self.scope_apex}/api/v2/components.json", "statuspage"),
        ]
        for u, kind in static_paths:
            if time.monotonic() >= deadline or self.timer.stopped():
                break
            sc, _h, b = self._http_req(u, timeout=5)
            if sc != 200 or not b:
                continue
            txt = b.decode("utf-8", "replace")
            if kind == "robots":
                for line in txt.splitlines():
                    m = re.match(r"^(?:Allow|Disallow|Sitemap):\s*(\S+)", line.strip(), re.I)
                    if m:
                        self._add_route(m.group(1))
            elif kind == "sitemap":
                for loc in re.findall(r"<loc>([^<]+)</loc>", txt, re.I)[:400]:
                    self._add_route(loc.strip())
            elif kind == "manifest":
                self.data_urls.add(u)
            elif kind == "statuspage":
                try:
                    parsed = json.loads(txt)
                    if isinstance(parsed, dict) and "components" in parsed:
                        self.cdp_json_hits.append({
                            "url": u,
                            "status_code": 200,
                            "source": "statuspage",
                            "sample": parsed.get("components", [])[:40],
                        })
                except json.JSONDecodeError:
                    pass

        self.record_status("stage1_static_rsc", 0, time.monotonic() - t0, f"chunks={len(self.chunk_urls)} rsc={len(self.rsc_findings)}")

    def _stage1_cdp(self, deadline: float) -> None:
        if not self.enabled("enable_cdp") or self.timer.stopped():
            self.record_status("stage1_cdp", 0, 0.0, "disabled")
            return
        t0 = time.monotonic()
        cap = self.timer.cap(self.settings.get("stage1_budget_seconds", 40), deadline)
        wait_sec = min(int(self.settings.get("cdp_wait_seconds", 10)), max(4, cap - 8))
        out_json = self.target_dir / "cdp_capture.json"

        cdp_script = r'''
import json, sys, time
from urllib.parse import urlparse

target, wait_sec, out_path = sys.argv[1], int(sys.argv[2]), sys.argv[3]
body_cap = int(sys.argv[4]) if len(sys.argv) > 4 else 262144
max_bodies = int(sys.argv[5]) if len(sys.argv) > 5 else 120
try:
    from patchright.sync_api import sync_playwright
except Exception:
    try:
        from playwright.sync_api import sync_playwright
    except Exception as exc:
        print(f"cdp import failed: {exc}", file=sys.stderr)
        sys.exit(2)

scripts = set()
xhr_hits = []
seen_xhr = set()
cookies_dict = {}
ua_str = ""
inline_scripts = []
cf_challenged = False
bodies = []
seen_body = set()
service_workers = []

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, args=["--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage"])
    context = browser.new_context(viewport={"width": 1280, "height": 800})
    page = context.new_page()

    def on_response(resp):
        try:
            u = resp.url
            if "/cdn-cgi/" in u:
                return
            req_type = resp.request.resource_type
            ct = (resp.headers.get("content-type") or "").lower()
            if req_type == "script" or u.split("?", 1)[0].lower().endswith((".js", ".mjs")):
                scripts.add(u)
            if req_type in ("xhr", "fetch") or ("json" in ct and resp.status == 200):
                if u not in seen_xhr and len(xhr_hits) < 120:
                    seen_xhr.add(u)
                    sample = None
                    if resp.status == 200 and "json" in ct:
                        try:
                            body = resp.body()
                            if body and len(body) <= 512 * 1024:
                                sample = json.loads(body.decode("utf-8", "replace"))
                        except Exception:
                            sample = None
                    xhr_hits.append({"url": u, "method": resp.request.method, "status_code": resp.status, "content_type": ct, "sample": sample})
                if req_type in ("xhr", "fetch") and resp.status < 500 and u not in seen_body and len(bodies) < max_bodies:
                    seen_body.add(u)
                    try:
                        b = resp.body()
                        if b:
                            bodies.append({"url": u, "status_code": resp.status, "content_type": ct, "body": b[:body_cap].decode("utf-8", "replace")})
                    except Exception:
                        pass
        except Exception:
            pass

    page.on("response", on_response)
    try:
        page.goto(target, wait_until="domcontentloaded", timeout=20000)
        page.wait_for_timeout(min(5000, wait_sec * 500))
        # Trigger lazy chunks/tabs safely
        for sel in ("nav button", "[role='tab']", "a[href*='pricing']", "a[href*='model']", "a[href*='api']"):
            try:
                loc = page.locator(sel).first
                if loc.count() > 0 and loc.is_visible(timeout=500):
                    loc.click(timeout=1500)
                    page.wait_for_timeout(800)
            except Exception:
                pass
        page.wait_for_timeout(max(1000, wait_sec * 400))
        ua_str = page.evaluate("() => navigator.userAgent") or ""
        try:
            cf_challenged = "just a moment" in ((page.title() or "").lower())
        except Exception:
            pass
        for tag_src in page.evaluate("() => Array.from(document.querySelectorAll('script[src]')).map(s => s.src)") or []:
            if isinstance(tag_src, str) and tag_src:
                scripts.add(tag_src)
        try:
            inline_scripts = page.evaluate("() => Array.from(document.querySelectorAll('script:not([src])')).map(s => s.textContent || '').filter(t => t.trim().length >= 20).slice(0, 40)") or []
        except Exception:
            inline_scripts = []
        try:
            sws = page.evaluate("async () => { const regs = await navigator.serviceWorker.getRegistrations(); const out = []; for (const r of regs) { const w = r.active || r.waiting || r.installing; if (w) out.push({script_url: w.scriptURL, scope: r.scope}); } return out.slice(0, 5); }") or []
        except Exception:
            sws = []
        for sw in sws:
            sw_text = ""
            try:
                resp2 = context.request.get(str(sw.get("script_url") or ""))
                if resp2.ok:
                    sw_text = resp2.text()[:1048576]
            except Exception:
                pass
            service_workers.append({"script_url": str(sw.get("script_url") or ""), "scope": str(sw.get("scope") or ""), "text": sw_text})
        for ck in context.cookies():
            cookies_dict[ck["name"]] = ck["value"]
    except Exception as exc:
        print(f"cdp nav error: {exc}", file=sys.stderr)
    finally:
        browser.close()

with open(out_path, "w", encoding="utf-8") as fh:
    json.dump({"scripts": sorted(scripts), "xhr_hits": xhr_hits, "cookies": cookies_dict, "user_agent": ua_str, "inline_scripts": [s for s in inline_scripts if isinstance(s, str)][:40], "cf_challenged": cf_challenged, "bodies": bodies, "service_workers": service_workers}, fh)
'''
        rc, _ = hu.run_cmd(
            [
                sys.executable, "-c", cdp_script, self.base_url, str(wait_sec), str(out_json),
                str(int(self.settings.get("capture_body_cap_bytes", 262144))),
                str(int(self.settings.get("capture_max_bodies", 120))),
            ],
            self.logs_dir / "cdp.log",
            timeout=cap,
            stop_event=self.timer.stop_event,
            read_stdout=False,
            max_rss_mb=int(self.settings.get("max_child_rss_mb", 2000)),
        )
        if out_json.is_file():
            try:
                data = json.loads(out_json.read_text(encoding="utf-8", errors="replace"))
                self._ingest_browser_capture(data, "cdp")
            except Exception:  # noqa: BLE001
                pass
        if rc == 2:
            # exit 2 from the capture script = patchright/playwright import missing (degraded, not a stage failure)
            self.record_status("stage1_cdp", 0, time.monotonic() - t0, f"degraded(rc=2 browser dep missing): scripts={len(self.chunk_urls)} xhr_json={len(self.cdp_json_hits)}")
        else:
            self.record_status("stage1_cdp", rc, time.monotonic() - t0, f"scripts={len(self.chunk_urls)} xhr_json={len(self.cdp_json_hits)}")

    def _stage1_camoufox(self, deadline: float) -> None:
        """Camoufox (Scrapling StealthyFetcher fallback) when Patchright got <10 chunks or hit a CF challenge."""
        if not self.enabled("enable_camoufox") or self.timer.stopped():
            self.record_status("stage1_camoufox", 0, 0.0, "disabled")
            return
        t0 = time.monotonic()
        remaining = deadline - time.monotonic()
        if remaining < 8:
            self.record_status("stage1_camoufox", 0, 0.0, "skipped: no stage1 time left")
            return
        cap = max(8, min(int(remaining), 120))
        out_json = self.target_dir / "camoufox_capture.json"

        cf_script = r'''
import json, re, sys

target, wait_sec, out_path = sys.argv[1], int(sys.argv[2]), sys.argv[3]
body_cap = int(sys.argv[4]) if len(sys.argv) > 4 else 262144
max_bodies = int(sys.argv[5]) if len(sys.argv) > 5 else 120
scripts = set()
inline_scripts = []
xhr_hits = []
seen_xhr = set()
cookies_dict = {}
ua_str = ""
cf_challenged = False
bodies = []
seen_body = set()
service_workers = []
mode = "camoufox"

def harvest_html(html):
    if not html:
        return
    for m in re.findall(r"<script[^>]+src=[\"'`]([^\"'`]+)[\"'`]", html, re.I):
        scripts.add(m)
    for m in re.findall(r"<script([^>]*)>(.*?)</script>", html, re.I | re.S):
        attrs, body = m[0].lower(), m[1]
        if "json" in attrs or "importmap" in attrs:
            continue
        if len(body.strip()) >= 20 and len(inline_scripts) < 40:
            inline_scripts.append(body)

try:
    from camoufox.sync_api import Camoufox
except Exception:
    mode = "scrapling"
    try:
        from scrapling.fetchers import StealthyFetcher
        resp = StealthyFetcher.fetch(target, headless=True)
        html = ""
        for attr in ("content", "text", "body", "html"):
            v = getattr(resp, attr, None)
            if isinstance(v, str) and v:
                html = v
                break
            if isinstance(v, bytes) and v:
                html = v.decode("utf-8", "replace")
                break
        harvest_html(html)
        cf_challenged = "just a moment" in html.lower()
    except Exception as exc:
        mode = f"unavailable:{exc}"
else:
    with Camoufox(headless=True) as browser:
        page = browser.new_page()
        def on_response(resp):
            try:
                u = resp.url
                if "/cdn-cgi/" in u:
                    return
                req_type = resp.request.resource_type
                ct = (resp.headers.get("content-type") or "").lower()
                if req_type == "script" or u.split("?", 1)[0].lower().endswith((".js", ".mjs")):
                    scripts.add(u)
                if req_type in ("xhr", "fetch") or ("json" in ct and resp.status == 200):
                    if u not in seen_xhr and len(xhr_hits) < 120:
                        seen_xhr.add(u)
                        sample = None
                        if resp.status == 200 and "json" in ct:
                            try:
                                body = resp.body()
                                if body and len(body) <= 512 * 1024:
                                    sample = json.loads(body.decode("utf-8", "replace"))
                            except Exception:
                                sample = None
                        xhr_hits.append({"url": u, "method": resp.request.method, "status_code": resp.status, "content_type": ct, "sample": sample})
                if req_type in ("xhr", "fetch") and resp.status < 500 and u not in seen_body and len(bodies) < max_bodies:
                    seen_body.add(u)
                    try:
                        b = resp.body()
                        if b:
                            bodies.append({"url": u, "status_code": resp.status, "content_type": ct, "body": b[:body_cap].decode("utf-8", "replace")})
                    except Exception:
                        pass
            except Exception:
                pass
        page.on("response", on_response)
        try:
            page.goto(target, wait_until="domcontentloaded", timeout=20000)
            page.wait_for_timeout(min(5000, wait_sec * 500))
            try:
                cf_challenged = "just a moment" in ((page.title() or "").lower())
            except Exception:
                pass
            ua_str = page.evaluate("() => navigator.userAgent") or ""
            for tag_src in page.evaluate("() => Array.from(document.querySelectorAll('script[src]')).map(s => s.src)") or []:
                if isinstance(tag_src, str) and tag_src:
                    scripts.add(tag_src)
            try:
                inline_scripts = page.evaluate("() => Array.from(document.querySelectorAll('script:not([src])')).map(s => s.textContent || '').filter(t => t.trim().length >= 20).slice(0, 40)") or []
            except Exception:
                inline_scripts = []
            try:
                sws = page.evaluate("async () => { const regs = await navigator.serviceWorker.getRegistrations(); const out = []; for (const r of regs) { const w = r.active || r.waiting || r.installing; if (w) out.push({script_url: w.scriptURL, scope: r.scope}); } return out.slice(0, 5); }") or []
            except Exception:
                sws = []
            for sw in sws:
                sw_text = ""
                try:
                    resp2 = page.context.request.get(str(sw.get("script_url") or ""))
                    if resp2.ok:
                        sw_text = resp2.text()[:1048576]
                except Exception:
                    pass
                service_workers.append({"script_url": str(sw.get("script_url") or ""), "scope": str(sw.get("scope") or ""), "text": sw_text})
            try:
                for ctx in browser.contexts:
                    for ck in ctx.cookies():
                        cookies_dict[ck["name"]] = ck["value"]
            except Exception:
                pass
        except Exception as exc:
            print(f"camoufox nav error: {exc}", file=sys.stderr)

with open(out_path, "w", encoding="utf-8") as fh:
    json.dump({"mode": mode, "scripts": sorted(scripts), "xhr_hits": xhr_hits, "cookies": cookies_dict, "user_agent": ua_str, "inline_scripts": [s for s in inline_scripts if isinstance(s, str)][:40], "cf_challenged": cf_challenged, "bodies": bodies, "service_workers": service_workers}, fh)
'''
        rc, _ = hu.run_cmd(
            [
                sys.executable, "-c", cf_script, self.base_url, str(int(self.settings.get("cdp_wait_seconds", 10))), str(out_json),
                str(int(self.settings.get("capture_body_cap_bytes", 262144))),
                str(int(self.settings.get("capture_max_bodies", 120))),
            ],
            self.logs_dir / "camoufox.log",
            timeout=cap,
            stop_event=self.timer.stop_event,
            read_stdout=False,
            max_rss_mb=int(self.settings.get("max_child_rss_mb", 2000)),
        )
        mode_str = ""
        if out_json.is_file():
            try:
                data = json.loads(out_json.read_text(encoding="utf-8", errors="replace"))
                mode_str = str(data.get("mode") or "")
                self._ingest_browser_capture(data, "camoufox")
            except Exception:  # noqa: BLE001
                pass
        self.record_status("stage1_camoufox", rc, time.monotonic() - t0, f"mode={mode_str} scripts={len(self.chunk_urls)} xhr_json={len(self.cdp_json_hits)}")

    def _stage1_katana(self, deadline: float) -> None:
        """Dual-pass crawl: standard -jc (fast, JS-literal endpoints) + headless (runtime DOM).

        Benchmarks (2026) show no single Katana mode covers both endpoint classes and
        headless costs ~5x standard. Run both, merge outputs. Single seed only:
        multi-seed crawls explode (3000+ URLs on higgsfield, 90s timeout-kill).
        """
        if not self.enabled("enable_katana") or self.timer.stopped():
            self.record_status("stage1_katana", 0, 0.0, "disabled")
            return
        katana_bin = self._pd_binary("katana")
        if not katana_bin:
            self.record_status("stage1_katana", 0, 0.0, "katana missing (optional)")
            return
        t0 = time.monotonic()
        if deadline - time.monotonic() < 10:
            self.record_status("stage1_katana", 0, 0.0, "skipped: no stage1 time left")
            return
        std_depth = max(1, min(4, int(self.settings.get("katana_standard_depth", 3))))
        head_depth = max(1, min(3, int(self.settings.get("katana_headless_depth", self.settings.get("katana_depth", 2)))))
        merged: list[str] = []
        seen_urls: set[str] = set()
        degraded = False

        def ingest(txt_path: Path, cap_lines: int) -> int:
            n = 0
            if not txt_path.is_file():
                return 0
            all_lines = txt_path.read_text(encoding="utf-8", errors="replace").splitlines()
            if len(all_lines) > cap_lines:
                # Trim on disk too: std-pass files reached 30 MB in git (higgsfield v5 run).
                try:
                    txt_path.write_text("\n".join(all_lines[:cap_lines]) + "\n", encoding="utf-8")
                except OSError:
                    pass
            for line in all_lines[:cap_lines]:
                u = line.strip()
                if not u or u in seen_urls:
                    continue
                seen_urls.add(u)
                merged.append(u)
                self.katana_urls.append(u)
                self._add_chunk_url(u)
                self._add_route(u)
                n += 1
            return n

        # Pass 1: standard mode with JS crawl (fast)
        std_txt = self.target_dir / "katana_std_urls.txt"
        rc1, _ = hu.run_cmd(
            [
                katana_bin, "-u", self.base_url, "-d", str(std_depth),
                "-jc", "-jsl", "-kf", "all", "-silent", "-timeout", "10",
                "-fs", "rdn", "-o", str(std_txt),
            ],
            self.logs_dir / "katana.log",
            timeout=self.timer.cap(self.settings.get("katana_standard_timeout", 60), deadline),
            stop_event=self.timer.stop_event,
            read_stdout=False,
            max_rss_mb=1500,
        )
        if rc1 == 124:
            degraded = True
        n_std = ingest(std_txt, 4000)

        # Pass 2: headless mode (runtime-rendered routes), only if time remains
        n_head = 0
        rc2 = 0
        if time.monotonic() < deadline - 12 and not self.timer.stopped():
            head_txt = self.target_dir / "katana_urls.txt"
            scroll_steps = max(0, min(10, int(self.settings.get("katana_headless_scroll_steps", 3))))
            head_cmd = [
                katana_bin, "-u", self.base_url, "-headless", "-d", str(head_depth),
                "-jc", "-jsl", "-kf", "all", "-silent", "-timeout", "10",
                "-fs", "rdn", "-o", str(head_txt),
            ]
            if scroll_steps > 0:
                head_cmd += ["-max-scroll-steps", str(scroll_steps)]
            rc2, _ = hu.run_cmd(
                head_cmd,
                self.logs_dir / "katana.log",
                timeout=self.timer.cap(self.settings.get("katana_timeout", 90), deadline),
                stop_event=self.timer.stop_event,
                read_stdout=False,
                max_rss_mb=1800,
            )
            if rc2 == 124:
                degraded = True
            n_head = ingest(head_txt, 3000)

        found = len(merged)
        if degraded:
            self.record_status("stage1_katana", 0, time.monotonic() - t0, f"degraded(rc=124 timeout): urls={found} (std={n_std} headless={n_head}) chunks={len(self.chunk_urls)}")
        else:
            self.record_status("stage1_katana", 0 if rc1 == 0 and rc2 == 0 else max(rc1, rc2), time.monotonic() - t0, f"urls={found} (std={n_std} headless={n_head}) chunks={len(self.chunk_urls)}")

    def _stage1_gospider(self, deadline: float) -> None:
        """Independent secondary crawl (GoSpider, depth 1, capped). Merges into chunk/route pools."""
        if not self.enabled("enable_gospider") or self.timer.stopped():
            self.record_status("stage1_gospider", 0, 0.0, "disabled")
            return
        gs_bin = self._pd_binary("gospider")
        if not gs_bin:
            self.record_status("stage1_gospider", 0, 0.0, "gospider missing (optional)")
            return
        if time.monotonic() >= deadline - 10:
            self.record_status("stage1_gospider", 0, 0.0, "skipped: no stage1 time left")
            return
        t0 = time.monotonic()
        rc, out = hu.run_cmd(
            [gs_bin, "-s", self.base_url, "-d", "1"],
            self.logs_dir / "gospider.log",
            timeout=self.timer.cap(self.settings.get("gospider_timeout", 45), deadline),
            stop_event=self.timer.stop_event,
            read_stdout=True,
            max_rss_mb=1500,
        )
        n = 0
        for ln in (out or "").splitlines():
            u = ln.strip().split()[-1] if ln.strip() else ""
            if u.startswith("http"):
                before_c = len(self.chunk_urls)
                self._add_chunk_url(u)
                self._add_route(u)
                if len(self.chunk_urls) > before_c:
                    n += 1
        self.record_status("stage1_gospider", 0, time.monotonic() - t0, f"new_chunks={n} (rc={rc})")

    def _stage1_scrapy(self, deadline: float) -> None:
        """Scrapy depth-1 crawl (pip optional). Tiny inline spider; degrade-safe on any failure."""
        if not self.enabled("enable_scrapy") or self.timer.stopped():
            self.record_status("stage1_scrapy", 0, 0.0, "disabled")
            return
        if time.monotonic() >= deadline - 10:
            self.record_status("stage1_scrapy", 0, 0.0, "skipped: no stage1 time left")
            return
        t0 = time.monotonic()
        script = (
            "import scrapy, sys\n"
            "from scrapy.crawler import CrawlerProcess\n"
            "class S(scrapy.Spider):\n"
            "    name='h'\n"
            "    custom_settings={'DEPTH_LIMIT':1,'CONCURRENT_REQUESTS':4,'LOG_LEVEL':'ERROR','TELNETCONSOLE_ENABLED':False}\n"
            "    def __init__(self,*a,**kw):\n"
            "        super().__init__(*a,**kw); self.start_urls=[sys.argv[1]]\n"
            "    def parse(self,r):\n"
            "        for h in r.css('a::attr(href),script::attr(src),link::attr(href)').getall():\n"
            "            print(r.urljoin(h), flush=True)\n"
            "p=CrawlerProcess(); p.crawl(S); p.start()\n"
        )
        rc, out = hu.run_cmd(
            [sys.executable, "-c", script, self.base_url],
            self.logs_dir / "scrapy.log",
            timeout=self.timer.cap(self.settings.get("scrapy_timeout", 45), deadline),
            stop_event=self.timer.stop_event,
            read_stdout=True,
            max_rss_mb=1500,
        )
        n = 0
        for ln in (out or "").splitlines():
            u = ln.strip()
            if u.startswith("http"):
                before_c = len(self.chunk_urls)
                self._add_chunk_url(u)
                self._add_route(u)
                if len(self.chunk_urls) > before_c:
                    n += 1
        self.record_status("stage1_scrapy", 0, time.monotonic() - t0, f"new_chunks={n} (rc={rc})")

    def _stage1_subdomains(self, deadline: float) -> None:
        if not self.enabled("enable_subdomains") or self.timer.stopped():
            return
        t0 = time.monotonic()
        max_subs = int(self.settings.get("max_subdomains", 400))
        apex = self.subfinder_domain.lower()
        subs: list[str] = []
        seen: set[str] = set()

        add_lock = threading.Lock()

        def add_sub(raw: str) -> None:
            s = (raw or "").strip().lower().lstrip("*.").rstrip(".")
            if not s or len(subs) >= max_subs or s in seen:
                return
            if not re.fullmatch(r"[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?", s):
                return
            if not (s == apex or s.endswith("." + apex)):
                return
            with add_lock:
                if s not in seen and len(subs) < max_subs:
                    seen.add(s)
                    subs.append(s)

        def time_left() -> float:
            return max(0.0, deadline - time.monotonic())

        # crt.sh + subfinder in PARALLEL (serial crt(12s)+subfinder(15s) always ate the stage budget).
        # subfinder: -max-time is MINUTES upstream, so use 1m/-timeout 5s + hard run_cmd cap.
        sf_out = self.target_dir / "subfinder_raw.txt"
        sf_rc: dict[str, int] = {"rc": 0}

        def crt_worker() -> None:
            ct_timeout = int(self.settings.get("crtsh_timeout", 12))
            if time_left() <= 3 or self.timer.stopped():
                return
            try:
                ct_url = "https://crt.sh/?q=%25." + apex + "&output=json"
                req = urllib.request.Request(ct_url, headers={"User-Agent": self.user_agent, "Accept": "application/json"})
                with urllib.request.urlopen(req, timeout=max(2, min(ct_timeout, int(time_left())))) as resp:
                    for entry in json.loads(resp.read(4 * 1024 * 1024).decode("utf-8", "replace")) or []:
                        for name in str(entry.get("name_value") or "").splitlines():
                            add_sub(name)
            except Exception:  # noqa: BLE001
                pass

        def sf_worker() -> None:
            if not hu.which("subfinder") or time_left() <= 4 or self.timer.stopped():
                return
            rc_sf, _ = hu.run_cmd(
                ["subfinder", "-d", apex, "-silent", "-max-time", "1", "-timeout", "5", "-o", str(sf_out)],
                self.logs_dir / "subfinder.log",
                timeout=self.timer.cap(self.settings.get("subfinder_timeout", 15), deadline),
                stop_event=self.timer.stop_event,
                read_stdout=False,
                max_rss_mb=1500,
            )
            sf_rc["rc"] = int(rc_sf or 0)

        workers = ThreadPoolExecutor(max_workers=2)
        try:
            futs = [workers.submit(crt_worker)]
            if hu.which("subfinder"):
                futs.append(workers.submit(sf_worker))
            join_deadline = time.monotonic() + max(10.0, min(35.0, time_left()))
            for fut in futs:
                try:
                    fut.result(timeout=max(1.0, join_deadline - time.monotonic()))
                except Exception:  # noqa: BLE001
                    pass
        finally:
            try:
                workers.shutdown(wait=False, cancel_futures=True)
            except TypeError:
                workers.shutdown(wait=False)
        rc = int(sf_rc.get("rc") or 0)
        if sf_out.is_file():
            for line in sf_out.read_text(encoding="utf-8", errors="replace").splitlines():
                add_sub(line)
            try:
                sf_out.unlink()
            except OSError:
                pass

        # Brute-force common sub words (dnsx-resolved; skipped entirely on wildcard apexes)
        if self.enabled("enable_bruteforce") and hu.which("dnsx") and time_left() > 8 and not self.timer.stopped():
            bt0 = time.monotonic()
            try:
                probe_name = f"zzqxwildprobe98765.{apex}"
                probe_file = self.target_dir / "brute_probe.txt"
                probe_file.write_text(probe_name + "\n", encoding="utf-8")
                probe_out = self.target_dir / "brute_probe.jsonl"
                hu.run_cmd(
                    ["dnsx", "-l", str(probe_file), "-silent", "-a", "-json", "-o", str(probe_out)],
                    self.logs_dir / "dnsx.log",
                    timeout=self.timer.cap(8, deadline),
                    stop_event=self.timer.stop_event,
                    read_stdout=False,
                    max_rss_mb=1024,
                )
                wildcard = any(str(r.get("host") or "").lower() == probe_name for r in hu.read_jsonl(probe_out))
                if wildcard:
                    self.record_status("stage1_bruteforce", 0, time.monotonic() - bt0, "wildcard apex detected, brute skipped")
                else:
                    cand_file = self.target_dir / "brute_candidates.txt"
                    cand_file.write_text("".join(f"{w}.{apex}\n" for w in SUB_BRUTE_WORDS), encoding="utf-8")
                    brute_out = self.target_dir / "brute_resolved.jsonl"
                    brute_cmd = ["dnsx", "-l", str(cand_file), "-silent", "-a", "-json", "-o", str(brute_out)]
                    if self.settings.get("dnsx_auto_wildcard", True):
                        brute_cmd += ["-auto-wildcard"]
                    hu.run_cmd(
                        brute_cmd,
                        self.logs_dir / "dnsx.log",
                        timeout=self.timer.cap(self.settings.get("bruteforce_timeout", 45), deadline),
                        stop_event=self.timer.stop_event,
                        read_stdout=False,
                        max_rss_mb=1500,
                    )
                    before = len(subs)
                    for row in hu.read_jsonl(brute_out):
                        h = str(row.get("host") or "").strip().lower()
                        if h:
                            add_sub(h)
                    self.brute_subs_count = max(0, len(subs) - before)
                    self.record_status("stage1_bruteforce", 0, time.monotonic() - bt0, f"new={self.brute_subs_count}")
            except Exception:  # noqa: BLE001
                self.record_status("stage1_bruteforce", 0, time.monotonic() - bt0, "degraded: brute error (optional)")

        # alterx permutations of known subs -> candidate pool (resolved by the dnsx pass below)
        alterx_bin = self._pd_binary("alterx")
        if self.enabled("enable_alterx") and alterx_bin and subs and time_left() > 6 and not self.timer.stopped():
            at0 = time.monotonic()
            try:
                in_file = self.target_dir / "alterx_in.txt"
                in_file.write_text("\n".join(subs[:300]) + "\n", encoding="utf-8")
                out_file = self.target_dir / "alterx_out.txt"
                hu.run_cmd(
                    [alterx_bin, "-l", str(in_file), "-silent", "-o", str(out_file)],
                    self.logs_dir / "alterx.log",
                    timeout=self.timer.cap(self.settings.get("alterx_timeout", 30), deadline),
                    stop_event=self.timer.stop_event,
                    read_stdout=False,
                    max_rss_mb=1500,
                )
                before = len(subs)
                if out_file.is_file():
                    for line in out_file.read_text(encoding="utf-8", errors="replace").splitlines()[:1000]:
                        add_sub(line)
                self.alterx_subs_count = max(0, len(subs) - before)
                self.record_status("stage1_alterx", 0, time.monotonic() - at0, f"candidates={self.alterx_subs_count}")
            except Exception:  # noqa: BLE001
                self.record_status("stage1_alterx", 0, time.monotonic() - at0, "degraded: alterx error (optional)")
        elif self.enabled("enable_alterx"):
            self.record_status("stage1_alterx", 0, 0.0, "alterx missing (optional)")

        # assetfinder + amass passive extras (optional binaries; results join the same dnsx pool below)
        if self.enabled("enable_assetfinder") and time_left() > 6 and not self.timer.stopped():
            af_bin = self._pd_binary("assetfinder")
            if af_bin:
                try:
                    _rc, out = hu.run_cmd(
                        [af_bin, "--subs-only", apex],
                        self.logs_dir / "assetfinder.log",
                        timeout=self.timer.cap(25, deadline),
                        stop_event=self.timer.stop_event,
                        read_stdout=True,
                        max_rss_mb=1200,
                    )
                    before_af = len(subs)
                    for ln in (out or "").splitlines():
                        add_sub(ln.strip())
                    self.record_status("stage1_assetfinder", 0, 0.0, f"new={max(0, len(subs) - before_af)}")
                except Exception:  # noqa: BLE001
                    self.record_status("stage1_assetfinder", 0, 0.0, "degraded: assetfinder error (optional)")
            else:
                self.record_status("stage1_assetfinder", 0, 0.0, "assetfinder missing (optional)")
        if self.enabled("enable_amass") and time_left() > 8 and not self.timer.stopped():
            am_bin = self._pd_binary("amass")
            if am_bin:
                try:
                    _rc, out = hu.run_cmd(
                        [am_bin, "enum", "-passive", "-d", apex, "-silent"],
                        self.logs_dir / "amass.log",
                        timeout=self.timer.cap(40, deadline),
                        stop_event=self.timer.stop_event,
                        read_stdout=True,
                        max_rss_mb=1500,
                    )
                    before_am = len(subs)
                    for ln in (out or "").splitlines():
                        add_sub(ln.strip().split()[-1] if ln.strip() else "")
                    self.record_status("stage1_amass", 0, 0.0, f"new={max(0, len(subs) - before_am)} (rc={_rc})")
                except Exception:  # noqa: BLE001
                    self.record_status("stage1_amass", 0, 0.0, "degraded: amass error (optional)")
            else:
                self.record_status("stage1_amass", 0, 0.0, "amass missing (optional)")

        (self.target_dir / "subdomains_all.txt").write_text("\n".join(subs) + ("\n" if subs else ""), encoding="utf-8")
        (self.target_dir / "subfinder.txt").write_text("\n".join(subs) + ("\n" if subs else ""), encoding="utf-8")

        live: list[str] = []
        if subs and hu.which("dnsx") and not self.timer.stopped() and time_left() > 2:
            dns_out = self.target_dir / "dnsx.jsonl"
            hu.run_cmd(
                ["dnsx", "-l", str(self.target_dir / "subdomains_all.txt"), "-silent", "-a", "-json", "-o", str(dns_out)],
                self.logs_dir / "dnsx.log",
                timeout=self.timer.cap(self.settings.get("dnsx_timeout", 8), deadline),
                stop_event=self.timer.stop_event,
                read_stdout=False,
                max_rss_mb=1500,
            )
            for row in hu.read_jsonl(dns_out):
                h = str(row.get("host") or "").strip().lower()
                if h:
                    live.append(h)
        if not live:
            live = [s for s in subs if INTERESTING_SUB_RE.search(s)][:60]

        self.live_subdomains = sorted(set(live))
        if rc == 124:
            self.record_status("stage1_subdomains", 0, time.monotonic() - t0, f"degraded(rc=124 subfinder timeout): {len(subs)} found -> {len(self.live_subdomains)} live")
        else:
            self.record_status("stage1_subdomains", rc, time.monotonic() - t0, f"{len(subs)} found -> {len(self.live_subdomains)} live")

    # ------------------------------------------------------------------
    # STAGE 2: Chunk Downloader + Node acorn AST Decompiler + Sourcemaps
    # ------------------------------------------------------------------
    async def _download_async(self, urls: list[str], deadline: float) -> list[tuple[str, int, bytes]]:
        import aiohttp  # type: ignore[import-not-found]
        conc = int(self.settings.get("chunk_concurrency", 50))
        timeout_s = int(self.settings.get("request_timeout", 8))
        hdrs = {"User-Agent": self.user_agent, "Accept": "*/*"}
        if self.cookies:
            hdrs["Cookie"] = "; ".join(f"{k}={v}" for k, v in self.cookies.items())

        sem = asyncio.Semaphore(conc)
        connector = aiohttp.TCPConnector(limit=conc, ssl=False)
        client_timeout = aiohttp.ClientTimeout(total=timeout_s)
        results: list[tuple[str, int, bytes]] = []

        async with aiohttp.ClientSession(connector=connector, timeout=client_timeout, headers=hdrs) as session:
            async def fetch_one(u: str) -> tuple[str, int, bytes]:
                if time.monotonic() >= deadline or self.timer.stopped():
                    return u, 0, b""
                async with sem:
                    try:
                        async with session.get(u) as resp:
                            body = await resp.content.read(4 * 1024 * 1024)
                            return u, int(resp.status), body
                    except Exception:  # noqa: BLE001
                        return u, 0, b""

            tasks = [asyncio.create_task(fetch_one(u)) for u in urls]
            rem = max(1.0, deadline - time.monotonic())
            done, pending = await asyncio.wait(tasks, timeout=rem)
            for p in pending:
                p.cancel()
            for d in done:
                try:
                    results.append(d.result())
                except Exception:  # noqa: BLE001
                    pass
        return results

    def _download_chunks_batch(
        self, urls: list[str], seen_hashes: dict[str, Path], downloaded: set[str], deadline: float,
        parent: str = "seed", hop: int = 0,
    ) -> int:
        if not urls or self.timer.stopped():
            return 0
        rows: list[tuple[str, int, bytes]] = []
        try:
            rows = asyncio.run(self._download_async(urls, deadline))
        except ImportError:
            pool = ThreadPoolExecutor(max_workers=min(24, len(urls)))
            try:
                futs = [pool.submit(lambda u: (u, *self._http_req(u, timeout=6)[0::2]), u) for u in urls]
                for fut in as_completed(futs, timeout=max(1.0, deadline - time.monotonic())):
                    rows.append(fut.result())
            except Exception:  # noqa: BLE001
                pass
            finally:
                try:
                    pool.shutdown(wait=False, cancel_futures=True)
                except TypeError:
                    pool.shutdown(wait=False)

        saved = 0
        for u, sc, body in rows:
            downloaded.add(u)
            if sc != 200 or not body:
                continue
            digest = hu.sha256_bytes(body)
            if digest not in seen_hashes:
                name_part = Path(urlparse(u).path).name or "chunk.js"
                if not any(name_part.lower().endswith(e) for e in hu.JS_OR_DATA_EXT):
                    name_part += ".js"
                dst = self.chunks_dir / f"{digest[:16]}_{hu.safe_filename(name_part)}"
                dst.write_bytes(body)
                seen_hashes[digest] = dst
                saved += 1
                with self._lock:
                    self.manifest.append({
                        "url": u, "parent": parent, "hop": hop, "status": int(sc),
                        "content_type": "", "bytes": len(body), "sha256": digest,
                        "file": f"chunks_unique/{dst.name}",
                    })
        return saved

    def _fetch_followup_urls(self, urls: list[str], deadline: float, hop: int) -> dict[str, str]:
        """Fetch discovered data/URL targets (raw-saved); return url->text for small text bodies."""
        texts: dict[str, str] = {}
        todo = [u for u in sorted(set(urls)) if not hu.is_noise_url(u)][:150]
        if not todo or self.timer.stopped():
            return texts
        pool = ThreadPoolExecutor(max_workers=min(12, len(todo)))
        try:
            futs = [pool.submit(lambda u: (u, *self._http_req(u, timeout=6)), u) for u in todo]
            for fut in as_completed(futs, timeout=max(1.0, deadline - time.monotonic())):
                if time.monotonic() >= deadline or self.timer.stopped():
                    break
                try:
                    u, sc, hdrs, body = fut.result()
                except Exception:  # noqa: BLE001
                    continue
                if sc != 200 or not body:
                    continue
                ct = str(hdrs.get("Content-Type") or hdrs.get("content-type") or "").lower()
                self._save_raw(u, sc, body, f"followup-hop{hop}", hop, ct)
                if len(body) <= 512 * 1024 and ("json" in ct or "text" in ct or "xml" in ct or body.lstrip()[:1] in (b"{", b"[", b"<")):
                    texts[u] = body.decode("utf-8", "replace")
        except Exception:  # noqa: BLE001
            pass
        finally:
            try:
                pool.shutdown(wait=False, cancel_futures=True)
            except TypeError:
                pool.shutdown(wait=False)
        return texts

    def _stage2_unpack_sourcemaps(self, public_maps: list[str], deadline: float) -> int:
        """Download confirmed maps + inline maps; unpack originals into chunks_dir for AST. Returns files added."""
        if not self.enabled("enable_sourcemap_unpack"):
            return 0
        added = 0
        seen_hashes_local: set[str] = set()
        out_root = self.maps_dir

        def ingest_map(map_obj: dict[str, Any], tag: str) -> int:
            nonlocal added
            try:
                written = hu.unpack_sourcemap_payload(
                    map_obj, out_root / tag,
                    max_files=int(self.settings.get("sourcemap_unpack_max_files", 200)),
                )
            except Exception:  # noqa: BLE001
                return 0
            n = 0
            for src in written:
                if added >= 300:
                    break
                try:
                    blob = src.read_bytes()
                except OSError:
                    continue
                digest = hu.sha256_bytes(blob)
                if digest in seen_hashes_local:
                    continue
                seen_hashes_local.add(digest)
                dst = self.chunks_dir / f"sm_{digest[:10]}_{hu.safe_filename(src.name)}"
                try:
                    dst.write_bytes(blob)
                except OSError:
                    continue
                n += 1
                added += 1
                with self._lock:
                    self.manifest.append({
                        "url": f"sourcemap:{tag}/{src.name}", "parent": "sourcemap_unpack", "hop": 0,
                        "status": 200, "content_type": "application/json", "bytes": len(blob),
                        "sha256": digest, "file": f"chunks_unique/{dst.name}",
                    })
            return n

        for mu in public_maps[:20]:
            if time.monotonic() >= deadline or self.timer.stopped():
                break
            sc, _h, body = self._http_req(mu, timeout=8)
            if sc != 200 or not body:
                continue
            try:
                map_obj = json.loads(body.decode("utf-8", "replace"))
            except Exception:  # noqa: BLE001
                continue
            if isinstance(map_obj, dict):
                ingest_map(map_obj, hu.sha256_bytes(mu.encode("utf-8", "replace"))[:10])

        # Inline base64 maps inside downloaded chunks
        scanned = 0
        for p in sorted(self.chunks_dir.glob("*.js")):
            if scanned >= 250 or time.monotonic() >= deadline or self.timer.stopped():
                break
            scanned += 1
            try:
                text = p.read_text(encoding="utf-8", errors="replace")
            except OSError:
                continue
            if "sourceMappingURL=data:" not in text:
                continue
            for map_obj in hu.extract_inline_sourcemaps(text):
                ingest_map(map_obj, hu.sha256_bytes(p.name.encode("utf-8", "replace"))[:10])

        self.unpacked_count = added
        return added

    def _stage2_webcrack(self, deadline: float) -> int:
        """Unminify/unpack highest-density chunks with webcrack (optional; degrades to skip)."""
        if not self.enabled("enable_webcrack"):
            self.record_status("stage2_webcrack", 0, 0.0, "disabled")
            return 0
        bin_path = hu.which("webcrack") or str(Path.home() / "tools" / "node" / "node_modules" / ".bin" / "webcrack")
        if not Path(bin_path).is_file() and not hu.which("webcrack"):
            self.record_status("stage2_webcrack", 0, 0.0, "webcrack missing (optional)")
            return 0
        t0 = time.monotonic()
        scored: list[tuple[int, str, Path]] = []
        for p in sorted(self.chunks_dir.glob("*.js")):
            try:
                head = p.read_bytes()[:512 * 1024]
            except OSError:
                continue
            score = len(CHUNK_CLUE_RE.findall(head))
            if score > 0:
                scored.append((score, p.name, p))
        scored.sort(key=lambda t: (-t[0], t[1]))
        top_n = max(1, int(self.settings.get("webcrack_top_files", 30)))
        per_file_to = max(5, int(self.settings.get("webcrack_per_file_timeout", 25)))
        added = 0
        seen_digests: set[str] = set()
        for _score, _name, src in scored[:top_n]:
            if time.monotonic() >= deadline or self.timer.stopped() or added >= 100:
                break
            out_dir = self.target_dir / "webcrack_out" / src.stem
            rc, _ = hu.run_cmd(
                [bin_path, str(src), "-o", str(out_dir)],
                self.logs_dir / "webcrack.log",
                timeout=min(per_file_to, max(5, int(deadline - time.monotonic()))),
                stop_event=self.timer.stop_event,
                read_stdout=False,
                max_rss_mb=1500,
            )
            if rc != 0 or not out_dir.is_dir():
                continue
            for op in sorted(out_dir.rglob("*.js"))[:10]:
                if added >= 100:
                    break
                try:
                    blob = op.read_bytes()
                except OSError:
                    continue
                digest = hu.sha256_bytes(blob)
                if digest in seen_digests:
                    continue
                seen_digests.add(digest)
                dst = self.chunks_dir / f"wc_{digest[:10]}_{hu.safe_filename(op.name)}"
                try:
                    dst.write_bytes(blob)
                except OSError:
                    continue
                added += 1
                with self._lock:
                    self.manifest.append({
                        "url": f"webcrack:{src.name}/{op.name}", "parent": "webcrack", "hop": 0,
                        "status": 200, "content_type": "text/javascript", "bytes": len(blob),
                        "sha256": digest, "file": f"chunks_unique/{dst.name}",
                    })
        self.webcrack_count = added
        self.record_status("stage2_webcrack", 0, time.monotonic() - t0, f"outputs={added}")
        return added

    def _stage2_trufflehog(self, deadline: float) -> int:
        """Offline secret scan over local chunks only (redacted output; never validates keys)."""
        if not self.enabled("enable_trufflehog") or not hu.which("trufflehog"):
            self.record_status("stage2_trufflehog", 0, 0.0, "disabled" if not self.enabled("enable_trufflehog") else "trufflehog missing (optional)")
            return 0
        t0 = time.monotonic()
        rc, out_text = hu.run_cmd(
            ["trufflehog", "filesystem", str(self.chunks_dir), "--no-update", "--json"],
            self.logs_dir / "trufflehog.log",
            timeout=self.timer.cap(self.settings.get("trufflehog_timeout", 60), deadline),
            stop_event=self.timer.stop_event,
            read_stdout=True,
            max_rss_mb=1800,
        )
        findings: list[dict[str, Any]] = []
        for line in (out_text or "").splitlines():
            s = line.strip()
            if not s.startswith("{"):
                continue
            try:
                obj = json.loads(s)
            except Exception:  # noqa: BLE001
                continue
            raw = str(obj.get("Raw") or obj.get("raw") or "")
            findings.append({
                "detector": str(obj.get("DetectorName") or obj.get("Detector") or "unknown"),
                "file": str((obj.get("SourceMetadata") or {}).get("Data", {}).get("Filesystem", {}).get("file", ""))[:200],
                "redacted": hu.redact_secret(raw) if raw else "***",
            })
            if len(findings) >= 50:
                break
        self.trufflehog_findings = findings
        # Scrub raw secret values from the pushed log (run_cmd appends stdout tail to it).
        try:
            log_path = self.logs_dir / "trufflehog.log"
            if log_path.is_file():
                txt = log_path.read_text(encoding="utf-8", errors="replace")
                txt = re.sub(r'"Raw":"([^"]+)"', lambda m: '"Raw":"' + hu.redact_secret(m.group(1)) + '"', txt)
                txt = re.sub(r'("(?:key|api_key|token)":")([^"]+)(")', lambda m: m.group(1) + hu.redact_secret(m.group(2)) + m.group(3), txt)
                log_path.write_text(txt, encoding="utf-8", errors="replace")
        except OSError:
            pass
        self.record_status("stage2_trufflehog", rc, time.monotonic() - t0, f"findings={len(findings)}")
        return len(findings)

    def _stage2_gitleaks(self, deadline: float) -> int:
        """Second secret scanner (gitleaks dir mode, fully redacted, exit-code forced 0)."""
        if not self.enabled("enable_gitleaks"):
            self.record_status("stage2_gitleaks", 0, 0.0, "disabled")
            return 0
        gl_bin = self._pd_binary("gitleaks")
        if not gl_bin:
            self.record_status("stage2_gitleaks", 0, 0.0, "gitleaks missing (optional)")
            return 0
        t0 = time.monotonic()
        report = self.target_dir / "gitleaks.json"
        rc, _ = hu.run_cmd(
            [gl_bin, "dir", str(self.chunks_dir), "--report-format", "json",
             "--report-path", str(report), "--redact=100", "--exit-code", "0", "--no-banner"],
            self.logs_dir / "gitleaks.log",
            timeout=self.timer.cap(self.settings.get("gitleaks_timeout", 60), deadline),
            stop_event=self.timer.stop_event,
            read_stdout=False,
            max_rss_mb=1800,
        )
        findings: list[dict[str, Any]] = []
        if report.is_file():
            try:
                rows = json.loads(report.read_text(encoding="utf-8", errors="replace"))
                if isinstance(rows, list):
                    for r in rows[:50]:
                        if isinstance(r, dict):
                            findings.append({
                                "rule": str(r.get("RuleID") or "unknown")[:60],
                                "file": Path(str(r.get("File") or "")).name,
                                "line": r.get("StartLine"),
                            })
            except Exception:  # noqa: BLE001
                findings = []
        self.gitleaks_findings = findings
        self.record_status("stage2_gitleaks", 0, time.monotonic() - t0, f"findings={len(findings)} (rc={rc})")
        return len(findings)

    def _stage2_retire(self, deadline: float) -> int:
        """Vulnerable JS library inventory over downloaded chunks (retire.js, exit forced 0)."""
        if not self.enabled("enable_retire"):
            self.record_status("stage2_retire", 0, 0.0, "disabled")
            return 0
        retire_bin = self._node_tool_bin("retire")
        if not retire_bin:
            self.record_status("stage2_retire", 0, 0.0, "retire missing (optional)")
            return 0
        t0 = time.monotonic()
        out_json = self.target_dir / "retire.json"
        rc, _ = hu.run_cmd(
            [retire_bin, "--path", str(self.chunks_dir), "--outputformat", "json",
             "--outputpath", str(out_json), "--exitwith", "0"],
            self.logs_dir / "retire.log",
            timeout=self.timer.cap(self.settings.get("retire_timeout", 60), deadline),
            stop_event=self.timer.stop_event,
            read_stdout=False,
            max_rss_mb=1800,
        )
        findings: list[dict[str, Any]] = []
        if out_json.is_file():
            try:
                data = json.loads(out_json.read_text(encoding="utf-8", errors="replace"))
                for entry in (data.get("data") or [])[:50]:
                    if not isinstance(entry, dict):
                        continue
                    for res in (entry.get("results") or [])[:10]:
                        if not isinstance(res, dict):
                            continue
                        cves: list[str] = []
                        for vuln in (res.get("vulnerabilities") or [])[:5]:
                            if isinstance(vuln, dict):
                                for c in ((vuln.get("identifiers") or {}).get("CVE") or []):
                                    cves.append(str(c))
                        findings.append({
                            "component": str(res.get("component") or "")[:80],
                            "version": str(res.get("version") or "")[:40],
                            "file": Path(str(entry.get("file") or "")).name,
                            "cves": cves[:5],
                        })
                        if len(findings) >= 50:
                            break
                    if len(findings) >= 50:
                        break
            except Exception:  # noqa: BLE001
                findings = []
        self.retire_findings = findings
        self.record_status("stage2_retire", 0, time.monotonic() - t0, f"findings={len(findings)} (rc={rc})")
        return len(findings)

    def _stage2_schemafinder(self, deadline: float) -> int:
        """GraphQL operation extraction from local JS only (passive; never introspects endpoints)."""
        if not self.enabled("enable_schemafinder"):
            self.record_status("stage2_schemafinder", 0, 0.0, "disabled")
            return 0
        sf_bin = self._node_tool_bin("schemafinder")
        cmd_prefix: list[str] = []
        if sf_bin:
            cmd_prefix = [sf_bin]
        else:
            js_entry = Path.home() / "tools" / "node" / "node_modules" / "schemafinder" / "schemafinder.js"
            if js_entry.is_file() and hu.which("node"):
                cmd_prefix = ["node", str(js_entry)]
        if not cmd_prefix:
            self.record_status("stage2_schemafinder", 0, 0.0, "schemafinder missing (optional)")
            return 0
        t0 = time.monotonic()
        out_json = self.target_dir / "graphql_ops.json"
        glob_pat = str(self.chunks_dir / "*.js")
        rc, _ = hu.run_cmd(
            [*cmd_prefix, "-i", glob_pat, "-o", str(out_json)],
            self.logs_dir / "schemafinder.log",
            timeout=self.timer.cap(self.settings.get("schemafinder_timeout", 60), deadline),
            stop_event=self.timer.stop_event,
            read_stdout=False,
            max_rss_mb=1800,
        )
        ops: list[dict[str, Any]] = []
        if out_json.is_file():
            try:
                data = json.loads(out_json.read_text(encoding="utf-8", errors="replace"))
                rows = data if isinstance(data, list) else (data.get("results") or data.get("files") or [])
                for row in rows[:50]:
                    if not isinstance(row, dict):
                        continue
                    names: list[str] = []
                    for op in (row.get("operations") or row.get("queries") or [])[:10]:
                        if isinstance(op, dict):
                            names.append(str(op.get("operationName") or op.get("name") or op.get("type") or "op")[:80])
                        elif isinstance(op, str):
                            names.append(op[:80])
                    ops.append({
                        "file": Path(str(row.get("file") or row.get("url") or row.get("path") or "")).name,
                        "ops": names,
                    })
            except Exception:  # noqa: BLE001
                ops = []
        self.graphql_ops = ops
        self.record_status("stage2_schemafinder", 0, time.monotonic() - t0, f"files_with_ops={len(ops)} (rc={rc})")
        return len(ops)

    def _stage2_osv(self, deadline: float) -> int:
        """Dependency vuln scan — only when a lockfile exists in recovered sources; else instant skip."""
        if not self.enabled("enable_osv"):
            self.record_status("stage2_osv", 0, 0.0, "disabled")
            return 0
        osv_bin = self._pd_binary("osv-scanner")
        if not osv_bin:
            self.record_status("stage2_osv", 0, 0.0, "osv-scanner missing (optional)")
            return 0
        lockfiles: list[Path] = []
        for root in (self.target_dir / "sourcemaps_unpacked", self.chunks_dir):
            if root.is_dir():
                for name in ("package-lock.json", "yarn.lock", "pnpm-lock.yaml"):
                    lockfiles.extend(sorted(root.rglob(name))[:2])
            if len(lockfiles) >= 3:
                break
        if not lockfiles:
            self.record_status("stage2_osv", 0, 0.0, "no lockfiles in recovered sources, skipped")
            return 0
        t0 = time.monotonic()
        findings: list[dict[str, Any]] = []
        for lf in lockfiles[:3]:
            if time.monotonic() >= deadline or self.timer.stopped():
                break
            rc, out_text = hu.run_cmd(
                [osv_bin, "scan", "source", "--lockfile", str(lf), "--format", "json"],
                self.logs_dir / "osv.log",
                timeout=self.timer.cap(self.settings.get("osv_timeout", 60), deadline),
                stop_event=self.timer.stop_event,
                read_stdout=True,
                max_rss_mb=1500,
            )
            try:
                obj = json.loads(out_text or "")
            except Exception:  # noqa: BLE001
                continue
            for res in (obj.get("results") or [])[:10]:
                if not isinstance(res, dict):
                    continue
                for pkg in (res.get("packages") or [])[:20]:
                    if not isinstance(pkg, dict):
                        continue
                    for vuln in (pkg.get("vulnerabilities") or [])[:5]:
                        if isinstance(vuln, dict):
                            findings.append({
                                "package": str((pkg.get("package") or {}).get("name") or "")[:80],
                                "id": str(vuln.get("id") or "")[:40],
                                "lockfile": lf.name,
                            })
                    if len(findings) >= 50:
                        break
                if len(findings) >= 50:
                    break
        self.osv_findings = findings
        self.record_status("stage2_osv", 0, time.monotonic() - t0, f"findings={len(findings)} lockfiles={len(lockfiles[:3])}")
        return len(findings)

    def _stage2_jsluice(self, deadline: float) -> int:
        """Structured JS extraction (jsluice urls) over downloaded chunks; merges into findings + pools."""
        if not self.enabled("enable_jsluice"):
            self.record_status("stage2_jsluice", 0, 0.0, "disabled")
            return 0
        jl_bin = self._pd_binary("jsluice")
        if not jl_bin:
            self.record_status("stage2_jsluice", 0, 0.0, "jsluice missing (optional)")
            return 0
        t0 = time.monotonic()
        hits: list[dict[str, Any]] = []
        rc = 0
        out = ""
        for cmd in ([jl_bin, "urls", "-d", str(self.chunks_dir)], [jl_bin, "urls", str(self.chunks_dir)], [jl_bin, "-d", str(self.chunks_dir)]):
            rc, out = hu.run_cmd(cmd, self.logs_dir / "jsluice.log",
                                 timeout=self.timer.cap(self.settings.get("jsluice_timeout", 60), deadline),
                                 stop_event=self.timer.stop_event, read_stdout=True, max_rss_mb=1500)
            if out and out.strip():
                break
        seen_u: set[str] = set()
        for ln in (out or "").splitlines():
            s = ln.strip()
            if not s:
                continue
            url = ""
            if s.startswith("{"):
                try:
                    obj = json.loads(s)
                    url = str(obj.get("url") or obj.get("path") or "")
                except Exception:  # noqa: BLE001
                    url = ""
            if not url:
                m = re.search(r"https?://[^\s\"']+", s)
                url = m.group(0) if m else (s if s.startswith("/") else "")
            if not url or url in seen_u:
                continue
            seen_u.add(url)
            hits.append({"url": url[:250]})
            norm = hu.normalize_url(url, self.base_url)
            if norm and not hu.is_noise_url(norm) and hu.is_first_party(norm, self.exact_host, self.scope_apex):
                if self._hist_classify(norm) in ("javascript", "sourcemap"):
                    self._add_chunk_url(norm)
                else:
                    with self._lock:
                        self.data_urls.add(norm)
            if len(hits) >= 300:
                break
        self.jsuice_findings = hits
        self.record_status("stage2_jsluice", 0, time.monotonic() - t0, f"hits={len(hits)} (rc={rc})")
        return len(hits)

    def _stage2_linkfinder(self, deadline: float) -> int:
        """Regex endpoint extraction (LinkFinder-equivalent, in-pipeline) on largest chunks.

        Original linkfinder repo is gone (404) — equivalent patterns run natively here:
        absolute URLs + quoted API-ish paths. Hits join pools for stage3 live verification.
        """
        if not self.enabled("enable_linkfinder"):
            self.record_status("stage2_linkfinder", 0, 0.0, "disabled")
            return 0
        t0 = time.monotonic()
        url_re = re.compile(r"https?://[A-Za-z0-9\-._~%]+(?::\d+)?[^\s\"'<>)\]]*")
        path_re = re.compile(r"""["']((?:/api|/v\d+|/graphql|/auth|/admin|/internal|/billing|/config|/models?|/pricing|/features?|/rest|/backend)[^"'\s]*)["']""")
        try:
            files = sorted(self.chunks_dir.glob("*.js"), key=lambda p: p.stat().st_size if p.is_file() else 0, reverse=True)[:15]
        except OSError:
            files = []
        found: list[str] = []
        seen_u: set[str] = set()
        for f in files:
            if time.monotonic() >= deadline or self.timer.stopped():
                break
            try:
                text = f.read_text(encoding="utf-8", errors="replace")[:2097152]
            except OSError:
                continue
            cands = url_re.findall(text) + path_re.findall(text)
            for u in cands:
                u = u.strip()
                if not u or u in seen_u:
                    continue
                seen_u.add(u)
                found.append(u)
                norm = hu.normalize_url(u, self.base_url)
                if norm and not hu.is_noise_url(norm) and hu.is_first_party(norm, self.exact_host, self.scope_apex):
                    if self._hist_classify(norm) in ("javascript", "sourcemap"):
                        self._add_chunk_url(norm)
                    else:
                        with self._lock:
                            self.data_urls.add(norm)
                if len(found) >= 300:
                    break
            if len(found) >= 300:
                break
        self.linkfinder_urls = found[:300]
        self.record_status("stage2_linkfinder", 0, time.monotonic() - t0, f"urls={len(found)} files={len(files)} (in-pipeline regex)")
        return len(found)

    def _stage3_nuclei(self, deadline: float) -> None:
        """Custom HTTP-only templates (openapi/json-config) over live origins. No fuzz/headless/JS-protocol."""
        if not self.enabled("enable_nuclei"):
            self.record_status("stage3_nuclei", 0, 0.0, "disabled")
            return
        nuclei_bin = self._pd_binary("nuclei")
        if not nuclei_bin:
            self.record_status("stage3_nuclei", 0, 0.0, "nuclei missing (optional)")
            return
        templates_dir = SCRIPTS_DIR.parent / "config" / "nuclei_custom"
        if not templates_dir.is_dir():
            self.record_status("stage3_nuclei", 0, 0.0, "custom templates missing (optional)")
            return
        t0 = time.monotonic()
        origins: list[str] = []
        seen_o: set[str] = set()
        for u in [self.origin] + [str(r.get("url") or "") for r in self.httpx_live]:
            try:
                p = urlparse(u)
            except Exception:  # noqa: BLE001
                continue
            if p.scheme in ("http", "https") and p.netloc:
                o = f"{p.scheme}://{p.netloc}"
                if o not in seen_o and hu.is_first_party(o, self.exact_host, self.scope_apex):
                    seen_o.add(o)
                    origins.append(o)
        max_t = max(1, int(self.settings.get("nuclei_max_targets", 60)))
        origins = origins[:max_t]
        if not origins:
            self.record_status("stage3_nuclei", 0, 0.0, "no live origins")
            return
        list_file = self.target_dir / "nuclei_targets.txt"
        list_file.write_text("\n".join(origins) + "\n", encoding="utf-8")
        out_jsonl = self.target_dir / "nuclei.jsonl"
        rc, _ = hu.run_cmd(
            [nuclei_bin, "-l", str(list_file), "-t", str(templates_dir),
             "-rl", "3", "-c", "5", "-bs", "5", "-timeout", "5", "-retries", "0",
             "-duc", "-jsonl", "-omit-raw", "-silent", "-o", str(out_jsonl)],
            self.logs_dir / "nuclei.log",
            timeout=self.timer.cap(self.settings.get("nuclei_timeout", 120), deadline),
            stop_event=self.timer.stop_event,
            read_stdout=False,
            max_rss_mb=1500,
        )
        findings: list[dict[str, Any]] = []
        for row in hu.read_jsonl(out_jsonl):
            findings.append({
                "template": str(row.get("template-id") or row.get("template_id") or "unknown")[:80],
                "url": str(row.get("matched-at") or row.get("url") or row.get("host") or "")[:300],
            })
            if len(findings) >= 100:
                break
        self.nuclei_findings = findings
        if rc == 124:
            self.record_status("stage3_nuclei", 0, time.monotonic() - t0, f"degraded(rc=124 timeout): targets={len(origins)} findings={len(findings)}")
        else:
            self.record_status("stage3_nuclei", 0, time.monotonic() - t0, f"targets={len(origins)} findings={len(findings)} (rc={rc})")

    def _run_ast_extract(self, deadline: float) -> dict[str, Any]:
        ast_out = self.target_dir / "ast_findings.json"
        ast_script = SCRIPTS_DIR / "ast_extract.mjs"
        if not hu.which("node") or not ast_script.is_file():
            self.record_status("stage2_ast", 1, 0.0, "node or ast_extract.mjs missing")
            return {}
        t0 = time.monotonic()
        max_bytes = str(self.settings.get("ast_max_file_bytes", 4194304))
        rc, _ = hu.run_cmd(
            ["node", str(ast_script), str(self.chunks_dir), str(ast_out), "--max-bytes", max_bytes],
            self.logs_dir / "ast_extract.log",
            timeout=self.timer.cap(60, deadline),
            stop_event=self.timer.stop_event,
            read_stdout=False,
            max_rss_mb=1800,
        )
        data: dict[str, Any] = {}
        if ast_out.is_file():
            try:
                data = json.loads(ast_out.read_text(encoding="utf-8", errors="replace"))
            except json.JSONDecodeError:
                data = {}
        if rc == 2:
            # exit 2 from ast_extract.mjs = acorn missing (degraded; BFS regex follow still ran)
            self.record_status(
                "stage2_ast", 0, time.monotonic() - t0,
                f"degraded(rc=2 acorn missing): parsed={data.get('files_parsed', 0)}",
            )
        else:
            self.record_status(
                "stage2_ast",
                rc,
                time.monotonic() - t0,
                f"parsed={data.get('files_parsed', 0)} routes={len(data.get('routes', []))} sdks={len(data.get('flag_sdks', []))} maps={len(data.get('structural_maps', []))}",
            )
        return data

    def _stage2_chunks_and_ast(self, deadline: float) -> tuple[dict[str, Any], list[str]]:
        t0 = time.monotonic()
        max_chunks = int(self.settings.get("max_chunks", 1500))
        seen_hashes: dict[str, Path] = {}
        # Pre-seed with inline <script> chunks saved in Stage 1 so downloads dedupe against them
        for p in sorted(self.chunks_dir.glob("inline_*.js")):
            try:
                seen_hashes[hu.sha256_bytes(p.read_bytes())] = p
            except OSError:
                pass
        downloaded: set[str] = set()

        # BFS chunk graph: download -> extract URLs inside -> follow them -> repeat (deep dig)
        hops = max(1, min(6, int(self.settings.get("chunk_bfs_hops", 4))))
        ast_data: dict[str, Any] = {}
        seen_chunk_files: set[Path] = set()
        for hop in range(hops + 1):
            if self.timer.stopped() or time.monotonic() >= deadline:
                break
            pending = [u for u in sorted(self.chunk_urls) if u not in downloaded][:max(0, max_chunks - len(downloaded))]
            added = self._download_chunks_batch(pending, seen_hashes, downloaded, deadline, parent=f"hop{hop}", hop=hop) if pending else 0

            # Follow data URLs discovered so far (json/txt/csv manifests, APIs data files)
            data_pending = [u for u in sorted(self.data_urls) if u not in downloaded][:150]
            follow_texts: list[str] = []
            if data_pending and hop < hops:
                fetched = self._fetch_followup_urls(data_pending, deadline, hop)
                downloaded.update(data_pending)
                follow_texts.extend(fetched.values())

            # AST on the current chunk set to discover lazy chunk_refs / routes / data_urls
            new_files = [p for p in sorted(self.chunks_dir.glob("*.js")) if p not in seen_chunk_files]
            if added > 0 or new_files:
                ast_data = self._run_ast_extract(deadline)
                seen_chunk_files = set(self.chunks_dir.glob("*.js"))
            for ref in ast_data.get("chunk_refs") or []:
                self._add_chunk_url(str(ref))
            for du in ast_data.get("data_urls") or []:
                norm = hu.normalize_url(str(du), self.base_url)
                if norm and not hu.is_noise_url(norm):
                    self.data_urls.add(norm)
            for tpl in ast_data.get("template_urls") or []:
                if "${" in str(tpl):
                    continue
                norm = hu.normalize_url(str(tpl), self.base_url)
                if norm and not hu.is_noise_url(norm):
                    self.data_urls.add(norm)

            # Regex follow-expansion over newly downloaded chunk texts + fetched data texts
            fresh_texts: list[str] = []
            for p in new_files:
                try:
                    fresh_texts.append(p.read_text(encoding="utf-8", errors="replace"))
                except OSError:
                    pass
            fresh_texts.extend(follow_texts)
            new_chunks, new_data = self._follow_urls_from_texts(fresh_texts)
            for u in new_chunks:
                self._add_chunk_url(u)
            self.data_urls.update(new_data)

            next_pending = [u for u in self.chunk_urls if u not in downloaded]
            next_data = [u for u in self.data_urls if u not in downloaded]
            if hop >= hops or (not next_pending and not next_data):
                break

        for r in ast_data.get("routes") or []:
            self._add_route(str(r))
        for du in ast_data.get("data_urls") or []:
            norm = hu.normalize_url(str(du), self.base_url)
            if norm and not hu.is_noise_url(norm):
                self.data_urls.add(norm)
        for tpl in ast_data.get("template_urls") or []:
            if "${" in str(tpl):
                continue
            norm = hu.normalize_url(str(tpl), self.base_url)
            if norm and not hu.is_noise_url(norm):
                self.data_urls.add(norm)

        # Check public .js.map availability
        public_maps: list[str] = []
        if self.enabled("enable_sourcemaps") and not self.timer.stopped():
            map_candidates: list[str] = []
            for sm in ast_data.get("sourcemap_urls") or []:
                norm = hu.normalize_url(str(sm), self.base_url)
                if norm:
                    map_candidates.append(norm)
            for cu in sorted(downloaded)[:120]:
                if cu.endswith(".js"):
                    map_candidates.append(cu + ".map")
            map_candidates = sorted(set(map_candidates))[:100]
            for mu in map_candidates:
                if time.monotonic() >= deadline or self.timer.stopped():
                    break
                sc, _h, body = self._http_req(mu, timeout=4)
                is_real_map = False
                if sc == 200 and body:
                    try:
                        _mo = json.loads(body.decode("utf-8", "replace"))
                        is_real_map = isinstance(_mo, dict) and "sources" in _mo and "mappings" in _mo
                    except Exception:  # noqa: BLE001
                        is_real_map = b'"mappings"' in body[:8192]
                if is_real_map:
                    public_maps.append(mu)

        # Unpack original sources + deobfuscate top chunks, then re-run AST on the enriched set
        unpacked_added = self._stage2_unpack_sourcemaps(public_maps, deadline)
        webcrack_added = self._stage2_webcrack(deadline)
        if (unpacked_added or webcrack_added) and not self.timer.stopped() and time.monotonic() < deadline:
            ast_data = self._run_ast_extract(deadline)
            for r in ast_data.get("routes") or []:
                self._add_route(str(r))
            for du in ast_data.get("data_urls") or []:
                norm = hu.normalize_url(str(du), self.base_url)
                if norm and not hu.is_noise_url(norm):
                    self.data_urls.add(norm)
        self._stage2_trufflehog(deadline)
        self._stage2_gitleaks(deadline)
        self._stage2_retire(deadline)
        self._stage2_schemafinder(deadline)
        self._stage2_osv(deadline)
        self._stage2_jsluice(deadline)
        self._stage2_linkfinder(deadline)

        self.record_status("stage2_chunks", 0, time.monotonic() - t0, f"downloaded={len(seen_hashes)} public_maps={len(public_maps)}")
        return ast_data, public_maps

    # ------------------------------------------------------------------
    # STAGE 3: Active Smart Prober ("The Leak Unlocker")
    # ------------------------------------------------------------------
    def _detect_soft_404(self) -> None:
        sigs: list[dict[str, Any]] = []
        for probe_path in ("/__hunt_404_probe_9f1a7c", "/assets/__hunt_404_probe_9f1a7c"):
            if self.timer.stopped():
                break
            code, hdrs, body = self._http_req(self.origin + probe_path, timeout=5)
            if code in hu.STATUS_WIN and body:
                text = body.decode("utf-8", "replace")
                m = re.search(r"<title[^>]*>(.*?)</title>", text, re.I | re.S)
                title = m.group(1).strip()[:80] if m else ""
                ctype = str(hdrs.get("Content-Type") or hdrs.get("content-type") or "").lower()
                sigs.append({"status_code": code, "length": len(body), "title": title, "content_type": ctype})
        self.soft_404_sigs = sigs

    def _is_soft_404(self, url: str, code: int, body: bytes, ctype: str) -> bool:
        if not self.soft_404_sigs or code not in hu.STATUS_WIN:
            return False
        if (urlparse(url).path or "/") in ("", "/"):
            return False
        if "json" in ctype:
            return False
        m = re.search(r"<title[^>]*>(.*?)</title>", body.decode("utf-8", "replace"), re.I | re.S)
        r_title = m.group(1).strip()[:80] if m else ""
        for sig in self.soft_404_sigs:
            tol = max(256, int(sig["length"] * 0.03))
            if abs(len(body) - sig["length"]) <= tol and (not sig["title"] or r_title == sig["title"]):
                return True
        return False

    def _ferox_wordlist(self) -> list[str]:
        words: list[str] = list(FEROX_SEED_WORDS)
        seen_words = set(words)
        seg_counts: collections.Counter[str] = collections.Counter()
        for u in list(self.discovered_routes) + list(self.data_urls):
            try:
                segs = [s.lower() for s in urlparse(u).path.split("/") if s and len(s) >= 3 and re.fullmatch(r"[a-z0-9][a-z0-9._-]*", s.lower())]
            except Exception:  # noqa: BLE001
                continue
            for seg in segs:
                seg_counts[seg] += 1
        for seg, _n in seg_counts.most_common(250):
            if seg not in seen_words:
                seen_words.add(seg)
                words.append(seg)
        return words[:400]

    def _stage3_feroxbuster(self, deadline: float) -> None:
        """Targeted recursive content discovery on live API roots (optional, hard-capped).

        Finds unlinked paths crawlers cannot see. Targets are capped (origin + discovered
        API hosts), depth 2, threads from settings, per-target time-limit inside ferox
        plus run_cmd timeout backstop. 200 hits are added as routes + findings.
        """
        if not self.enabled("enable_feroxbuster"):
            self.record_status("stage3_feroxbuster", 0, 0.0, "disabled")
            return
        ferox_bin = self._pd_binary("feroxbuster")
        if not ferox_bin:
            self.record_status("stage3_feroxbuster", 0, 0.0, "feroxbuster missing (optional)")
            return
        t0 = time.monotonic()
        # Targets: origin first, then discovered /api hosts (first-party only)
        targets: list[str] = [self.origin]
        api_hosts: list[str] = []
        for u in sorted(self.discovered_routes):
            try:
                p = urlparse(u)
            except Exception:  # noqa: BLE001
                continue
            if p.path.startswith("/api") and p.netloc and p.netloc.lower() not in api_hosts:
                if hu.is_first_party(u, self.exact_host, self.scope_apex):
                    api_hosts.append(p.netloc.lower())
        for h in api_hosts[:3]:
            o = f"https://{h}"
            if o not in targets:
                targets.append(o)
        words = self._ferox_wordlist()
        word_file = self.target_dir / "ferox_words.txt"
        word_file.write_text("\n".join(words) + "\n", encoding="utf-8")
        depth = max(1, min(3, int(self.settings.get("ferox_depth", 2))))
        threads = max(5, min(100, int(self.settings.get("ferox_threads", 50))))
        total_found = 0
        degraded = False
        for idx, target in enumerate(targets[:4]):
            remaining = deadline - time.monotonic()
            if remaining < 25 or self.timer.stopped():
                break
            per_target = int(max(15, min(int(self.settings.get("ferox_timeout", 120)), remaining - 10)))
            rc, out_text = hu.run_cmd(
                [
                    ferox_bin, "-u", target, "-w", str(word_file),
                    "--depth", str(depth), "--threads", str(threads),
                    "--auto-bail", "--scan-limit", "10",
                    "--time-limit", f"{max(10, per_target - 10)}s",
                    "--json", "--silent",
                ],
                self.logs_dir / "feroxbuster.log",
                timeout=self.timer.cap(per_target + 10, deadline),
                stop_event=self.timer.stop_event,
                read_stdout=True,
                max_rss_mb=1800,
            )
            if rc == 124:
                degraded = True
            for line in (out_text or "").splitlines():
                s = line.strip()
                if not s.startswith("{"):
                    continue
                try:
                    obj = json.loads(s)
                except Exception:  # noqa: BLE001
                    continue
                u = str(obj.get("url") or "")
                try:
                    sc = int(obj.get("status") or 0)
                except Exception:  # noqa: BLE001
                    sc = 0
                if u and sc in hu.STATUS_WIN:
                    self.ferox_findings.append({"url": u, "status": sc, "target": target})
                    total_found += 1
                    self._add_route(u)
            if idx == 0 and rc == 2:
                # Flag incompatibility on this build: record degraded and stop (no retry storm)
                degraded = True
                break
        if degraded:
            self.record_status("stage3_feroxbuster", 0, time.monotonic() - t0, f"degraded(rc=124/2): targets={len(targets)} found200={total_found}")
        else:
            self.record_status("stage3_feroxbuster", 0, time.monotonic() - t0, f"targets={len(targets)} found200={total_found}")

    def _stage3_httpx(self, deadline: float) -> None:
        """Bulk live-status pass over discovered URLs (optional; own prober still fetches bodies).

        Resolution matters: GitHub runners ship a Python `httpx` CLI that shadows PATH and
        rejects PD flags (`-l` -> exit 2 on every host in v4 runs). Prefer the pinned
        ProjectDiscovery binary in $TOOLS_BIN / ~/tools/bin and validate it before use.
        """
        if not self.enabled("enable_httpx"):
            self.record_status("stage3_httpx", 0, 0.0, "disabled")
            return
        bin_path = self._pd_binary("httpx")
        if not bin_path:
            self.record_status("stage3_httpx", 0, 0.0, "httpx missing (optional)")
            return
        # Validate ProjectDiscovery httpx (banner/version mentions ProjectDiscovery); else degrade-skip.
        try:
            _vrc, _vout = hu.run_cmd(
                [bin_path, "-version"], self.logs_dir / "httpx.log",
                timeout=6, stop_event=self.timer.stop_event, read_stdout=True, max_rss_mb=256,
            )
            vout = (_vout or "").lower()
            try:
                vout += " " + (self.logs_dir / "httpx.log").read_text(encoding="utf-8", errors="replace").lower()
            except OSError:
                pass
        except Exception:  # noqa: BLE001
            vout = ""
        if "projectdiscovery" not in vout and "current version" not in vout:
            self.record_status("stage3_httpx", 0, 0.0, f"degraded: non-PD httpx shadow at {bin_path}, skipped (optional)")
            return
        t0 = time.monotonic()
        candidates = [
            u for u in sorted(set(self.discovered_routes) | set(self.data_urls))
            if not hu.is_noise_url(u) and hu.is_first_party(u, self.exact_host, self.scope_apex)
        ][:800]
        if not candidates:
            self.record_status("stage3_httpx", 0, 0.0, "no candidates")
            return
        list_file = self.target_dir / "httpx_candidates.txt"
        list_file.write_text("\n".join(candidates) + "\n", encoding="utf-8")
        out_jsonl = self.target_dir / "httpx.jsonl"
        rc, _ = hu.run_cmd(
            [
                bin_path, "-list", str(list_file), "-silent", "-nc", "-status-code", "-content-length",
                "-json", "-o", str(out_jsonl), "-timeout", "5", "-threads", "25", "-retries", "0",
            ],
            self.logs_dir / "httpx.log",
            timeout=self.timer.cap(self.settings.get("httpx_timeout", 60), deadline),
            stop_event=self.timer.stop_event,
            read_stdout=False,
            max_rss_mb=1500,
        )
        live: list[dict[str, Any]] = []
        for row in hu.read_jsonl(out_jsonl):
            try:
                sc = int(row.get("status_code") or 0)
            except Exception:  # noqa: BLE001
                sc = 0
            if sc in hu.STATUS_WIN and row.get("url"):
                live.append({"url": str(row["url"]), "status_code": sc, "content_length": row.get("content_length")})
        self.httpx_live = live
        if rc == 124:
            self.record_status("stage3_httpx", 0, time.monotonic() - t0, f"degraded(rc=124 timeout): candidates={len(candidates)} live200={len(live)}")
        elif rc == 2:
            self.record_status("stage3_httpx", 0, time.monotonic() - t0, f"degraded(rc=2 flag error): candidates={len(candidates)} live200={len(live)}")
        else:
            self.record_status("stage3_httpx", rc, time.monotonic() - t0, f"candidates={len(candidates)} live200={len(live)}")

    def _custom_proxy_endpoints(self, ast_data: dict[str, Any]) -> tuple[list[str], list[str]]:
        """First-party PostHog/StatSig proxy endpoints from AST proxy_hosts + CDP/JS routes."""
        posthog_eps: list[str] = []
        statsig_eps: list[str] = []

        def add(lst: list[str], u: str) -> None:
            u = u.strip()
            if u and u not in lst and len(lst) < 10:
                lst.append(u)

        for ph in ast_data.get("proxy_hosts") or []:
            host = str(ph.get("host") or "").strip().lower()
            raw_url = str(ph.get("url") or "").strip()
            hint = str(ph.get("provider_hint") or "").lower()
            if hint == "posthog":
                add(posthog_eps, raw_url if "/decide" in raw_url else f"https://{host}/decide?v=3")
            elif hint == "statsig":
                add(statsig_eps, raw_url if "/initialize" in raw_url else f"https://{host}/v1/initialize")
            elif hint == "experimentation" and host:
                add(posthog_eps, f"https://{host}/decide?v=3")
                add(statsig_eps, f"https://{host}/v1/initialize")

        for u in [str(x.get("url") or "") for x in self.cdp_json_hits] + sorted(self.discovered_routes):
            low = u.lower()
            if "/decide" in low:
                add(posthog_eps, u)
            if "/v1/initialize" in low:
                add(statsig_eps, u)
        return posthog_eps, statsig_eps

    def _stage3_replay_flag_sdks(self, ast_data: dict[str, Any], deadline: float) -> list[dict[str, Any]]:
        if not self.enabled("enable_flag_replay") or self.timer.stopped():
            return []
        replays: list[dict[str, Any]] = []
        custom_posthog, custom_statsig = self._custom_proxy_endpoints(ast_data)

        for sdk in ast_data.get("flag_sdks") or []:
            if time.monotonic() >= deadline or self.timer.stopped():
                break
            prov = sdk.get("provider")
            key = sdk.get("key")
            if not key:
                continue
            if prov == "posthog":
                eps: list[str] = []
                for ep in list(custom_posthog) + ["https://us.i.posthog.com/decide?v=3", "https://app.posthog.com/decide?v=3"]:
                    if ep not in eps:
                        eps.append(ep)
                for ep in eps[:10]:
                    if time.monotonic() >= deadline or self.timer.stopped():
                        break
                    sc, _h, body = self._http_req(
                        ep,
                        method="POST",
                        timeout=6,
                        json_body={"api_key": key, "distinct_id": "web-hunt-anon"},
                    )
                    if sc == 200 and body:
                        try:
                            parsed = json.loads(body.decode("utf-8", "replace"))
                            if isinstance(parsed, dict) and ("featureFlags" in parsed or "featureFlagPayloads" in parsed):
                                replays.append({"provider": "posthog", "endpoint": ep, "key": hu.redact_secret(key), "data": parsed})
                                break
                        except json.JSONDecodeError:
                            pass
            elif prov == "statsig":
                eps2: list[str] = []
                for ep in list(custom_statsig) + ["https://api.statsig.com/v1/initialize"]:
                    if ep not in eps2:
                        eps2.append(ep)
                for ep in eps2[:10]:
                    if time.monotonic() >= deadline or self.timer.stopped():
                        break
                    sc, _h, body = self._http_req(
                        ep,
                        method="POST",
                        timeout=6,
                        headers={"statsig-api-key": key},
                        json_body={"statsigMetadata": {"sdkType": "js-client"}, "user": {"userID": "web-hunt-anon"}},
                    )
                    if sc == 200 and body:
                        try:
                            parsed = json.loads(body.decode("utf-8", "replace"))
                            if isinstance(parsed, dict) and ("feature_gates" in parsed or "dynamic_configs" in parsed):
                                replays.append({"provider": "statsig", "endpoint": ep, "key": hu.redact_secret(key), "data": parsed})
                                break
                        except json.JSONDecodeError:
                            pass

        # Fetch staging / testing / dev endpoints from env_maps
        for em in (ast_data.get("env_maps") or [])[:15]:
            if time.monotonic() >= deadline or self.timer.stopped():
                break
            mp = em.get("map") or {}
            for env_name in ("staging", "stage", "testing", "test", "dev", "development", "preview", "canary"):
                val = mp.get(env_name)
                if isinstance(val, str) and (val.startswith("http") or val.startswith("/")):
                    u = urljoin(self.base_url, val)
                    sc, hdrs, body = self._http_req(u, timeout=5)
                    ct = str(hdrs.get("Content-Type") or hdrs.get("content-type") or "").lower()
                    if sc == 200 and body and ("json" in ct or body.lstrip()[:1] in (b"{", b"[")):
                        try:
                            parsed = json.loads(body.decode("utf-8", "replace"))
                            replays.append({"provider": f"env_map:{env_name}", "endpoint": u, "data": parsed})
                        except json.JSONDecodeError:
                            pass

        # Resolve hash-valued env_maps against https template literals (v3 bug 3)
        resolved_urls: set[str] = set()
        for r in ast_data.get("resolved_env_urls") or []:
            u = str(r.get("url") or "")
            if u:
                resolved_urls.add(u)
        for u in hu.resolve_env_templates(ast_data.get("env_maps") or [], [str(t) for t in (ast_data.get("template_urls") or [])], self.base_url):
            resolved_urls.add(u)
        for u in sorted(resolved_urls)[:20]:
            if time.monotonic() >= deadline or self.timer.stopped():
                break
            if hu.is_noise_url(u):
                continue
            sc, hdrs, body = self._http_req(u, timeout=5)
            ct = str(hdrs.get("Content-Type") or hdrs.get("content-type") or "").lower()
            if sc == 200 and body and ("json" in ct or body.lstrip()[:1] in (b"{", b"[")):
                try:
                    parsed = json.loads(body.decode("utf-8", "replace"))
                    replays.append({"provider": "env_template", "endpoint": u, "data": parsed})
                except json.JSONDecodeError:
                    pass

        return replays

    def _stage3_probe_swaps_and_routes(self, deadline: float) -> tuple[list[dict[str, Any]], list[dict[str, Any]], list[dict[str, Any]]]:
        live_json_hits: list[dict[str, Any]] = []
        auth_gated_routes: list[dict[str, Any]] = []
        host_swap_hits: list[dict[str, Any]] = []

        # 1. Host swap candidates (dev-, staging-, beta-)
        if self.enabled("enable_host_swaps"):
            swap_hosts: set[str] = set()
            base_hosts = {self.exact_host}
            for u in list(self.discovered_routes)[:200]:
                h = urlparse(u).netloc.split(":")[0].lower()
                if h:
                    base_hosts.add(h)
            for h in base_hosts:
                # Apex-aware swaps: 2-label apex -> dev./staging./beta./dev-api./staging-api./dev-edge.
                for sh in hu.apex_swap_hosts(h):
                    swap_hosts.add(sh)
            for sub in self.live_subdomains:
                if INTERESTING_SUB_RE.search(sub):
                    swap_hosts.add(sub)

            swap_urls = []
            for sh in sorted(swap_hosts)[:60]:
                for p in ("/models", "/api/models", "/rest/models/config/v2", "/config", "/"):
                    swap_urls.append(f"https://{sh}{p}")

            pool = ThreadPoolExecutor(max_workers=20)
            try:
                futs = [pool.submit(lambda u: (u, *self._http_req(u, timeout=4)), u) for u in swap_urls]
                for fut in as_completed(futs, timeout=max(1.0, min(15.0, deadline - time.monotonic()))):
                    if time.monotonic() >= deadline or self.timer.stopped():
                        break
                    u, sc, hdrs, body = fut.result()
                    if sc == 200 and body:
                        ct = str(hdrs.get("Content-Type") or hdrs.get("content-type") or "").lower()
                        if "json" in ct or body.lstrip()[:1] in (b"{", b"["):
                            try:
                                parsed = json.loads(body.decode("utf-8", "replace"))
                                host_swap_hits.append({"url": u, "status_code": 200, "sample": parsed})
                            except json.JSONDecodeError:
                                pass
            except Exception:  # noqa: BLE001
                pass
            finally:
                try:
                    pool.shutdown(wait=False, cancel_futures=True)
                except TypeError:
                    pool.shutdown(wait=False)

        # 2. Static GET routes & data_urls without auth
        max_probe = int(self.settings.get("max_probe_routes", 800))
        probe_list = sorted(set(self.discovered_routes) | set(self.data_urls))
        probe_list = [u for u in probe_list if not hu.is_noise_url(u)]
        probe_list = hu.prioritize_probe_urls({}, probe_list, max_probe=max_probe)
        cf_403_count = 0
        if probe_list and not self.timer.stopped():
            pool = ThreadPoolExecutor(max_workers=int(self.settings.get("probe_concurrency", 30)))
            try:
                futs = [pool.submit(lambda u: (u, *self._http_req(u, timeout=5)), u) for u in probe_list]
                for fut in as_completed(futs, timeout=max(1.0, deadline - time.monotonic())):
                    if time.monotonic() >= deadline or self.timer.stopped():
                        break
                    u, sc, hdrs, body = fut.result()
                    ct = str(hdrs.get("Content-Type") or hdrs.get("content-type") or "").lower()
                    if sc == 200 and body and not self._is_soft_404(u, sc, body, ct):
                        is_json_like = "json" in ct or body.lstrip()[:1] in (b"{", b"[")
                        is_manifest = any(u.lower().endswith(ext) for ext in (".json", ".yml", ".yaml", ".xml", ".txt"))
                        if (is_json_like or is_manifest) and len(self.manifest) < 2500:
                            self._save_raw(u, sc, body, "stage3_probe", 0, ct)
                        if is_json_like:
                            try:
                                parsed = json.loads(body.decode("utf-8", "replace"))
                                live_json_hits.append({"url": u, "status_code": 200, "bytes": len(body), "sample": parsed})
                            except json.JSONDecodeError:
                                pass
                        elif is_manifest and "html" not in ct:
                            live_json_hits.append({"url": u, "status_code": 200, "bytes": len(body), "preview": body[:1500].decode("utf-8", "replace")})
                    elif sc in (401, 403, 405):
                        entry: dict[str, Any] = {"url": u, "status_code": sc}
                        if sc == 403:
                            is_cf = self.cf_challenged or hu.looks_like_cloudflare_challenge(body, hdrs)
                            entry["_cf"] = bool(is_cf)
                            if is_cf:
                                cf_403_count += 1
                        auth_gated_routes.append(entry)
            except Exception:  # noqa: BLE001
                pass
            finally:
                try:
                    pool.shutdown(wait=False, cancel_futures=True)
                except TypeError:
                    pool.shutdown(wait=False)

        # Zero-slop gate: suppress Cloudflare-challenge 403s (global block != auth-gated routes)
        if cf_403_count >= 3 or self.cf_challenged:
            auth_gated_routes = [r for r in auth_gated_routes if not r.get("_cf")]
        for r in auth_gated_routes:
            r.pop("_cf", None)

        return live_json_hits, auth_gated_routes, host_swap_hits

    # ------------------------------------------------------------------
    # STAGE 4: Inside-Out Ranker (LEAKS.md + leaks.json + agent_context.json + top_chunks/)
    # ------------------------------------------------------------------
    def _select_top_chunks(self, ast_data: dict[str, Any]) -> list[dict[str, Any]]:
        """Copy the highest model/flag/API-density chunks into results/<host>/top_chunks/."""
        count = max(1, int(self.settings.get("top_chunks_count", 20)))
        files = sorted(p for p in self.chunks_dir.iterdir() if p.is_file() and p.suffix.lower() in (".js", ".mjs", ".cjs", ".json"))
        try:
            sig = (len(files), sum(p.stat().st_size for p in files))
        except OSError:
            sig = (len(files), 0)
        if self._top_chunks_cache is not None and self._top_chunks_cache[0] == sig:
            return self._top_chunks_cache[1]

        bonus_files: set[str] = set()
        for sdk in ast_data.get("flag_sdks") or []:
            if sdk.get("file"):
                bonus_files.add(str(sdk["file"]))
        for arr in ast_data.get("peer_arrays") or []:
            if arr.get("file"):
                bonus_files.add(str(arr["file"]))
        for call in ast_data.get("api_calls") or []:
            if call.get("file"):
                bonus_files.add(str(call["file"]))

        scored: list[tuple[int, str, Path, int]] = []
        for p in files:
            try:
                size = p.stat().st_size
                head = p.read_bytes()[:512 * 1024]
            except OSError:
                continue
            score = len(CHUNK_CLUE_RE.findall(head))
            if p.name in bonus_files:
                score += 25
            if score > 0:
                scored.append((score, p.name, p, size))
        scored.sort(key=lambda t: (-t[0], t[1]))
        top = scored[:count]

        top_dir = self.target_dir / "top_chunks"
        top_dir.mkdir(parents=True, exist_ok=True)
        keep = {name for _s, name, _p, _z in top}
        for old in top_dir.iterdir():
            if old.is_file() and old.name not in keep:
                try:
                    old.unlink()
                except OSError:
                    pass
        out: list[dict[str, Any]] = []
        for score, name, src, size in top:
            try:
                shutil.copy2(src, top_dir / name)
            except OSError:
                continue
            out.append({"file": name, "score": score, "bytes": size})
        self._top_chunks_cache = (sig, out)
        return out

    def _write_agent_context(
        self,
        tier1_feeds: list[dict[str, Any]],
        flag_replays: list[dict[str, Any]],
        auth_gated_routes: list[dict[str, Any]],
        ast_data: dict[str, Any],
        top_chunks: list[dict[str, Any]],
    ) -> int:
        """Write <2MB agent_context.json handoff pack; return bytes written."""
        limit = max(100_000, int(self.settings.get("agent_context_max_bytes", 1_900_000)))
        budget = int(limit * 0.65)
        feeds: list[dict[str, Any]] = []
        spent = 0
        for item in tier1_feeds[:100]:
            payload = item.get("sample") if item.get("sample") is not None else item.get("preview")
            entry: dict[str, Any] = {
                "url": item.get("url"),
                "status_code": item.get("status_code", 200),
                "source": item.get("source", "probe"),
                "inside_summary": item.get("inside_summary"),
            }
            if payload is not None:
                blob = json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
                if spent + len(blob) <= budget:
                    entry["payload"] = payload
                    spent += len(blob)
                else:
                    entry["payload_truncated"] = True
                    entry["payload_preview"] = blob[:4000]
            feeds.append(entry)

        chunk_map: dict[str, Any] = {}
        for arr in ast_data.get("peer_arrays") or []:
            f = str(arr.get("file") or "")
            if f:
                chunk_map.setdefault(f, {}).setdefault("peer_arrays", []).append((arr.get("items") or [])[:10])
        for call in ast_data.get("api_calls") or []:
            f = str(call.get("file") or "")
            if f:
                chunk_map.setdefault(f, {}).setdefault("api_calls", []).append(
                    {"method": call.get("method"), "url": call.get("url"), "body_keys": call.get("body_keys") or []}
                )
        for sm in ast_data.get("switch_maps") or []:
            f = str(sm.get("file") or "")
            if f:
                chunk_map.setdefault(f, {})["switch_map"] = sm.get("map") or {}

        ctx: dict[str, Any] = {
            "target": self.base_url,
            "host": self.exact_host,
            "scope_apex": self.scope_apex,
            "generated_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
            "cloudflare_challenged": bool(self.cf_challenged),
            "json_feeds": feeds,
            "feature_flag_replays": [
                {
                    "provider": r.get("provider"),
                    "endpoint": r.get("endpoint"),
                    "key": r.get("key"),
                    "inside_summary": r.get("inside_summary"),
                    "data": r.get("data"),
                }
                for r in flag_replays[:30]
            ],
            "auth_gated_genuine": auth_gated_routes[:150],
            "env_maps": (ast_data.get("env_maps") or [])[:30],
            "template_urls": (ast_data.get("template_urls") or [])[:100],
            "resolved_env_urls": (ast_data.get("resolved_env_urls") or [])[:100],
            "peer_arrays": (ast_data.get("peer_arrays") or [])[:80],
            "api_calls": (ast_data.get("api_calls") or [])[:100],
            "proxy_hosts": (ast_data.get("proxy_hosts") or [])[:80],
            "switch_maps": (ast_data.get("switch_maps") or [])[:50],
            "structural_maps": (ast_data.get("structural_maps") or [])[:50],
            "flag_sdks": (ast_data.get("flag_sdks") or [])[:30],
            "rsc_findings": self.rsc_findings[:100],
            "live_subdomains": self.live_subdomains[:200],
            "top_chunks": top_chunks,
            "chunk_map": chunk_map,
        }
        blob = json.dumps(ctx, ensure_ascii=False, separators=(",", ":"))
        if len(blob.encode("utf-8")) > limit:
            for f in feeds:
                f.pop("payload", None)
            ctx["json_feeds"] = feeds
            blob = json.dumps(ctx, ensure_ascii=False, separators=(",", ":"))
        if len(blob.encode("utf-8")) > limit:
            ctx["feature_flag_replays"] = [
                {k: v for k, v in r.items() if k != "data"} for r in ctx["feature_flag_replays"]
            ]
            blob = json.dumps(ctx, ensure_ascii=False, separators=(",", ":"))
        if len(blob.encode("utf-8")) > limit:
            ctx["peer_arrays"] = (ctx.get("peer_arrays") or [])[:20]
            ctx["api_calls"] = (ctx.get("api_calls") or [])[:30]
            ctx["chunk_map"] = {}
            blob = json.dumps(ctx, ensure_ascii=False, separators=(",", ":"))
        data = (blob + "\n").encode("utf-8")
        (self.target_dir / "agent_context.json").write_bytes(data)
        return len(data)

    def _write_outputs(
        self,
        total_duration: float,
        stage_timings: dict[str, float],
        ast_data: dict[str, Any],
        public_maps: list[str],
        flag_replays: list[dict[str, Any]],
        live_json_hits: list[dict[str, Any]],
        auth_gated_routes: list[dict[str, Any]],
        host_swap_hits: list[dict[str, Any]],
    ) -> None:
        # Provenance graph (chunk -> URL -> chunk edges for agent deep-dives)
        try:
            (self.target_dir / "chunk_manifest.jsonl").write_text(
                "".join(json.dumps(m, ensure_ascii=False) + "\n" for m in self.manifest),
                encoding="utf-8",
            )
        except OSError:
            pass

        # Deduplicate Tier 1 live JSON feeds
        tier1_feeds: list[dict[str, Any]] = []
        seen_t1: set[str] = set()
        for item in self.cdp_json_hits + host_swap_hits + live_json_hits:
            u = str(item.get("url") or "")
            if not u or u in seen_t1 or hu.is_noise_url(u):
                continue
            seen_t1.add(u)
            tier1_feeds.append(item)

        # Inside-out summaries: what is actually inside the 200 JSONs (models/flags/pricing/config)
        for item in tier1_feeds:
            payload = item.get("sample") if item.get("sample") is not None else item.get("preview")
            if isinstance(payload, (dict, list)):
                item["inside_summary"] = hu.summarize_json_payload(payload)
            else:
                item["inside_summary"] = {
                    "top_keys": [], "model_ids": [], "flag_names": [],
                    "pricing_tier_keys": [], "config_fields": [],
                }
        for rep in flag_replays:
            if isinstance(rep.get("data"), (dict, list)):
                rep["inside_summary"] = hu.summarize_json_payload(rep["data"])

        top_chunks = self._select_top_chunks(ast_data)
        agent_bytes = self._write_agent_context(
            tier1_feeds, flag_replays, auth_gated_routes, ast_data, top_chunks
        )

        # all_urls inventory: every discovered URL with provenance (deduped by url+source)
        inv: dict[tuple[str, str], dict[str, Any]] = {}

        def inv_add(u: str, src: str) -> None:
            u = (u or "").strip()
            if not u or not u.startswith("http"):
                return
            key = (u, src)
            if key not in inv:
                inv[key] = {"url": u, "source": src, "type": self._hist_classify(u),
                            "historical": src in ("wayback", "commoncrawl", "commoncrawl_warc", "waymore", "urlfinder", "waybackurls", "urlscan", "otx")}

        for u, srcs in self.historical_seeds.items():
            for s_ in srcs:
                inv_add(u, s_)
        for u in self.katana_urls:
            inv_add(u, "katana")
        for r in self.manifest:
            inv_add(str(r.get("url") or ""), str(r.get("parent") or "chunk"))
        for r in self.httpx_live:
            inv_add(str(r.get("url") or ""), "httpx")
        for r in self.ferox_findings:
            inv_add(str(r.get("url") or ""), "ferox")
        for r in self.jsuice_findings:
            inv_add(str(r.get("url") or ""), "jsluice")
        for u in self.linkfinder_urls:
            inv_add(u if u.startswith("http") else (self.origin + u if u.startswith("/") else u), "linkfinder")
        inv_rows = sorted(inv.values(), key=lambda x: (x["url"], x["source"]))[:60000]
        try:
            with open(self.target_dir / "all_urls.jsonl", "w", encoding="utf-8") as fh:
                for row in inv_rows:
                    fh.write(json.dumps(row, ensure_ascii=False) + "\n")
            uniq_urls = sorted({r["url"] for r in inv_rows})
            (self.target_dir / "all_urls.txt").write_text("\n".join(uniq_urls) + ("\n" if uniq_urls else ""), encoding="utf-8")
            checkpoint = {
                "host": self.exact_host, "generated_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
                "historical_sources": self.historical_source_counts,
                "counts": {"all_urls_rows": len(inv_rows), "unique_urls": len(uniq_urls),
                           "historical_seeds": len(self.historical_seeds), "chunks": len(self.manifest),
                           "katana": len(self.katana_urls), "httpx_live": len(self.httpx_live),
                           "ferox": len(self.ferox_findings)},
            }
            (self.target_dir / "checkpoint.json").write_text(json.dumps(checkpoint, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        except OSError:
            pass

        tier1 = {
            "live_unauthenticated_json_and_manifests": tier1_feeds[:150],
            "feature_flag_sdk_replays": flag_replays[:50],
            "nextjs_rsc_hydration_hits": self.rsc_findings[:100],
        }
        tier2 = {
            "public_sourcemaps": public_maps[:50],
            "structural_ast_maps": (ast_data.get("structural_maps") or [])[:80],
            "switch_route_maps": (ast_data.get("switch_maps") or [])[:50],
            "env_maps": (ast_data.get("env_maps") or [])[:30],
            "flag_sdks_detected": (ast_data.get("flag_sdks") or [])[:30],
            "peer_arrays": (ast_data.get("peer_arrays") or [])[:80],
            "api_calls": (ast_data.get("api_calls") or [])[:100],
            "proxy_hosts": (ast_data.get("proxy_hosts") or [])[:80],
            "template_urls": (ast_data.get("template_urls") or [])[:80],
            "resolved_env_urls": (ast_data.get("resolved_env_urls") or [])[:50],
            "auth_gated_routes": auth_gated_routes[:150],
            "interesting_subdomains": [s for s in self.live_subdomains if INTERESTING_SUB_RE.search(s)][:80],
            "katana_urls": self.katana_urls[:100],
            "sourcemaps_unpacked": self.unpacked_count,
            "webcrack_outputs": self.webcrack_count,
            "trufflehog_findings": self.trufflehog_findings[:50],
            "gitleaks_findings": self.gitleaks_findings[:50],
            "retire_findings": self.retire_findings[:50],
            "graphql_ops": self.graphql_ops[:50],
            "osv_findings": self.osv_findings[:50],
            "nuclei_findings": self.nuclei_findings[:100],
            "httpx_live": self.httpx_live[:100],
            "historical_seeds": len(self.historical_seeds),
            "historical_sources": self.historical_source_counts,
            "all_urls_rows": len(inv_rows),
            "jsluice_findings": self.jsuice_findings[:100],
            "linkfinder_urls": self.linkfinder_urls[:100],
            "ferox_findings": self.ferox_findings[:100],
            "brute_subs_new": self.brute_subs_count,
            "alterx_subs_new": self.alterx_subs_count,
        }

        leaks_payload = {
            "target": self.base_url,
            "host": self.exact_host,
            "generated_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
            "duration_seconds": round(total_duration, 1),
            "summary": {
                "tier1_live_feeds": len(tier1_feeds),
                "tier1_flag_replays": len(flag_replays),
                "tier1_rsc_hits": len(self.rsc_findings),
                "tier2_public_sourcemaps": len(public_maps),
                "tier2_ast_maps": len(tier2["structural_ast_maps"]) + len(tier2["switch_route_maps"]),
                "tier2_auth_gated": len(auth_gated_routes),
                "subdomains": len(self.live_subdomains),
                "chunks_downloaded": len(list(self.chunks_dir.iterdir())),
                "inline_chunks": len(self.inline_files),
                "top_chunks": len(top_chunks),
                "agent_context_bytes": agent_bytes,
                "cloudflare_challenged": bool(self.cf_challenged),
                "katana_urls": len(self.katana_urls),
                "sourcemaps_unpacked": self.unpacked_count,
                "webcrack_outputs": self.webcrack_count,
                "trufflehog_findings": len(self.trufflehog_findings),
                "gitleaks_findings": len(self.gitleaks_findings),
                "retire_findings": len(self.retire_findings),
                "graphql_ops_files": len(self.graphql_ops),
                "osv_findings": len(self.osv_findings),
                "nuclei_findings": len(self.nuclei_findings),
                "httpx_live": len(self.httpx_live),
                "historical_seeds": len(self.historical_seeds),
                "all_urls_rows": len(inv_rows),
                "manifest_entries": len(self.manifest),
                "ferox_findings": len(self.ferox_findings),
                "brute_subs_new": self.brute_subs_count,
                "alterx_subs_new": self.alterx_subs_count,
            },
            "tier1_elite": tier1,
            "tier2_high": tier2,
        }
        (self.target_dir / "leaks.json").write_text(json.dumps(leaks_payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

        # Write LEAKS.md & REPORT.md
        mins, secs = divmod(int(round(total_duration)), 60)
        lines = [
            f"# AI Leak Hunt Report: `{self.exact_host}`",
            "",
            f"- **Target:** {self.base_url}",
            f"- **Duration:** `{mins}:{secs:02d}` ({total_duration:.1f}s)",
            f"- **Chunks Analyzed:** {leaks_payload['summary']['chunks_downloaded']} (`files_parsed={ast_data.get('files_parsed', 0)}`)",
            "",
            "## Stage Timings",
            "",
            "| Stage | Elapsed (s) |",
            "|---|---:|",
        ]
        for st_name, st_sec in stage_timings.items():
            lines.append(f"| {st_name} | {st_sec:.1f} |")

        lines += [
            "",
            "## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays",
            "",
        ]
        if tier1_feeds:
            lines += ["| Status | Source | URL |", "|---:|---|---|"]
            for it in tier1_feeds[:50]:
                lines.append(f"| {it.get('status_code', 200)} | `{it.get('source', 'probe')}` | `{it.get('url', '')}` |")
        else:
            lines.append("_No unauthenticated JSON/manifest feeds captured._")

        if flag_replays:
            lines += ["", "### Feature Flag SDK Replays", ""]
            for rep in flag_replays[:20]:
                lines.append(f"- `{rep.get('provider')}` (`{rep.get('endpoint')}`)")

        if self.rsc_findings:
            lines += ["", "### Next.js RSC Hydration Signals", ""]
            for rsc in self.rsc_findings[:30]:
                lines.append(f"- `{rsc.get('source')}`: `{rsc.get('value')}`")

        # Inside-out: extracted models/flags/pricing/config from every 200 JSON
        lines += ["", "## Inside the 200 JSONs (models / flags / pricing / config)", ""]
        inside_lines: list[str] = []
        for it in tier1_feeds[:30]:
            summ = it.get("inside_summary") or {}
            models = summ.get("model_ids") or []
            flags = summ.get("flag_names") or []
            pricing = summ.get("pricing_tier_keys") or []
            cfg = summ.get("config_fields") or []
            if not (models or flags or pricing or cfg):
                continue
            parts = []
            if models:
                parts.append("models: " + ", ".join(f"`{m}`" for m in models[:15]))
            if flags:
                parts.append("flags: " + ", ".join(f"`{f}`" for f in flags[:15]))
            if pricing:
                parts.append("pricing/tier: " + ", ".join(f"`{p}`" for p in pricing[:10]))
            if cfg:
                parts.append("config: " + ", ".join(cfg[:10]))
            inside_lines.append(f"- `{it.get('url', '')}` — " + "; ".join(parts))
        for rep in flag_replays[:20]:
            summ = rep.get("inside_summary") or {}
            flags = summ.get("flag_names") or []
            models = summ.get("model_ids") or []
            if flags or models:
                parts = []
                if flags:
                    parts.append("flags: " + ", ".join(f"`{f}`" for f in flags[:15]))
                if models:
                    parts.append("models: " + ", ".join(f"`{m}`" for m in models[:15]))
                inside_lines.append(f"- `{rep.get('provider')}` via `{rep.get('endpoint')}` — " + "; ".join(parts))
        if inside_lines:
            lines += inside_lines
        else:
            lines.append("_No model/flag/pricing keys extracted from captured JSONs._")
        lines += [
            "",
            f"- **Agent handoff:** `agent_context.json` ({agent_bytes} bytes) + `top_chunks/` ({len(top_chunks)} chunks)",
            "",
        ]

        lines += ["## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes", ""]
        if public_maps:
            lines += ["### Public Sourcemaps (`.js.map`)", ""]
            for pm in public_maps[:20]:
                lines.append(f"- `{pm}`")

        deep_lines: list[str] = []
        if self.katana_urls:
            deep_lines.append(f"- Katana crawl candidates: `{len(self.katana_urls)}` URLs (`katana_urls.txt`)")
        if self.unpacked_count:
            deep_lines.append(f"- Sourcemap-unpacked original sources: `{self.unpacked_count}` files (`sourcemaps_unpacked/`, copied into chunks for AST)")
        if self.webcrack_count:
            deep_lines.append(f"- webcrack unpacked/deobfuscated outputs: `{self.webcrack_count}` files (in chunks as `wc_*.js`)")
        if self.trufflehog_findings:
            detectors = ", ".join(sorted({str(f.get('detector')) for f in self.trufflehog_findings}))
            deep_lines.append(f"- TruffleHog offline scan ({len(self.trufflehog_findings)} findings, redacted; detectors: {detectors})")
        if self.gitleaks_findings:
            grules = ", ".join(sorted({str(f.get('rule')) for f in self.gitleaks_findings}))
            deep_lines.append(f"- Gitleaks offline scan ({len(self.gitleaks_findings)} findings, redacted; rules: {grules})")
        if self.retire_findings:
            deep_lines.append(f"- Retire.js vulnerable JS libraries: `{len(self.retire_findings)}` hits (`retire.json`)")
        if self.graphql_ops:
            deep_lines.append(f"- SchemaFinder GraphQL operations in JS: `{len(self.graphql_ops)}` files (`graphql_ops.json`)")
        if self.osv_findings:
            deep_lines.append(f"- OSV-Scanner dependency advisories in recovered sources: `{len(self.osv_findings)}`")
        if self.nuclei_findings:
            deep_lines.append(f"- Nuclei custom-template exposure hits: `{len(self.nuclei_findings)}` (`nuclei.jsonl` — leads to verify, not leaks by themselves)")
        if self.httpx_live:
            deep_lines.append(f"- httpx live-200 verified: `{len(self.httpx_live)}` URLs (`httpx.jsonl`)")
        if self.ferox_findings:
            deep_lines.append(f"- Feroxbuster unlinked-path hits (200): `{len(self.ferox_findings)}` (`ferox_words.txt` mined+curated)")
        if self.historical_seeds:
            deep_lines.append(f"- Historical seeds (Wayback/CommonCrawl/waymore/urlfinder/sitemap): `{len(self.historical_seeds)}` URLs ({self.historical_source_counts}) — live-verified downstream before any claim")
        if inv_rows:
            deep_lines.append(f"- URL inventory: `{len(inv_rows)}` provenance rows (`all_urls.jsonl` + `all_urls.txt`, deduped)")
        if self.jsuice_findings:
            deep_lines.append(f"- jsluice structured JS hits: `{len(self.jsuice_findings)}`")
        if self.linkfinder_urls:
            deep_lines.append(f"- Linkfinder endpoint hits: `{len(self.linkfinder_urls)}`")
        if self.brute_subs_count or self.alterx_subs_count:
            deep_lines.append(f"- Subdomain brute/alterx new: brute=`{self.brute_subs_count}` alterx=`{self.alterx_subs_count}` (dnsx-resolved pool in `subdomains_all.txt`)")
        if self.manifest:
            deep_lines.append(f"- Provenance/raw graph: `{len(self.manifest)}` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)")
        if deep_lines:
            lines += ["", "### Deep-Dig Tool Outputs", ""] + deep_lines

        if tier2["structural_ast_maps"]:
            lines += ["", "### Structural AST Model/Codename Maps", ""]
            for sm in tier2["structural_ast_maps"][:25]:
                keys = ", ".join(list((sm.get("data") or {}).keys())[:6])
                lines.append(f"- `{sm.get('kind')}` in `{sm.get('file')}` (`{keys}`)")

        if self.cf_challenged:
            lines += [
                "",
                "_Cloudflare challenge detected on this host — global `403` responses suppressed "
                "as auth-gated routes; genuine `401`/`405` routes retained below._",
            ]

        if auth_gated_routes:
            lines += ["", "### Auth-Gated Internal Routes (`401`/`403`/`405`)", "", "| Status | URL |", "|---:|---|"]
            for ar in auth_gated_routes[:40]:
                lines.append(f"| {ar.get('status_code')} | `{ar.get('url')}` |")

        lines += ["", "## Tool Status", "", "| Stage/Tool | Exit | Duration (s) | Detail |", "|---|---:|---:|---|"]
        for ts in self.tool_statuses:
            lines.append(f"| `{ts.get('tool')}` | {ts.get('exit_code')} | {ts.get('duration_s', 0.0):.1f} | {ts.get('detail', '')} |")
        lines.append("")

        report_md = "\n".join(lines)
        (self.target_dir / "LEAKS.md").write_text(report_md, encoding="utf-8")
        (self.target_dir / "REPORT.md").write_text(report_md, encoding="utf-8")

        # context.json kept compatible with scripts/make_index.py
        stats = {
            "collected": len(self.discovered_routes),
            "live200": len(tier1_feeds),
            "liveother": len(auth_gated_routes),
            "subdomains": len(self.live_subdomains),
            "js_endpoints": len(ast_data.get("routes") or []),
            "secrets": len(flag_replays),
            "flags": len(self.rsc_findings) + len(ast_data.get("flag_sdks") or []),
            "ai_endpoints": len(tier1_feeds) + len(tier2["structural_ast_maps"]),
            "peer_arrays": len(ast_data.get("peer_arrays") or []),
            "api_calls": len(ast_data.get("api_calls") or []),
            "top_chunks": len(top_chunks),
            "katana_urls": len(self.katana_urls),
            "unpacked_sources": self.unpacked_count,
            "webcrack_outputs": self.webcrack_count,
            "trufflehog_findings": len(self.trufflehog_findings),
            "gitleaks_findings": len(self.gitleaks_findings),
            "retire_findings": len(self.retire_findings),
            "graphql_ops_files": len(self.graphql_ops),
            "osv_findings": len(self.osv_findings),
            "ferox_findings": len(self.ferox_findings),
            "historical_seeds": len(self.historical_seeds),
            "all_urls_rows": len(inv_rows),
            "jsluice_findings": len(self.jsuice_findings),
            "linkfinder_urls": len(self.linkfinder_urls),
            "brute_subs_new": self.brute_subs_count,
            "alterx_subs_new": self.alterx_subs_count,
            "nuclei": len(self.nuclei_findings),
            "duration_seconds": round(total_duration, 1),
        }
        ctx = {
            "target": self.base_url,
            "host": self.exact_host,
            "scope_apex": self.scope_apex,
            "duration_seconds": round(total_duration, 1),
            "wave_timings": stage_timings,
            "stats": stats,
            "tools": self.tool_statuses,
        }
        (self.target_dir / "context.json").write_text(json.dumps(ctx, indent=2) + "\n", encoding="utf-8")

    def run(self) -> int:
        stage_timings: dict[str, float] = {}
        done_ev = threading.Event()

        def watchdog() -> None:
            wait_sec = max(1.0, self.timer.work_deadline - time.monotonic())
            if not done_ev.wait(timeout=wait_sec):
                hu.log(f"Budget work_deadline reached ({self.timer.elapsed():.1f}s); stopping workers to save LEAKS.md")
                self.timer.request_stop()
                hu.kill_all_active_procs()

        threading.Thread(target=watchdog, name="hunt-v3-watchdog", daemon=True).start()

        ast_data: dict[str, Any] = {}
        public_maps: list[str] = []
        flag_replays: list[dict[str, Any]] = []
        live_json_hits: list[dict[str, Any]] = []
        auth_gated_routes: list[dict[str, Any]] = []
        host_swap_hits: list[dict[str, Any]] = []

        try:
            # STAGE 0: Historical + passive seed discovery (dynamic budgets via dispatch inputs)
            if not self.timer.stopped():
                s0_t0 = time.monotonic()
                s0_dl = self.timer.wave_deadline(self.settings.get("stage0_budget_seconds", 150))
                hu.log(f"STAGE 0 (Historical seeds + sitemaps) starting for {self.base_url}")
                self._stage0_historical(s0_dl)
                if time.monotonic() < s0_dl and not self.timer.stopped():
                    self._stage0_sitemap_robots(s0_dl)
                stage_timings["Stage 0 (Historical Seeds)"] = time.monotonic() - s0_t0

            # STAGE 1
            if not self.timer.stopped():
                s1_t0 = time.monotonic()
                s1_dl = self.timer.wave_deadline(self.settings.get("stage1_budget_seconds", 180))
                hu.log(f"STAGE 1 (CDP + RSC + Subdomains) starting for {self.base_url}")
                pool = ThreadPoolExecutor(max_workers=3)
                try:
                    f_st = pool.submit(self._stage1_static_and_rsc, s1_dl)
                    f_cd = pool.submit(self._stage1_cdp, s1_dl)
                    f_sb = pool.submit(self._stage1_subdomains, s1_dl)
                    for fut in (f_st, f_cd, f_sb):
                        try:
                            fut.result(timeout=max(1.0, s1_dl - time.monotonic() + 3.0))
                        except Exception:  # noqa: BLE001
                            pass
                finally:
                    try:
                        pool.shutdown(wait=False, cancel_futures=True)
                    except TypeError:
                        pool.shutdown(wait=False)
                # Camoufox fallback: Patchright yielded <10 chunks or hit a Cloudflare challenge
                min_chunks = int(self.settings.get("camoufox_min_chunks", 10))
                if (len(self.chunk_urls) < min_chunks or self.cf_challenged) and time.monotonic() < s1_dl and not self.timer.stopped():
                    hu.log(f"STAGE 1 fallback (Camoufox) chunks={len(self.chunk_urls)} cf={self.cf_challenged}")
                    self._stage1_camoufox(s1_dl)
                if time.monotonic() < s1_dl and not self.timer.stopped():
                    self._stage1_katana(s1_dl)
                if time.monotonic() < s1_dl and not self.timer.stopped():
                    self._stage1_gospider(s1_dl)
                if time.monotonic() < s1_dl and not self.timer.stopped():
                    self._stage1_scrapy(s1_dl)
                stage_timings["Stage 1 (CDP + RSC)"] = time.monotonic() - s1_t0
                self._write_outputs(self.timer.elapsed(), stage_timings, ast_data, public_maps, flag_replays, live_json_hits, auth_gated_routes, host_swap_hits)

            # STAGE 2
            if not self.timer.stopped():
                s2_t0 = time.monotonic()
                s2_dl = self.timer.wave_deadline(self.settings.get("stage2_budget_seconds", 420))
                hu.log(f"STAGE 2 (Chunk Graph + Node acorn AST) on {len(self.chunk_urls)} seed chunks")
                ast_data, public_maps = self._stage2_chunks_and_ast(s2_dl)
                stage_timings["Stage 2 (Chunks + AST)"] = time.monotonic() - s2_t0
                self._write_outputs(self.timer.elapsed(), stage_timings, ast_data, public_maps, flag_replays, live_json_hits, auth_gated_routes, host_swap_hits)

            # STAGE 3
            if not self.timer.stopped():
                s3_t0 = time.monotonic()
                s3_dl = self.timer.wave_deadline(self.settings.get("stage3_budget_seconds", 480))
                hu.log(f"STAGE 3 (Active Smart Prober) on {len(self.discovered_routes)} routes")
                self._detect_soft_404()
                self._stage3_httpx(s3_dl)
                self._stage3_nuclei(s3_dl)
                self._stage3_feroxbuster(s3_dl)
                flag_replays = self._stage3_replay_flag_sdks(ast_data, s3_dl)
                live_json_hits, auth_gated_routes, host_swap_hits = self._stage3_probe_swaps_and_routes(s3_dl)
                stage_timings["Stage 3 (Active Prober)"] = time.monotonic() - s3_t0
        finally:
            done_ev.set()
            hu.kill_all_active_procs()

        # STAGE 4: Always save outputs
        s4_t0 = time.monotonic()
        total_duration = self.timer.elapsed()
        stage_timings["Stage 4 (Rank & Save)"] = time.monotonic() - s4_t0
        self._write_outputs(
            total_duration,
            stage_timings,
            ast_data,
            public_maps,
            flag_replays,
            live_json_hits,
            auth_gated_routes,
            host_swap_hits,
        )
        hu.log(f"DONE {self.exact_host} in {total_duration:.1f}s -> t1_feeds={len(self.cdp_json_hits) + len(live_json_hits)} replays={len(flag_replays)} maps={len(public_maps)}")
        return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Web-Hunt v3 — 4-Stage Automated Reverse-Engineering Engine")
    parser.add_argument("--url", required=True, help="Target URL")
    parser.add_argument("--out", default="results", help="Results output directory")
    parser.add_argument("--settings", default="config/settings.json", help="Settings JSON path")
    parser.add_argument("--budget-min", type=float, default=None, help="Hard wall-clock budget in minutes")
    args = parser.parse_args()

    settings: dict[str, Any] = {}
    s_path = Path(args.settings)
    if s_path.is_file():
        settings = json.loads(s_path.read_text(encoding="utf-8"))

    runner = HuntV2Runner(args.url, Path(args.out), settings, args.budget_min)

    def _handle_signal(signum: int, _frame: Any) -> None:
        hu.log(f"Received signal {signum}; flushing LEAKS.md and exiting cleanly")
        runner.timer.request_stop()
        hu.kill_all_active_procs()

    for sig_name in ("SIGTERM", "SIGINT"):
        sig = getattr(signal, sig_name, None)
        if sig is not None:
            try:
                signal.signal(sig, _handle_signal)
            except (ValueError, OSError):
                pass

    return runner.run()


if __name__ == "__main__":
    sys.exit(main())
