#!/usr/bin/env node
/**
 * Structural AST extractor (acorn) for JS/MJS/CJS SPA chunks.
 * Extracts chunk refs, API/REST routes, feature-flag SDKs, env maps,
 * l10n/CMS/updater URLs, sourcemaps, and model/tier/codename-slug maps.
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
let acorn;
try {
  acorn = require('acorn');
} catch {
  const nodePath = process.env.NODE_PATH || '';
  for (const dir of nodePath.split(path.delimiter).filter(Boolean)) {
    try {
      acorn = require(path.join(dir, 'acorn'));
      break;
    } catch {
      // continue
    }
  }
}

if (!acorn) {
  console.error('acorn package not found');
  process.exit(2);
}

const args = process.argv.slice(2);
if (args.length < 2) {
  console.error('Usage: node ast_extract.mjs <chunks_dir> <out_json> [--max-bytes N]');
  process.exit(2);
}

const chunksDir = path.resolve(args[0]);
const outJson = path.resolve(args[1]);
const maxIdx = args.indexOf('--max-bytes');
const maxBytes = maxIdx !== -1 && args[maxIdx + 1] ? Number(args[maxIdx + 1]) : 4 * 1024 * 1024;

const ENV_KEYS = new Set([
  'production', 'prod', 'staging', 'stage', 'testing', 'test',
  'dev', 'development', 'preview', 'canary', 'sandbox',
]);
const MODEL_KEYS = new Set([
  'model', 'models', 'modelid', 'model_id', 'provider', 'contextwindow',
  'context_window', 'maxtokens', 'max_tokens', 'capabilities', 'pricing',
  'price', 'tier', 'tiers', 'plan', 'plans', 'ratelimit', 'rate_limit',
  'quota', 'quotas', 'slug', 'codename', 'displayname', 'display_name',
]);
const ROUTE_RE = /^\/(?:rest|api|v1|v2|v3|v1alpha|v1beta|graphql|trpc|rpc|edge-api|internal|admin|\$discovery)(?:\/|[?#]|$)/i;
const CHUNK_RE = /(?:^|\/)(?:_next\/static\/|static\/chunks\/|assets\/|chunks\/)[^\s"'`<>\\]+\.(?:js|mjs|cjs|json)(?:\?[^\s"'`<>\\]*)?$/i;
const DATA_URL_RE = /(?:i18n|l10n|locale|translations?|releases\.json|latest-mac\.yml|latest\.yml|appcast\.xml|build-manifest\.json|manifest\.json|sanity\.io|contentful\.com|prismic\.io|storage\.googleapis\.com|\.s3\.amazonaws\.com|\.r2\.dev|\.r2\.cloudflarestorage\.com)/i;
const SOURCEMAP_COMMENT_RE = /\/\/[#@]\s*sourceMappingURL=([^\s]+)/g;
const AI_CLUE_RE = /(gpt-|claude|gemini|llama|mistral|qwen|deepseek|codex|opus|sonnet|haiku|fable|sora|whisper|embedding|model|flag|experiment|statsig|posthog|growthbook|launchdarkly|canary|beta|alpha)/i;
const VERSION_SLUG_RE = /^[a-z][a-z0-9]*[-_][0-9][a-z0-9._-]*$/i;

const results = {
  files_parsed: 0,
  files_failed: 0,
  chunk_refs: new Set(),
  sourcemap_urls: new Set(),
  inline_sourcemaps: 0,
  routes: new Set(),
  data_urls: new Set(),
  flag_sdks: [],
  env_maps: [],
  structural_maps: [],
  switch_maps: [],
  template_urls: new Set(),
  peer_arrays: [],
  api_calls: [],
  proxy_hosts: [],
};

const seenSdk = new Set();
const seenEnv = new Set();
const seenStruct = new Set();
const seenSwitch = new Set();
const seenPeer = new Set();
const seenApiCall = new Set();
const seenProxy = new Set();

function addSdk(provider, key, file, extra = {}) {
  const id = `${provider}:${key}`;
  if (seenSdk.has(id)) return;
  seenSdk.add(id);
  results.flag_sdks.push({ provider, key, file, ...extra });
}

function parseJs(code) {
  const opts = [
    { ecmaVersion: 'latest', sourceType: 'module', allowHashBang: true, allowReturnOutsideFunction: true, allowImportExportEverywhere: true },
    { ecmaVersion: 'latest', sourceType: 'script', allowHashBang: true, allowReturnOutsideFunction: true },
  ];
  for (const o of opts) {
    try {
      return acorn.parse(code, o);
    } catch {
      // try next
    }
  }
  return null;
}

function getKeyName(keyNode) {
  if (!keyNode) return null;
  if (keyNode.type === 'Identifier') return keyNode.name;
  if (keyNode.type === 'Literal' && typeof keyNode.value === 'string') return keyNode.value;
  return null;
}

function getStaticString(node) {
  if (!node) return null;
  if (node.type === 'Literal' && typeof node.value === 'string') return node.value;
  if (node.type === 'TemplateLiteral' && node.expressions.length === 0 && node.quasis.length === 1) {
    return node.quasis[0].value.cooked ?? node.quasis[0].value.raw ?? null;
  }
  return null;
}

function inspectString(val, file) {
  if (!val || val.length < 2 || val.length > 500) return;
  if (val.includes('/cdn-cgi/')) return;

  if (ROUTE_RE.test(val)) {
    results.routes.add(val);
  }
  if (CHUNK_RE.test(val) || (/^\.\.?\/[^\s"'`<>\\]+\.(?:js|mjs|cjs)$/.test(val))) {
    results.chunk_refs.add(val);
  }
  if (DATA_URL_RE.test(val) && (val.startsWith('http://') || val.startsWith('https://') || val.startsWith('/'))) {
    results.data_urls.add(val);
  }
  if (/^phc_[A-Za-z0-9]{16,}$/.test(val)) {
    addSdk('posthog', val, file);
  } else if (/^client-[A-Za-z0-9]{16,}$/.test(val)) {
    addSdk('statsig', val, file);
  } else if (/^sdk-[A-Za-z0-9_-]{16,}$/.test(val)) {
    addSdk('launchdarkly_or_growthbook', val, file);
  }
  if (/^https?:\/\//i.test(val)) {
    try {
      const u = new URL(val);
      if (ROUTE_RE.test(u.pathname)) results.routes.add(u.pathname + u.search);
    } catch {
      // template/partial URL — handled by template capture
    }
    inspectProxyUrl(val, file);
  }
}

function inspectProxyUrl(val, file) {
  if (results.proxy_hosts.length >= 80) return;
  let host = '';
  let pathname = '';
  try {
    const u = new URL(val);
    host = u.hostname.toLowerCase();
    pathname = u.pathname.toLowerCase();
  } catch {
    return;
  }
  const low = val.toLowerCase();
  let hint = null;
  if (low.includes('posthog') || pathname.includes('/decide')) hint = 'posthog';
  else if (low.includes('statsig') || pathname.includes('/v1/initialize')) hint = 'statsig';
  else if (/\/(flags|experiments|feature[-_]?flags)\b/.test(pathname)) hint = 'experimentation';
  if (!hint) return;
  const sig = `${hint}:${host}:${pathname.split('/').slice(0, 3).join('/')}`;
  if (seenProxy.has(sig)) return;
  seenProxy.add(sig);
  results.proxy_hosts.push({ provider_hint: hint, host, url: val.slice(0, 300), file });
}

function templateFullString(node) {
  if (!node || node.type !== 'TemplateLiteral') return null;
  let out = '';
  const quasis = node.quasis || [];
  const exprs = node.expressions || [];
  for (let i = 0; i < quasis.length; i++) {
    out += quasis[i].value?.cooked ?? quasis[i].value?.raw ?? '';
    if (i < exprs.length) {
      const e = exprs[i];
      out += '${' + (e.type === 'Identifier' ? e.name : '*') + '}';
    }
  }
  return out;
}

function inspectArrayExpression(node, file) {
  const items = [];
  for (const el of node.elements || []) {
    const s = getStaticString(el);
    if (s === null) continue;
    items.push(s.slice(0, 120));
  }
  if (items.length < 3 || items.length > 200) return;
  const clueHits = items.filter((s) => AI_CLUE_RE.test(s)).length;
  const slugHits = items.filter((s) => VERSION_SLUG_RE.test(s) && s.length >= 4).length;
  if (!(clueHits >= 2 || (items.length >= 3 && slugHits >= 3))) return;
  if (results.peer_arrays.length >= 80) return;
  const sig = `${file}:${items.slice(0, 6).join(',')}`;
  if (seenPeer.has(sig)) return;
  seenPeer.add(sig);
  results.peer_arrays.push({ file, items: items.slice(0, 40) });
}

function objectKeysOf(node) {
  if (!node || node.type !== 'ObjectExpression') return [];
  const keys = [];
  for (const p of node.properties || []) {
    if (p.type !== 'Property') continue;
    const k = getKeyName(p.key);
    if (k) keys.push(k);
  }
  return keys;
}

function inspectCallExpression(node, file) {
  if (results.api_calls.length >= 120) return;
  const callee = node.callee;
  if (!callee) return;
  let method = null;
  let urlNode = null;
  let bodyNode = null;
  const calleeName = callee.type === 'Identifier' ? callee.name : null;
  const memberProp = callee.type === 'MemberExpression' ? getKeyName(callee.property) : null;

  if (calleeName === 'fetch') {
    method = 'GET';
    urlNode = (node.arguments || [])[0] || null;
    const opts = (node.arguments || [])[1];
    if (opts && opts.type === 'ObjectExpression') {
      for (const p of opts.properties || []) {
        if (p.type !== 'Property') continue;
        const k = (getKeyName(p.key) || '').toLowerCase();
        if (k === 'method') {
          const mv = getStaticString(p.value);
          if (mv) method = mv.toUpperCase().slice(0, 8);
        } else if (k === 'body') {
          bodyNode = p.value;
        }
      }
    }
  } else if (memberProp && ['get', 'post', 'put', 'patch', 'delete'].includes(memberProp.toLowerCase())) {
    method = memberProp.toUpperCase();
    urlNode = (node.arguments || [])[0] || null;
    bodyNode = (node.arguments || [])[1] || null;
  } else {
    return;
  }
  if (!urlNode) return;
  const url = getStaticString(urlNode) || templateFullString(urlNode);
  if (!url || !(url.startsWith('http://') || url.startsWith('https://') || url.startsWith('/'))) return;
  if (!url.startsWith('/') && !ROUTE_RE.test(url) && !AI_CLUE_RE.test(url) && !/\/(api|rest|v1|v2|graphql|trpc)\//i.test(url)) return;
  let bodyObj = bodyNode;
  if (bodyObj && bodyObj.type === 'CallExpression') {
    bodyObj = (bodyObj.arguments || [])[0] || null;
  }
  const bodyKeys = objectKeysOf(bodyObj);
  const sig = `${file}:${method}:${url}`;
  if (seenApiCall.has(sig)) return;
  seenApiCall.add(sig);
  results.api_calls.push({
    file,
    method,
    url: url.slice(0, 300),
    body_keys: bodyKeys.slice(0, 20),
  });
  if (/^https?:\/\//i.test(url)) inspectProxyUrl(url, file);
}

function inspectObjectExpression(node, file) {
  const props = node.properties || [];
  if (props.length < 2 || props.length > 80) return;

  const kv = {};
  let envHits = 0;
  let modelKeyHits = 0;
  let slugMapHits = 0;

  for (const p of props) {
    if (p.type !== 'Property') continue;
    const k = getKeyName(p.key);
    if (!k) continue;
    const kLow = k.toLowerCase();
    const sVal = getStaticString(p.value);

    if (ENV_KEYS.has(kLow) && sVal && (sVal.startsWith('http') || sVal.startsWith('/') || sVal.length >= 4)) {
      envHits += 1;
      kv[k] = sVal;
    } else if (MODEL_KEYS.has(kLow)) {
      modelKeyHits += 1;
      if (sVal !== null) kv[k] = sVal.slice(0, 120);
      else if (p.value && p.value.type === 'Literal') kv[k] = p.value.value;
    } else if (sVal !== null && sVal.startsWith('/') && sVal.length < 120 && !sVal.includes(' ')) {
      slugMapHits += 1;
      kv[k] = sVal;
    }
  }

  if (envHits >= 2) {
    const sig = JSON.stringify(kv);
    if (!seenEnv.has(sig)) {
      seenEnv.add(sig);
      results.env_maps.push({ file, map: kv });
    }
  }

  const slugGate = slugMapHits >= 4 && Object.keys(kv).length >= 4 && AI_CLUE_RE.test(JSON.stringify(kv));
  if (modelKeyHits >= 3 || slugGate) {
    const sig = `${file}:${Object.keys(kv).sort().join(',')}:${Object.values(kv).slice(0, 3).join(',')}`;
    if (!seenStruct.has(sig) && results.structural_maps.length < 120) {
      seenStruct.add(sig);
      results.structural_maps.push({
        kind: modelKeyHits >= 3 ? 'model_or_tier_object' : 'codename_slug_map',
        file,
        data: kv,
      });
    }
  }
}

function inspectSwitchStatement(node, file) {
  const cases = node.cases || [];
  if (cases.length < 3 || cases.length > 100) return;
  const pairs = {};
  for (const c of cases) {
    const testStr = getStaticString(c.test);
    if (!testStr) continue;
    for (const stmt of c.consequent || []) {
      if (stmt.type === 'ReturnStatement') {
        let ret = getStaticString(stmt.argument);
        if (ret === null && stmt.argument && stmt.argument.type === 'Literal' && ['string', 'number', 'boolean'].includes(typeof stmt.argument.value)) {
          ret = String(stmt.argument.value);
        }
        if (ret && (ret.startsWith('/') || ret.startsWith('http') || AI_CLUE_RE.test(testStr + ':' + ret))) {
          pairs[testStr] = ret;
        }
      } else if (stmt.type === 'ExpressionStatement' && stmt.expression?.type === 'AssignmentExpression') {
        const ret = getStaticString(stmt.expression.right);
        if (ret && AI_CLUE_RE.test(testStr + ':' + ret)) {
          pairs[testStr] = ret;
        }
      }
    }
  }
  if (Object.keys(pairs).length >= 3 && results.switch_maps.length < 60) {
    const sig = JSON.stringify(pairs);
    if (!seenSwitch.has(sig)) {
      seenSwitch.add(sig);
      results.switch_maps.push({ file, map: pairs });
    }
  }
}

function walk(node, file, depth = 0) {
  if (!node || typeof node !== 'object' || depth > 250) return;
  if (Array.isArray(node)) {
    for (const item of node) walk(item, file, depth + 1);
    return;
  }

  const t = node.type;
  if (t === 'Literal' && typeof node.value === 'string') {
    inspectString(node.value, file);
    return;
  }
  if (t === 'TemplateLiteral') {
    const s = getStaticString(node);
    if (s !== null) inspectString(s, file);
    const full = templateFullString(node);
    if (full && /^https?:\/\//i.test(full)) {
      results.template_urls.add(full);
      inspectProxyUrl(full, file);
      try {
        const pathPart = full.slice(full.indexOf('/', full.indexOf('://') + 3));
        if (ROUTE_RE.test(pathPart)) results.routes.add(pathPart.split('${')[0]);
      } catch {
        // partial template — keep template_urls entry only
      }
    }
    for (const q of node.quasis || []) {
      const raw = q.value?.cooked || q.value?.raw || '';
      if (ROUTE_RE.test(raw)) results.routes.add(raw.split('$')[0]);
    }
  } else if (t === 'ObjectExpression') {
    inspectObjectExpression(node, file);
  } else if (t === 'SwitchStatement') {
    inspectSwitchStatement(node, file);
  } else if (t === 'ArrayExpression') {
    inspectArrayExpression(node, file);
  } else if (t === 'CallExpression') {
    inspectCallExpression(node, file);
  }

  for (const k of Object.keys(node)) {
    if (k === 'loc' || k === 'start' || k === 'end') continue;
    const child = node[k];
    if (child && typeof child === 'object') {
      walk(child, file, depth + 1);
    }
  }
}

if (fs.existsSync(chunksDir)) {
  const files = fs.readdirSync(chunksDir).filter((f) => /\.(js|mjs|cjs)$/i.test(f)).sort();
  for (const fname of files) {
    const fpath = path.join(chunksDir, fname);
    let stat;
    try {
      stat = fs.statSync(fpath);
    } catch {
      continue;
    }
    if (!stat.isFile() || stat.size === 0 || stat.size > maxBytes) continue;

    const code = fs.readFileSync(fpath, 'utf8');
    let m;
    SOURCEMAP_COMMENT_RE.lastIndex = 0;
    while ((m = SOURCEMAP_COMMENT_RE.exec(code)) !== null) {
      if (m[1].startsWith('data:')) {
        results.inline_sourcemaps += 1;
      } else {
        results.sourcemap_urls.add(m[1]);
      }
    }

    const ast = parseJs(code);
    if (!ast) {
      results.files_failed += 1;
      continue;
    }
    results.files_parsed += 1;
    walk(ast, fname, 0);
  }
}

// Resolve env_map values (URLs or bare hashes) against https template literals.
const resolved_env_urls = [];
{
  const templates = [...results.template_urls];
  for (const em of results.env_maps.slice(0, 40)) {
    for (const [envName, val] of Object.entries(em.map || {})) {
      if (typeof val !== 'string' || !val) continue;
      for (const tpl of templates) {
        if (!tpl.includes('${')) continue;
        const url = tpl.replace(/\$\{[^}]+\}/g, encodeURIComponent(val));
        if (resolved_env_urls.length >= 200) break;
        if (/^https?:\/\//i.test(url)) {
          resolved_env_urls.push({ file: em.file, env: envName, value: val.slice(0, 120), template: tpl.slice(0, 300), url: url.slice(0, 500) });
        }
      }
    }
  }
}

const output = {
  files_parsed: results.files_parsed,
  files_failed: results.files_failed,
  chunk_refs: [...results.chunk_refs].sort(),
  sourcemap_urls: [...results.sourcemap_urls].sort(),
  inline_sourcemaps: results.inline_sourcemaps,
  routes: [...results.routes].sort(),
  data_urls: [...results.data_urls].sort(),
  flag_sdks: results.flag_sdks,
  env_maps: results.env_maps,
  structural_maps: results.structural_maps,
  switch_maps: results.switch_maps,
  template_urls: [...results.template_urls].sort(),
  peer_arrays: results.peer_arrays,
  api_calls: results.api_calls,
  proxy_hosts: results.proxy_hosts,
  resolved_env_urls,
};

fs.mkdirSync(path.dirname(outJson), { recursive: true });
fs.writeFileSync(outJson, JSON.stringify(output, null, 2) + '\n', 'utf8');
