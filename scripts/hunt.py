#!/usr/bin/env python3
"""
Web-Hunt v2 — 4-Stage Automated Reverse-Engineering Engine (1-3 min per target).

Stage 1: Stealth Fetch (curl_cffi) + Next.js RSC Hydration + Patchright CDP Interceptor + Optional Fast Subdomains
Stage 2: Full SPA Chunk Graph + Concurrent Downloader + Node acorn AST Decompiler + Sourcemap Check
Stage 3: Active Smart Prober (Flag SDK Replay, dev-/staging- Host Swaps, Static GET Routes, Subdomains)
Stage 4: Zero-Slop Ranker -> LEAKS.md + leaks.json + REPORT.md + context.json
"""
from __future__ import annotations

import argparse
import asyncio
import json
import os
import re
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
LINK_JS_RE = re.compile(r"<link[^>]+href=[\"'`]([^\"'`]+\.(?:js|mjs|json))[\"'`]", re.I)
NEXT_DATA_RE = re.compile(r'<script[^>]+id=["\']__NEXT_DATA__["\'][^>]*>(.*?)</script>', re.I | re.S)
NEXT_F_PUSH_RE = re.compile(r'self\.__next_f\.push\(\[1,"(.*?)"\]\)', re.S)
RSC_FLAG_RE = re.compile(
    r'(?:feature[-_]?[fF]lags?|experiments?|models?|codename|slug|isEnabled|statsig|posthog|growthbook|launchdarkly)\b[^"\'\n]{0,40}["\']([A-Za-z0-9_./:-]{3,80})["\']',
    re.I,
)
INTERESTING_SUB_RE = re.compile(r"(?:^|\.)(?:dev|staging|stage|edge|api|platform|beta|alpha|preview|canary|internal|admin|models?)(?:\.|-)", re.I)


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
        self.target_dir.mkdir(parents=True, exist_ok=True)
        self.logs_dir.mkdir(parents=True, exist_ok=True)
        self.chunks_dir.mkdir(parents=True, exist_ok=True)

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

    def enabled(self, key: str) -> bool:
        return bool(self.settings.get(key, True))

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

    # ------------------------------------------------------------------
    # STAGE 1: Stealth Fetch + RSC Hydration + CDP Interceptor + Fast Subdomains
    # ------------------------------------------------------------------
    def _stage1_static_and_rsc(self, deadline: float) -> None:
        t0 = time.monotonic()
        code, _hdrs, body = self._http_req(self.base_url, timeout=8)
        if code == 200 and body:
            html = body.decode("utf-8", "replace")
            for pat in (SCRIPT_SRC_RE, LINK_JS_RE):
                for m in pat.findall(html):
                    self._add_chunk_url(m)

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
        for tag_src in page.evaluate("() => Array.from(document.querySelectorAll('script[src]')).map(s => s.src)") or []:
            if isinstance(tag_src, str) and tag_src:
                scripts.add(tag_src)
        for ck in context.cookies():
            cookies_dict[ck["name"]] = ck["value"]
    except Exception as exc:
        print(f"cdp nav error: {exc}", file=sys.stderr)
    finally:
        browser.close()

with open(out_path, "w", encoding="utf-8") as fh:
    json.dump({"scripts": sorted(scripts), "xhr_hits": xhr_hits, "cookies": cookies_dict, "user_agent": ua_str}, fh)
