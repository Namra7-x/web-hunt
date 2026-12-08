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
};

const seenSdk = new Set();
const seenEnv = new Set();
const seenStruct = new Set();
const seenSwitch = new Set();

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

    if (ENV_KEYS.has(kLow) && sVal && (sVal.startsWith('http') || sVal.startsWith('/') || sVal.length >= 6)) {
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

  if (modelKeyHits >= 3 || (slugMapHits >= 4 && Object.keys(kv).length >= 4)) {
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
        const ret = getStaticString(stmt.argument);
        if (ret && (ret.startsWith('/') || ret.startsWith('http'))) {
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
    for (const q of node.quasis || []) {
      const raw = q.value?.cooked || q.value?.raw || '';
      if (ROUTE_RE.test(raw)) results.routes.add(raw.split('$')[0]);
    }
  } else if (t === 'ObjectExpression') {
    inspectObjectExpression(node, file);
  } else if (t === 'SwitchStatement') {
    inspectSwitchStatement(node, file);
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
};

fs.mkdirSync(path.dirname(outJson), { recursive: true });
fs.writeFileSync(outJson, JSON.stringify(output, null, 2) + '\n', 'utf8');