'''
        rc, _ = hu.run_cmd(
            [sys.executable, "-c", cdp_script, self.base_url, str(wait_sec), str(out_json)],
            self.logs_dir / "cdp.log",
            timeout=cap,
            stop_event=self.timer.stop_event,
            read_stdout=False,
            max_rss_mb=int(self.settings.get("max_child_rss_mb", 2000)),
        )
        if out_json.is_file():
            try:
                data = json.loads(out_json.read_text(encoding="utf-8", errors="replace"))
                if data.get("user_agent"):
                    self.user_agent = data["user_agent"]
                if isinstance(data.get("cookies"), dict):
                    self.cookies.update(data["cookies"])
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
                                "source": "cdp_xhr",
                                "sample": hit["sample"],
                            })
            except Exception:  # noqa: BLE001
                pass
        self.record_status("stage1_cdp", rc, time.monotonic() - t0, f"scripts={len(self.chunk_urls)} xhr_json={len(self.cdp_json_hits)}")

    def _stage1_subdomains(self, deadline: float) -> None:
        if not self.enabled("enable_subdomains") or not hu.which("subfinder") or self.timer.stopped():
            return
        t0 = time.monotonic()
        sf_out = self.target_dir / "subfinder.txt"
        rc, _ = hu.run_cmd(
            ["subfinder", "-d", self.subfinder_domain, "-silent", "-o", str(sf_out)],
            self.logs_dir / "subfinder.log",
            timeout=self.timer.cap(self.settings.get("subfinder_timeout", 20), deadline),
            stop_event=self.timer.stop_event,
            read_stdout=False,
            max_rss_mb=1500,
        )
        max_subs = int(self.settings.get("max_subdomains", 400))
        subs: list[str] = []
        if sf_out.is_file():
            seen: set[str] = set()
            with sf_out.open("r", encoding="utf-8", errors="replace") as fh:
                for line in fh:
                    s = line.strip().lower()
                    if s and s not in seen:
                        seen.add(s)
                        subs.append(s)
                        if len(subs) >= max_subs:
                            break
        (self.target_dir / "subdomains_all.txt").write_text("\n".join(subs) + ("\n" if subs else ""), encoding="utf-8")

        live: list[str] = []
        if subs and hu.which("dnsx") and not self.timer.stopped():
            dns_out = self.target_dir / "dnsx.jsonl"
            hu.run_cmd(
                ["dnsx", "-l", str(self.target_dir / "subdomains_all.txt"), "-silent", "-a", "-json", "-o", str(dns_out)],
                self.logs_dir / "dnsx.log",
                timeout=self.timer.cap(self.settings.get("dnsx_timeout", 10), deadline),
                stop_event=self.timer.stop_event,
                read_stdout=False,
                max_rss_mb=1500,
            )
            for row in hu.read_jsonl(dns_out):
                h = str(row.get("host") or "").strip().lower()
                if h:
                    live.append(h)
        else:
            live = [s for s in subs if INTERESTING_SUB_RE.search(s)][:60]

        self.live_subdomains = sorted(set(live))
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

    def _download_chunks_batch(self, urls: list[str], seen_hashes: dict[str, Path], downloaded: set[str], deadline: float) -> int:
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
        return saved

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
        downloaded: set[str] = set()

        # Round 1: initial chunks from HTML + CDP
        pending1 = sorted(self.chunk_urls)[:max_chunks]
        self._download_chunks_batch(pending1, seen_hashes, downloaded, deadline)

        # AST Pass 1 to discover lazy-loaded chunk_refs
        ast_data = self._run_ast_extract(deadline)
        for ref in ast_data.get("chunk_refs") or []:
            self._add_chunk_url(str(ref))

        # Round 2: lazy-loaded chunks discovered by AST
        if not self.timer.stopped() and time.monotonic() < deadline:
            pending2 = [u for u in sorted(self.chunk_urls) if u not in downloaded][:max(0, max_chunks - len(downloaded))]
            if pending2:
                added = self._download_chunks_batch(pending2, seen_hashes, downloaded, deadline)
                if added > 0 and not self.timer.stopped():
                    ast_data = self._run_ast_extract(deadline)

        for r in ast_data.get("routes") or []:
            self._add_route(str(r))
        for du in ast_data.get("data_urls") or []:
            norm = hu.normalize_url(str(du), self.base_url)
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
                if sc == 200 and body and b'"mappings"' in body[:4096]:
                    public_maps.append(mu)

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

    def _stage3_replay_flag_sdks(self, ast_data: dict[str, Any], deadline: float) -> list[dict[str, Any]]:
        if not self.enabled("enable_flag_replay") or self.timer.stopped():
            return []
        replays: list[dict[str, Any]] = []

        for sdk in ast_data.get("flag_sdks") or []:
            if time.monotonic() >= deadline or self.timer.stopped():
                break
            prov = sdk.get("provider")
            key = sdk.get("key")
            if not key:
                continue
            if prov == "posthog":
                for ep in ("https://us.i.posthog.com/decide?v=3", "https://app.posthog.com/decide?v=3"):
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
                sc, _h, body = self._http_req(
                    "https://api.statsig.com/v1/initialize",
                    method="POST",
                    timeout=6,
                    headers={"statsig-api-key": key},
                    json_body={"statsigMetadata": {"sdkType": "js-client"}, "user": {"userID": "web-hunt-anon"}},
                )
                if sc == 200 and body:
                    try:
                        parsed = json.loads(body.decode("utf-8", "replace"))
                        if isinstance(parsed, dict) and ("feature_gates" in parsed or "dynamic_configs" in parsed):
                            replays.append({"provider": "statsig", "endpoint": "https://api.statsig.com/v1/initialize", "key": hu.redact_secret(key), "data": parsed})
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
                if h.startswith("www."):
                    h = h[4:]
                parts = h.split(".")
                if len(parts) >= 2:
                    prefix, rest = parts[0], ".".join(parts[1:])
                    for tag in ("dev", "staging", "beta", "internal"):
                        swap_hosts.add(f"{tag}-{prefix}.{rest}")
                        swap_hosts.add(f"{prefix}-{tag}.{rest}")
            for sub in self.live_subdomains:
                if INTERESTING_SUB_RE.search(sub):
                    swap_hosts.add(sub)

            swap_urls = []
            for sh in sorted(swap_hosts)[:40]:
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
        probe_list = hu.prioritize_probe_urls({}, probe_list, max_probe=max_probe)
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
                        if is_json_like:
                            try:
                                parsed = json.loads(body.decode("utf-8", "replace"))
                                live_json_hits.append({"url": u, "status_code": 200, "bytes": len(body), "sample": parsed})
                            except json.JSONDecodeError:
                                pass
                        elif is_manifest and "html" not in ct:
                            live_json_hits.append({"url": u, "status_code": 200, "bytes": len(body), "preview": body[:1500].decode("utf-8", "replace")})
                    elif sc in (401, 403, 405):
                        auth_gated_routes.append({"url": u, "status_code": sc})
            except Exception:  # noqa: BLE001
                pass
            finally:
                try:
                    pool.shutdown(wait=False, cancel_futures=True)
                except TypeError:
                    pool.shutdown(wait=False)

        return live_json_hits, auth_gated_routes, host_swap_hits

    # ------------------------------------------------------------------
    # STAGE 4: Zero-Slop Ranker (LEAKS.md + leaks.json + REPORT.md + context.json)
    # ------------------------------------------------------------------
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
        # Deduplicate Tier 1 live JSON feeds
        tier1_feeds: list[dict[str, Any]] = []
        seen_t1: set[str] = set()
        for item in self.cdp_json_hits + host_swap_hits + live_json_hits:
            u = str(item.get("url") or "")
            if not u or u in seen_t1 or hu.is_noise_url(u):
                continue
            seen_t1.add(u)
            tier1_feeds.append(item)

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
            "auth_gated_routes": auth_gated_routes[:150],
            "interesting_subdomains": [s for s in self.live_subdomains if INTERESTING_SUB_RE.search(s)][:80],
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

        lines += ["", "## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes", ""]
        if public_maps:
            lines += ["### Public Sourcemaps (`.js.map`)", ""]
            for pm in public_maps[:20]:
                lines.append(f"- `{pm}`")

        if tier2["structural_ast_maps"]:
            lines += ["", "### Structural AST Model/Codename Maps", ""]
            for sm in tier2["structural_ast_maps"][:25]:
                keys = ", ".join(list((sm.get("data") or {}).keys())[:6])
                lines.append(f"- `{sm.get('kind')}` in `{sm.get('file')}` (`{keys}`)")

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
            "nuclei": 0,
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

        threading.Thread(target=watchdog, name="hunt-v2-watchdog", daemon=True).start()

        ast_data: dict[str, Any] = {}
        public_maps: list[str] = []
        flag_replays: list[dict[str, Any]] = []
        live_json_hits: list[dict[str, Any]] = []
        auth_gated_routes: list[dict[str, Any]] = []
        host_swap_hits: list[dict[str, Any]] = []

        try:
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
    parser = argparse.ArgumentParser(description="Web-Hunt v2 — 4-Stage Automated Reverse-Engineering Engine")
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
