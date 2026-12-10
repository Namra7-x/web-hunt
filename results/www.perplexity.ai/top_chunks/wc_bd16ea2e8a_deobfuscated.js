(function (e) {
  if (typeof define == `function` && define.amd) {
    define([], e);
  } else {
    e();
  }
})(function () {
  function e() {
    try {
      if (typeof crypto < `u` && typeof crypto.randomUUID == `function`) {
        return crypto.randomUUID.call(crypto);
      }
    } catch {}
    return t();
  }
  function t() {
    let e = new Uint8Array(16);
    try {
      if (typeof crypto < `u` && typeof crypto.getRandomValues == `function`) {
        crypto.getRandomValues.call(crypto, e);
      } else {
        for (let t = 0; t < 16; t++) {
          e[t] = Math.random() * 256 >>> 0;
        }
      }
    } catch {
      for (let t = 0; t < 16; t++) {
        e[t] = Math.random() * 256 >>> 0;
      }
    }
    e[6] = e[6] & 15 | 64;
    e[8] = e[8] & 63 | 128;
    let t = Array.from(e, e => e.toString(16).padStart(2, `0`)).join(``);
    return `${t.slice(0, 8)}-${t.slice(8, 12)}-${t.slice(12, 16)}-${t.slice(16, 20)}-${t.slice(20, 32)}`;
  }
  var n = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  function r(e) {
    return n.test(e);
  }
  function i(e) {
    try {
      let t = e.replace(/\./g, `-`);
      let n = (t + `=`.repeat((4 - t.length % 4) % 4)).replace(/-/g, `+`).replace(/_/g, `/`);
      let r = atob(n);
      if (r.length !== 16) {
        return null;
      }
      let i = Array.from(r, e => e.charCodeAt(0).toString(16).padStart(2, `0`)).join(``);
      return `${i.slice(0, 8)}-${i.slice(8, 12)}-${i.slice(12, 16)}-${i.slice(16, 20)}-${i.slice(20)}`;
    } catch {
      return null;
    }
  }
  function a(e) {
    if (r(e)) {
      return e.toLowerCase();
    } else {
      return i(e.slice(e.lastIndexOf(`-`) + 1));
    }
  }
  var o = [`/app`, `/computer-app`, `/embedded-sidecar`, `/extension-panel`, `/inline-assistant`, `/mobile-sidecar`, `/sidecar`];
  var s = RegExp(`^(?:${o.join(`|`)})?/(?:search(?:/new)?|sessions?|page|computer/(?:a|t|tasks|gallery|live))/([^/]+)\$`);
  var c = RegExp(`^(?:${o.join(`|`)})?/(?:collections|projects|spaces)/([^/]+)(?:/([^/]+))?\$`);
  var l = /^((?:\/projects\/[^/]+)\/sessions\/)([^/]+)(\/.*)?$/;
  function u(e) {
    let t = e.length > 1 && e.endsWith(`/`) ? `/` : ``;
    let n = t ? e.slice(0, -1) : e;
    let r = c.exec(n);
    if (r !== null) {
      let [, e, i] = r;
      if (e === undefined) {
        return null;
      }
      let a = d(e);
      let o = i === undefined ? null : d(i);
      if (a === null && o === null) {
        return null;
      }
      let s = i === undefined ? e : `${e}/${i}`;
      let c = i === undefined ? a ?? e : `${a ?? e}/${o ?? i}`;
      return n.slice(0, -s.length) + c + t;
    }
    let i = s.exec(n)?.[1];
    let a = l.exec(n);
    let o = i ?? a?.[2];
    if (o === undefined) {
      return null;
    }
    let u = d(o);
    if (u === null) {
      return null;
    }
    if (a) {
      let [, e,, n = ``] = a;
      return `${e}${u}${n}${t}`;
    }
    return n.slice(0, -o.length) + u + t;
  }
  function ee(e) {
    return u(e) ?? e;
  }
  function te(e) {
    if (/^\/sessions?\/?$/.test(e)) {
      return `/library`;
    }
    let t = ee(e);
    let n = /^\/(?:search|computer\/tasks|sessions?)\/([^/]+)\/?$/.exec(t)?.[1];
    let r = n ? a(n) : null;
    let i = r ? `/session/${r}` : t;
    if (i === e) {
      return null;
    } else {
      return i;
    }
  }
  function d(e) {
    if (r(e) || !e.includes(`-`)) {
      return null;
    } else {
      return a(e);
    }
  }
  var ne = new Set([`www.perplexity.ai`, `enterprise.perplexity.ai`, `staging.perplexity.ai`, `testing.perplexity.ai`]);
  function f(e, t) {
    return e === t || e.toLowerCase().startsWith(`${t}/`) && !e.startsWith(`${t}/assets`);
  }
  var re = /^\/(account|discover|spaces|page|perplexify_me|academic|library|patents|computer)\/?/;
  var ie = [{
    shell: `/sidecar/index.html`,
    serves: e => f(e, `/sidecar`)
  }, {
    shell: `/inline-assistant/index.html`,
    serves: e => f(e, `/inline-assistant`)
  }, {
    shell: `/voice-assistant/index.html`,
    serves: e => f(e, `/voice-assistant`)
  }, {
    shell: `/spa/vertical-finance.html`,
    serves: e => e === `/finance` || e.startsWith(`/finance/`)
  }, {
    shell: `/spa/session.html`,
    serves: e => (e === `/search` || e.startsWith(`/search/`)) && e !== `/search/render` || e.startsWith(`/session/`) || e.startsWith(`/computer/tasks/`)
  }, {
    shell: `/spa/teammate.html`,
    serves: e => /^\/teammate\/[^/]+$/.test(e)
  }, {
    shell: `/spa/index.html`,
    serves: e => e === `/` || re.test(e) && e !== `/search/render` && !e.startsWith(`/computer/tasks/`)
  }, {
    shell: `/mobile-sidecar/index.html`,
    serves: e => f(e, `/mobile-sidecar`)
  }, {
    shell: `/spa/ntp.html`,
    serves: e => f(e, `/b/home`)
  }, {
    shell: `/mobile-embed/index.html`,
    serves: e => e === `/search/render` || e.toLowerCase().startsWith(`/app/`) && e !== `/app/sports` && !e.startsWith(`/app/sports/`)
  }, {
    shell: `/computer-app/index.html`,
    serves: e => f(e, `/computer-app`)
  }, {
    shell: `/ms-office-addin/index.html`,
    serves: e => f(e, `/ms-office-addin`) && !e.startsWith(`/ms-office-addin/auth/`) && !e.startsWith(`/ms-office-addin/static/`)
  }];
  function ae(e) {
    return /^\/(?:app\/)?sports(?:\/|$)/.test(e) || /^\/(?:app\/)?finance\/(?:\^|%5e)spx(?:\/|$)/.test(e.toLowerCase()) || e === `/search` || e === `/search/` || e.toLowerCase().startsWith(`/search/new/`) || e === `/computer/plugins` || e.startsWith(`/computer/plugins/`);
  }
  function oe(e) {
    let t = new URL(e);
    t.search = ``;
    if (!ae(e.pathname)) {
      let [n, ...r] = (ne.has(e.hostname) ? ie : []).filter(({
        serves: t
      }) => t(e.pathname));
      if (n && r.length === 0) {
        t.pathname = n.shell;
      }
    }
    return t.toString();
  }
  var p = {
    cacheName: {
      prefix: `pplx`,
      suffix: `v2`,
      runtime: `runtime`,
      html: `html`
    }
  };
  p.cacheName.prefix;
  `${p.cacheName.prefix}`;
  var se = `pplx:get-current-url`;
  var ce = `pplx:navigate-notification`;
  try {
    if (self[`workbox:core:7.2.0`]) {
      _();
    }
  } catch {}
  var le = (e, ...t) => {
    let n = e;
    if (t.length > 0) {
      n += ` :: ${JSON.stringify(t)}`;
    }
    return n;
  };
  var m = class extends Error {
    constructor(e, t) {
      let n = le(e, t);
      super(n);
      this.name = e;
      this.details = t;
    }
  };
  var h = new Set();
  function ue(e) {
    h.add(e);
  }
  var g = {
    googleAnalytics: `googleAnalytics`,
    precache: `precache-v2`,
    prefix: `workbox`,
    runtime: `runtime`,
    suffix: typeof registration < `u` ? registration.scope : ``
  };
  var v = e => [g.prefix, e, g.suffix].filter(e => e && e.length > 0).join(`-`);
  var de = e => {
    for (let t of Object.keys(g)) {
      e(t);
    }
  };
  var y = {
    updateDetails: e => {
      de(t => {
        if (typeof e[t] == `string`) {
          g[t] = e[t];
        }
      });
    },
    getGoogleAnalyticsName: e => e || v(g.googleAnalytics),
    getPrecacheName: e => e || v(g.precache),
    getPrefix: () => g.prefix,
    getRuntimeName: e => e || v(g.runtime),
    getSuffix: () => g.suffix
  };
  function b(e, t) {
    let n = new URL(e);
    for (let e of t) {
      n.searchParams.delete(e);
    }
    return n.href;
  }
  async function fe(e, t, n, r) {
    let i = b(t.url, n);
    if (t.url === i) {
      return e.match(t, r);
    }
    let a = Object.assign(Object.assign({}, r), {
      ignoreSearch: true
    });
    let o = await e.keys(t, a);
    for (let t of o) {
      if (i === b(t.url, n)) {
        return e.match(t, r);
      }
    }
  }
  var x;
  function pe() {
    if (x === undefined) {
      let e = new Response(``);
      if (`body` in e) {
        try {
          new Response(e.body);
          x = true;
        } catch {
          x = false;
        }
      }
      x = false;
    }
    return x;
  }
  function me(e) {
    e.then(() => {});
  }
  var he = class {
    constructor() {
      this.promise = new Promise((e, t) => {
        this.resolve = e;
        this.reject = t;
      });
    }
  };
  async function ge() {
    for (let e of h) {
      await e();
    }
  }
  var _e = e => new URL(String(e), location.href).href.replace(RegExp(`^${location.origin}`), ``);
  function ve(e) {
    return new Promise(t => setTimeout(t, e));
  }
  function S(e, t) {
    let n = t();
    e.waitUntil(n);
    return n;
  }
  async function ye(e, t) {
    let n = null;
    if (e.url) {
      n = new URL(e.url).origin;
    }
    if (n !== self.location.origin) {
      throw new m(`cross-origin-copy-response`, {
        origin: n
      });
    }
    let r = e.clone();
    let i = {
      headers: new Headers(r.headers),
      status: r.status,
      statusText: r.statusText
    };
    let a = t ? t(i) : i;
    let o = pe() ? r.body : await r.blob();
    return new Response(o, a);
  }
  function be() {
    self.addEventListener(`activate`, () => self.clients.claim());
  }
  function xe(e) {
    y.updateDetails(e);
  }
  var Se = (e, t) => t.some(t => e instanceof t);
  var Ce;
  var we;
  function Te() {
    return Ce ||= [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction];
  }
  function Ee() {
    return we ||= [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey];
  }
  var C = new WeakMap();
  var w = new WeakMap();
  var T = new WeakMap();
  var E = new WeakMap();
  var D = new WeakMap();
  function De(e) {
    let t = new Promise((t, n) => {
      let r = () => {
        e.removeEventListener(`success`, i);
        e.removeEventListener(`error`, a);
      };
      let i = () => {
        t(k(e.result));
        r();
      };
      let a = () => {
        n(e.error);
        r();
      };
      e.addEventListener(`success`, i);
      e.addEventListener(`error`, a);
    });
    t.then(t => {
      if (t instanceof IDBCursor) {
        C.set(t, e);
      }
    }).catch(() => {});
    D.set(t, e);
    return t;
  }
  function Oe(e) {
    if (w.has(e)) {
      return;
    }
    let t = new Promise((t, n) => {
      let r = () => {
        e.removeEventListener(`complete`, i);
        e.removeEventListener(`error`, a);
        e.removeEventListener(`abort`, a);
      };
      let i = () => {
        t();
        r();
      };
      let a = () => {
        n(e.error || new DOMException(`AbortError`, `AbortError`));
        r();
      };
      e.addEventListener(`complete`, i);
      e.addEventListener(`error`, a);
      e.addEventListener(`abort`, a);
    });
    w.set(e, t);
  }
  var O = {
    get(e, t, n) {
      if (e instanceof IDBTransaction) {
        if (t === `done`) {
          return w.get(e);
        }
        if (t === `objectStoreNames`) {
          return e.objectStoreNames || T.get(e);
        }
        if (t === `store`) {
          if (n.objectStoreNames[1]) {
            return undefined;
          } else {
            return n.objectStore(n.objectStoreNames[0]);
          }
        }
      }
      return k(e[t]);
    },
    set(e, t, n) {
      e[t] = n;
      return true;
    },
    has(e, t) {
      return e instanceof IDBTransaction && (t === `done` || t === `store`) || t in e;
    }
  };
  function ke(e) {
    O = e(O);
  }
  function Ae(e) {
    if (e === IDBDatabase.prototype.transaction && !(`objectStoreNames` in IDBTransaction.prototype)) {
      return function (t, ...n) {
        let r = e.call(A(this), t, ...n);
        T.set(r, t.sort ? t.sort() : [t]);
        return k(r);
      };
    } else if (Ee().includes(e)) {
      return function (...t) {
        e.apply(A(this), t);
        return k(C.get(this));
      };
    } else {
      return function (...t) {
        return k(e.apply(A(this), t));
      };
    }
  }
  function je(e) {
    if (typeof e == `function`) {
      return Ae(e);
    } else {
      if (e instanceof IDBTransaction) {
        Oe(e);
      }
      if (Se(e, Te())) {
        return new Proxy(e, O);
      } else {
        return e;
      }
    }
  }
  function k(e) {
    if (e instanceof IDBRequest) {
      return De(e);
    }
    if (E.has(e)) {
      return E.get(e);
    }
    let t = je(e);
    if (t !== e) {
      E.set(e, t);
      D.set(t, e);
    }
    return t;
  }
  var A = e => D.get(e);
  function Me(e, t, {
    blocked: n,
    upgrade: r,
    blocking: i,
    terminated: a
  } = {}) {
    let o = indexedDB.open(e, t);
    let s = k(o);
    if (r) {
      o.addEventListener(`upgradeneeded`, e => {
        r(k(o.result), e.oldVersion, e.newVersion, k(o.transaction), e);
      });
    }
    if (n) {
      o.addEventListener(`blocked`, e => n(e.oldVersion, e.newVersion, e));
    }
    s.then(e => {
      if (a) {
        e.addEventListener(`close`, () => a());
      }
      if (i) {
        e.addEventListener(`versionchange`, e => i(e.oldVersion, e.newVersion, e));
      }
    }).catch(() => {});
    return s;
  }
  function Ne(e, {
    blocked: t
  } = {}) {
    let n = indexedDB.deleteDatabase(e);
    if (t) {
      n.addEventListener(`blocked`, e => t(e.oldVersion, e));
    }
    return k(n).then(() => undefined);
  }
  var Pe = [`get`, `getKey`, `getAll`, `getAllKeys`, `count`];
  var Fe = [`put`, `add`, `delete`, `clear`];
  var j = new Map();
  function M(e, t) {
    if (!(e instanceof IDBDatabase) || !!(t in e) || typeof t != `string`) {
      return;
    }
    if (j.get(t)) {
      return j.get(t);
    }
    let n = t.replace(/FromIndex$/, ``);
    let r = t !== n;
    let i = Fe.includes(n);
    if (!(n in (r ? IDBIndex : IDBObjectStore).prototype) || !i && !Pe.includes(n)) {
      return;
    }
    let a = async function (e, ...t) {
      let a = this.transaction(e, i ? `readwrite` : `readonly`);
      let o = a.store;
      if (r) {
        o = o.index(t.shift());
      }
      return (await Promise.all([o[n](...t), i && a.done]))[0];
    };
    j.set(t, a);
    return a;
  }
  ke(e => ({
    ...e,
    get: (t, n, r) => M(t, n) || e.get(t, n, r),
    has: (t, n) => !!M(t, n) || e.has(t, n)
  }));
  try {
    if (self[`workbox:expiration:7.2.0`]) {
      _();
    }
  } catch {}
  var Ie = `workbox-expiration`;
  var N = `cache-entries`;
  var P = e => {
    let t = new URL(e, location.href);
    t.hash = ``;
    return t.href;
  };
  var Le = class {
    constructor(e) {
      this._db = null;
      this._cacheName = e;
    }
    _upgradeDb(e) {
      let t = e.createObjectStore(N, {
        keyPath: `id`
      });
      t.createIndex(`cacheName`, `cacheName`, {
        unique: false
      });
      t.createIndex(`timestamp`, `timestamp`, {
        unique: false
      });
    }
    _upgradeDbAndDeleteOldDbs(e) {
      this._upgradeDb(e);
      if (this._cacheName) {
        Ne(this._cacheName);
      }
    }
    async setTimestamp(e, t) {
      e = P(e);
      let n = {
        url: e,
        timestamp: t,
        cacheName: this._cacheName,
        id: this._getId(e)
      };
      let r = (await this.getDb()).transaction(N, `readwrite`, {
        durability: `relaxed`
      });
      await r.store.put(n);
      await r.done;
    }
    async getTimestamp(e) {
      return (await (await this.getDb()).get(N, this._getId(e)))?.timestamp;
    }
    async expireEntries(e, t) {
      let n = await this.getDb();
      let r = await n.transaction(N).store.index(`timestamp`).openCursor(null, `prev`);
      let i = [];
      let a = 0;
      while (r) {
        let n = r.value;
        if (n.cacheName === this._cacheName) {
          if (e && n.timestamp < e || t && a >= t) {
            i.push(r.value);
          } else {
            a++;
          }
        }
        r = await r.continue();
      }
      let o = [];
      for (let e of i) {
        await n.delete(N, e.id);
        o.push(e.url);
      }
      return o;
    }
    _getId(e) {
      return `${this._cacheName}|${P(e)}`;
    }
    async getDb() {
      this._db ||= await Me(Ie, 1, {
        upgrade: this._upgradeDbAndDeleteOldDbs.bind(this)
      });
      return this._db;
    }
  };
  var Re = class {
    constructor(e, t = {}) {
      this._isRunning = false;
      this._rerunRequested = false;
      this._maxEntries = t.maxEntries;
      this._maxAgeSeconds = t.maxAgeSeconds;
      this._matchOptions = t.matchOptions;
      this._cacheName = e;
      this._timestampModel = new Le(e);
    }
    async expireEntries() {
      if (this._isRunning) {
        this._rerunRequested = true;
        return;
      }
      this._isRunning = true;
      let e = this._maxAgeSeconds ? Date.now() - this._maxAgeSeconds * 1000 : 0;
      let t = await this._timestampModel.expireEntries(e, this._maxEntries);
      let n = await self.caches.open(this._cacheName);
      for (let e of t) {
        await n.delete(e, this._matchOptions);
      }
      this._isRunning = false;
      if (this._rerunRequested) {
        this._rerunRequested = false;
        me(this.expireEntries());
      }
    }
    async updateTimestamp(e) {
      await this._timestampModel.setTimestamp(e, Date.now());
    }
    async isURLExpired(e) {
      if (this._maxAgeSeconds) {
        let t = await this._timestampModel.getTimestamp(e);
        let n = Date.now() - this._maxAgeSeconds * 1000;
        return t === undefined || t < n;
      }
      return false;
    }
    async delete() {
      this._rerunRequested = false;
      await this._timestampModel.expireEntries(Infinity);
    }
  };
  var ze = class {
    constructor(e = {}) {
      this.cachedResponseWillBeUsed = async ({
        event: e,
        request: t,
        cacheName: n,
        cachedResponse: r
      }) => {
        if (!r) {
          return null;
        }
        let i = this._isResponseDateFresh(r);
        let a = this._getCacheExpiration(n);
        me(a.expireEntries());
        let o = a.updateTimestamp(t.url);
        if (e) {
          try {
            e.waitUntil(o);
          } catch {}
        }
        if (i) {
          return r;
        } else {
          return null;
        }
      };
      this.cacheDidUpdate = async ({
        cacheName: e,
        request: t
      }) => {
        let n = this._getCacheExpiration(e);
        await n.updateTimestamp(t.url);
        await n.expireEntries();
      };
      this._config = e;
      this._maxAgeSeconds = e.maxAgeSeconds;
      this._cacheExpirations = new Map();
      if (e.purgeOnQuotaError) {
        ue(() => this.deleteCacheAndMetadata());
      }
    }
    _getCacheExpiration(e) {
      if (e === y.getRuntimeName()) {
        throw new m(`expire-custom-caches-only`);
      }
      let t = this._cacheExpirations.get(e);
      if (!t) {
        t = new Re(e, this._config);
        this._cacheExpirations.set(e, t);
      }
      return t;
    }
    _isResponseDateFresh(e) {
      if (!this._maxAgeSeconds) {
        return true;
      }
      let t = this._getDateHeaderTimestamp(e);
      return t === null || t >= Date.now() - this._maxAgeSeconds * 1000;
    }
    _getDateHeaderTimestamp(e) {
      if (!e.headers.has(`date`)) {
        return null;
      }
      let t = e.headers.get(`date`);
      let n = new Date(t).getTime();
      if (isNaN(n)) {
        return null;
      } else {
        return n;
      }
    }
    async deleteCacheAndMetadata() {
      for (let [e, t] of this._cacheExpirations) {
        await self.caches.delete(e);
        await t.delete();
      }
      this._cacheExpirations = new Map();
    }
  };
  try {
    if (self[`workbox:precaching:7.2.0`]) {
      _();
    }
  } catch {}
  var Be = `__WB_REVISION__`;
  function Ve(e) {
    if (!e) {
      throw new m(`add-to-cache-list-unexpected-type`, {
        entry: e
      });
    }
    if (typeof e == `string`) {
      let t = new URL(e, location.href);
      return {
        cacheKey: t.href,
        url: t.href
      };
    }
    let {
      revision: t,
      url: n
    } = e;
    if (!n) {
      throw new m(`add-to-cache-list-unexpected-type`, {
        entry: e
      });
    }
    if (!t) {
      let e = new URL(n, location.href);
      return {
        cacheKey: e.href,
        url: e.href
      };
    }
    let r = new URL(n, location.href);
    let i = new URL(n, location.href);
    r.searchParams.set(Be, t);
    return {
      cacheKey: r.href,
      url: i.href
    };
  }
  var He = class {
    constructor() {
      this.updatedURLs = [];
      this.notUpdatedURLs = [];
      this.handlerWillStart = async ({
        request: e,
        state: t
      }) => {
        if (t) {
          t.originalRequest = e;
        }
      };
      this.cachedResponseWillBeUsed = async ({
        event: e,
        state: t,
        cachedResponse: n
      }) => {
        if (e.type === `install` && t && t.originalRequest && t.originalRequest instanceof Request) {
          let e = t.originalRequest.url;
          if (n) {
            this.notUpdatedURLs.push(e);
          } else {
            this.updatedURLs.push(e);
          }
        }
        return n;
      };
    }
  };
  var Ue = class {
    constructor({
      precacheController: e
    }) {
      this.cacheKeyWillBeUsed = async ({
        request: e,
        params: t
      }) => {
        let n = t?.cacheKey || this._precacheController.getCacheKeyForURL(e.url);
        if (n) {
          return new Request(n, {
            headers: e.headers
          });
        } else {
          return e;
        }
      };
      this._precacheController = e;
    }
  };
  try {
    if (self[`workbox:strategies:7.2.0`]) {
      _();
    }
  } catch {}
  function F(e) {
    if (typeof e == `string`) {
      return new Request(e);
    } else {
      return e;
    }
  }
  var We = class {
    constructor(e, t) {
      this._cacheKeys = {};
      Object.assign(this, t);
      this.event = t.event;
      this._strategy = e;
      this._handlerDeferred = new he();
      this._extendLifetimePromises = [];
      this._plugins = [...e.plugins];
      this._pluginStateMap = new Map();
      for (let e of this._plugins) {
        this._pluginStateMap.set(e, {});
      }
      this.event.waitUntil(this._handlerDeferred.promise);
    }
    async fetch(e) {
      let {
        event: t
      } = this;
      let n = F(e);
      if (n.mode === `navigate` && t instanceof FetchEvent && t.preloadResponse) {
        let e = await t.preloadResponse;
        if (e) {
          return e;
        }
      }
      let r = this.hasCallback(`fetchDidFail`) ? n.clone() : null;
      try {
        for (let e of this.iterateCallbacks(`requestWillFetch`)) {
          n = await e({
            request: n.clone(),
            event: t
          });
        }
      } catch (e) {
        if (e instanceof Error) {
          throw new m(`plugin-error-request-will-fetch`, {
            thrownErrorMessage: e.message
          });
        }
      }
      let i = n.clone();
      try {
        let e;
        e = await fetch(n, n.mode === `navigate` ? undefined : this._strategy.fetchOptions);
        for (let n of this.iterateCallbacks(`fetchDidSucceed`)) {
          e = await n({
            event: t,
            request: i,
            response: e
          });
        }
        return e;
      } catch (e) {
        if (r) {
          await this.runCallbacks(`fetchDidFail`, {
            error: e,
            event: t,
            originalRequest: r.clone(),
            request: i.clone()
          });
        }
        throw e;
      }
    }
    async fetchAndCachePut(e) {
      let t = await this.fetch(e);
      let n = t.clone();
      this.waitUntil(this.cachePut(e, n));
      return t;
    }
    async cacheMatch(e) {
      let t = F(e);
      let n;
      let {
        cacheName: r,
        matchOptions: i
      } = this._strategy;
      let a = await this.getCacheKey(t, `read`);
      let o = Object.assign(Object.assign({}, i), {
        cacheName: r
      });
      n = await caches.match(a, o);
      for (let e of this.iterateCallbacks(`cachedResponseWillBeUsed`)) {
        n = (await e({
          cacheName: r,
          matchOptions: i,
          cachedResponse: n,
          request: a,
          event: this.event
        })) || undefined;
      }
      return n;
    }
    async cachePut(e, t) {
      let n = F(e);
      await ve(0);
      let r = await this.getCacheKey(n, `write`);
      if (!t) {
        throw new m(`cache-put-with-no-response`, {
          url: _e(r.url)
        });
      }
      let i = await this._ensureResponseSafeToCache(t);
      if (!i) {
        return false;
      }
      let {
        cacheName: a,
        matchOptions: o
      } = this._strategy;
      let s = await self.caches.open(a);
      let c = this.hasCallback(`cacheDidUpdate`);
      let l = c ? await fe(s, r.clone(), [`__WB_REVISION__`], o) : null;
      try {
        await s.put(r, c ? i.clone() : i);
      } catch (e) {
        if (e instanceof Error) {
          if (e.name === `QuotaExceededError`) {
            await ge();
          }
          throw e;
        }
      }
      for (let e of this.iterateCallbacks(`cacheDidUpdate`)) {
        await e({
          cacheName: a,
          oldResponse: l,
          newResponse: i.clone(),
          request: r,
          event: this.event
        });
      }
      return true;
    }
    async getCacheKey(e, t) {
      let n = `${e.url} | ${t}`;
      if (!this._cacheKeys[n]) {
        let r = e;
        for (let e of this.iterateCallbacks(`cacheKeyWillBeUsed`)) {
          r = F(await e({
            mode: t,
            request: r,
            event: this.event,
            params: this.params
          }));
        }
        this._cacheKeys[n] = r;
      }
      return this._cacheKeys[n];
    }
    hasCallback(e) {
      for (let t of this._strategy.plugins) {
        if (e in t) {
          return true;
        }
      }
      return false;
    }
    async runCallbacks(e, t) {
      for (let n of this.iterateCallbacks(e)) {
        await n(t);
      }
    }
    *iterateCallbacks(e) {
      for (let t of this._strategy.plugins) {
        if (typeof t[e] == `function`) {
          let n = this._pluginStateMap.get(t);
          yield r => {
            let i = Object.assign(Object.assign({}, r), {
              state: n
            });
            return t[e](i);
          };
        }
      }
    }
    waitUntil(e) {
      this._extendLifetimePromises.push(e);
      return e;
    }
    async doneWaiting() {
      let e;
      while (e = this._extendLifetimePromises.shift()) {
        await e;
      }
    }
    destroy() {
      this._handlerDeferred.resolve(null);
    }
    async _ensureResponseSafeToCache(e) {
      let t = e;
      let n = false;
      for (let e of this.iterateCallbacks(`cacheWillUpdate`)) {
        t = (await e({
          request: this.request,
          response: t,
          event: this.event
        })) || undefined;
        n = true;
        if (!t) {
          break;
        }
      }
      if (!n) {
        if (t && t.status !== 200) {
          t = undefined;
        }
      }
      return t;
    }
  };
  var I = class {
    constructor(e = {}) {
      this.cacheName = y.getRuntimeName(e.cacheName);
      this.plugins = e.plugins || [];
      this.fetchOptions = e.fetchOptions;
      this.matchOptions = e.matchOptions;
    }
    handle(e) {
      let [t] = this.handleAll(e);
      return t;
    }
    handleAll(e) {
      if (e instanceof FetchEvent) {
        e = {
          event: e,
          request: e.request
        };
      }
      let t = e.event;
      let n = typeof e.request == `string` ? new Request(e.request) : e.request;
      let r = `params` in e ? e.params : undefined;
      let i = new We(this, {
        event: t,
        request: n,
        params: r
      });
      let a = this._getResponse(i, n, t);
      return [a, this._awaitComplete(a, i, n, t)];
    }
    async _getResponse(e, t, n) {
      await e.runCallbacks(`handlerWillStart`, {
        event: n,
        request: t
      });
      let r;
      try {
        r = await this._handle(t, e);
        if (!r || r.type === `error`) {
          throw new m(`no-response`, {
            url: t.url
          });
        }
      } catch (i) {
        if (i instanceof Error) {
          for (let a of e.iterateCallbacks(`handlerDidError`)) {
            r = await a({
              error: i,
              event: n,
              request: t
            });
            if (r) {
              break;
            }
          }
        }
        if (!r) {
          throw i;
        }
      }
      for (let i of e.iterateCallbacks(`handlerWillRespond`)) {
        r = await i({
          event: n,
          request: t,
          response: r
        });
      }
      return r;
    }
    async _awaitComplete(e, t, n, r) {
      let i;
      let a;
      try {
        i = await e;
      } catch {}
      try {
        await t.runCallbacks(`handlerDidRespond`, {
          event: r,
          request: n,
          response: i
        });
        await t.doneWaiting();
      } catch (e) {
        if (e instanceof Error) {
          a = e;
        }
      }
      await t.runCallbacks(`handlerDidComplete`, {
        event: r,
        request: n,
        response: i,
        error: a
      });
      t.destroy();
      if (a) {
        throw a;
      }
    }
  };
  var L = class e extends I {
    constructor(t = {}) {
      t.cacheName = y.getPrecacheName(t.cacheName);
      super(t);
      this._fallbackToNetwork = t.fallbackToNetwork !== false;
      this.plugins.push(e.copyRedirectedCacheableResponsesPlugin);
    }
    async _handle(e, t) {
      return (await t.cacheMatch(e)) || (t.event && t.event.type === `install` ? await this._handleInstall(e, t) : await this._handleFetch(e, t));
    }
    async _handleFetch(e, t) {
      let n;
      let r = t.params || {};
      if (this._fallbackToNetwork) {
        let i = r.integrity;
        let a = e.integrity;
        let o = !a || a === i;
        n = await t.fetch(new Request(e, {
          integrity: e.mode === `no-cors` ? undefined : a || i
        }));
        if (i && o && e.mode !== `no-cors`) {
          this._useDefaultCacheabilityPluginIfNeeded();
          await t.cachePut(e, n.clone());
        }
      } else {
        throw new m(`missing-precache-entry`, {
          cacheName: this.cacheName,
          url: e.url
        });
      }
      return n;
    }
    async _handleInstall(e, t) {
      this._useDefaultCacheabilityPluginIfNeeded();
      let n = await t.fetch(e);
      if (!(await t.cachePut(e, n.clone()))) {
        throw new m(`bad-precaching-response`, {
          url: e.url,
          status: n.status
        });
      }
      return n;
    }
    _useDefaultCacheabilityPluginIfNeeded() {
      let t = null;
      let n = 0;
      for (let [r, i] of this.plugins.entries()) {
        if (i !== e.copyRedirectedCacheableResponsesPlugin) {
          if (i === e.defaultPrecacheCacheabilityPlugin) {
            t = r;
          }
          if (i.cacheWillUpdate) {
            n++;
          }
        }
      }
      if (n === 0) {
        this.plugins.push(e.defaultPrecacheCacheabilityPlugin);
      } else if (n > 1 && t !== null) {
        this.plugins.splice(t, 1);
      }
    }
  };
  L.defaultPrecacheCacheabilityPlugin = {
    async cacheWillUpdate({
      response: e
    }) {
      if (!e || e.status >= 400) {
        return null;
      } else {
        return e;
      }
    }
  };
  L.copyRedirectedCacheableResponsesPlugin = {
    async cacheWillUpdate({
      response: e
    }) {
      if (e.redirected) {
        return await ye(e);
      } else {
        return e;
      }
    }
  };
  var Ge = class {
    constructor({
      cacheName: e,
      plugins: t = [],
      fallbackToNetwork: n = true
    } = {}) {
      this._urlsToCacheKeys = new Map();
      this._urlsToCacheModes = new Map();
      this._cacheKeysToIntegrities = new Map();
      this._strategy = new L({
        cacheName: y.getPrecacheName(e),
        plugins: [...t, new Ue({
          precacheController: this
        })],
        fallbackToNetwork: n
      });
      this.install = this.install.bind(this);
      this.activate = this.activate.bind(this);
    }
    get strategy() {
      return this._strategy;
    }
    precache(e) {
      this.addToCacheList(e);
      this._installAndActiveListenersAdded ||= (self.addEventListener(`install`, this.install), self.addEventListener(`activate`, this.activate), true);
    }
    addToCacheList(e) {
      let t = [];
      for (let n of e) {
        if (typeof n == `string`) {
          t.push(n);
        } else if (n && n.revision === undefined) {
          t.push(n.url);
        }
        let {
          cacheKey: e,
          url: r
        } = Ve(n);
        let i = typeof n != `string` && n.revision ? `reload` : `default`;
        if (this._urlsToCacheKeys.has(r) && this._urlsToCacheKeys.get(r) !== e) {
          throw new m(`add-to-cache-list-conflicting-entries`, {
            firstEntry: this._urlsToCacheKeys.get(r),
            secondEntry: e
          });
        }
        if (typeof n != `string` && n.integrity) {
          if (this._cacheKeysToIntegrities.has(e) && this._cacheKeysToIntegrities.get(e) !== n.integrity) {
            throw new m(`add-to-cache-list-conflicting-integrities`, {
              url: r
            });
          }
          this._cacheKeysToIntegrities.set(e, n.integrity);
        }
        this._urlsToCacheKeys.set(r, e);
        this._urlsToCacheModes.set(r, i);
        if (t.length > 0) {
          let e = `Workbox is precaching URLs without revision info: ${t.join(`, `)}\nThis is generally NOT safe. Learn more at https://bit.ly/wb-precache`;
          console.warn(e);
        }
      }
    }
    install(e) {
      return S(e, async () => {
        let t = new He();
        this.strategy.plugins.push(t);
        for (let [t, n] of this._urlsToCacheKeys) {
          let r = this._cacheKeysToIntegrities.get(n);
          let i = this._urlsToCacheModes.get(t);
          let a = new Request(t, {
            integrity: r,
            cache: i,
            credentials: `same-origin`
          });
          await Promise.all(this.strategy.handleAll({
            params: {
              cacheKey: n
            },
            request: a,
            event: e
          }));
        }
        let {
          updatedURLs: n,
          notUpdatedURLs: r
        } = t;
        return {
          updatedURLs: n,
          notUpdatedURLs: r
        };
      });
    }
    activate(e) {
      return S(e, async () => {
        let e = await self.caches.open(this.strategy.cacheName);
        let t = await e.keys();
        let n = new Set(this._urlsToCacheKeys.values());
        let r = [];
        for (let i of t) {
          if (!n.has(i.url)) {
            await e.delete(i);
            r.push(i.url);
          }
        }
        return {
          deletedURLs: r
        };
      });
    }
    getURLsToCacheKeys() {
      return this._urlsToCacheKeys;
    }
    getCachedURLs() {
      return [...this._urlsToCacheKeys.keys()];
    }
    getCacheKeyForURL(e) {
      let t = new URL(e, location.href);
      return this._urlsToCacheKeys.get(t.href);
    }
    getIntegrityForCacheKey(e) {
      return this._cacheKeysToIntegrities.get(e);
    }
    async matchPrecache(e) {
      let t = e instanceof Request ? e.url : e;
      let n = this.getCacheKeyForURL(t);
      if (n) {
        return (await self.caches.open(this.strategy.cacheName)).match(n);
      }
    }
    createHandlerBoundToURL(e) {
      let t = this.getCacheKeyForURL(e);
      if (!t) {
        throw new m(`non-precached-url`, {
          url: e
        });
      }
      return n => {
        n.request = new Request(e);
        n.params = Object.assign({
          cacheKey: t
        }, n.params);
        return this.strategy.handle(n);
      };
    }
  };
  var R;
  var z = () => {
    R ||= new Ge();
    return R;
  };
  try {
    if (self[`workbox:routing:7.2.0`]) {
      _();
    }
  } catch {}
  var B = e => e && typeof e == `object` ? e : {
    handle: e
  };
  var V = class {
    constructor(e, t, n = `GET`) {
      this.handler = B(t);
      this.match = e;
      this.method = n;
    }
    setCatchHandler(e) {
      this.catchHandler = B(e);
    }
  };
  var Ke = class extends V {
    constructor(e, t, n) {
      super(({
        url: t
      }) => {
        let n = e.exec(t.href);
        if (n && (t.origin === location.origin || n.index === 0)) {
          return n.slice(1);
        }
      }, t, n);
    }
  };
  var qe = class {
    constructor() {
      this._routes = new Map();
      this._defaultHandlerMap = new Map();
    }
    get routes() {
      return this._routes;
    }
    addFetchListener() {
      self.addEventListener(`fetch`, e => {
        let {
          request: t
        } = e;
        let n = this.handleRequest({
          request: t,
          event: e
        });
        if (n) {
          e.respondWith(n);
        }
      });
    }
    addCacheListener() {
      self.addEventListener(`message`, e => {
        if (e.data && e.data.type === `CACHE_URLS`) {
          let {
            payload: t
          } = e.data;
          let n = Promise.all(t.urlsToCache.map(t => {
            if (typeof t == `string`) {
              t = [t];
            }
            let n = new Request(...t);
            return this.handleRequest({
              request: n,
              event: e
            });
          }));
          e.waitUntil(n);
          if (e.ports && e.ports[0]) {
            n.then(() => e.ports[0].postMessage(true));
          }
        }
      });
    }
    handleRequest({
      request: e,
      event: t
    }) {
      let n = new URL(e.url, location.href);
      if (!n.protocol.startsWith(`http`)) {
        return;
      }
      let r = n.origin === location.origin;
      let {
        params: i,
        route: a
      } = this.findMatchingRoute({
        event: t,
        request: e,
        sameOrigin: r,
        url: n
      });
      let o = a && a.handler;
      let s = e.method;
      if (!o && this._defaultHandlerMap.has(s)) {
        o = this._defaultHandlerMap.get(s);
      }
      if (!o) {
        return;
      }
      let c;
      try {
        c = o.handle({
          url: n,
          request: e,
          event: t,
          params: i
        });
      } catch (e) {
        c = Promise.reject(e);
      }
      let l = a && a.catchHandler;
      if (c instanceof Promise && (this._catchHandler || l)) {
        c = c.catch(async r => {
          if (l) {
            try {
              return await l.handle({
                url: n,
                request: e,
                event: t,
                params: i
              });
            } catch (e) {
              if (e instanceof Error) {
                r = e;
              }
            }
          }
          if (this._catchHandler) {
            return this._catchHandler.handle({
              url: n,
              request: e,
              event: t
            });
          }
          throw r;
        });
      }
      return c;
    }
    findMatchingRoute({
      url: e,
      sameOrigin: t,
      request: n,
      event: r
    }) {
      let i = this._routes.get(n.method) || [];
      for (let a of i) {
        let i;
        let o = a.match({
          url: e,
          sameOrigin: t,
          request: n,
          event: r
        });
        if (o) {
          i = o;
          if (Array.isArray(i) && i.length === 0 || o.constructor === Object && Object.keys(o).length === 0 || typeof o == `boolean`) {
            i = undefined;
          }
          return {
            route: a,
            params: i
          };
        }
      }
      return {};
    }
    setDefaultHandler(e, t = `GET`) {
      this._defaultHandlerMap.set(t, B(e));
    }
    setCatchHandler(e) {
      this._catchHandler = B(e);
    }
    registerRoute(e) {
      if (!this._routes.has(e.method)) {
        this._routes.set(e.method, []);
      }
      this._routes.get(e.method).push(e);
    }
    unregisterRoute(e) {
      if (!this._routes.has(e.method)) {
        throw new m(`unregister-route-but-not-found-with-method`, {
          method: e.method
        });
      }
      let t = this._routes.get(e.method).indexOf(e);
      if (t > -1) {
        this._routes.get(e.method).splice(t, 1);
      } else {
        throw new m(`unregister-route-route-not-registered`);
      }
    }
  };
  var H;
  var Je = () => {
    if (!H) {
      H = new qe();
      H.addFetchListener();
      H.addCacheListener();
    }
    return H;
  };
  function U(e, t, n) {
    let r;
    if (typeof e == `string`) {
      let i = new URL(e, location.href);
      r = new V(({
        url: e
      }) => e.href === i.href, t, n);
    } else if (e instanceof RegExp) {
      r = new Ke(e, t, n);
    } else if (typeof e == `function`) {
      r = new V(e, t, n);
    } else if (e instanceof V) {
      r = e;
    } else {
      throw new m(`unsupported-route-type`, {
        moduleName: `workbox-routing`,
        funcName: `registerRoute`,
        paramName: `capture`
      });
    }
    Je().registerRoute(r);
    return r;
  }
  function Ye(e, t = []) {
    for (let n of [...e.searchParams.keys()]) {
      if (t.some(e => e.test(n))) {
        e.searchParams.delete(n);
      }
    }
    return e;
  }
  function* Xe(e, {
    ignoreURLParametersMatching: t = [/^utm_/, /^fbclid$/],
    directoryIndex: n = `index.html`,
    cleanURLs: r = true,
    urlManipulation: i
  } = {}) {
    let a = new URL(e, location.href);
    a.hash = ``;
    yield a.href;
    let o = Ye(a, t);
    yield o.href;
    if (n && o.pathname.endsWith(`/`)) {
      let e = new URL(o.href);
      e.pathname += n;
      yield e.href;
    }
    if (r) {
      let e = new URL(o.href);
      e.pathname += `.html`;
      yield e.href;
    }
    if (i) {
      let e = i({
        url: a
      });
      for (let t of e) {
        yield t.href;
      }
    }
  }
  var Ze = class extends V {
    constructor(e, t) {
      super(({
        request: n
      }) => {
        let r = e.getURLsToCacheKeys();
        for (let i of Xe(n.url, t)) {
          let t = r.get(i);
          if (t) {
            return {
              cacheKey: t,
              integrity: e.getIntegrityForCacheKey(t)
            };
          }
        }
      }, e.strategy);
    }
  };
  function Qe(e) {
    U(new Ze(z(), e));
  }
  function $e(e) {
    z().precache(e);
  }
  function et(e, t) {
    $e(e);
    Qe(t);
  }
  var tt = {
    cacheWillUpdate: async ({
      response: e
    }) => e.status === 200 || e.status === 0 ? e : null
  };
  var nt = class extends I {
    constructor(e = {}) {
      super(e);
      if (!this.plugins.some(e => `cacheWillUpdate` in e)) {
        this.plugins.unshift(tt);
      }
    }
    async _handle(e, t) {
      let n = t.fetchAndCachePut(e).catch(() => {});
      t.waitUntil(n);
      let r = await t.cacheMatch(e);
      let i;
      if (!r) {
        try {
          r = await n;
        } catch (e) {
          if (e instanceof Error) {
            i = e;
          }
        }
      }
      if (!r) {
        throw new m(`no-response`, {
          url: e.url,
          error: i
        });
      }
      return r;
    }
  };
  var rt = 172800;
  be();
  xe({
    prefix: p.cacheName.prefix,
    suffix: p.cacheName.suffix,
    runtime: p.cacheName.runtime
  });
  var it = `q`;
  var at = `xc`;
  var ot = `xhtml`;
  var st = `/rest/event/analytics`;
  var ct = `/api/auth/session`;
  var W = 200;
  var G = [p.cacheName.prefix, p.cacheName.html, p.cacheName.suffix].join(`-`);
  var lt = [p.cacheName.prefix, p.cacheName.runtime, p.cacheName.suffix].join(`-`);
  function K(e) {
    try {
      return new URL(e, self.location.origin);
    } catch {
      return null;
    }
  }
  function q(e) {
    let t = K(e);
    if (t) {
      t.pathname = te(t.pathname) ?? t.pathname;
    }
    return t;
  }
  function J(e) {
    let t = K(e);
    if (t?.origin === self.location.origin) {
      return t.href;
    } else {
      return `/`;
    }
  }
  function ut(e) {
    let t = e.trim();
    if (t.startsWith(`#`)) {
      return t;
    } else {
      return null;
    }
  }
  var Y = {
    url: null,
    accountId: null
  };
  function dt(e) {
    return typeof e == `object` && !!e && `url` in e && typeof e.url == `string` && `accountId` in e && (typeof e.accountId == `string` || e.accountId === null) && (!(`isBrowserTab` in e) || typeof e.isBrowserTab == `boolean`) && (!(`showsTarget` in e) || ft(e.showsTarget)) && (!(`handlesTarget` in e) || ft(e.handlesTarget));
  }
  function ft(e) {
    return e === undefined || typeof e == `boolean`;
  }
  function pt(e, t) {
    return new Promise(n => {
      let r = new MessageChannel();
      let i = setTimeout(() => {
        r.port1.onmessage = null;
        n(Y);
      }, W);
      r.port1.onmessage = e => {
        clearTimeout(i);
        r.port1.onmessage = null;
        if (!dt(e.data)) {
          n(Y);
          return;
        }
        n(e.data);
      };
      try {
        e.postMessage({
          type: se,
          target: t
        }, [r.port2]);
      } catch {
        clearTimeout(i);
        r.port1.onmessage = null;
        n(Y);
      }
    });
  }
  function mt(e) {
    return `focus` in e;
  }
  function ht(e, t, n) {
    return new Promise(r => {
      let i = new MessageChannel();
      let a = e => {
        clearTimeout(o);
        i.port1.close();
        r(e);
      };
      let o = setTimeout(() => a(false), W);
      i.port1.onmessage = e => a(e.data === true);
      try {
        e.postMessage({
          type: ce,
          url: t,
          accountId: n
        }, [i.port2]);
      } catch {
        a(false);
      }
    });
  }
  function X(e, t) {
    return t === undefined || e.accountId === t;
  }
  async function gt(e, t, n, r) {
    let i = e.filter(e => `focus` in e && e.visibilityState === `visible`);
    let a = await Promise.all(i.map(e => pt(e, t)));
    let o = q(t);
    return i.map((e, t) => ({
      client: e,
      state: a[t] ?? Y
    })).filter(({
      state: e
    }) => {
      if (!X(e, r)) {
        return false;
      }
      let t = e.url ? q(e.url) : null;
      if (n) {
        return !!t?.href.includes(n);
      } else if (!t || !o) {
        return false;
      } else {
        return e.showsTarget ?? t.href === o.href;
      }
    });
  }
  function _t({
    client: e,
    state: t
  }) {
    return e.frameType !== `nested` && t.isBrowserTab !== false;
  }
  async function vt() {
    try {
      return (await self.registration.getNotifications()).length > 0;
    } catch {
      return false;
    }
  }
  async function yt(e, t, n, r) {
    let i = await gt(e, t, n, r);
    if (i.length === 0) {
      return false;
    } else {
      return i.some(_t) || (await vt());
    }
  }
  function bt(e, t) {
    if (!e || !t) {
      return e;
    } else {
      return `${t}:${e}`;
    }
  }
  function xt(e, t) {
    if (!t) {
      return e;
    }
    let n = K(e);
    if (!n || n.origin !== self.location.origin) {
      return e;
    } else {
      n.searchParams.set(`pplx_account`, t);
      return n.href;
    }
  }
  function St() {
    return {
      userAgent: self.navigator.userAgent,
      platform: self.navigator.platform,
      language: self.navigator.language
    };
  }
  var Ct = 5000;
  var wt = [1000, 2000, 4000, 8000, 15000];
  async function Tt() {
    if (self.navigator.onLine !== false) {
      try {
        let e = await fetch(ct, {
          cache: `no-store`,
          credentials: `include`,
          signal: AbortSignal.timeout(Ct)
        });
        if (e.status >= 500 || e.status === 408 || e.status === 429) {
          return;
        }
        if (!e.ok) {
          return false;
        }
        let t = await e.json();
        return Object.keys(t).length > 0;
      } catch {
        return;
      }
    }
  }
  async function Et() {
    for (let e of [0, ...wt]) {
      if (e > 0) {
        await new Promise(t => setTimeout(t, e));
      }
      let t = await Tt();
      if (t !== undefined) {
        return t;
      }
    }
  }
  function Z(t, n, r) {
    return fetch(st, {
      method: `POST`,
      signal: r,
      headers: {
        "content-type": `application/json`
      },
      body: JSON.stringify({
        client_event_id: e(),
        event_name: t,
        url: n.destinationUrl ?? `/`,
        is_arc_browser: false,
        referrer: `service-worker`,
        language: self.navigator.language,
        hostname: self.location.hostname,
        source: `service-worker`,
        device_info: St(),
        event_data: {
          timestamp: Date.now(),
          campaign_id: n.campaign_id,
          notification_id: n.notification_id,
          notificationTag: n.notificationTag,
          destinationUrl: n.destinationUrl,
          dropReason: n.dropReason
        }
      })
    });
  }
  function Dt(e) {
    let t = e.searchParams;
    return (e.pathname === `/` || e.pathname === `/sidecar` || e.pathname === `/inline-assistant`) && t.has(it);
  }
  function Ot(e) {
    return e.pathname === `/new-tab-page`;
  }
  function kt(e) {
    return /^\/ms-office-addin(?:-v2)?(?:\/|$)/i.test(e.pathname);
  }
  function Q(e) {
    return (e && `data` in e ? e.data : undefined)?.campaign_id ?? e?.campaign_id;
  }
  function $(e) {
    return (e && `data` in e ? e.data : undefined)?.notification_id ?? e?.notification_id;
  }
  function At(e) {
    return e.destination === `document` || e.headers.get(`accept`)?.includes(`text/html`);
  }
  var jt = [{
    cacheWillUpdate: async ({
      response: e
    }) => e.headers.get(`cf-mitigated`) === `challenge` ? (caches.delete(G), caches.delete(lt), null) : e.status !== 200 || e.headers.get(`x-ppl-sw`) === null ? null : e,
    cacheKeyWillBeUsed: async ({
      request: e
    }) => oe(new URL(e.url))
  }, new ze({
    maxAgeSeconds: rt
  })];
  var Mt = ({
    disableHtmlCaching: e = false
  } = {}) => {
    if (!e) {
      U(({
        url: e,
        request: t
      }) => At(t) && !Dt(e) && !Ot(e) && !kt(e), new nt({
        cacheName: G,
        matchOptions: {
          ignoreVary: true
        },
        plugins: jt
      }));
    }
    let t = /(_restricted|translations)/i;
    let n = /\.(js|css|svg|woff2)$/i;
    et([{
      revision: "f067552e50c60ac10eabe4f552079241",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AcademicComposerInput__v2-CYBMDjGo.js"
    }, {
      revision: "32deb8710ba80b6648e35dd1b30a2278",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AccessLevelHelpers__v2-DFNAkhfR.js"
    }, {
      revision: "77067c291ade5683244fa61984840553",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AccountHealthPage__v2-St52jZ1H.js"
    }, {
      revision: "b133412a8de71345c872c9d54cd4cd26",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AccountSwitcherMenuItems__v2-DUAP0pWd.js"
    }, {
      revision: "41cf67e66381742f5bdf2e7ea34b28e4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AddCreditsModalChooser__v2-BYbO_MXr.js"
    }, {
      revision: "c16e4708725bd1fb40a3a54053c7d89c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AddCustomConnectorButton__v2-CUx_K6P_.js"
    }, {
      revision: "686bc9324bc441ab8d18cff09488a1ac",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AddGroupMembersModal__v2-DGK24I0r.js"
    }, {
      revision: "7b8ec181770eabb5f57074b89302d9e9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AddGroupRolesModal__v2-i1Blovqt.js"
    }, {
      revision: "55ede8759d3b0ef192762f5e0826ac9f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AddMoreCreditsModal__v2-CTEDq5rX.js"
    }, {
      revision: "179ebde27907b8e25bf8e998c5e55b8d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AddPaymentMethodButton__v2-BL64YufS.js"
    }, {
      revision: "908bee2b7cdd0b1f663b8430cc27d345",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AddRoleGroupsModal__v2-DuZdtO2e.js"
    }, {
      revision: "976bf44f1044b8e941ea150295dce43f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AddRoleMembersModal__v2-B_deASfv.js"
    }, {
      revision: "f3417c482b9bbbc0ad556d3b529e4f76",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AddSharedLimitGroupsModal__v2-CIJkvHMJ.js"
    }, {
      revision: "b4249952e54e40a6f127f33a52220698",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AddSharedLimitMembersModal__v2-1KfoNDLC.js"
    }, {
      revision: "395d15f69daf1ccbdb8b4552d9361ca7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AddTeammateModal__v2-BaDF0baD.js"
    }, {
      revision: "816c31f71619507a6c1fa8832e9fafa8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AdminSettingsButton__v2-2DYKrjYp.js"
    }, {
      revision: "7c98e1756ef59b6c8e5fc0875db871fd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AdminTips__v2-CFrBoPfU.js"
    }, {
      revision: "a9717d6683e71834fa2de3a746b75c06",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AdvancedSearchUpsellModal__v2-CHJ9alWS.js"
    }, {
      revision: "ed9b5865920c236309ffa347067596fb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AdvertisingConversionEntrySurface__v2-DFO9-ue6.js"
    }, {
      revision: "a24016c84f4492aabd06f99342b770bc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AlertModal__v2-CRvCyrrM.js"
    }, {
      revision: "332400ddc3e194f8614d5233bf2181cf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AmountPresetSelect__v2-DATYOSBY.js"
    }, {
      revision: "43d13effb00a53c3d4bd0dade752afa0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AnimateHeight__v2-Bo3Q6eXP.js"
    }, {
      revision: "b5831382915e1a4ae7c12eb8cfdd99e2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AnnouncementImageModal__v2-Bu9PB2QC.js"
    }, {
      revision: "ff8fd8fa733770fdc3f0eb32bcd60b82",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ApiPortalRedirect__v2-6_R3EvhX.js"
    }, {
      revision: "57fb7ec747f69544e199bb4629314cf8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AppBannerUpsell__v2-BMjxCwfP.js"
    }, {
      revision: "b11cd59582f36d1d04861a8f05859213",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AppDownloadQR__v2-CjGXY_mr.js"
    }, {
      revision: "19698da29710c4ebc18eb72cc72946bc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AppsMenu__v2-upwSdxHU.js"
    }, {
      revision: "70fbac2f016099367934e7a8849f86f8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AppsMode__v2-CQe8GqRy.js"
    }, {
      revision: "036c6dfcd13add32369daaa6a50aa2d1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ArchiveComputerTaskConfirmationModal__v2-Cq0mRTDn.js"
    }, {
      revision: "ac412cd3c3764795993be7a7bc4ca514",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AreaClosed__v2-DNqZEFyw.js"
    }, {
      revision: "f5090e41d9251b7e001fa35707bbe1f2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ArticleDeleteModal__v2-DmC6mU_P.js"
    }, {
      revision: "064f15f091970f3f2ba02497d1e36cd2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ArticleSectionMediaOnlyDesktop__v2-ezvyJtcd.js"
    }, {
      revision: "eb6888059219d8dc334fedd7de660b86",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ArticleSectionMediaOnlyMobile__v2-bUSHZXRO.js"
    }, {
      revision: "e70fa226f64dee3fd5db9af64d3bfe35",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ArticleSection__v2-BzY1uUrl.js"
    }, {
      revision: "7626cbf3315108f1811a5d53a2339077",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ArticleSmallCitationPile__v2-DZs-VCf1.js"
    }, {
      revision: "5bb7e80ae6ef7926d4cb765b50705679",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ArticleTitleEditModal__v2-BWKZEBgr.js"
    }, {
      revision: "9fd0f492c8d24b31e43829ccf619190f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ArtifactAdapter__v2-DdDlRp2A.js"
    }, {
      revision: "ceb5d35c818c8552dd9027ea40ea5eb6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ArtifactCommentPopover__v2-C5Dsggo3.js"
    }, {
      revision: "a6a0fff759ae16c7dd7b5f958330e774",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ArtifactCommentsContextSupport__v2-BDFJdsiH.js"
    }, {
      revision: "5e5dedb15111095e47d67b0495ef33d0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ArtifactCommentsContext__v2-sT00Weq2.js"
    }, {
      revision: "9b316c448ab63992900df1c7023d5e6e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ArtifactCommentsProvider__v2-CJZx_TjL.js"
    }, {
      revision: "b234cffbdc3c7c0e37172859c545a545",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ArtifactCommentsRail__v2-gdZxtmHB.js"
    }, {
      revision: "2963cf5ebbb89b8568accdf63f5c7390",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ArtifactImageComments__v2-Cu70q9qd.js"
    }, {
      revision: "2333f83bee2d93400735925baf9fd454",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ArtifactPanelControls__v2-DCo3-K5F.js"
    }, {
      revision: "c04f05a25df0a25abfe962621e65e540",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ArtifactSheet__v2-Dba9WMZG.js"
    }, {
      revision: "30e5b070228c4bda7f5f180fc18aff1a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Artifact__v2-BgV584Fk.js"
    }, {
      revision: "5ee80aa3695eef50fa6801c72185d545",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ArtifactsDownloadAllControl__v2-DY5oLx-I.js"
    }, {
      revision: "23fa4b1903b53ed7ceddb0a83f3dd9f6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ArtifactsFilterPopover__v2-Biat1tEf.js"
    }, {
      revision: "af06ba3c08fade556c643184d5e8f642",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ArtifactsPage__v2-DdsgJdlh.js"
    }, {
      revision: "94aba8fdde0763e0663de700685f1bfb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ArtifactsPaneSection__v2-CxfueZm1.js"
    }, {
      revision: "68ea384e9b206ddcd5f2fe7afe591e9c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AskAdvertisingMeasurementProgramRuntime__v2-hUjYLX62.js"
    }, {
      revision: "3d3d3fa6f923e4533574db20e3f17c44",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AskSignInForm__v2-cisse4hT.js"
    }, {
      revision: "9ef8ff4aaba295382dc3f63fe0b23bf6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AssetCard__v2-wZbxGxN1.js"
    }, {
      revision: "f61f1376c843e266ea49eb3dc8688086",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AssetChipPresentationStyles__v2-BMMBIdmA.js"
    }, {
      revision: "0e733caeaa6a28fc896ea98b882c991d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AssetChipShared__v2-DfZQd_Fk.js"
    }, {
      revision: "bd065f5d65b59f7fbbea739e20f69567",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AssetChip__v2-Byi1S_d3.js"
    }, {
      revision: "b4b8f55e5f3aa3cee71da20a35a497a4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AssetDiffAsset__v2-Clg6jFJ7.js"
    }, {
      revision: "80155aaf71b7e066948e33a6cbc30375",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AssetExportButton__v2-Bdv3xN5_.js"
    }, {
      revision: "1987c2707caa97e33b3c708bc3ccda9a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AssetPinButton__v2-DADi_H-N.js"
    }, {
      revision: "ac8b9344c06d6d653c57603c47082bfa",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AssetRow__v2-DcmoygCj.js"
    }, {
      revision: "e05d96625a4aed3d8ec13c75e7e4dabf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AssetsMode__v2-b-yBMVuW.js"
    }, {
      revision: "7883e0ea0aa2a15f744209e4b2fd7bd8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AudioArtifact__v2-C_RXOnh7.js"
    }, {
      revision: "837cbcb7a6976ba9e2538a67e50b9fd9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AudioPlayer__v2-C-x7tJRD.js"
    }, {
      revision: "d29840afe21ce79f662ab079ce2e565f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AutomationCanvasPreview__v2-DDR3ReJJ.js"
    }, {
      revision: "97d14c13530c36cc4b3f41e973dfe938",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AutomationCopyLoading__v2-BakE4wUx.js"
    }, {
      revision: "fdbf00866394853b551f0cd314af57c0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AutomationCreditUsage__v2-ChTSlqsi.js"
    }, {
      revision: "debb1ff1a0725ad641a66dafed2b83fd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AutomationData__v2-DWQquga5.js"
    }, {
      revision: "899c4d9e96568adbb8b8c531ec89593a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AutomationModal__v2-BTDnCLej.js"
    }, {
      revision: "72f7ce2474c110e51fd1dd2e30edfefa",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AutomationRunningIndicator__v2-CMZDsoqW.js"
    }, {
      revision: "6eb300a64a6350541ad33e4f11304da4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AutomationSharePopover__v2-Bge38fn8.js"
    }, {
      revision: "f5644858960700d83d408f66aa004a86",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AutomationSheet__v2-CNZ93vOF.js"
    }, {
      revision: "231ddeb757605a9f95c97954cbcc7c65",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AutomationSidebarLoadingContent__v2-BjZ0wjMb.js"
    }, {
      revision: "7b2c22289f4a99e68a7f50391c13b8c9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AutomationUnreadIndicator__v2-Bn-jFtkF.js"
    }, {
      revision: "2e43fa60ffba41071ef67a5d2f804772",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AutomationsAuthGate__v2-CTkeiAeb.js"
    }, {
      revision: "743f142c0873c0a46d7453aa834aa99a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AutomationsCreateMenu__v2-BillMgkM.js"
    }, {
      revision: "53dadd12773740152862d9adcf6c1d3c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AutomationsPage__v2-DcW6w5C0.js"
    }, {
      revision: "d729f93ff0d1c4f416083b4d53d23fce",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AutomationsTemplatePickerModal__v2-CiknLn3q.js"
    }, {
      revision: "fc45fe1ee924f7b5d788e22e4f2e601a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AvatarList__v2-DPKlRaZG.js"
    }, {
      revision: "3c3d4d5100aec90158d4ef4f98cfe572",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/AvatarProfilePreview__v2-BTJWhlll.js"
    }, {
      revision: "d871a148514116794b4dcbb9d1eeabc5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/BoxFilePickerModal__v2-BwzgmNoC.js"
    }, {
      revision: "da3ca3447a454e6b4863ccb15d51a95b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/BraintreeRetentionOfferModal__v2-D3uGj08I.js"
    }, {
      revision: "7cb6dee910135dec2e31a599e3540182",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/BraintreeRetentionOfferView__v2-G5A0xXww.js"
    }, {
      revision: "10c62930e7667d20d4f3a331837ee1dc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/BraintreeSubscriptionModal__v2-DI9dpxuF.js"
    }, {
      revision: "c6ea42659d728e5efae5f6309989ed36",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/BubbleWrapper__v2-CKlqBJHF.js"
    }, {
      revision: "329fb45c53e8ab010f8c70ff88c339fe",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/BulkAssetShareInput__v2-Bt5P1XXG.js"
    }, {
      revision: "a41dad85edbb955be0eab04c39b6e66e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/BulkProjectShareInput__v2-ByFS-dis.js"
    }, {
      revision: "14390709e54537255a1647f834b2bb53",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/BulkPublishedSiteShareInput__v2-UGSoYOey.js"
    }, {
      revision: "8ac54cfe705c610ec93ba6b87254bfc2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CalculatorWidget__v2-BrnZpQsQ.js"
    }, {
      revision: "15a3507d66390095ae875622ea7fad97",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CalendarSelectionModal__v2-DlJs4dpG.js"
    }, {
      revision: "bfb6c9546463cfaa106c0baaf0f97372",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Calendar__v2-76JvJLif.js"
    }, {
      revision: "4ffe16cb494cb74b0c9caa5c5853ad9b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CanonicalCard__v2-CgL-5FGT.js"
    }, {
      revision: "a548fb65e009484c7a2873cd10a25a04",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CanonicalContainer__v2-Cmqf5II6.js"
    }, {
      revision: "c35c9594e9daa6fc3a55fb15384b2ab0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CanonicalHeader__v2-DKOk-_Mp.js"
    }, {
      revision: "cefcfb05b56c8301bf58084915bbd6a8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CanonicalLinkShared__v2-DHwOpBNo.js"
    }, {
      revision: "aa244104a6cf6a529fb32a46ddd65e78",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CanonicalLink__v2-DuLk5KoW.js"
    }, {
      revision: "ad6d0094891e6827481e433ed39d3b7f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CanonicalLogoWithContainer__v2-XCNRgnOj.js"
    }, {
      revision: "322a79638f7f61d6b8343e50037a3bfc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CanonicalProvider__v2-6AYj2vx-.js"
    }, {
      revision: "28ab621c89aa593e20de8baad04742cd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CanonicalSectionHeader__v2-AXzur373.js"
    }, {
      revision: "933c85bb9d7a7edfb07c392812e556a8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CanvasPreviewContent__v2-CQA1mOqU.js"
    }, {
      revision: "4b443bc000c844407e5a7291043c0f79",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CapabilitiesStates__v2-EwYqRwVk.js"
    }, {
      revision: "f9af538348a6308e78b8921137956436",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CardGrid__v2-L4pytOgG.js"
    }, {
      revision: "3795425bd32e6f3797bc2067bf4756bd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Carousel__v2-C8bI-eZ6.js"
    }, {
      revision: "5a30019d599a54757c84a8af9fc7039f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CartaPortfolioNews__v2-CVdPuhcx.js"
    }, {
      revision: "7791717e4c1a9e40bf05c8fcf7ca64b2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CfoIndex__v2-BSxs0Hyb.js"
    }, {
      revision: "23d4a2d64dd180c9e7dfd59d301a79bd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ChannelBindingRow__v2-B-eBJJrV.js"
    }, {
      revision: "620fedf732431336dea99367d4a5f83e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ChartArtifact__v2-DEfJfnLg.js"
    }, {
      revision: "0957ea4da269ce7373c89d5299ab5be3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ChatInProjectsCoachmark__v2-C6ZQX_jy.js"
    }, {
      revision: "4c633c1c9893fedaa06abb620b829fcf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CheckSourcesSideSheet__v2-CkGfaJ1b.js"
    }, {
      revision: "37281b548b8624f7175164caaabdb510",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CheckoutLayout__v2-Jf2BxqEQ.js"
    }, {
      revision: "a3eba51df06245f335ab2f884aac386a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CheckoutTermsAgreement__v2-C2Op1OWh.js"
    }, {
      revision: "36221b22949c0ff4807fb6e8cd1f1aac",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ChromeNewTabPage__v2-Cz7vKSNh.js"
    }, {
      revision: "ef2d06fb987688431fdfb44999ad1ac5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CitationCard__v2-DKXjIcxW.js"
    }, {
      revision: "e42eefbe0a26c77eca6a592320804ba0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CitationContent__v2-Ck2BbkmW.js"
    }, {
      revision: "d70311ae6a582e755c3083a90f9bf4c2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CitationDomainBubble__v2-DYzuiqvu.js"
    }, {
      revision: "b48db388c8a5651ee7f4460cd3ab58bb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CitationDomain__v2-C494Qp4M.js"
    }, {
      revision: "35d75564930d2f3946c8def5a15c24dd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CitationFavicon__v2-Cm7_tv8L.js"
    }, {
      revision: "74e28282b0fa51483f350e38bb8ad5bd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CitationModal__v2-Drwqzv6h.js"
    }, {
      revision: "838c711bbded1cd94b5ecfbe32d2c633",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CitationPile__v2-DbVHrbwz.js"
    }, {
      revision: "f1bea5d8c9255278b9b3fdd066e0c0a0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CitationPopover__v2-COPTFxzO.js"
    }, {
      revision: "11d42a6494c2595aa019f2bb914357b4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CitationSideSheet__v2-BQw-p4R4.js"
    }, {
      revision: "0026af84541e02c83904fcc0a97036ef",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ClaimDerivation__v2-BUvTRE_n.js"
    }, {
      revision: "ac935a3df97adf98371d5e03b097e301",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ClaimMaskingContext__v2-D668hCK3.js"
    }, {
      revision: "c33721d8fc45d07e1faeb9c0fed726f8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ClaimsSideSheet__v2-ZpYiV8CJ.js"
    }, {
      revision: "cf98e7f81732f16e5c402af28c4c45fd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CloseButton__v2-CYHAAUF1.js"
    }, {
      revision: "06d9ef71c656aef833a6f07b9a151ea9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ClosedSourceSkillModal__v2-B9-GxQdo.js"
    }, {
      revision: "fd7e423224cd32b9b61bc65b03bd3c02",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CloudPickerPage__v2-DSEpQP0O.js"
    }, {
      revision: "d504ce1563a4a279bee27ec92e021521",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CodeArtifact__v2-wmhVSI3-.js"
    }, {
      revision: "aceefd2c6e461ce6e559d75bd7743fe9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CodeBlock__v2-kD6H0rLN.js"
    }, {
      revision: "9770ef8c15a9b8b8d7d143ed46f5edb5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CodeContentRenderer__v2-8GdpgI7l.js"
    }, {
      revision: "13b16a202e66e50e8490a58c5b20f60d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CodeDiffSection__v2-Eaw5GDRJ.js"
    }, {
      revision: "eef13179a01a93db0d3bbdda5b5f8875",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CodeFileContentRenderer__v2-YacsIh0U.js"
    }, {
      revision: "9e8c41b0905b2798a2236b159dcbb9fa",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CodeUnifiedDiff.utils__v2-BmhOzM56.js"
    }, {
      revision: "55f8377ecf6c2eb5567e9c497e919988",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CollapsibleSectionHeader__v2-C0PoL8XS.js"
    }, {
      revision: "30b27f096aad53185ddab4fc488e4bf9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComboBox__v2-7GJWg2mg.js"
    }, {
      revision: "695cb23f4c461c84c8a5cdec8d9a4d2c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Combobox__v2-B4vekAKI.js"
    }, {
      revision: "4610dc0dbb727f543ad7e4f51d9a6e8d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CometDownloadInstructionsModal__v2-ClvZgLZc.js"
    }, {
      revision: "bd129192e30ab52a3ec49815a274f634",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CometNtpBanner__v2-BYypQL05.js"
    }, {
      revision: "caa5eb865250efe1493ed4974d8c185b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CometWidgets__v2-BrRoQsVe.js"
    }, {
      revision: "f6403d6d7cacdbaec411b15000cb0c14",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CometZenMode__v2-D07nTBOe.js"
    }, {
      revision: "712eb1151583b38d27f4834b10a0f326",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComparisonPaywallModal__v2-Dh7RmUC2.js"
    }, {
      revision: "913907a7f4bb7d0458208ec9bff70987",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerAddCreditsUpsellModal__v2-CqYYh_EM.js"
    }, {
      revision: "155baf8f1777535c01443f78bc3c4e69",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerAffiliateBind__v2-DJB0s3im.js"
    }, {
      revision: "29a36deeecb42871bd1f54765a97254c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerAffiliateSignupGate__v2-B0HGKxxn.js"
    }, {
      revision: "2c4db71884fbc0e95ecc5217847206c3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerAssetViewerHost__v2-DINQ9X7o.js"
    }, {
      revision: "f9afafee6060fc9eea2dbbfd40e44cde",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerAssetWrapper__v2-Dk6ICGej.js"
    }, {
      revision: "fab5c036baa1595dc200f44cbdf47ff2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerAutoRefillUpsellModal__v2-2-ndhYkY.js"
    }, {
      revision: "22f4303763bde8d367566bc1493fbf34",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerCometQueryBridge__v2-BUWFp7UJ.js"
    }, {
      revision: "df95cfff295a44fcf98ab5495508cf63",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerComposerHostSurfaceContext__v2-Dj4zw5L6.js"
    }, {
      revision: "e894718cbe7854bd964d1e2b09d865c4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerConnectorDetailRoute__v2-Cf43nmi4.js"
    }, {
      revision: "ce1b2ea34f61de31671144ee78893a0c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerConnectorsPage__v2-DI1_KOK8.js"
    }, {
      revision: "92e214f725a49112abf063c92bfab842",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerCreditsBadge__v2-BUM0IPe0.js"
    }, {
      revision: "f27fd753ed2ae760c0f64747c8ae6923",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerDefaultWorkspaceSetting__v2-C1NWMvuw.js"
    }, {
      revision: "d0d17174066dcc67d51070872d83bd5c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerEducationModal__v2-BdxLmPbG.js"
    }, {
      revision: "b689db0a6e821b095b2ac21a7bb04fd9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerEffortIcon__v2-Cqh1YsFa.js"
    }, {
      revision: "dc05f78500ae14ce82f80924c3036b14",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerEmailAnnouncementBanner__v2-DavbAD9D.js"
    }, {
      revision: "0d7c063fceb8aa5720af88e0b9b5fc29",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerEmailAnnouncementModal__v2-BKxG4FMj.js"
    }, {
      revision: "68fb67f33b39d9adfadfa84d43fafd45",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerFeedbackModal__v2-DLhI5CDb.js"
    }, {
      revision: "7625365cc1931a2253a374c1b1f5cb5e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerFreeTurnsHomepageAnnouncementHigherEffortModal__v2-rXZRDxvI.js"
    }, {
      revision: "245699432966e16dc31aaf8df51055c8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerFreeTurnsHomepageAnnouncementModal__v2-Cqi7V6Ty.js"
    }, {
      revision: "3f2ae587c84a00f14e71a028f7daeb7e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerGalleryPage__v2-CRLhKeUl.js"
    }, {
      revision: "b27bee7a4211fd0daf33cd8f52cd780a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerHomeControls__v2-tjn13pv9.js"
    }, {
      revision: "6219918787e37bb9091cf63fcec1acd3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerMissingAttachmentCheck__v2-Hqei-tup.js"
    }, {
      revision: "29773d3c573e8f165aa034453e5e23e4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerMobileSplash__v2-tJ_pT2Jj.js"
    }, {
      revision: "3d7fa1b119d4c16d6005dfcbaec7552d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerOnboardingV2IntroContent__v2-DWTZbt9W.js"
    }, {
      revision: "4cba282bcae19d654c138e5924a2c822",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerOnboardingV2Modal__v2-MULuJtJ4.js"
    }, {
      revision: "3fc30f29a11fea4595d8f41c1f410c23",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerOnlyConnectorBadge__v2-DN_dy45n.js"
    }, {
      revision: "e2866163b55ae80d5cb559608f8b6aef",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerPageHeader__v2-CkJWeQxp.js"
    }, {
      revision: "255fae50b034b046997c0bfe681bebd7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerPluginCategoryRoute__v2-BiAtmBwa.js"
    }, {
      revision: "a67233a99c629e5d63b3cbe47e27d034",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerPluginDetailRoute__v2-CoU2_DRS.js"
    }, {
      revision: "62f7f636cde69838b57c61bbd0150e02",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerPluginsLoading__v2-Bx94L7BI.js"
    }, {
      revision: "0f41bb822abaf390476ac2d69963925b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerPluginsPage__v2-l7lBPsA5.js"
    }, {
      revision: "5b1abc47a562b1e8232e7291c2470e6e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerPresetsMenu__v2-C5-yzsbB.js"
    }, {
      revision: "2314d0d36f72ff2446707f0c98627b78",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerProviders__v2-B-b0THeK.js"
    }, {
      revision: "6a0621c62e0ffa594979f504656e5514",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerSetupAddCreditsFlowModal__v2-DmW65tuN.js"
    }, {
      revision: "cb00382382c7246a7e023fc66886bf35",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerSetupChecklistHomepageWidget__v2-DELU0lvJ.js"
    }, {
      revision: "f95257881125be98ace8f2863bc56b48",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerSetupInviteTeamMemberModal__v2-5EGeLdRk.js"
    }, {
      revision: "abbc4a437445e940f9b423e08c8ed1a8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerSetupNotificationsModal__v2-CcJZhWAt.js"
    }, {
      revision: "6a72ee7f1058334477c17f89ce420c81",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerSideChatSheet__v2-Bn8t2amz.js"
    }, {
      revision: "c53acc967e94fd8d0ec914aae42ec0fc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerSkillDetailRoute__v2-D6QrXX2i.js"
    }, {
      revision: "5cb1eea54c4c2335b932ef01ea509883",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerSkillsV2Page__v2-BLFavHx9.js"
    }, {
      revision: "f62c1a23f0597c87eeb58584a19df6d1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerSlackUpsellModal__v2-Bf1FJXDS.js"
    }, {
      revision: "1b485bfae42cbeada2fce0c2a947b773",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerSurfaceAdminLink__v2-DYw3dYpl.js"
    }, {
      revision: "f6a9ffba824871869c913183eab7fc22",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerTaskPageShared__v2-B8Sp_-gA.js"
    }, {
      revision: "619c8b7c55a17374683dbb16791eb44d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerTaskPage__v2-WkKu3aFo.js"
    }, {
      revision: "918e1c563a155a6bb718ffcb923d1e94",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerTerminalContext__v2-DasFE_Dk.js"
    }, {
      revision: "18de9881a071e986c1c5b13eaeaa8a08",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerThreadContent__v2-CEpIv-Ya.js"
    }, {
      revision: "e7b4d72c818fdf77b1a3d3318247ddf4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerThreadHeaderShared__v2-BOF_45D_.js"
    }, {
      revision: "45d267be40636569b554bda939eb9c20",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerThreadSheets__v2-CNUDMo5J.js"
    }, {
      revision: "092260c87d20c16e52b119d7c70191bf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerThreadStatusSummaryShared__v2-FMMfoJ_u.js"
    }, {
      revision: "88ed5854ed1cb18fd88f3d980413ff2b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerUpgradeModalChooser__v2-DsmsATJ2.js"
    }, {
      revision: "3d3116cf3af5575f3e14f9b846634dd5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerUtilitiesPage__v2-hpvfG7z2.js"
    }, {
      revision: "13245fc62f0036ddc4c6cee1209de47b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerUtilitiesRoutes__v2-Dniib7NI.js"
    }, {
      revision: "1e0bc10e744ddf02477303b5f38d3576",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ComputerWorkerSheet__v2-CmidlIBX.js"
    }, {
      revision: "32e3701a113c55b7d560de7699e18ccd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConfiguredAdvertisingMeasurementRuntime__v2-C4SY1lYX.js"
    }, {
      revision: "0c1850a5e892c9a629489accc98c1c48",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConfirmDeleteModal__v2-5BrLbmsA.js"
    }, {
      revision: "dbb6c5842e7909d633d57108a5b00718",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConfirmDeleteSourceModal__v2-DazG29f1.js"
    }, {
      revision: "eca69278d3809e505c83c74fb898adb5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConfirmDisconnectModal__v2-B_ujvABZ.js"
    }, {
      revision: "f1b2dcba8e9fed5c0e94d40f26ea05f1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConfirmModal__v2-DyWkYPjW.js"
    }, {
      revision: "d7803f9b47cba281c5f6795481772f95",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConfirmationModal__v2-CTE2IAbj.js"
    }, {
      revision: "b96aaa01a3262f8814c0c350da89a4b6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectWearablesStep__v2-B6u-bVRo.js"
    }, {
      revision: "c0da40ef3b92fca583670188107a6d8c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorAccessChoice__v2-B71CizZM.js"
    }, {
      revision: "73278e3fa9f919f52e315f193da3d583",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorAdminSettingsModal__v2-CF9nO77W.js"
    }, {
      revision: "2c4d3fd4d37eeff190f6078a3bb5668e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorAuthAction__v2-BI3VfUnp.js"
    }, {
      revision: "328f5c4f70e0cb8a5142b761e1ea97e6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorBulkAccessModal__v2-DmokIMby.js"
    }, {
      revision: "3f17b6622bbf43b7736ae269d78d4540",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorBulkEnableModal__v2-BaPvgs3H.js"
    }, {
      revision: "5731cacfa368dc4e317fde7375dd9480",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorCardActionImpl__v2-BP4UgbNd.js"
    }, {
      revision: "652fd0d9abff8522fb2c94b2b9154497",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorConnectAction__v2-DjB5kyUv.js"
    }, {
      revision: "9e4624bdb19e97060d6e44faaef37662",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorDetailContentWithCommands__v2-pEXovaaS.js"
    }, {
      revision: "5abf156e7be4d7223bbd7f87126b5c3c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorDetailModalWithCommands__v2-wusq0VA2.js"
    }, {
      revision: "c09357bc7b00d976a669179bf17fe202",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorDetailPage__v2-DU7p61dk.js"
    }, {
      revision: "208363cb494df16cbf91c4e9222ff48b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorDiscoverRowScope__v2-CWKXaOgt.js"
    }, {
      revision: "eac767c91e141f12249a6fb6c5050c00",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorEnableAccessModal__v2-Bc4clyAr.js"
    }, {
      revision: "41d140f664ddb7949db1261d743983d7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorFamilyMembersModal__v2-NWx41fB7.js"
    }, {
      revision: "d20765f3df1ea88d8dd54d0c5a9a60ae",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorForm__v2-Dsz2XM3v.js"
    }, {
      revision: "4cb64c26b05a181e031c67455e156e78",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorInstructionsEditModal__v2-5cACM0sm.js"
    }, {
      revision: "831b5398aba26b77747fd23fbbed1744",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorManageSetupModal__v2-Cl_vyY9D.js"
    }, {
      revision: "3ec16061c85d8dc850f1a89c4e043869",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorManageSetupSection__v2-DOzAxrJk.js"
    }, {
      revision: "cc2a33b2275b918cec4661723b3aafbc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorModalBySourceId__v2-KG2ikMbd.js"
    }, {
      revision: "71be5e3a04773eac462dc47fda1f688b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorModalContextShared__v2-BmTB2nfu.js"
    }, {
      revision: "0c63e35070ab301a1205f2154cf933ca",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorModalContext__v2-C7U8nE-m.js"
    }, {
      revision: "4b5e7e62172367e4a3f9efa9f24c4894",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorProductSection__v2-Mvdp0jkw.js"
    }, {
      revision: "d486698052dc259d101f49e56f6d8772",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorReconnectButton__v2-DxIDD0ia.js"
    }, {
      revision: "47bd2e7a81e78ca0aa00f977d04074f9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorSelectorPlusMenuItem__v2-Ci5en6LW.js"
    }, {
      revision: "4dc3e8625d4105ba04fc8f3d2c69a106",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorSetupActionCallout__v2-D8E3LhKz.js"
    }, {
      revision: "9c47f38546db01003b12202f8624a07b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorSkillsTable__v2-fwhux3pI.js"
    }, {
      revision: "02b28d87b8de8090d81b1f38ffc23a29",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorSourceAvatar__v2-bbW1-Rs2.js"
    }, {
      revision: "f53660b49320693fad32a9d85ef0b486",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorSourcePickerModal__v2-B41yYcmN.js"
    }, {
      revision: "a429963bdb43cb12d5ce57f01a3aac9b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorSpecificAccessSectionShared__v2-C7iswAAS.js"
    }, {
      revision: "aa6a6eecb536ae7c13ef9de9101c9eb6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorSpecificAccessSection__v2-DdqGqKWO.js"
    }, {
      revision: "8b0f8aad1e951e5d22fcc193260eac10",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorStatusRow__v2-DV8nSnBv.js"
    }, {
      revision: "3a87c120db595959d81b927483b07de0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorTaskEducationHomepageWidget__v2-Cjg2Q8w0.js"
    }, {
      revision: "b8517b45b35fab58e3febeb5094bf334",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorToolSectionsShared__v2-BBFyck1u.js"
    }, {
      revision: "2a5b65bff3aa4f449dde159b65877521",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorToolSections__v2-D6t4YVtE.js"
    }, {
      revision: "6995ad333fa68c9d108dfce298e8a0e5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorUsageDashboard__v2-DyiKHSaw.js"
    }, {
      revision: "908c6a3d168f4ad3eeebbc8ad5f9ec3a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorsConfigureModal__v2-Cs9yNB-t.js"
    }, {
      revision: "1c7580756801c756c4a377e3bf609502",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConnectorsEnableModal__v2-BCWNeTq9.js"
    }, {
      revision: "66c0dd5c94fb31866208ae281477ab80",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConsumerCheckoutContent__v2-D4fN-N4r.js"
    }, {
      revision: "ec8d6bd513a1bea17a90ccf69b4d3737",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConsumerCheckoutContinuation__v2-DLauZFP1.js"
    }, {
      revision: "2b157843d5b1064b30d13e1b816043b3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConsumerCheckoutTermsAgreement__v2-D6ol5S2A.js"
    }, {
      revision: "4ae92942cd1f85a562699c1b9794a15f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConsumerComputerOnboardingPostCheckoutModal__v2-Db08_nNG.js"
    }, {
      revision: "4f1f8a45e2d1be06a26ad1c912f751a0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ConsumerUpgradeWelcomeModal__v2-BZP5A1pW.js"
    }, {
      revision: "28ed2224a032bbaddd6f053ca01c58a0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Content__v2-B6JztWT9.js"
    }, {
      revision: "44ad4f8d321cd90bc31193c946b9f4fe",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ContextMenu__v2-DaFnbjgz.js"
    }, {
      revision: "b710a045d6bc38f57a84bc36a52c0c0d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ContextPaneFocusProvider__v2-CXjrXu_k.js"
    }, {
      revision: "729eb09cad578835efdd5aff12c30e6c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ContextPanePluginLauncher__v2-DmiCFGja.js"
    }, {
      revision: "4a443dd0f5a1dedaab53795297e3179b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ContextPaneSection__v2-woCjyoN5.js"
    }, {
      revision: "2dcc085d57960f8a5987e448fcbd089c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ContextPaneVirtualizedListVirtualized__v2-CDWo3fiL.js"
    }, {
      revision: "4f0049b1cdfab0eb0547acf10503909a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ContextSupport__v2-ga6OnOH8.js"
    }, {
      revision: "95a3cd2e49e6ad4e77a3723c008c9927",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CookieConsentPopup__v2-CVrzMqHq.js"
    }, {
      revision: "9a64220ead8f69e79ad2580f8517b1f9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CopyTextBlock__v2-BEo5wzgY.js"
    }, {
      revision: "e9e95445d3b5fb15a5644063e0289779",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CreateGroupModal__v2-BmlzU9Le.js"
    }, {
      revision: "12cd484702e4f7b63106b4ad08cda51a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CreateProjectAddStep__v2-Bo2rgibw.js"
    }, {
      revision: "ee7abe59a409f3b687b4d05a01091bb8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CreateProjectInvites__v2-hVLth2un.js"
    }, {
      revision: "75c0ae71ce04ad915e861e427378ccde",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CreateProjectSteps__v2-Clv0HGgL.js"
    }, {
      revision: "edbd04ffd2b6e79948b6143fd84ffbfa",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CreateRoleModal__v2-k7fuL5wO.js"
    }, {
      revision: "c427f04aefdc5f3ad3954817c2cb1f81",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CreateSkillMenu__v2-Dgd7z3rK.js"
    }, {
      revision: "2e7559070ff9b0b034838266d19a19b7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CreateSpaceFromSharedThreadProvider__v2-CZQk9-9a.js"
    }, {
      revision: "0046a67e98d5cc1f35b7b8466ad3ce71",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CreateSpaceModal__v2-CNnEHOm0.js"
    }, {
      revision: "7b8e1bd46ea0ca3f88654dad99092a0e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CreateTaskTrailingContent__v2-BMI9MhNP.js"
    }, {
      revision: "ec2a32de2f8de8f172483c08d1678512",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CreateTeammateModal__v2-BG9FLP0r.js"
    }, {
      revision: "b490c9ebd86e74d1cd6dd1303357485f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CredentialForm__v2-BpjzUBdv.js"
    }, {
      revision: "f92855d44b46bb531a69fa8464e86295",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CredentialRevokeConfirmModal__v2-8b5qMmTL.js"
    }, {
      revision: "1de34be03d7adca42e5e5898a09ff65e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CredentialVaultTable__v2-CmBIXxxp.js"
    }, {
      revision: "8526c04aa2aca0b9762d3d9dba086d6c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Credentials__v2-CgfbX2C-.js"
    }, {
      revision: "828d6de4d009c3e83d4db9f095093d45",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CreditBonusBanner__v2-N5bPS7a6.js"
    }, {
      revision: "af3ed7ee003fdb014cdb16b9c463550b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CreditEducationModal__v2-DM1F3azR.js"
    }, {
      revision: "5c7bacef0506ae278e55c42f7a73f273",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CreditLimitFields__v2-Cyt2H3kZ.js"
    }, {
      revision: "4dc1a084912877ceec26ec2a24a85089",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CsvArtifact__v2-DT_8q580.js"
    }, {
      revision: "50c48212b47234d1af2473f8bf2d0d0b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Cue__v2-CGxaOwjf.js"
    }, {
      revision: "707415295eafeed43225af4f659c7a64",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CurrencyConversion__v2-C509gER1.js"
    }, {
      revision: "4b148797483db788290d067ac70d6592",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/CustomCredentialFormModal__v2-Drn_5XuZ.js"
    }, {
      revision: "b2b81f07df4712220f17f1e4a2c72f95",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/D3ShapeFactories__v2-DQ3Dbjz2.js"
    }, {
      revision: "86398cbadbf9c82907d6171a7263ef15",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DataTableSection__v2-C9_rUalt.js"
    }, {
      revision: "cfaad16a14e2216d48f391a829d62797",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DataTable__v2-Ct-9uQKK.js"
    }, {
      revision: "0e02b8415895abd10b7c9c741dd92d21",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DatavizSideSheet__v2-BmP6buBt.js"
    }, {
      revision: "7a797032032b682000338bbae65b9b26",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DecisionStream__v2-CkA4857B.js"
    }, {
      revision: "68372ebbabdb752637789b5daafb862e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Decoration__v2-CzQ-c7aX.js"
    }, {
      revision: "abcc58465b60d54ac8d13a955343312a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DefaultComputerEffortBadge__v2-KlNVjSGy.js"
    }, {
      revision: "20caecebc33c9d82ab71fe75ee615bcd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DeleteAllMemoriesModal__v2-BBSHBBsf.js"
    }, {
      revision: "3aa7e7c31d4cf008adec59f32fa6d811",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DeleteGroupConfirmModal__v2-BFLLpPsH.js"
    }, {
      revision: "a3f3b7021cb21e4349403c1a0e844c48",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DeleteMemoryModal__v2-DNJgiScx.js"
    }, {
      revision: "3307696caa2b28c1d79706bf976f7755",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DeleteModal__v2-Dhy_o5qc.js"
    }, {
      revision: "c4202745b1e672dbe64190ccae80e89d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DeleteRoleConfirmModal__v2-DYftxE6l.js"
    }, {
      revision: "a2cc8efcfd44fdf07b4dd983e8456bf5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DelimiterList__v2-ChIarMvr.js"
    }, {
      revision: "ee5c64f5dec6a5df08e0b1f74cbd7ae2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DesktopShareRenderer__v2-Cugc4TDD.js"
    }, {
      revision: "734bc2b003f73c71734cfacaf53f3dd0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DesktopShareWorkflowItem__v2-Bn_73R2u.js"
    }, {
      revision: "10b906bbf7c26bef49a97165ee7564fb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DetailExampleQueries__v2-DYff4LH6.js"
    }, {
      revision: "1f82f28254f3c39d47927115dd5bf341",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DetailInformation__v2-BmZ7wSao.js"
    }, {
      revision: "f89a0746fdd6306b0ea0433ab96514f3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DetailModalHeader__v2-Zbq9ZWbv.js"
    }, {
      revision: "28dec3a62f0ec58d8ee0017a596b449a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DetailModalShell__v2-CmmOoEYu.js"
    }, {
      revision: "a3d1ca62690390ff9e2b74d406705dae",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DetailUnavailableState__v2-sdhM2bcc.js"
    }, {
      revision: "806a96dbf3c311cb3f3b277894c99bf8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DiffArtifact__v2-DdOohwdi.js"
    }, {
      revision: "495d099cc0d456d0a21a09b9e3a60ee3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DifferentiatedHomepageTitle__v2-BhOeEap-.js"
    }, {
      revision: "0c9d2d3810938591df6a8c32d65ac8e1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DisableFeatureAccessConfirmation__v2-VHWCGH9r.js"
    }, {
      revision: "9ec86a0231de0ca124e178583419ba0a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DisconnectConfirmModal__v2-djISwvdL.js"
    }, {
      revision: "e19aedf67e0f823bc6fd8396e1d8c85d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DiscountCodeBanner__v2-LXfQd4GP.js"
    }, {
      revision: "8ab69afc708a2eebe6a1201ed31ee1aa",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DiscoverArticleComposer__v2-urotBSJt.js"
    }, {
      revision: "3115932797c57a61884739bd58ddf014",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DiscoverItem__v2-BxkMRWXn.js"
    }, {
      revision: "014fac5ea1a8a226bcd95f5b44fcb5df",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DocumentHighlightOverlayShared__v2-KOBF9ZIS.js"
    }, {
      revision: "e1e78f014b0900f57aa3f593c8f50dcc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DocumentViewer__v2-bDI6cZT4.js"
    }, {
      revision: "8b0a2d204be5d6d9fe8c4665715a5a69",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DocxArtifact__v2-CcbZ3_pv.js"
    }, {
      revision: "34559a12df8ad4e38813847a732f7b73",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DollarCreditInput__v2-DUWVUwZU.js"
    }, {
      revision: "ff971e0046b492daf29ba086f22fe4e1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DollarRange__v2-DbL0Wrpm.js"
    }, {
      revision: "f1ec9ae88c1a5a8da2bd95530642ef48",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DowngradeModal__v2-HIEL1R7F.js"
    }, {
      revision: "73f9d20964edab41565728a8e2bd791d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/DynamicOrb__v2-wsrEY8kE.js"
    }, {
      revision: "ad762e5dfbec0132c5569179f466a4b2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/EditCustomSourceModal__v2-CBACesKG.js"
    }, {
      revision: "11c5de564d12917ce03fd50777f5a1bc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/EditLimitModal__v2-DLGq9D52.js"
    }, {
      revision: "30bbf4463d3d6ff77eb3abcca7a8a7ab",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/EditTemplateSourceModal__v2-Cvmp818w.js"
    }, {
      revision: "a342a6c62be0f937e523bf73b011bde5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/EducationModal__v2-Dvuopl9J.js"
    }, {
      revision: "80010fad024e1a7c67fc14fda1d49813",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/EffortRecommendationController__v2-q-KkxVRs.js"
    }, {
      revision: "c7035b1aa7921bad43b494298989f7e1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/EmbeddedIframeRenderer__v2-BGNmFkW1.js"
    }, {
      revision: "7fa50e68124b0c1d6012067d0dff0426",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/EmojiPickerContent__v2-BC7Uw4ZB.js"
    }, {
      revision: "62d674314a79cababfdf8db00e022d42",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/EmptyState__v2-DeNsYM1J.js"
    }, {
      revision: "d14a4d0fe8a1aa48b92bf3ca60f1662f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/EnterpriseCheckoutContent__v2-BuPxRbD6.js"
    }, {
      revision: "ebef3efacca4b1a5a93ea20572a1a37e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/EnterpriseComputerOnboardingV2Modal__v2-CsNn87Lx.js"
    }, {
      revision: "703fdb1ca6470e4e0613b20feea381ae",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/EnterpriseConciergeModal__v2-B5MXIy1g.js"
    }, {
      revision: "91f7b15e423b95ea4a9b74ddafd5cd2a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/EnterpriseDirectCheckoutLauncher__v2-VIKe54cI.js"
    }, {
      revision: "50d913b4e594ae37f8e153bb69cf5c80",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/EnterpriseOnboardingSurveyModal__v2-BWqMaSxT.js"
    }, {
      revision: "7f669db00faf44745d7cf125312ed419",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/EnterprisePostCheckoutSetupModal__v2-CEYWJwty.js"
    }, {
      revision: "d6efd07dd3a5b43b1f39ba14c2277225",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/EnterprisePremiumSecureUpgradeModal__v2-VN3HTFa9.js"
    }, {
      revision: "7d9b6ea78ba0608239dafb227aca3150",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/EnterpriseSeatInvoiceSummary__v2-BHw1M-cz.js"
    }, {
      revision: "65da3e623a7724c32815cd3816154cb6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/EntityGroupProvider__v2-Bs3DuC_K.js"
    }, {
      revision: "28e0f048b61480e2808416ee47144b9b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/EnvironmentSettingsComponents__v2-pWDE4iJH.js"
    }, {
      revision: "cfbb00355ff5d7eae10666f003f6022b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/EnvironmentSettingsError__v2-CFD0M65n.js"
    }, {
      revision: "082a22ea2bccd4e8c181f707245d7291",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ErrorFallback__v2-CSB-yWo4.js"
    }, {
      revision: "262ef66c4f0ea3205e7152b8f91597a7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ExpandableSearchInput__v2-CXwG2JIB.js"
    }, {
      revision: "ba488b704e1fb1445e81a5cd66ea3c73",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ExperimentalItemRendererContext__v2-SpqrSF1w.js"
    }, {
      revision: "2fa1001e47a4d37bb42485f7c3a61a54",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ExplorePage__v2-BJPrs0wi.js"
    }, {
      revision: "2f5b732a32206d96b59f543e86582632",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ExplorerShell__v2-CRhUAnAX.js"
    }, {
      revision: "86069e855ba1b09ce7c9eb8390bc6bcf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ExportDataModal__v2-DSeM6AQg.js"
    }, {
      revision: "3b679345f305cbb8a08d75fc83a18c0d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FallbackArtifact__v2-I_Rjlvj6.js"
    }, {
      revision: "fa98cee60d23cb183912240d079502a2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FeatureAccessSelector__v2-C8B-qHpH.js"
    }, {
      revision: "2130237c27dfca30cc25c7c2cd533fa6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FeedbackFooterInput__v2-BlHdfdmg.js"
    }, {
      revision: "6d40c7cafeb2227cc95ab552fed94701",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FieldLayout__v2-BaQhqm3B.js"
    }, {
      revision: "e6552ed7c654321331acd8da7c9f637b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Field__v2-s5V8DuBe.js"
    }, {
      revision: "e9374306fcfb3fe1e072da24497405da",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FileDropRegion__v2-iPp8CMQh.js"
    }, {
      revision: "70154fee3bb22dcfac33df7ba7fa2566",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FileHandleError__v2-B0bh9qgZ.js"
    }, {
      revision: "5c849602afe9606894d9daec02ba3747",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FileUploadModal__v2-DvFixOjb.js"
    }, {
      revision: "2b98022a2c98c0e956da3a16022b8827",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FileUploadSelector__v2-B2Eph_V1.js"
    }, {
      revision: "658ef6a7d250f70f04ac1373d2d5be17",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Filter__v2-20Iudscu.js"
    }, {
      revision: "8925d9ee9e4d402295bf527c679ce4e9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FinanceAssetLogo__v2-D7sTDzIH.js"
    }, {
      revision: "da3ab82382530ceb0c89795f03326290",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FinanceComposerInput__v2-7wwZTFcd.js"
    }, {
      revision: "79f6270461dcccd1de0d398d3a12f172",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FinanceComposer__v2-BOou333y.js"
    }, {
      revision: "ccb3edbb263c81a253caac1234789d54",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FinanceConnectorsModal__v2-BkowoiYl.js"
    }, {
      revision: "75ffbd6e5f9d6dc11e55f1b7fc5f28f1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FinanceKeyTickersGroup__v2-Bao5UH_f.js"
    }, {
      revision: "10d23f88cc79024b121f5eb42b1674f8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FinanceMarketOverviewSidebarSections__v2-B6UB-da7.js"
    }, {
      revision: "ddf913e72cbd736a7059c25c3fd256f6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FinanceMover__v2-B7UNo4vM.js"
    }, {
      revision: "6f3a39c967ae50548eabf92f711db63b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FinanceNavigationalSearchbarShared__v2-D5aNjoTx.js"
    }, {
      revision: "6a85e24f2788c9b5d6b6103a44f1c132",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FinanceNavigationalSearchbar__v2-CyONiN1e.js"
    }, {
      revision: "a0b8d2667ca8167e0621ff770ccfc996",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FinanceNumberFlow__v2-Clw3livM.js"
    }, {
      revision: "4e599713eb1ae379e635b1a433be5925",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FinanceOnboardingModal__v2-DP-Opw29.js"
    }, {
      revision: "58f884e17ac7197cbd86eeb7365d3cdc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FinancePortfolioPage__v2-CfWzFIfa.js"
    }, {
      revision: "8f44948ab19f4d40c82fb64cd65b31c1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FinancePriceChange__v2-Re8QMs6s.js"
    }, {
      revision: "a11e34add60f9985c5af8084c1994ebe",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FinancePriceFormatUtils__v2-DMvXJEm0.js"
    }, {
      revision: "64b84a7964b2bea3ef77862d96c4100b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FinancePublisherNews__v2-D1NUawBs.js"
    }, {
      revision: "082f03ef81925958e18abacf4f15d3f5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FinanceScreenshotBuilderModal__v2-CBo8RX4T.js"
    }, {
      revision: "2e9c12aec90982ce0318c1f79bf88138",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FinanceStockHistoryChartTooltip__v2-COdRNq9r.js"
    }, {
      revision: "378576619a86965eb2154ddd4eeaf8f4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FinanceStockHistoryChart__v2-CWHFzvv7.js"
    }, {
      revision: "d2ea6ae63b6abfe38074df2cf2d4979a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FinanceStockHistoryCurrentPrice__v2-_cOKTTe_.js"
    }, {
      revision: "7336451c1254ea3cdc17ee8cc5b52078",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FinanceStockHistoryPeriodUtils__v2-OFnHBZxq.js"
    }, {
      revision: "ff472bc2c0336ba64424caefae7c1dd4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FinanceStockHistoryShared__v2-BFmtoozd.js"
    }, {
      revision: "c968e730eaaa05e349099cad42a8f680",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FinanceStockHistory__v2-Bm6uiCz4.js"
    }, {
      revision: "b53259135a3a51b4cee39469c786e301",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FinanceSymbolExchange__v2-iCAeXf0x.js"
    }, {
      revision: "6c4131bd69925d87d6f2370c607eff2e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FinanceTransactionsExplorer__v2-fFzE2x4i.js"
    }, {
      revision: "7bb18d8bc91c778dcfd6079c46e4c1e5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FloatingAppDownload__v2-BvTljTtS.js"
    }, {
      revision: "2b4d3f2e4d628b668bbb5b8556a36cab",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FloatingCardUpsell__v2-By4CJ1yD.js"
    }, {
      revision: "68ad9a4fec53b798d49aec4b43708b8e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FloatingSignup__v2-xyJIkd50.js"
    }, {
      revision: "a8f3c33926d1f44c67823f95ded9045e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FocusedPlan__v2-CMHq50dI.js"
    }, {
      revision: "b217a600439469434fc64aaaeee9e544",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FollowUps__v2-DDS7nugF.js"
    }, {
      revision: "b74b14b674d3a3614e6bf7baa846cf42",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FollowupAttachments__v2-BMvRG6SD.js"
    }, {
      revision: "169cee6df1767be4fa5f7ddceb87ba96",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FormField__v2-CDktuSNm.js"
    }, {
      revision: "b4b0f34b6592210f3384474062d1e5ff",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FreeAllowances__v2-DsFJW1Po.js"
    }, {
      revision: "40eb90302b0e6e61de7989d330339b16",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FullAssetDownloadButton__v2-CobpTXwY.js"
    }, {
      revision: "431f982710700d3d16d3783663b741f5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/FullscreenUpsellModal__v2-DTyWUo8z.js"
    }, {
      revision: "4c91fb7daabf4fe667109e15dfa3d36c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/GammaPageLayout__v2-BnUvrMom.js"
    }, {
      revision: "d40825d069ae1c544941f5d13ca82a9f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/GateModal__v2-CKDsqBb0.js"
    }, {
      revision: "3a1d5a58fd6ef0003e5436fcaf22cfc3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/GeneratedMediaPreview__v2-J3SkndL2.js"
    }, {
      revision: "c03c4046a7b2d1d3cc287dd996944a0e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/GenericAssetFallback__v2-HH4lOlCV.js"
    }, {
      revision: "6c435ca1dd2c80f564796d0b854a1c81",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/GenericFallbackWidget__v2-ZfMKx_NJ.js"
    }, {
      revision: "381115e9c49c2cf8003f3465cc31cfef",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/GitHubAppInstallationRow__v2-Cfc8UpKf.js"
    }, {
      revision: "da86eaca288b8f7c1c5100d560b01a2d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/GitHubCommentComposer__v2-CLpkE8bD.js"
    }, {
      revision: "567114a878c88d951457984d533df281",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/GitHubInstallationsModal__v2-CJMc0sVL.js"
    }, {
      revision: "871a798dc617907d4dc2eb418d85276b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/GmailModals__v2-DVNylwv9.js"
    }, {
      revision: "5c43abd4c1b944d7e03eda3e91a9a72c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Gradient__v2-DmD-oTBQ.js"
    }, {
      revision: "30ab96d9e13373d532c0730293e51409",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/GrantsTable__v2-fBwlmuy1.js"
    }, {
      revision: "be1e4ef61e42edd8756ed92d83fb7489",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/GraphqlArtifactsPaneSection__v2-raFT_R0G.js"
    }, {
      revision: "01a8a5c2cfc73c99ef5ca3c1b35c1381",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/GridCarousel__v2-B1gIvSp3.js"
    }, {
      revision: "29707366449750aa041c4e250e9eae57",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/GridRows__v2-CErbILVU.js"
    }, {
      revision: "136d92972ea0f4df65e08abc7a53c525",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/GroupEditModal__v2-is8_jY6K.js"
    }, {
      revision: "e50d160f4677e2ac295f24b13b153219",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/GroupMemberDeleteConfirmModal__v2-BnO8JRX7.js"
    }, {
      revision: "2b544d77ad0d3c67aa36348f1befa867",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/GroupedCitationContent__v2-qftDuryR.js"
    }, {
      revision: "84d2120904dd61d4db3debfc8b058e7e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/GroupedCitationModal__v2-DkTmNa_C.js"
    }, {
      revision: "1e26eba6dfce92fe388b36e3250533d1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/GuidedFlowForm__v2--PeJslfU.js"
    }, {
      revision: "9e272f3ebe2d25812c974a19a917bf69",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/HardPaywallGateModal__v2-BjE0DNiV.js"
    }, {
      revision: "88b4c685333402cc517b70614a7e8d6c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Header__v2-DGsBT0_C.js"
    }, {
      revision: "1193ddde6624a032b1ba3cdfd3e34af2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/HealthComposerInput__v2-DxlVWHV-.js"
    }, {
      revision: "687ab44fabf442254a98fe4e5403d334",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/HealthConnectorReconnectModal__v2-B7l74otS.js"
    }, {
      revision: "82524cf4217779142a1941df9640d042",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/HealthConnectorsModal__v2-C4I-FqDy.js"
    }, {
      revision: "d12a532066e53fd0b3c178874da71f2e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/HealthGalleryTab__v2-BQqzDkT4.js"
    }, {
      revision: "e879c5e1608937b9abec9063d3c9d798",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/HealthModal__v2-Bzm22OiA.js"
    }, {
      revision: "9f41c647307caedd65880c30609201c0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/HealthOnboardingModal__v2-BvFNcsk7.js"
    }, {
      revision: "e81768b090068323e4f0ec02cc1d1e00",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/HealthPageWrapper__v2-CSvi994l.js"
    }, {
      revision: "f56542182bf1aa9b14fd3289717a8add",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/HealthProfileEditModal__v2-DAqo6w_6.js"
    }, {
      revision: "94e1b644dfc872a00476126d04c43dd4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/HidePersonalNumbers__v2-B031_yui.js"
    }, {
      revision: "ceb21f9472074b0ab884f6a16710eec0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/HighlightedCode__v2-uMMnlbpW.js"
    }, {
      revision: "9677875cd9cb231774828118e5b1dfe8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/HomePluginLauncher__v2-CXKiKK-z.js"
    }, {
      revision: "597339bfab266e1c5f86852d3d07cf74",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/HomeTopRightControls__v2-BlJkVDi_.js"
    }, {
      revision: "38d5ae5d43090fbc3b397721967af158",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/HomepageComputerHomepageWidget__v2-BUKAPSYg.js"
    }, {
      revision: "ce592d373ddca5a0d47f5e422f3fae0b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/HomepagePrimerTabs__v2-W_GZ7oUB.js"
    }, {
      revision: "69dec923c07d0cdb8f6741ecdbdb964f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/HomepageProBadgeUpsell__v2-CiRDuNE6.js"
    }, {
      revision: "1eacbc286d10b2b954a3a396e51d89cd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/HomepageTopBanner__v2-C0vUUMZ6.js"
    }, {
      revision: "91d0e7e35c03fcbc4fd053fa42e8cd2c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/HomepageWidgetUpsellSlot__v2-CQeci_dl.js"
    }, {
      revision: "01a9ac70d7edd759120839ba366ea3b2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/HomepageWidgetsSurface__v2-Lf1Vxrzn.js"
    }, {
      revision: "2fbb84a743b841a831f65930ee71588a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/HourlyTemperature__v2-DpY43sAV.js"
    }, {
      revision: "468e6e1f830b91ba78cdc99b5ea1c9cd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Html__v2-y1Wc9rfH.js"
    }, {
      revision: "cf32ed72cb91450355365bc79edfba86",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ImageAttachmentHoverPreview__v2-B0X2fnhr.js"
    }, {
      revision: "e2c17a0e67b096374c495e41a700aa8f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ImageDisplayAsset__v2-adnfESe3.js"
    }, {
      revision: "61cb0228ba484707b78a472d92c5929a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ImageGenerationUtils__v2-Q4PMZTOS.js"
    }, {
      revision: "0d9dbdf9400476873370413c41246bb4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Image__v2-CmfZv6vM.js"
    }, {
      revision: "517d6adebcb23d85d72556f26097ecf2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ImagesMode__v2-BX9WQlO8.js"
    }, {
      revision: "726357960181d94e89585a6d39b0a1e0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/InContextFollowupStateProviderShared__v2-C4pwmPcz.js"
    }, {
      revision: "4293d4b59d8aed7e7291736606253e57",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/IncentiveProModal__v2-BWWg1cnc.js"
    }, {
      revision: "9c947c3916faa6f93716f899c388afa8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/InlineCode__v2-w7KOlQMV.js"
    }, {
      revision: "bfdb03237d30abc435be28c027a173d6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/InputPillBanner__v2-BjGDA2l4.js"
    }, {
      revision: "9e22c79309dd0423524a99cc82917d6b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/InstallGateModal__v2-Dpm-5vwY.js"
    }, {
      revision: "3e2e4718eee654df576c15c5322e4a86",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/InstalledPluginsTab__v2-CFqDaKQZ.js"
    }, {
      revision: "9126f32777722546a63f711f9a37f7e5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/InstantHomepageAnnouncementModal__v2-C-C0x_ci.js"
    }, {
      revision: "d96bcec01ccf52cac7a54e744fdaba14",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Interstitial__v2-Bq4d6lNU.js"
    }, {
      revision: "697fd3e8e2a9c9412f0e726c01d27d85",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/IntlPhoneInput__v2-DaOH_H-o.js"
    }, {
      revision: "4c1b8260ed8ee1d9460c19a7658c5c40",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/IntroductionReveal__v2-BzyDl0eV.js"
    }, {
      revision: "0ac4ebf2f021c4f6c2a63624a3c85e54",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/InviteSeatCheckoutModal__v2-ZhA4lbi5.js"
    }, {
      revision: "ac6b918545c1ae84b7f61fcc5f1c62fa",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/JoinRequestSeatCapacityConfirmationModal__v2-CkndQpej.js"
    }, {
      revision: "6329d1b68c078d3a15086fd6233b933f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/KnowledgeContextKnowledgeContentRelayQuery.graphql__v2-DzmAMf7v.js"
    }, {
      revision: "5bb13f2862ba95feee0552dfdeb86ece",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/KoreanComplianceFooter__v2-kzIbAAO6.js"
    }, {
      revision: "8cf5168d38255f7bb16bf1036f869ef6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/KoreanCompliancePopover__v2-Bot0T6fI.js"
    }, {
      revision: "0ce505489355fc70001ede1740bc47b4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/LazyPluginDetailModal__v2-Doel1kg2.js"
    }, {
      revision: "ef19a8a1ec201e49d7b74c00b8b9ace6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/LazySkillCreationInfo__v2-S3gRlI0n.js"
    }, {
      revision: "1d5c90d32b3f40a5e8dcee61de33c129",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/LeaveOrgModal__v2-BaR7O2E4.js"
    }, {
      revision: "ec331d60e44b197f6fbf853767a44610",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/LeaveSpaceModal__v2-DD6VhiWH.js"
    }, {
      revision: "db62503b3cd7c53a1577e7424d488804",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/LibraryItemList__v2-BPiAnQU8.js"
    }, {
      revision: "dd1a106b4221127c1e876dd3205d300d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/LightboxImage__v2-CcNTzwDO.js"
    }, {
      revision: "a0c4f2e244927c67d556c148f5c03724",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/LightboxLayout__v2-DSSvXjW7.js"
    }, {
      revision: "924f69735b7122642fb2c82bd40edbc6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/LightboxModal__v2-OJVpUtnV.js"
    }, {
      revision: "0262510a3d08cd4ff7e8b000d9268f3a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/LightboxVideo__v2-B-Gw6ct7.js"
    }, {
      revision: "eba13c74f79a92023a9fc0f4a04df5b0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/LimitAfterSaving__v2-CpM7WQXp.js"
    }, {
      revision: "3f3c1a7d321c6370993e1184dcea4caf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/LimitedFreeTierGateModal__v2-DLK0_1vm.js"
    }, {
      revision: "f8edc8218bba2d3d98b51d00eef35f5e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/LineItems__v2-Bmh2FVkI.js"
    }, {
      revision: "5be6ecde49389cddc30dac2929277b39",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/LinkCard__v2-DQr-H3nl.js"
    }, {
      revision: "10c7916356f444ca65ed446d8575f5d0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/LinkShared__v2-CudntWfn.js"
    }, {
      revision: "2a624511128db5a7e32ae9aee4f0fdd9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Link__v2-D_y9ps2w.js"
    }, {
      revision: "19e78a84a8fdfd9b61fccfbdf6239804",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ListPageBulkActions__v2-jhdM_zRA.js"
    }, {
      revision: "80937c85c5155cbfbdad1b55a0b81d0c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ListPageLayout__v2-DjekPlu6.js"
    }, {
      revision: "0238908de72a5d3d81a40b02531229c0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ListPageSectionHeading__v2-BYQv_9v7.js"
    }, {
      revision: "ee623a4526441688a17845a6f0ae39b1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ListPageSelectAllControl__v2-O4Jd5s-f.js"
    }, {
      revision: "4eb025dd437658feb0e361708bf3b1ca",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ListPageToolbar__v2-dx52cpqv.js"
    }, {
      revision: "067e3fd22c8a4a9a2281f4580490f316",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ListPage__v2-DTgAud8v.js"
    }, {
      revision: "0b44984f80e656367b42627ad89a2e34",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/LiveExamplesGalleryGrid__v2-DgRGGanx.js"
    }, {
      revision: "072af15fff7a068a8a5b09d9a2a2212b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/LiveIndicator__v2-CH8dOCoq.js"
    }, {
      revision: "cc4ace5fce164bc59e2f8b55c11d4007",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/LiveTabs__v2-BN80vWDR.js"
    }, {
      revision: "90c08b41b1b8caf8f3ca8ab3814c9b66",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/LivemarkFlushContext__v2-CrSjxoT8.js"
    }, {
      revision: "20c0bb6de88e4acf705549a9d2f6807a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/LoadError__v2-Bxflc74q.js"
    }, {
      revision: "4825b02c578125e9c754ac76a3a98a14",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/LoadMoreSentinel__v2-DKM6kLPP.js"
    }, {
      revision: "1f6b1182a3bddca1a0dfd6de6f6de529",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/LoadMoreSentinel__v2-l9T4wUHK.js"
    }, {
      revision: "cf311b4e4a6e546ea3bac33914cb396c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Loading__v2-BOJu3rfr.js"
    }, {
      revision: "da7661785cb7eeb4ec84c24f0f74f016",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/LocationPermissionModal__v2-D8NGIrXm.js"
    }, {
      revision: "06bf70ddc031eabe38b328aef04fe64c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/LoginModal__v2-Uw0iuos8.js"
    }, {
      revision: "33a512174dac3961d6288b01a6fba2a6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/LogoIcon__v2-DiOKhiz0.js"
    }, {
      revision: "7122234078f64a66fb508bd9beb8b9f8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MCPServerModal__v2-D5aspXYN.js"
    }, {
      revision: "45988c739d0d9666ac902fa9416f0e6d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MCPServiceToolsModal__v2-CMYaZXK-.js"
    }, {
      revision: "58c59a80635d314f144251db8ad98c90",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MakeThreadPrivateConfirmationModal__v2-Clm5LC1D.js"
    }, {
      revision: "b71a7dc3ddc95eaedc644ebde8643c2b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ManageAutomationSidebar__v2-spcxDlOh.js"
    }, {
      revision: "2e0e48d0e8e34caa7423a5fda864a46c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ManageMedicalRecordsProfileStep__v2-DyoXVCqg.js"
    }, {
      revision: "dd4d324c7691906786ca34727fb923e9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ManagedGpuDialog__v2-DNyJGJxN.js"
    }, {
      revision: "a456e89ccc1b7db3697af5dc52b4d972",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ManagedGpuMenu__v2-BE_eydu3.js"
    }, {
      revision: "7ed10c41d5b372ff6d46cb457d5a491a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ManualTopupForm__v2-BJCUeB7m.js"
    }, {
      revision: "a7f475520814ff2513741084be752313",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MapModal__v2-DgsvNhNG.js"
    }, {
      revision: "9a394aeb630adb3b43b5c9dba454e96f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MapsMode__v2-BkSnZT7d.js"
    }, {
      revision: "17a618576a3cf67031c2f7e04b2243b8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MapsPreview__v2-C-TVeI0H.js"
    }, {
      revision: "feb36f18a94729944d708330984b037f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MarkSpinner__v2-BtxwooVY.js"
    }, {
      revision: "44f5dbba7d22685ebb316c43d2ad46d1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MarkdownArtifact__v2-CxFb2xmm.js"
    }, {
      revision: "4863a654725cffb584384523ae0aaa6c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MarkdownBody__v2-CxC8zlxB.js"
    }, {
      revision: "86d83a8889922f8b7da969bcbbbaa3b6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MarkdownDocumentSupport__v2-D-9iAwRZ.js"
    }, {
      revision: "8d9f28b4eb19ea36f3fc19b0421cc572",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MarkdownDocument__v2-BrE5Inav.js"
    }, {
      revision: "771c2353ec249d1261c414ade6ab1694",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MarkdownRenderer__v2-CLLFL4z8.js"
    }, {
      revision: "62f78360edf736ebd024fceb1a227456",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MarkdownResponse__v2-CPP-QYpD.js"
    }, {
      revision: "57e19c333c0909e2b0a3af28bc849acd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MarkdownStreamer__v2-C-507rWF.js"
    }, {
      revision: "31356fd2adc8f1ed34e6ee6c7ff9f5c8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MarkdownThreadLink__v2-C4UVwSxn.js"
    }, {
      revision: "ac1f72c2ca067c2f0fc64530fd2af48b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MarketplaceCardActionButton__v2-BXI5dssF.js"
    }, {
      revision: "92a31a9b2f0b4d134fae30415f21c64a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MarketplaceCard__v2-D7PbHsra.js"
    }, {
      revision: "f2fcc6d7b04e6ba6643c000db8859525",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MarketplaceDisabledStatus__v2-C8ledGKd.js"
    }, {
      revision: "52cb987de9d35edd08e605a66b91337a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MarketplaceSkeleton__v2-6-vgwMdI.js"
    }, {
      revision: "a97dd3f66a698b30b9bfc8f3eef4ec33",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MediaLightbox__v2-Cjt1t7Ju.js"
    }, {
      revision: "e5a2400ba5263a468e7bf0d5ef625403",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MemberDetailModal__v2-5Io96bPm.js"
    }, {
      revision: "12cf075c6c369667a98478d2c7fdb4fb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MemberIdentityCell__v2-BW7LzMDh.js"
    }, {
      revision: "503e8a17792683988c543fb09b4ff01b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MemberPaidSeatCapacityConfirmationModal__v2-BgEqTAHR.js"
    }, {
      revision: "9a523af2c5a088f1bc92cb4c07e4874c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MemberSetTierModal__v2-0v413TuH.js"
    }, {
      revision: "2b0ee8cfb46ad96f72ba36086cf304bd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MemoryDetailModal__v2-C6W54PE7.js"
    }, {
      revision: "535d7a801183e54d5386247b97256b5f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MemoryListModal__v2-CwSuOv6u.js"
    }, {
      revision: "a652e6b598d8b7d1503e9017ef5d5f3f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MemoryList__v2-jDtbceZK.js"
    }, {
      revision: "92e3a9a07b6e083fb2f60e56c3b4622f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MemorySearchHistoryModal__v2-C23WaKUD.js"
    }, {
      revision: "7fe1944d60e9dbc04b2476283d0c8de4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MemorySourceInspectModal__v2-kVTcLDkm.js"
    }, {
      revision: "25c815221484305c34ef9b65563416d0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MemorySourceNoteContent__v2-0Xf6ZLU8.js"
    }, {
      revision: "b4982045497536dfa4d84f6ec11eebb0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MicrosoftFilePickerModal__v2-DKlhxFKb.js"
    }, {
      revision: "82706fb0721882a63203337a4cdcc52f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MigrationAfterToolList__v2-BlHoGy-f.js"
    }, {
      revision: "f7fd295bfa3ff6afc539edf371116e76",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MigrationForceConfirmModal__v2-D1kTqjt9.js"
    }, {
      revision: "540ca8218cfb8aeed78f1261347103b5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MigrationWhyModal__v2-Gq-PyUYl.js"
    }, {
      revision: "2788479877aa52d5d27f82c7c432997f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MixedOrgInviteSeatCapacityConfirmationModal__v2-Ng1AzM32.js"
    }, {
      revision: "e893972819c4283624137471d51d71cc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MobileProductHeader__v2-DiCOOA6A.js"
    }, {
      revision: "481b1f9646252681f53c67791cc68467",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ModalUpsellSlot__v2-Bu-HAAsZ.js"
    }, {
      revision: "3c52f1da6003e8431bdcd6a379774132",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Model3DArtifact__v2-BK2oECDu.js"
    }, {
      revision: "05a7162cb6006488b6c1f5be7d4a11dd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Model3DViewer__v2-KcnL-7p_.js"
    }, {
      revision: "e4525fb401d7aa0d85a01a8d0c5c7797",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ModelProviderDefaultPermissionsRow__v2-CFJqLmuy.js"
    }, {
      revision: "8eb82f30059cc18beb9060e77e71a83b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ModesNullState__v2-fwQghKeX.js"
    }, {
      revision: "d3a585eede563aaa9a8d88d58e3ba4a7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ModifySeatsModal__v2-AirGk9G7.js"
    }, {
      revision: "d04a74c7ed3d42a3d4fec5b0b3242531",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MonthlyAllocationLimitModal__v2-gB9sejC7.js"
    }, {
      revision: "089a0d5d7bab12730b2050ceecbaf7a9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MoreInformationStep__v2-B8vULdFf.js"
    }, {
      revision: "50a58402d14b7d7d2f2f0346756e4127",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MultiStepProvider__v2-CPZkEach.js"
    }, {
      revision: "2aa03b3590f2a005462c56f568af65ce",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MultiagentHomepageAnnouncementModal__v2-DxeAvWUI.js"
    }, {
      revision: "c3a3f6d42872480ab92c5a8f849b1442",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MultiagentHomepageAnnouncementOrbit__v2-C9XR7IqE.js"
    }, {
      revision: "1993724d83cbecb412a3cb5edade0554",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MultiagentMaxUpsellVisual__v2-C5nleWJW.js"
    }, {
      revision: "ea477e71cecfb3da2dfb138aa9c24ea2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MultiplayerPage__v2-Zjbc65iT.js"
    }, {
      revision: "1ef844e69b04a4b1641dc69fcd822717",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MultiplayerRoute__v2-CZ8AVHEn.js"
    }, {
      revision: "28f15ed812d71a1d0d98f6da08866f68",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/MySkills__v2-uVqR1dOM.js"
    }, {
      revision: "c462101ece23fb9aa6ba06df5bc1b005",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/NativeDocxViewer__v2-Jh7w5sNB.js"
    }, {
      revision: "77f70555c3db202b70583e2fc7a89f45",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/NativeXlsxViewer__v2-BAXlUBQF.js"
    }, {
      revision: "44f61ef5090479e81a4621eba5ae2f81",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/NeoOnboardingPrimerRows__v2-DGD_dhBa.js"
    }, {
      revision: "d5bc0f05d92a2201bf0dd0eae3ec14ee",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/NewLabel__v2-BB8EyDF4.js"
    }, {
      revision: "c52b40f71f23da231fa445f9fa4f0563",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/NewTabSheet__v2-CUYWXm63.js"
    }, {
      revision: "0e1579e88950119483d4aa4f95742014",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/NewTeammateEntry__v2-Bevkmjis.js"
    }, {
      revision: "12802bb312910e2b85a2f1ba38d2589e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/NewsArticleCard__v2-_G1YueED.js"
    }, {
      revision: "dbcbea1a688b4f031cc57d9c9c276e23",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/NewsMode__v2-BWt4NZQA.js"
    }, {
      revision: "8c920383d7b5e68baf5b7e7cb55d0dc7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/NotFound__v2-BEE2nlru.js"
    }, {
      revision: "858b731f6555e47d1862f7c1c7694e4d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/NoticeBar__v2-BYSalt7G.js"
    }, {
      revision: "c39d5b7fca4e87006fd7b795ae8606a8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/NotificationUnreadDot__v2-D2u0yImK.js"
    }, {
      revision: "b512d6c155984cd2955148808250caa8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/NotificationsContent__v2-B_8-squf.js"
    }, {
      revision: "7d7ff8171ed5a2dd99b0fbf0241d60cd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/NotificationsListItemJoinDecision__v2-T_4mfkhC.js"
    }, {
      revision: "14f50813d0f9a84cbcdf2f163b73c8ff",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/NotificationsListItemRedesigned__v2-CV_s0SVn.js"
    }, {
      revision: "efa6a1a01b683b43a08530e6eac5b17c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/NotificationsPanel__v2-DBEPolBZ.js"
    }, {
      revision: "6cc1c6b5680ff2c6fe1852aec21f76c5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/OfficeRenderErrorBoundary__v2-DEORXPE_.js"
    }, {
      revision: "cb3e3f952aaa5766b7d8980abbeb2ccf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/OnboardingCardsGrid__v2-BgJ_u2un.js"
    }, {
      revision: "887f96ae3fd562cea1bbd4e3e59a4689",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/OneTimeJoinVerifiedOrg__v2-YYECQtNA.js"
    }, {
      revision: "15049d481d9ba021bdfe2a2361ba3b47",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/OrgAuthSetupModal__v2-BxLdMywu.js"
    }, {
      revision: "96ccab0d96d34b195b688308327c51aa",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/OrgAutoRefillFormContainerShared__v2-C1wxlfaa.js"
    }, {
      revision: "3558ea218422a1e690fb83f73263b9d8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/OrgAutoRefillFormContainer__v2-BGFzEkEe.js"
    }, {
      revision: "ce8a3085d470c06a011424a9c56696ab",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/OrgAutoRefillModal__v2-BFVlKCIj.js"
    }, {
      revision: "3747016cea050b063e8ada2c56802a06",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/OrgBillingBanner__v2-DPONbDkb.js"
    }, {
      revision: "bc51ede23c19470662eba36d407384e1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/OrgInviteModal__v2-Be5pT1s_.js"
    }, {
      revision: "616fa023248ec63bd0552139fbe69a35",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/OrgInviteSeatCapacityConfirmationModal__v2-DhLero7Q.js"
    }, {
      revision: "1a7022e4e83b7c5d9b240fc8a13f5e4b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/OrgPaymentMethodRow__v2-ucgzvE6K.js"
    }, {
      revision: "b6c5f8fafde1023b79810a2db8b792ae",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/OrgPluginDetailBreadcrumb__v2-vu3uofEI.js"
    }, {
      revision: "08bc1591743b128127b093a519f1abe2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/OrgPoolSettings__v2-6ZiN-9IP.js"
    }, {
      revision: "4feba745065764b35943c2a045a5906f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/OrgRefillModal__v2-B25A86Et.js"
    }, {
      revision: "9cb93ab5b7f4a662580ecf9ae977f832",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/OrgScopedSourceSetupModal__v2-BlyyYzLi.js"
    }, {
      revision: "8ae0e0ba7b941e539757a88ae588c95b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/OrgSharedAppsPage__v2-BotOhopI.js"
    }, {
      revision: "a022ff0e7537c9ca5778b3ab03b507f6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/OrgUsageInvoiceDetails__v2-De2Qxpzd.js"
    }, {
      revision: "f56c36a4662c860a4dc0e47d79a57c50",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/OrganizationEnvironments__v2-Ha5gVa7X.js"
    }, {
      revision: "720a851da99eb121acbb7d40a8c4fd67",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/OrganizationGitHubAccessModal__v2-CYaGI5A2.js"
    }, {
      revision: "8fa415a6f90d3976ec0531cf9a795d7c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/OrganizationPluginsTab__v2-Ck-GJpqJ.js"
    }, {
      revision: "3adbb7e904578913c96ffaaa2bdcc888",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/OrganizationRecipePicker__v2-3BYhd-gG.js"
    }, {
      revision: "551710fdfb28183482e9a79c4ac23ba7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/OtpInput__v2-D8IAzinn.js"
    }, {
      revision: "a2b8651e4a4610beeb7557f90fa562ce",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PDFViewerCore__v2-BQm0MgHz.js"
    }, {
      revision: "709507fa7a5f271c13cdea22063977f3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PageBottomCard__v2-Du88lOwZ.js"
    }, {
      revision: "a29ee7d3b51c2b5640e7c594b6de3d9e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PageBottomTeammateCarousel__v2-DiTHX7oH.js"
    }, {
      revision: "c5515b9cb1863664221d4d9b5a265746",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PageLayoutContext__v2-DD9yIXky.js"
    }, {
      revision: "988715c56882ed0acfe997f2a4f8d40e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PageLayoutScrollBridge__v2-Bck1aTNf.js"
    }, {
      revision: "9314e12e657678814be2fc7102fc779a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PageLayout__v2-HLqzJa3X.js"
    }, {
      revision: "d2b316e2590718a2dea38e26263c8079",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PageLoading__v2-Bn2XC92w.js"
    }, {
      revision: "7f86e3486e7972efdc55e06fc7a008fd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PageLoading__v2-CqL-Ozg3.js"
    }, {
      revision: "7b17220b65cc34c029bdb110bda3bcb3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Page__v2-B3T66En5.js"
    }, {
      revision: "f9fa13aa2c1cc69c5273fae2e77c6f99",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Panel__v2-EizSHJGi.js"
    }, {
      revision: "59003c1b9592db7651a7c6f6b3e34a18",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PartnerBanner__v2-PazYQ53c.js"
    }, {
      revision: "c3488f464934202cbc2568d5f4bd5aa8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PasskeySignInModal__v2-DX8cNA7B.js"
    }, {
      revision: "f4f6f5606b1e08662a03acea4ea0c4f8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PatentsComposerInput__v2-BzWl6s_b.js"
    }, {
      revision: "ea19c43cb2870c82776dc69d73b28191",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PaymentMethodModal__v2-DnVoPrJp.js"
    }, {
      revision: "e84d6bb2218bfdc9256a5e56f6cd0a83",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PaymentMethodPreview__v2-SnYA2Op7.js"
    }, {
      revision: "860bc0a24aa8b6dcdf41d3f4c576e9e3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PaywallCheckoutView__v2-BQvVsCPU.js"
    }, {
      revision: "a7895c44fc84d68628c33e318243c2ab",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PaywallV2__v2-CCQf-0q6.js"
    }, {
      revision: "3794acc588cf5bde1ab76d3e8b91c6de",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PdfArtifact__v2-BRx20LWD.js"
    }, {
      revision: "98ee2b0cb529e51436ed3531aad0c6a8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PendingFormsContext__v2-DKk7qSIB.js"
    }, {
      revision: "e49f409006dc19868bc880d48f368ff2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PendingFormsImpl__v2-BMZLTzYH.js"
    }, {
      revision: "39c068a0d529bbd845cabcac7c128af6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PendingJoinRequestModal__v2-CC8HZWxS.js"
    }, {
      revision: "42c6f828d135a729ed0f9db7f1e1f60c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PermissionGroups__v2-Cc4uPuzc.js"
    }, {
      revision: "daf889467c340e61864a5f909021d7ec",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PerplexityMap__v2-ItFc0HgA.js"
    }, {
      revision: "6ce5368ef34f2db7b40ddfcaee721ebb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PerplexityVerifiedBadge__v2-YrWxbqsl.js"
    }, {
      revision: "a029d367238958a16db6ba38db788df2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PhoneBindingModal__v2-BYwdeJwh.js"
    }, {
      revision: "f38f8d4532d718ea9d181d49af89ca75",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PhoneCallFeedback__v2-D6H-CP8M.js"
    }, {
      revision: "361eab6a77f8f8cc8531753790bf9e4f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PhoneCallWidget__v2-C2OUOisC.js"
    }, {
      revision: "759af0e71e40ed47d83ba187ef23d198",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PitchModal__v2-BA8E3i1T.js"
    }, {
      revision: "a3e515d8e40b4942f9ed140b4cf409aa",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PlaceInlineCard__v2-jfCKlOCi.js"
    }, {
      revision: "d2b2087cedbad8ce8da76a6c94193c2f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PlaceModal__v2-DwTVkepZ.js"
    }, {
      revision: "4e60c480e45719e2b3c906f7b5b09553",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PlacesModeLoader__v2-ujFCk54M.js"
    }, {
      revision: "651204866e2d6324541e7c5a503e9b6b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PlanCard__v2-CpJ-UCcT.js"
    }, {
      revision: "b93c149799da0ffe18212101291da919",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PlanDisplay__v2-CKbkviuu.js"
    }, {
      revision: "58f5404dba271437d491e48b86a4f0d2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PluginAdminSettingsModal__v2-BGLs6zv6.js"
    }, {
      revision: "09ddb0313c51cb2df3d6831bf22a23b2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PluginCategoryPage__v2-C9TVrLoJ.js"
    }, {
      revision: "705786477d99fc30a08d7d5e1f8ea18f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PluginConnectorActionDeepLink__v2-CMvX9zfp.js"
    }, {
      revision: "8cff0e1b3d8e927a94acb5ada625f213",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PluginConnectorFamilyDeepLink__v2-DdEA100d.js"
    }, {
      revision: "064069d9152e3cab24106c100f208e4e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PluginConnectorIcon__v2-fcEy9D-p.js"
    }, {
      revision: "1581ce68c554d9afa0f38491963bab8e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PluginDeleteModal__v2-CJsmCwzJ.js"
    }, {
      revision: "945837e925c02c328c0b168c82639389",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PluginDetailBreadcrumb__v2-CezR6P7j.js"
    }, {
      revision: "b29d5ab8d8efc58614a37fac10baede8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PluginDetailConnectors__v2-TIrnmIiR.js"
    }, {
      revision: "e782998125e1ffa0018482fc2ef3579b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PluginDetailContent__v2-1TFURdvj.js"
    }, {
      revision: "9d21756deae698b210591c158695478f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PluginDetailExampleQueries__v2-whCV_Zd5.js"
    }, {
      revision: "606a1dc04431af916bc1afcd8dc7fba5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PluginDetailModal__v2-D6GsNqDZ.js"
    }, {
      revision: "ced8054023b24e86c7bf1185d7c0114b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PluginDetailPageHeading__v2-CRLDDAdm.js"
    }, {
      revision: "0b2f9e360326c704c9b719203a80126b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PluginDetailPageModal__v2-BDBqKouN.js"
    }, {
      revision: "1bbceecfb5d15ac2e07dfdd0097d7991",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PluginDetailPage__v2-D1eCZ0gC.js"
    }, {
      revision: "1c1d5694f5d20b077ac5e13e7faf2896",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PluginDetailSectionTitle__v2-qeEcz3nK.js"
    }, {
      revision: "13125455daf64de9f130070cf4f5d411",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PluginDetailSection__v2-Dfo0b8f8.js"
    }, {
      revision: "0d0d574843687605b02146d9ab881bcb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PluginDetailSkills__v2-BM4LvRE9.js"
    }, {
      revision: "2122d27f2f0e09b3eefe1d9d853b9156",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PluginGithubImportModal__v2-Dv1lNyfD.js"
    }, {
      revision: "b6dfd09e58e0f78590856ca7e8679b30",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PluginIcon__v2-BDC8dyHz.js"
    }, {
      revision: "e84a153878ec5e3e7c58e32266b420c6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PluginInstallConnectionsModal__v2-BBBYQcRh.js"
    }, {
      revision: "fe133a5f0a0ac5aef1b4482cab987e13",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PluginLauncherMenu__v2-Cno76bAE.js"
    }, {
      revision: "18d3b0c461114831de4530392b65a458",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PluginOrSkillUploadModal__v2-FNIHHV51.js"
    }, {
      revision: "b6e926fd04cf7f9d2921230755080f1b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PluginOrganizationInstallRequestModal__v2-39HtV-Ta.js"
    }, {
      revision: "797e1ba705c26ecf5c3b220b1724a2f7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PluginTransferToOrgModal__v2-BG2UUyzM.js"
    }, {
      revision: "718e6c2f31660b1d874ffcc4f8a68ed3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PluginUploadModal__v2-W7koFCcH.js"
    }, {
      revision: "8f7d4198851ead1c123a76f9bca6b5c4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PluginsLink__v2-oubQK-wr.js"
    }, {
      revision: "d0ea2dbbd4446f9bfe0b335a23db1fe9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PluginsRoutes__v2-DW2VrAWW.js"
    }, {
      revision: "91c3ae429edcaf048aaf1794a2020dd5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PluginsScope__v2-CrW1MhTl.js"
    }, {
      revision: "675c6efc358b05f230b6c45d44150612",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PluginsSearchResults__v2-Br1rVkhm.js"
    }, {
      revision: "eb7e7fe6fe098cc51899d9f413aac311",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Point__v2-BDjrGnfQ.js"
    }, {
      revision: "6e9b8392cbd52d86c6271a6554ff84fa",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PopularLabel__v2-DjF92F12.js"
    }, {
      revision: "fb6515e2d9e571af95841a179f501f38",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PortfolioEmptyValue__v2-sc62nCp3.js"
    }, {
      revision: "bcd7def3a59e7e30f0b493ce9f00069e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PortfolioTaxLotsSideSheet__v2--G_OYWtQ.js"
    }, {
      revision: "2db9c359b499b44740ad54a3ddab6e9e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PplxFeatureFlagProvider__v2-Dz3zqN1w.js"
    }, {
      revision: "f2733d40c5066920ec7723b71d1d06cd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PptxPdfPreview__v2-CUw0Ukk_.js"
    }, {
      revision: "89beebd233d706b8dea15b9bf9ad15fb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PrecomputedFeatureFlagProvider__v2-XRDgvVMk.js"
    }, {
      revision: "0eedd496c2c50636eb0e0123a8af3807",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PrefilledComputerCard__v2-D7GKzEXN.js"
    }, {
      revision: "ba18a69b54cf6ef8560c3a153c03418d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PremiumSecureLossWarning__v2-cHKtJDxo.js"
    }, {
      revision: "c763b32a4ae3381dcd57a88a8e53b816",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PresentationArtifact__v2-DSF3oCKj.js"
    }, {
      revision: "7c1a674e65bc24d3f6851b9e03f9e313",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PricingPlanFeaturesSkeleton__v2-B8DCEHji.js"
    }, {
      revision: "dd5c961a152f7aac74b8e5e000f5ee99",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PrivacyBadge__v2-BfDidWpr.js"
    }, {
      revision: "627ffe8b453bcefa0dc6b23dd18eb15c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProgressIndicator__v2-CDVWd800.js"
    }, {
      revision: "42bc24ea7fe154fbc7b81033d9bc60b1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Progress__v2-tGmOhFL0.js"
    }, {
      revision: "f381ce801a991e98d19cb7e2231df8aa",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectActionsMenu__v2-Bt8i0Q-O.js"
    }, {
      revision: "0526271959a4e2c2eb33588defd13632",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectArtifactSubtitle__v2-D6RTD-BN.js"
    }, {
      revision: "e3d4154ccfb7e250705b40958dfbfb32",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectArtifactsModal__v2-B95vCXMe.js"
    }, {
      revision: "e8a2a87779e64084817cbf6e1cef7002",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectAutomationsSection__v2-D-cF0kIo.js"
    }, {
      revision: "ba6271c68074069cbd4cdccc8546b5ee",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectAutomationsSettings__v2-Dc6-ISts.js"
    }, {
      revision: "cb315bac33d3b602b8476389f55ec34f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectComposerDraftShared__v2-hxEOw5_k.js"
    }, {
      revision: "feae919ca038cf81e6e1430b7f35ea36",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectComposer__v2-BhxD5lbd.js"
    }, {
      revision: "a86914db685fa401588311b31757dc73",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectContextSection__v2-DAMAy5mB.js"
    }, {
      revision: "6d8432e29412d0fb34b872df09d98a92",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectFilesUsageModal__v2-CYNxbmxX.js"
    }, {
      revision: "cf0ed39b86e59708455e5dca8b683356",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectFilterMenuItems__v2-DcbhDYqd.js"
    }, {
      revision: "109bc795be8cee993a91f42046e72f4f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectGitHubAppInstallAction__v2-Crturibb.js"
    }, {
      revision: "dd27734b8db13c6bfcbd99a33ee9989b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectGitHubAppRepositoryPickerModalEntry__v2-DHI1yucW.js"
    }, {
      revision: "4ebda138779873baddb2872de7e9fa67",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectGitHubAppSetupResultBanner__v2-Ctd32gMg.js"
    }, {
      revision: "15b080c34a459d0f6098fcbb84c917e3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectGitHubRepositoryPicker__v2-D75akoa5.js"
    }, {
      revision: "d1f53eea2edb5b08277302fb78ffd71f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectGitHubRepositoryRow__v2-D1pxE_V5.js"
    }, {
      revision: "c3edd195843473e60ed42f189e0fc091",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectLinearAppSection__v2-CCvKIuVI.js"
    }, {
      revision: "6db19520d4d7eebe0a97325231f01ba9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectMembersPanel__v2-DnFs1kBR.js"
    }, {
      revision: "768394897f2602f03be144a6b79c622e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectMemorySettings__v2-CftjD1Zo.js"
    }, {
      revision: "7a9e4b6d8ed966c13fc9186ea69a0f7b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectMenuItems__v2-D1j8fl0g.js"
    }, {
      revision: "03c3b21ca75cc5da4a0d3b54a642b7d1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectPage__v2-C_HZl3uO.js"
    }, {
      revision: "f57aa20a48b6dac8661e2467f4a7448b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectSelector__v2-Bm2YZG4Q.js"
    }, {
      revision: "7acdd401ead6aee39caaf2e7b5f7bacf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectSettingsMobileNavigation__v2-niERREog.js"
    }, {
      revision: "4fbce0c2e9d17693f1ab495ed15728b2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectSettingsModalOpener__v2-v1fJ-vew.js"
    }, {
      revision: "6da1a7b4e685bb0e715ba78b09e5f1a5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectSettingsModal__v2-nOhuLk6i.js"
    }, {
      revision: "87c538264142ac3488707de4fa821364",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectSettingsPage__v2-Baphv1Kx.js"
    }, {
      revision: "e36471e089cfcc1991ef615f098d96e2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectSettingsSearch__v2-BOQaIclh.js"
    }, {
      revision: "7888b4e2fcc3f515914da0cb8ba4a896",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectSidebarContainer__v2-5MPrN7Zo.js"
    }, {
      revision: "4d0b9e5e64bde2fa26a477247b1c7ecb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectSkillsSettings__v2-s1eTmbIi.js"
    }, {
      revision: "2ea203bb1258f347f875847d88d9d231",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectSourceActions__v2-CVIUHTMt.js"
    }, {
      revision: "eae715b06c2fb6b60f2aba10dd600324",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectSourceCreateFolderModal__v2-DGcApc7f.js"
    }, {
      revision: "844389c86188e807396460d662e9d759",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectSourcesList__v2-DOk-chga.js"
    }, {
      revision: "4c04ba2651bca4c505e2570fe6b483ad",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectSourcesSettings__v2-DZhzXYwi.js"
    }, {
      revision: "1d87f6d8207b7e36a49fa0fce60267aa",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectTeammateCreateModal__v2-CZCcaisI.js"
    }, {
      revision: "a917896a0a2444af0cd675107d45a5b1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProjectTeammatesData__v2-C1aqzuRY.js"
    }, {
      revision: "27b83e33ac6ee4e34f62689138f7ba20",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ProtectedSettingsPageGate__v2-C3d2T0nS.js"
    }, {
      revision: "f0d292e8030a01ae916a8c5d5e9e6085",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PullRequestArtifact__v2-9F5Xja08.js"
    }, {
      revision: "59f2faa5ee67b1a45a17f7c8376426cb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PullRequestCommentComposer__v2-BOjPvUwE.js"
    }, {
      revision: "7aea0e9dfbad12b6aa2f834775b3b009",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PullRequestFinishReviewModal__v2-BBF5kzUt.js"
    }, {
      revision: "28e759d88c2e006584748b26fe6ffcff",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PullRequestGitHubConnectAction__v2-B9Pc2sdi.js"
    }, {
      revision: "7bce40b0d1cee68e81c908ebb084bc1b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PullRequestGitHubConnection__v2-BNYs5LRA.js"
    }, {
      revision: "e1901000908170d6ba8f4cd44c79b0e0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PullRequestLocalCommentsComposer__v2-BWlwM2uo.js"
    }, {
      revision: "54a6ec50140257bd0b798d94479e3d11",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PullRequestLocalCommentsShared__v2-D6D6VoOF.js"
    }, {
      revision: "c46861714a88ac13fe900821bd0e5cc2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PullRequestPreviewProviderSupport2__v2-Dj4zw5L6.js"
    }, {
      revision: "bfbd4177eb0c40acc4c494c1042eea28",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PullRequestReviewModel__v2-BOsMio0R.js"
    }, {
      revision: "98bb7d19445f0888f83fab73b1c01273",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PurchaseBonusLine__v2-DCQhKrD8.js"
    }, {
      revision: "8ff662fe9a98602a3da7b578c470356d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/PurchasedCreditsBecomeOrgCreditsModal__v2-D2G9O642.js"
    }, {
      revision: "8e9842f920777e84ef5557f635ea3134",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/QueryPrimerHomepageWidget__v2-WNzuHSbc.js"
    }, {
      revision: "1d307cbf00af924afe406a6aaabdfe04",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/QueryTextClamp__v2-CegKe57b.js"
    }, {
      revision: "2e6d619b965e1d581dcff955f801fbe0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/QuestionAttachmentsComponents__v2-ea0JrvP7.js"
    }, {
      revision: "a72c6c0ba95226d743a2260457f53ce8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/QuotaHomepageAnnouncementModal__v2-DWQwu4JM.js"
    }, {
      revision: "a2b14839bf61efcbe56c2bce6838e3c3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RadioGroup__v2-CMOqdSR-.js"
    }, {
      revision: "714095072e5505f5831b8f0f871f87d2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RateSourceModal__v2-BDjZj0h9.js"
    }, {
      revision: "c5fbc0d1489367e9c2ca4570f8c8151b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RbacMemberSettings__v2-EL4PRkC0.js"
    }, {
      revision: "441d513123eb0f08af71fc9d0e6aebfa",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RealtimeVoiceSideEffects__v2-BEz6NV5m.js"
    }, {
      revision: "1192dd90490efbe40cdb1bf858dc7978",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RecipeCreateModal__v2-Dld6ZIuu.js"
    }, {
      revision: "9473b942d7d8a31cefa4aa9325eed81c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RecipeRepositorySelectionFields__v2-DK3X5CJS.js"
    }, {
      revision: "0f160c64b8544c63fe9dbb1e8c41b5d0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Redirect__v2-Ckz0FL6a.js"
    }, {
      revision: "911ee1071b61b5774f88a25c3db69732",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ReferenceAssetFallback__v2-7U1C1voC.js"
    }, {
      revision: "c64ca0b854281f55eaf6dc27e53ebe82",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RegisteredSettingSection__v2-DkciA07g.js"
    }, {
      revision: "e98039e4aea48a04f7d3bc016dba17a1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RegisteredSetting__v2-DGqkhZl9.js"
    }, {
      revision: "74aff283ca9e64b586fd67b991a9ad30",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RelatedQuerySourceIcons__v2-D-BxwXTs.js"
    }, {
      revision: "0ae942c9cf2211da9c92279725eea6bc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RemoveFinanceProfileModal__v2-DpJPvmR-.js"
    }, {
      revision: "8474849e9aa70fc0f658dd7cd8bcc714",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RemoveGroupRoleConfirmModal__v2-BdXgSEiD.js"
    }, {
      revision: "5ae9e585b8b5dec5e9c5c1c29c779872",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RemoveMemberConfirmModal__v2-ClHkTI1_.js"
    }, {
      revision: "f781f4c838a618e5c4ca3e494a55410b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RemovePlaidConnectionModal__v2-BuhyYiLF.js"
    }, {
      revision: "2d1131d5fb42deb062607f365dc637f8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RemoveRoleGroupConfirmModal__v2-CsF4Ultc.js"
    }, {
      revision: "9236112e3dda3ae6490d3dace1a8527d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RemoveSharedLimitConfirmation__v2-CKeXqH9c.js"
    }, {
      revision: "3df0b8c917411465349b5b0faaa2c7c7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RemoveSharedLimitGroupConfirmModal__v2-DqSg439O.js"
    }, {
      revision: "47a5f1e91fabe4d821695730ea126ad9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RemoveSharedLimitMemberConfirmModal__v2-C25MR4hO.js"
    }, {
      revision: "64c5be9cb95318bbb40feed098b9432b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RenameEntityModal__v2-5V1FGqiG.js"
    }, {
      revision: "29935eb67f0930c58fce3dd210ba2b95",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ReorderableSpacesTable__v2-DjfJSc-C.js"
    }, {
      revision: "534c26cb08da5e731ba5f4c621545629",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ReportModal__v2-BI4zK7lf.js"
    }, {
      revision: "79e10605f2ccc60d5d5cfd6f6c4f60bd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RequestAccessAccountSwitcher__v2-ACxLDiDm.js"
    }, {
      revision: "f5e686d12f59ea9be8dc9d08a5829ddd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RequestAccessModal__v2-B_VaS9T9.js"
    }, {
      revision: "2c805dea1e798bae80125e5f5274b8a0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RequestTierUpgradeModal__v2-J7zhjsb3.js"
    }, {
      revision: "e19e2652fab94b659253b8107767f457",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ResizableInput__v2-BsK30lrJ.js"
    }, {
      revision: "2c0c0415150c683a4d09bafea5c3df60",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ResponsiveHeader__v2-CKWlOiV6.js"
    }, {
      revision: "8db689b9d311a518a22a581a356a35d0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RestrictedComputerFilePanel__v2-DfVu8N9I.js"
    }, {
      revision: "ad0156c3f8ab170e03e35dbc75fabdea",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RestrictedFeatureRelayProvider__v2-BFJFVqkx.js"
    }, {
      revision: "d481afd987dc1bbc697256b2f4d90baf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ResultsLabel__v2-BeyW5rhe.js"
    }, {
      revision: "31d1bde9521805aad70def8d7f6073bc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RetentionOfferView__v2-Dt47Jcru.js"
    }, {
      revision: "cc4485f7caebea20eda47c7e9bffef08",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ReviewRequestModal__v2-CZWhgUsp.js"
    }, {
      revision: "6b90eb55d08d70f33e7c1d1fb0050ad4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Reviews__v2-AjKon80N.js"
    }, {
      revision: "1dd5b08a57edfcbab695764810acf998",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RoleBadge__v2-D1bTgFpQ.js"
    }, {
      revision: "df72506615c985db105660a4003a25d9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RoleComputerEffortPolicySection__v2-9ILXJLdc.js"
    }, {
      revision: "732e780176c0cc4499c56334d37e19a8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RoleComputerPolicyDraftFields__v2-B7zBBt7i.js"
    }, {
      revision: "614dc499f8bd1896f2a2b7ee6ba114f1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RoleComputerSpeedPolicySection__v2-Dfe8_kks.js"
    }, {
      revision: "76307da1680545074aa4ebed7f60f3ab",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RoleEditModal__v2-BYs1PAze.js"
    }, {
      revision: "0dde89ffc6e6e7b109be733404f499dc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RoleMemberDeleteConfirmModal__v2-xUxrWq03.js"
    }, {
      revision: "3c58a6aa19ad17277ba1ded949c6039b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RoleMemberInvitePolicySection__v2-DjSQCDU4.js"
    }, {
      revision: "a6673754086d235127b90d9c5f3a5236",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RoleNameField__v2-DoI-ahQQ.js"
    }, {
      revision: "901e31c94ede215ef47074783bfc3910",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RolePolicySelectRow__v2-AZfHFN7j.js"
    }, {
      revision: "3d773cfcf38066c36de3f205553fd4c7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/RoleSelectList__v2-pKJ4wKZc.js"
    }, {
      revision: "e3d19dc86682986494dfb17dedc2c6ce",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SavedThreadRoute__v2-Br6C5-ps.js"
    }, {
      revision: "b16b3495d960943a3abd1386a192f875",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ScheduledQueryDisplay__v2-BUAXL_wo.js"
    }, {
      revision: "7652ad2f892d7e61c44677070c34434c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ScheduledTaskEducationHomepageWidget__v2-DDLyTouH.js"
    }, {
      revision: "9930d24c8c383246f8429a4ecbeb1e16",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ScimManagedBadge__v2-D-9aa46h.js"
    }, {
      revision: "7e0175ca8b9c909a4ceb26c9664d47bd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ScopedSourceSetupModal__v2-CbqWK-3W.js"
    }, {
      revision: "a95eb7ac5d15798646d8283a8cf2d7c1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ScrollArea__v2-CgfinF1r.js"
    }, {
      revision: "c644039ceb558e188d0813b5d1c44ffa",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ScrollArea__v2-CkubZZ0a.js"
    }, {
      revision: "a8c48d06079e2fb327cbd0fa3c691aeb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ScrollFadeContainer__v2-B5x95Ngf.js"
    }, {
      revision: "ce4bce27bbc15953e9fc83571702a8df",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SearchComponentsRoute__v2-DFln5V4e.js"
    }, {
      revision: "479eb7772ecc34c37d1b0a7f688cdb07",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SearchEducationModal__v2-zBXQr596.js"
    }, {
      revision: "0037d58431208bcc3a800f21f2cb66c6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SearchFilterBar__v2-BRcS4MKN.js"
    }, {
      revision: "fc5e038d1589ad5a603670fe65b1bb7b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SearchModelMenuItemIcon__v2-D07I90eO.js"
    }, {
      revision: "609f17728bc6771ee6a33e031d4b1f50",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SearchModelMenuItems__v2-DX1Wt__h.js"
    }, {
      revision: "75185b0bae47f3e207db9a38cbacf76b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SearchModelMenu__v2-BCoNKRFp.js"
    }, {
      revision: "4e9f7d0399f80f121967376473acb3a5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SearchPageProviderShared__v2-bDNi8TbU.js"
    }, {
      revision: "25de39a87869c27165b43fbeed081165",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SearchSuggestedRefiners__v2-xmCgG4Cw.js"
    }, {
      revision: "3b6438fae129331093c9beb0c84daef0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SearchThreadFooter__v2-D89APmEo.js"
    }, {
      revision: "54d312e4e9412eee24d0f58c4d8a465b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SearchThreadPageControls__v2-CoNlFGlU.js"
    }, {
      revision: "6a2587452a6b98cdefa4ff75653cb785",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SeatCapacityConfirmationModal__v2-DPqSlkA1.js"
    }, {
      revision: "90bf5ecf77205140fc14f48cb5167ebc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SeatPaymentMethodModal__v2-DPfJDwDy.js"
    }, {
      revision: "00ee6acfe260424cf9b0557ce9883d00",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SecurityCollectionPage__v2-DYHlkl7p.js"
    }, {
      revision: "239123f116b47cc52f5daae761e9385f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SegmentedControl__v2-CkrhueVp.js"
    }, {
      revision: "1a049a4518241abf26b4610ce96eac9b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SelectDropdown__v2-CPci_OgN.js"
    }, {
      revision: "16347c22115db0d55c7f0f54669a0fee",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SelectionGroup__v2-CKjrmkwl.js"
    }, {
      revision: "0ec42171597384087173b4089731215e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SelectionPopover__v2-BfjhjgZH.js"
    }, {
      revision: "8e82bc8dfdb46a5373e1de7be3c4d843",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Sender__v2-BXEXfZgJ.js"
    }, {
      revision: "7c09717c6b1d4a43038859ec72ac803e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SessionWorkersContext__v2-CO8tuWaB.js"
    }, {
      revision: "3119f3991505006be449286912786dfa",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SessionsItems__v2-CMd9OM6x.js"
    }, {
      revision: "3c2aec7f298e066d0f925f4174e34215",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SessionsPage__v2-BCW2mcuB.js"
    }, {
      revision: "f59fb2582bce5428ce0e86b1ae793ae0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SetDefaultLimitModal__v2-BDK0A2oX.js"
    }, {
      revision: "8cdb03ce0200130692a33951b1f6c3f0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SetSharedLimitModal__v2-DPrGohmv.js"
    }, {
      revision: "a314cc756917baaf2b41852295939e0b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SettingsGroup__v2-DPQNJ2_M.js"
    }, {
      revision: "e25eee9207a9d46f8626f98cb535839d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SettingsModalOpener__v2-Bc6zxSGn.js"
    }, {
      revision: "88ad5e79dc9a391214515ddde899604f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SettingsModal__v2-BCO64kXB.js"
    }, {
      revision: "9ed2ae21a16b5f175fa8008ff4a12759",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SettingsRow__v2-BPd2VqKv.js"
    }, {
      revision: "b634056ce100a713d94f8c351273cde1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SettingsSearchProviderShared__v2-12ef9sDy.js"
    }, {
      revision: "bca13ae21ae1dd288aad6af37d292d92",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SetupChoiceCard__v2-BRANyDF2.js"
    }, {
      revision: "ebd48d93a5bcc741bcb57015557a93b9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SetupUBBModal__v2-Dczd8tFi.js"
    }, {
      revision: "03956629ab944d78f867d91effdd7580",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ShareAccessMakeOwnerModal__v2-DXtDH5Aj.js"
    }, {
      revision: "f79357a2545454023d4e9bf75a9020f0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ShareAccessRemoveModal__v2-CfzOeWM2.js"
    }, {
      revision: "44c7932650cfe029d28fc1d3cb42ad9a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ShareAccessRow__v2-DdRU2O5W.js"
    }, {
      revision: "1bb08229893f1617031ffa3c4b33083e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ShareAccessSelfDowngradeModal__v2-BZkic5JR.js"
    }, {
      revision: "cd6da0bd9f55045e215eab694654cee0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ShareAccess__v2-BksjXie0.js"
    }, {
      revision: "674bbcc210aa218e33f5fa827b011930",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ShareAddCombobox__v2-eOX7v7GG.js"
    }, {
      revision: "edb0a19267300bb4d24e8bb011ce8de3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ShareAddInput__v2-B3eKmbX_.js"
    }, {
      revision: "e4ff3cd27be1dd5d364018f3fbdec8fe",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ShareButton__v2-BcPRoFg6.js"
    }, {
      revision: "49dff10fce5ac2702a017bda3ed10ce0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ShareCopyLinkButton__v2-CSiBJDcS.js"
    }, {
      revision: "7a0f70c0ecd2ae32b1fcec6e936c92f4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ShareGeneralAccess__v2-0-JAIPhe.js"
    }, {
      revision: "cbf50af82418318b2ae03981ddfcb043",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SharePopoverHeader__v2-Ba3gBnQm.js"
    }, {
      revision: "583a34400a830f7eac71ad17d8940f83",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SharePopover__v2-B5OYb_Dh.js"
    }, {
      revision: "f73460d53a16510f3e34f328c1465791",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ShareableUserMentionLink__v2-SRasq_bL.js"
    }, {
      revision: "12429a1a844fa6d2e07d404054c4073d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SharedAutomationCreation__v2-BBz-8fRr.js"
    }, {
      revision: "2bc545365e95d081231cf8b88b06aaf6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SharedThreadCreateSpaceContext__v2-oAk7rs7B.js"
    }, {
      revision: "420f65b02639b499762a4d6c65b08eeb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Shared__v2-Dk1mrKr3.js"
    }, {
      revision: "b46858fb2054913e837a3b6c22b1989f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SheerIDModal__v2-CXMLN71_.js"
    }, {
      revision: "6a1a57544554f6cd86fc3ec4f9a98cf7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SheerIdRedirectModal__v2-BSjhWRDK.js"
    }, {
      revision: "6bfafa28442b63f94b8aea7de23bfbe4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ShimmerPrimitive__v2-DPsyVPe8.js"
    }, {
      revision: "18f1ac92c3499cf60ed3daf7dd3cd310",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SideContentBody__v2-CbUrVwDo.js"
    }, {
      revision: "ccd63ed1aa26ba09580b459f4c34fc49",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SideFileViewer__v2-DBe33v6X.js"
    }, {
      revision: "921e7e1f6495f4e5411b894a256cd07f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SidePDFViewer__v2-Hmgrbdhi.js"
    }, {
      revision: "e5705149c4c9c05c5bfef43563ca738b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SidebarProjectCreationContext__v2-jEsrFnSI.js"
    }, {
      revision: "aea2abc047e635bbefd4ce3809265494",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SidebarSdkMarble__v2-pF6gHgTc.js"
    }, {
      revision: "4f120d26ddbe22c0891b3adfd051f5e6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SidebarSdkMultiplayerProjectRows__v2-CkNFxHwD.js"
    }, {
      revision: "9963895c15f8d715f481e9c5ee6c2b0b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SidebarSdkVisitorCreateCard__v2-BoT9s4q0.js"
    }, {
      revision: "90c651558cc966c81a8bf3f438d505c8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SidebarSdk__v2-udLXmYXp.js"
    }, {
      revision: "60b6474c1477983d16d8530338a3cb81",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SidebarTeammateCreateCard__v2-DznoErL0.js"
    }, {
      revision: "67b7d9c42f8e7985424c33582b386374",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SidebarTeammatesRelayQuery.graphql__v2-CpO_kCtB.js"
    }, {
      revision: "ead693e763c4ef4d6970e01f9ccf5725",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SidebarTeammates_viewer.graphql__v2-B97EBJfm.js"
    }, {
      revision: "77c59b4f193a902cffc7de9f0475a43f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SidebarThreadRenameModal__v2-BQndGHPe.js"
    }, {
      revision: "25f1997263a2a9bac567705d7aa52f32",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SidebarUpsellCard__v2-DF3mGNpn.js"
    }, {
      revision: "4e1017cede41432d815a20c806690af7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SidecarSourcesModal__v2-C1nm8V4J.js"
    }, {
      revision: "3616cc82fc89b0e060b9188473b30546",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SimpleCommandPalette__v2-zQ_a1Qi7.js"
    }, {
      revision: "2a7160f2de8d36268425096721e1a36d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillActionsMenu__v2-DAe5g-UT.js"
    }, {
      revision: "6b4d463370089d43e3c3bc5678545b4f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillAdminSettingsModal__v2-A99UpuGh.js"
    }, {
      revision: "2744afca3a1216dbb129d0189cd6439a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillAutoApplyIndicator__v2-30sfwPe_.js"
    }, {
      revision: "85da511a11ab6048e2efdc241dab959a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillBrainAttribution__v2-euOSb5lq.js"
    }, {
      revision: "7c7675ef2dea6c279ef90b4ab1ef1805",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillCard__v2-C69qvwSI.js"
    }, {
      revision: "710451a734f6eb262678e77b10d628d5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillCreationInfo__v2-DkpwOBjJ.js"
    }, {
      revision: "f6197db93749e90bc430bd08d0e6825f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillDeleteModal__v2-BYDdLE9X.js"
    }, {
      revision: "a6414f293a5ad17064859bcdb406695b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillDetailContent__v2-CLXoFhJW.js"
    }, {
      revision: "a7a93d24d95d71ab37fe89adc15752c2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillDetailContent__v2-ozi1LgKK.js"
    }, {
      revision: "5f559a2b915993aa86ce41fdced267f2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillDetailFiles__v2-DALalUKe.js"
    }, {
      revision: "4820918d8d29c3346486f4e4b2228bc3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillDetailModal__v2-DmmqBeJr.js"
    }, {
      revision: "ea3560923c22a603581365420c1ef11a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillDetailPageModal__v2-BUqgc3Kl.js"
    }, {
      revision: "6fb343c0f3ba40fdd2c27440a7bbb718",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillDetailPage__v2-CSJJ0-4l.js"
    }, {
      revision: "e634b37714c5b0affe572f501a78cd47",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillDiscardEditsModal__v2-D9Fl_8C8.js"
    }, {
      revision: "2bbb53083e2fe542603ff98fb1717baf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillEnabledSwitch__v2-Bux9Hdgr.js"
    }, {
      revision: "ed42d3faed16843df968c7c258a0b529",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillFileContent__v2-BIRgo8qv.js"
    }, {
      revision: "77284f9c68b9effce252b3f0468e5fb7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillFileEditorModal__v2-D_ReMNyc.js"
    }, {
      revision: "e45ad01a4d35409bee54e999bee58681",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillFileViewer__v2-B6Fhs1jz.js"
    }, {
      revision: "fe6a32450380546831874f93c300b1b6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillFilesSection__v2-Brt_wTBz.js"
    }, {
      revision: "ed9abffccff919fa3c13296c1aaf98e3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillImportConflictModal__v2-BkOXp3vY.js"
    }, {
      revision: "94f0b4c4b079754baba293011d123e5d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillModalDispatcher__v2-B3UiL3ZM.js"
    }, {
      revision: "25d249de6004e9c299e33cd06914a4ee",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillModalErrorState__v2-BQGg0mGG.js"
    }, {
      revision: "f0f668e3e8c6629d9bd58ca4c2c81742",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillModalLoadingState__v2-DoyMtWSv.js"
    }, {
      revision: "d07f9bc7d19ccf29fbf15aac35864996",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillOrganizationInstallRequestModal__v2-COCc3g1m.js"
    }, {
      revision: "696613620f782db71fb783122af98537",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillRenameModal__v2-DAjCowKR.js"
    }, {
      revision: "155b50c3f1df4f87d9ef73fb7376dd0a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillReplaceConfirmModal__v2-C4dMiEWw.js"
    }, {
      revision: "668c32ea00534c72d85bfb6adefe70ba",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillShareModal__v2-ChxB-A54.js"
    }, {
      revision: "83760b753d4f8f2edc3bccb6dae95ee8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillSharePanel__v2-pp67Vf74.js"
    }, {
      revision: "d8a8005eb0ba08c0d468423431af75ee",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillSidebar__v2-Dy8NpErX.js"
    }, {
      revision: "0cdce9bec59657d80d134c245f5ab6c9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillStatusFilter__v2-BdVYWiYw.js"
    }, {
      revision: "19fa9b1ffe368928e9be3572798293ff",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillTransferToOrgModal__v2-kcZVoJU7.js"
    }, {
      revision: "6236d1c2eac1cb950ac116b314d60635",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillUploadModal__v2-ZQ9giVx9.js"
    }, {
      revision: "a56b9104d3321f67233e4929e5ca03b3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillVersionCompareError__v2-sqTdixXn.js"
    }, {
      revision: "46f781c3d8ac5b2f8b8477af19f5592a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillVersionCompare__v2-nIv--tyy.js"
    }, {
      revision: "7a97ad91be114aea97336d22d417ea71",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SkillsList__v2-Bkfi1_CN.js"
    }, {
      revision: "37aeda4a640f4f991694c1211e60f5b5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SlideConverter__v2-cs6I-u3J.js"
    }, {
      revision: "97cb069d3705b64dd2be612deac07633",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SlideProcessor__v2-CSTbyZEo.js"
    }, {
      revision: "3d86b8796b1675d39251f95c406de02e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Slider__v2-Dia1xkwF.js"
    }, {
      revision: "ced7ba2ee7784a6936f8e0da3dd82bca",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SortableSidePanelTabs__v2-BDo-3anU.js"
    }, {
      revision: "33db9ee173d33e96dc5e748ecf4e48f3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SourcesBrowserFiles__v2-k2AQLFJv.js"
    }, {
      revision: "38a9b5ef526d9c423ae6573f6cccb89d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SourcesBrowserMemory__v2-rqVz8v3m.js"
    }, {
      revision: "e589bf5a4f1f42b17cb631136ba8c3e9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SpaceAccessDowngradeConfirmationModal__v2-Cm3LCNjp.js"
    }, {
      revision: "feda7c204dad0ba02f3a579d60e89431",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SpaceAskInputProvidersShared__v2-D7LX3EI9.js"
    }, {
      revision: "7074a392b704809f645e09eaa06027bd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SpaceCredentialsSettingsSection__v2-DiqcwsS0.js"
    }, {
      revision: "8caa391eff3b0e7a3e06c2a2616a49c8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SpaceDeleteConfirmationModal__v2-BC_91Lq1.js"
    }, {
      revision: "ba5f14235be182ded4b6f5dd38b9bf69",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SpaceFormFields__v2-BB8zl2I1.js"
    }, {
      revision: "dc36717ad1a24e2b7359b2a3e92d1fc6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SpacePageWrapper__v2-BxeE-UEC.js"
    }, {
      revision: "e77c571398b166f4cae9926d5cf8910f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SpacePill__v2-DIpYn-xW.js"
    }, {
      revision: "d25aacdf49ecee02d6106a8b97f34dd3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SpaceProjectThreadsRelayQuery.graphql__v2-CVgGMIWY.js"
    }, {
      revision: "1b592fea29fd637e0278afbff4538530",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SpacePublishToOrgToggleShared__v2-BYIDkDBH.js"
    }, {
      revision: "65e59e26716a304fa8d965cdc36e09dc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SpaceSelectModal__v2-C4qOhzWU.js"
    }, {
      revision: "9566ba1fea2d551dd3e734b188b2c653",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SpaceShareModal__v2-BJKiDXFT.js"
    }, {
      revision: "b5e5cbd4ed57ee56f45640a9d9a1e788",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SpaceSharingPanel__v2-CNk5r083.js"
    }, {
      revision: "1545774e4052fa5314350da12d411f93",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SpaceSidebarPrimitives__v2-C1A8Lsjn.js"
    }, {
      revision: "0cb41d79b0c9b7e5cd66da41a3e1a181",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SpaceSlackBindingReplaceModal__v2-CDk68ZgW.js"
    }, {
      revision: "b41d2e8419bd86d001bd4bd36ed39cf2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SpaceSlackBindingUnbindModal__v2-DBDkbBYP.js"
    }, {
      revision: "4c83c2cd13b7f578ed355d38b32dc256",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SpaceSlackChannelPickerModal__v2-CeCZ6D6o.js"
    }, {
      revision: "6a5999b8774eb84f2426b769e56ff140",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SpaceTeamsBindingReplaceModal__v2-CsBvHj9y.js"
    }, {
      revision: "e22f935e747eb98ca30d6d6f7241bd61",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SpaceTeamsBindingUnbindModal__v2-CsRfXbgf.js"
    }, {
      revision: "3ac49fd5aa358758dafaf5094ec5add8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SpaceTeamsChannelPickerModal__v2-CLJMd5iM.js"
    }, {
      revision: "f14ddcd51f3d115e6d587b45b5d8cdef",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SpacesPageWrapper__v2-CdF9FX3x.js"
    }, {
      revision: "052073e6d1f523976746c163f8766319",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SpacesTable__v2-CnaDOScb.js"
    }, {
      revision: "63cad91d1f8ae23e0ac176fb29d3eaf7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SpreadsheetArtifact__v2-Bchsm10X.js"
    }, {
      revision: "a3193722e331b8be63f21663c57969ff",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/StandaloneTeammateRelayQuery.graphql__v2-IGv_IHXJ.js"
    }, {
      revision: "eb8836f925a637095169ba777d4aef49",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/StandaloneTeammate__v2-BKdH9BXz.js"
    }, {
      revision: "894420dbf9c52c4d83369eb43e2be3c5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Static__v2-BP_tQcrB.js"
    }, {
      revision: "02c922dc03ae5b3be8179a385b075c77",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/StatusCheckIcon__v2-DpfAhXSd.js"
    }, {
      revision: "8c0b87d9577ef2b797a8bd43c8fc8b24",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/StatusFilterMenu__v2-D3Se13-z.js"
    }, {
      revision: "364c1ffb0cc93ada51eb12f0fd8df7da",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/StepButton__v2-CO2RtvCb.js"
    }, {
      revision: "7e220f4acdcf594009c6cac528ed17ed",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/StepDotsIndicator__v2-ChSfWqXJ.js"
    }, {
      revision: "2caa48f2eaabe035ceac386fd3ef8e98",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/StepHeader__v2-BWgCklU0.js"
    }, {
      revision: "c28fcec7497e8095c3dccbf8782a20c4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/StopAndArchiveTeammatesModal__v2-Bvu23sbN.js"
    }, {
      revision: "6975657b544fd25025d38338c6ddf732",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/StripePaymentForm__v2-Cb9uHx9t.js"
    }, {
      revision: "78d60394bb05a5f33cb4f41fdaf184c6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/StripeStatusRefresher__v2-BK_d88DW.js"
    }, {
      revision: "5cb3377e9d24bf7e40551312b70f99b6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SubModalButton__v2-5urnNJPM.js"
    }, {
      revision: "cc5df761c808a5a3e35216330f695a15",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SubSuccessModal__v2-CImx1p37.js"
    }, {
      revision: "8c58ae2d2a87ac15ab7b9b3641eef5e6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SubagentsPaneSection__v2-DMh5WhWL.js"
    }, {
      revision: "7da12330d6b54c54a13601c9e2a3ac57",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SubmitOmniboxComposer__v2-B1caPWD5.js"
    }, {
      revision: "4a9c8dfb600578daa655c8bbee13f9b5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SubscriptionDetailsModal__v2-BzKm17ma.js"
    }, {
      revision: "d647e2e8302e435b6af378f8c5cad2b5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SubscriptionPromoAnnouncementModal__v2-CC68aJx9.js"
    }, {
      revision: "e44ef82d79e77ae702e22378e94a798a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SubscriptionPromotionModal__v2-Bqy4SOfr.js"
    }, {
      revision: "17420fa29b08e33849b225eb2fa92a59",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SubscriptionTransferModal__v2-DI4MI_Eb.js"
    }, {
      revision: "9303f1d0fc745837d7adda2eef08dda0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SuggestDropdown__v2-DuOocbBC.js"
    }, {
      revision: "2a3e17fdc558f9864e82ba7dc6a41c04",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SupportWidgetAutoOpener__v2-CIckaP58.js"
    }, {
      revision: "2d7e6e39b36ca1067599da3de2042ee9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Surface__v2-DdKZ0HP4.js"
    }, {
      revision: "8e790516d15af6ae9ed634530804cf18",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Svg__v2-B7Xdi_7D.js"
    }, {
      revision: "0bcddfe743dea3ee6cb379a3780b8b7e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SwitchIntervalModal__v2-BNZXpLg4.js"
    }, {
      revision: "d68260fa82e09f9281e17d5249a53a0b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SwitchToEnterpriseModal__v2-CSmlopsQ.js"
    }, {
      revision: "4843349bb706bb499a8ee17f8fb655fa",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/SwitchyardContent__v2-DfPH97vf.js"
    }, {
      revision: "0cd2eeaafe1a9287b4f9cecfaf940342",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TOTPDisableModal__v2-DwDrEkM8.js"
    }, {
      revision: "94fc41ef07f078c44e3c542d8a72c0a9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TOTPSetupModal__v2-3cwKVXed.js"
    }, {
      revision: "372b3633bd96c730ef2159b841f2fe18",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TabBar__v2-CdDyGcwM.js"
    }, {
      revision: "8329240b52fc35185573ff60dd1c2850",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TabStripAnimations__v2-QfmBI0uG.js"
    }, {
      revision: "7ec065ddbe01a0ad9dc6a901bfd40bc7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TabbedAddCreditsModal__v2-B0Tkdgo-.js"
    }, {
      revision: "85906c81836d0c3a5403da843de27df7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TablePagination__v2-BmA_I1oc.js"
    }, {
      revision: "bddd606ca03f71fb9c588561363dac89",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Table__v2-CxuKOee3.js"
    }, {
      revision: "adf91fdabd7d2244aa11dac75f5eec11",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TaxBreakdown__v2-Dd75RmW1.js"
    }, {
      revision: "3b48fa71944dadc08f503a0d657113e9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeamNameForm__v2-Bg0TnB0b.js"
    }, {
      revision: "541b709d2c0171af51abb651565d92fa",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateAccessBanner__v2-BRzvWmcR.js"
    }, {
      revision: "0d0adca8c9c2cba583abeb826597041d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateChatComposer__v2-DS6mykPl.js"
    }, {
      revision: "42ba82fe25b6e85f39eb367b8b471dab",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateDeleteConfirmationModal__v2-Bsne6UQD.js"
    }, {
      revision: "a4fce03c223e7a948aeee9166093408f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateDetailPage__v2-CEDsLQvU.js"
    }, {
      revision: "117bd4354719ef01c7b18f91893f203c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateDetailPaneTitle__v2-lTRrjBXJ.js"
    }, {
      revision: "94a6f633e9021885bd7cc355177609c8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateEnvironmentRecipeModal__v2-B08ZNqqH.js"
    }, {
      revision: "9a4689ef4a19204e1ab7143e61aa3a19",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateGitHubConnectionStub__v2-DghBtM6G.js"
    }, {
      revision: "5df0b4a496311e4872331a4e57bf1d09",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateGitHubMarkdownRenderer__v2-C06ujLBS.js"
    }, {
      revision: "01c196754725176105646794b706ed3e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateGitHubRepositoryPicker__v2-BtxBKxbi.js"
    }, {
      revision: "bbf8842023066bd6057c0cb100de2fbc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateGitHubSetup__v2-ChAWI_fj.js"
    }, {
      revision: "9f15d2dd11d596348fea27c79360ffd3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateHoverCardContent__v2-C78ERUJq.js"
    }, {
      revision: "4de2a28ac9e326c40dbdd8e51934ca14",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateIdentityEditModal__v2-CfflVpdg.js"
    }, {
      revision: "74a4bce4e39352d54bb601f80e425449",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateIntroductionModal__v2-CRZNKE8J.js"
    }, {
      revision: "8f641cd3d51171f149f51fc691a438ee",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateIntroductionVisual__v2-B3f_nppn.js"
    }, {
      revision: "73c91c53ef1cb4f3c580445ac4e39db8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateMaxUpsellVisual__v2-CSyUmleF.js"
    }, {
      revision: "8cd21ad023b04509a9dcc1f2a1726af8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateMobileSidebarButton__v2-CurXljg1.js"
    }, {
      revision: "370653f7d4469860ea8782ccbfe59f6f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammatePaginationBoundary__v2-D_G1KYcA.js"
    }, {
      revision: "8c4fb846696c610aac18dab5073762ad",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateProfileAvatar__v2-DKQunUJE.js"
    }, {
      revision: "46f0535388071a302326392778ac0001",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateProfileEditor__v2-G3wQh971.js"
    }, {
      revision: "3f4a54a13ef06f2ecd7e8a4f30522840",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateProjectCodingSettings__v2-C2TW4b6f.js"
    }, {
      revision: "f998a701858f84c3321cc3bd9f5c14db",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateProjectEnvironmentSettingsSection__v2-DBolP6S_.js"
    }, {
      revision: "3e6b288fc21a178cd68c2f9a4f25ce5e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateProjectGitHubAuthorizationModal__v2-CYWK-1jh.js"
    }, {
      revision: "dd2d6f9828d2621a254e8fb97c8330db",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateProjectSettingsModal__v2-DFoH6oz2.js"
    }, {
      revision: "81fc50877d9e2dfa8d97e78826789b46",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammatePullRequestAssetPreview__v2-CwdVEhSm.js"
    }, {
      revision: "6116ad46dc76cadaf3e5f1ffbe467745",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammatePullRequestPreviewRelayQuery.graphql__v2-CytMysJR.js"
    }, {
      revision: "73a8dcce493f74273f866ee216ff6f1c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateRosterAnimation__v2-CVeE5RaI.js"
    }, {
      revision: "be8bc5f445729621edb545845f7373a5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateSettingsPageLayout__v2-Ckz36dkB.js"
    }, {
      revision: "4a572f25e6c8004c61d58bacb7f58dc4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateSkillChatActions__v2-DxEF74d3.js"
    }, {
      revision: "24ecf60b2258fd2b3a1f3d2b263b71df",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateTemplateCatalogCards__v2-qEWq7WXn.js"
    }, {
      revision: "a6794274ccdb7e3e5b80d8b6a9d6be13",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateTemplatePickerPanel__v2-Dpdv_POq.js"
    }, {
      revision: "f7140c9beb68b46b7f1ea29c72328422",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateTemplateSharePage__v2-DXRFU7MS.js"
    }, {
      revision: "6ea8d90b3ec4fea3731cf3cce2fe63eb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateWorkerEnvironment__v2-BJ7UgNTb.js"
    }, {
      revision: "b6ec7ec8bc68818ef5d8e5acbc8d22d0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammateWorkspaceMembersSettingsSection__v2-D5zC3nIv.js"
    }, {
      revision: "1f9b8588ce72198dc480b02544cc8251",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TeammatesPage__v2-DD9-xWHl.js"
    }, {
      revision: "5606b624bcb80cddd63836b6489373de",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TemplateOAuthAppFormModal__v2-BdW78Y3v.js"
    }, {
      revision: "193bed60b68a55d319fd4b0de99fd23b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TemplateOAuthAppSetupModal__v2-CvtbLFCd.js"
    }, {
      revision: "b15d8d0823e6fd8a68c6416a2d05db7e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TemplateSetupModal__v2-CbxLow5e.js"
    }, {
      revision: "5c22123e41b161ae1f551d6a2fae5b65",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TextArtifact__v2-DfrdnQQs.js"
    }, {
      revision: "6eb2222bba087b3053b08858d3775876",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TextBlockSkeleton__v2-OTkcjVA9.js"
    }, {
      revision: "5a32239c9a4d6f421c9f8438d9e44fc5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TextBlockThrobber__v2-BLq7S-td.js"
    }, {
      revision: "18ae99d148e4ce91a9267d3ff7d3d498",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TextInlineEditFrame__v2-CRSl8mWX.js"
    }, {
      revision: "12ef378c9d3aaa2e034d6e3d0aa8da06",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TextQuoteHighlight__v2-CqoZ_8Iu.js"
    }, {
      revision: "77011f694c145be314d6527d70c5195e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Textarea__v2-FA77uvUO.js"
    }, {
      revision: "3e5808bd0d5b99e98ceea997f4c21d6b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ThreadAgentsSection__v2-wCM-8fCV.js"
    }, {
      revision: "eb1f937aff3d6b6208ce34789b3d07ef",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ThreadAnswerModesProviderShared__v2-DHLZOixR.js"
    }, {
      revision: "5b0f5d3592c4c5c67641ea437d63641e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ThreadAutomationsPaneSection__v2-B7Ok7c2h.js"
    }, {
      revision: "075964fd3515ab81d45d6dc9532d0de9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ThreadComposer__v2-C6EgUsHl.js"
    }, {
      revision: "1c94ec04161b17d6a66d6f947ba4c95d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ThreadEntryContextShared__v2-DWW79Vjd.js"
    }, {
      revision: "36da6d386ef244e6387301a3a1638178",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ThreadEntryMetadataProviderShared__v2-DTljrXI6.js"
    }, {
      revision: "67d47008adbbf080de922189cd3061e8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ThreadEntryMetadataProvider__v2-Cda1-tgy.js"
    }, {
      revision: "8bd472d81ea21b5d0d2a17f59736b8aa",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ThreadFloatingControls__v2-e9cC0TnC.js"
    }, {
      revision: "0510f38ee791235c062f2c1873138f85",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ThreadLoadingIndicator__v2-DTQnAPE-.js"
    }, {
      revision: "92b8a1d350205efb62dfbc0f61f0af65",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ThreadLossAversionModal__v2-D59DIY1l.js"
    }, {
      revision: "463d45c061f49118970dfaf0b53baf26",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ThreadResultsIndex__v2-BmijBOrv.js"
    }, {
      revision: "a63850cf0bdcaee1b772a08af0c97d4f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ThreadScrollProviderShared__v2-DmHK1k6e.js"
    }, {
      revision: "4b4d26637e73928eb79b5647ad383ac8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ThreadSharingPanel__v2-eKlALUI0.js"
    }, {
      revision: "eeb93e1c0d61511a14789b89d08ad15f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ThreadTitleEditModal__v2-DcRxTLCh.js"
    }, {
      revision: "13147c7d3c9773366e1925e980a4a6e7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ThreadUpsell__v2-DJTX3BTX.js"
    }, {
      revision: "bb02eac03051b08d77fd406be181b6f9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ThreadUsagePeriodToggleTip__v2-mbYWEgEz.js"
    }, {
      revision: "b54d4e46a4923106a69d4144a19074e8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TierCardLayoutRedesign__v2-A6-DJZjH.js"
    }, {
      revision: "da39015077fd51b8a8d56057ad06e6e5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TimeAgoTooltip__v2-tvloJOU0.js"
    }, {
      revision: "3e17e3764c22d16bcd60d626de40c7b8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TimeWidget__v2-D-x2DQzX.js"
    }, {
      revision: "cb774ab3beaa9d04bf85d931866d1859",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TimerWidget__v2-70gIM4B9.js"
    }, {
      revision: "6b9b7060b69a309a6fd0e61ee381144a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ToastRenderer__v2-DyOyWcoJ.js"
    }, {
      revision: "607b92bc1d2606c4495da212b65f6443",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Toggle__v2-B1UnZ0hs.js"
    }, {
      revision: "a298054e15d7bcdb5bc447782bc4eae3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TooltipWithBounds__v2-BvjepDcl.js"
    }, {
      revision: "a9c0e11161df81d3ca8f73554b660bed",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TransactionAvatar__v2-DR62aqmY.js"
    }, {
      revision: "3b7ef32c5eedd13c69f99b1322abf877",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Transition__v2--AiFmXWu.js"
    }, {
      revision: "a3234ef8b866167b22e6749781931335",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TranslationModal__v2-DKgXfKKc.js"
    }, {
      revision: "630b34a758c04c95612650dd9bd8d22d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TrialTimeline__v2-Dm_jNAYv.js"
    }, {
      revision: "99993f313c6272de6fde0b75fe775deb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TriggerSourceIcon__v2-CfY1uXyJ.js"
    }, {
      revision: "50e59f2a0ab423b2f3f5e0cf291007a7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TruncatedContent__v2-CIW-ELjp.js"
    }, {
      revision: "150d9fd4e1268e4ec6d27117d89811db",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TrustIndicator__v2-BIb5pKrC.js"
    }, {
      revision: "dfee9c68e22173c982eabd98b5277d67",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/TrustSourceFooter__v2-BXITTiXE.js"
    }, {
      revision: "10764a959f26044f9c0e61359286cd86",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/UnlockVipAdvisorModal__v2-BNIBABp6.js"
    }, {
      revision: "2101fefd93f407f3bf5ed98ce49eea9c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/UnsavedChangesBar__v2-C3uzSbPa.js"
    }, {
      revision: "73f877c34006563f7b40448458feac5e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/UpgradeModal__v2-C5p8MBSi.js"
    }, {
      revision: "b999dc1b9d9b5befa11c107b85d77a16",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/UploadModalShell__v2-Dx3SYFrD.js"
    }, {
      revision: "e7ab39a170eaf53321aece38145adf8d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/UploadedFileArtifact__v2-bHRUnU0z.js"
    }, {
      revision: "b884d30a659ff925db6b796455530f27",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/UrlUtils__v2-DFYioYMa.js"
    }, {
      revision: "bcb1bafd064e6e55590becddc649437e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/UsageBasedBillingTermsMessage__v2-BPiGl8yT.js"
    }, {
      revision: "e9852e31f16c76ed786cb9a23ff0ddbe",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/UserMentionLink__v2-QUSlXPTD.js"
    }, {
      revision: "c8023ed84ba443a76095b23bab9cf3ac",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/UtilitiesPageHeading__v2-C2sKjN_G.js"
    }, {
      revision: "992b428c3eefb6e880d6bfd24a2a261d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/VersionSelectorShared__v2-DNOi6jCJ.js"
    }, {
      revision: "48fce1a22f8078994a2858c166726bd9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/VersionSelector__v2-JWUEKq5j.js"
    }, {
      revision: "a80cc46a8f00ce1de6b299a8db804cb2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/VideoPlayer__v2-DAJ1xMGh.js"
    }, {
      revision: "84739e07287925a78f9be1442491160b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/VideosMode__v2-D156lRFv.js"
    }, {
      revision: "de4eef883a10cadf459920c027d58a7a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ViewModeToggle__v2-BPiHE6ua.js"
    }, {
      revision: "bb451371ee6809398f09fa2bc50b45fc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ViewerAnalyticsModal__v2-BGq1dEcs.js"
    }, {
      revision: "ecf15289bb7aeeb2a2656e6a0210402f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ViewerControls__v2-CXE4OxBQ.js"
    }, {
      revision: "084fe8bb646ce75836c63c8fb623b8c7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ViewerPagerControls__v2-u1oR6AJ6.js"
    }, {
      revision: "15cfc36ef6e810164d2ddf11ca7e81ac",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ViewerSeatRequestModal__v2-C88-IKyp.js"
    }, {
      revision: "aa41996a460100d70bb9c1316215e69f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ViewerToolbar__v2-DgVcZaKr.js"
    }, {
      revision: "f303bd53a919220e9292ddcbce2f46ba",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ViewerZoomMenu__v2-DLlWePMF.js"
    }, {
      revision: "918da068c34b80b61b7813cb8a246caf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Viewport__v2-DXgv8ZQO.js"
    }, {
      revision: "94704ab6ede2a10d547e9fa6fdc9b5f7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/VisualizationArtifact__v2-DamReY0J.js"
    }, {
      revision: "263b94915326673bb0b245c61193460b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/VisualizationIframeRenderer__v2-BFnoZ2Fs.js"
    }, {
      revision: "102bf2846f6a5835858a8bb278795151",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/VoiceDebugLogger__v2-Cw8H1TA3.js"
    }, {
      revision: "e64c4021d863bbcc36724d57fd6b14e6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/VoiceToVoiceModal__v2-BuFr7d2D.js"
    }, {
      revision: "d9287293aea7cbe03fd1960ca5d5f54d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/WatchlistModal__v2-UmwcdVaS.js"
    }, {
      revision: "5bf7b920765e4ade2791075daff29ecc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/WatchlistSelections__v2-CjSkmnRr.js"
    }, {
      revision: "7382bf2910078906f37306adca5d9bad",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/WeatherWidget__v2-D-9X5K2y.js"
    }, {
      revision: "befe73544f1dbb4a3a2bf7299ff66c3f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/WebResultSnippet__v2-CLT2U8cy.js"
    }, {
      revision: "84b4d2ea8f33dcce508007e1eb921d7b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/WebSourceBadge__v2-BvCsdP5d.js"
    }, {
      revision: "3f1971337e167a83a8e05975ee9db4fc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/WebVoiceOverlay__v2-Hn6BW_an.js"
    }, {
      revision: "126d508d3f65527512fc24f331e714fb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/WindowsLegacyAppUpsellBanner__v2-BnTfSGzT.js"
    }, {
      revision: "370abc6743d1c0ac23df75939fd02bca",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/WindowsLegacyAppUpsellModal__v2-QXfel3XM.js"
    }, {
      revision: "2aad5b3c3382c0b9cc31618d97e55d1a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/WorkflowActionsRenderer__v2-BRy8oKvp.js"
    }, {
      revision: "26a5fa0ced78d8a14730fd6f885220c9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/WorkflowAgentAssetChip__v2-BPXdsnai.js"
    }, {
      revision: "9870ec4eba8523a43005436069e83feb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/WorkflowAssetsRenderer__v2-4cNDOVI7.js"
    }, {
      revision: "da913296b52049503f68175f9b1b92a8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/WorkflowBridgeShared__v2-DiGXCRc8.js"
    }, {
      revision: "cdb27e394402e99821e5ebd0409818eb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/WorkflowBridge__v2-XwK8pUwu.js"
    }, {
      revision: "f042898fc5653e5f1895fb1f4e0ca1f2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/WorkflowControlHeader__v2-hWYQY-B2.js"
    }, {
      revision: "faa58afafe683f4c3111b542f8a82f3f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/WorkflowDetailsSheet__v2-CogXwnkn.js"
    }, {
      revision: "23483e5f685ba3a593153f1d52dc7760",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/WorkflowExperimentalRenderer__v2-M2Ka1KCy.js"
    }, {
      revision: "909b833d065f8be7634e199a914b109c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/WorkflowWidgetRenderer__v2-OM3r-JwZ.js"
    }, {
      revision: "95232144bc8939659e97f2a12ba9f43b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/Workflow__v2-CCnEMLT4.js"
    }, {
      revision: "2121c56523a8172f43f65fe2d43ccfe0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/WorkingAgentIcon__v2-BpiN9OOV.js"
    }, {
      revision: "62bc4af5e520f81fa6b5439975d28f72",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ZoomableCanvasMedia__v2-_eurb5EY.js"
    }, {
      revision: "b61e46387048be8e4dd2c1bb44934cfb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/__vite-browser-external__v2-Cs0zvm6l.js"
    }, {
      revision: "e120b4ca67b06ecca831812a61bfe229",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-debug-backend-flag-override__v2-BlsIVCEo.js"
    }, {
      revision: "7a0043732b935fa9ef73283b0512c1c5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-debug-backend-flag-override__v2-VE_qjeNz.js"
    }, {
      revision: "9475a093e07fe0ab4c386a745582e008",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-debug-datadog-link__v2-BnlwgObJ.js"
    }, {
      revision: "3bb337284d2cdeb9d39e0741d8e71317",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-debug-datadog-link__v2-DsC-TqHA.js"
    }, {
      revision: "000b8df3ccbdae94aca48f4cc6812c74",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-debug-helper__v2-B3P4lDUE.js"
    }, {
      revision: "fd91a2117d10e03e16a05d956eb9c08c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-debug-helper__v2-BQzt4qDQ.js"
    }, {
      revision: "8e77b41eec13aa477dee8d0cb2e0321d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-debug-helper__v2-BlMc2Xni.js"
    }, {
      revision: "a9dda71f602a9bfc1f986cd5eabf65ac",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-debug-render-toolbar__v2-DbOF4pvv.js"
    }, {
      revision: "fa0d3d4de7492c2651eaec478c7eddd7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-debug-render-toolbar__v2-DtZknqEC.js"
    }, {
      revision: "3f9729914cc7a8b5d67206c1a34ee632",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-debug__v2-BO2K5oLw.js"
    }, {
      revision: "e6adc9fa38533ef2447474c73970c6e9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-debug__v2-ByET0E-Y.js"
    }, {
      revision: "6da8ef4206a3dfbe9583e8b3b279d52b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-debug__v2-Cc9GIXxM.js"
    }, {
      revision: "4afeb7195efa3ccff426c874d51f9e00",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-debug__v2-Cfmribi8.js"
    }, {
      revision: "a1b158f956afe7113f20bec583fa2765",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-debug__v2-DCcGCSRO.js"
    }, {
      revision: "e65846a1ddd674de5a15015fc56fada5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-ide__v2-VhWvsEH7.js"
    }, {
      revision: "8a5bd686619161dcba1900c19ddbeebf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-ide__v2-uxGdpVX4.js"
    }, {
      revision: "8b61704669791b004ffa961435d10948",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-loader__v2-DpZlrwd1.js"
    }, {
      revision: "e0185332cbc4e01ee5defbb735213dcf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-remotebox-execution-target__v2--gTbMcwj.js"
    }, {
      revision: "f962431514661ce0108979f44e93212f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-remotebox-execution-target__v2-0CEDhCcZ.js"
    }, {
      revision: "aa3e849b0bed2003ed23f62880feef28",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-remotebox-execution-target__v2-B3vIxVK0.js"
    }, {
      revision: "c7230c87f435222d3a012c7db73ce264",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-remotebox-execution-target__v2-B959mAMi.js"
    }, {
      revision: "3d8119d78574f4289e916d771744c30d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-remotebox-execution-target__v2-BMWQsA08.js"
    }, {
      revision: "ddb1379f0f09e19eebf270bc65fc6807",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-remotebox-execution-target__v2-BccL87sf.js"
    }, {
      revision: "d31af94231885e11712a40f5953be061",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-remotebox-execution-target__v2-BhPDrudl.js"
    }, {
      revision: "ac5390fb72771b4f0e1fdafb8a61b353",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-remotebox-execution-target__v2-Butnr9YO.js"
    }, {
      revision: "390e7a28e0044cd6441b3816341f58fc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-remotebox-execution-target__v2-CNYjwFCs.js"
    }, {
      revision: "fff54e66c93793d63964ccc89e3aebc2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-remotebox-execution-target__v2-CeiEe0L8.js"
    }, {
      revision: "82e2bb8bfcba9e88e27d02b4d4daca2d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-remotebox-execution-target__v2-DHfJlgJn.js"
    }, {
      revision: "eff55c57ad18c5a020dcafc33ca9e8ac",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-remotebox-execution-target__v2-aM1Zjh7m.js"
    }, {
      revision: "a3b310369b326b747c93318e8e2bcd96",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-remotebox-terminal__v2-BEqCk6kN.js"
    }, {
      revision: "9ee78daec8288cfb7bb686946688c64c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-remotebox-terminal__v2-BLG9IpVF.js"
    }, {
      revision: "6eb92c513ee11ab6c2835c2d859c49a9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-remotebox-terminal__v2-C9LIbHBo.js"
    }, {
      revision: "ecd2c6ce4eb74056dc8714d142b75d82",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-remotebox-terminal__v2-D-jQq8IB.js"
    }, {
      revision: "af3b125afb3ca517b8b720999763c5f0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-remotebox-terminal__v2-Dua0-9Vo.js"
    }, {
      revision: "4ecfae33a52e2ca80c934af958c93d14",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-security__v2-0Ch45xIh.js"
    }, {
      revision: "0696710f955a6d849184623c835db6e0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-security__v2-B5EYMcdv.js"
    }, {
      revision: "d6a459ba4028a97c1eee20b71bff84ed",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-security__v2-B9gx37Ji.js"
    }, {
      revision: "4952daccf4f806d4e94c2b39bec6ac38",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-security__v2-BEZr5umF.js"
    }, {
      revision: "9c0b365c5b1a8128d5307c87aed7f18f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-security__v2-BU0o7irJ.js"
    }, {
      revision: "01077ed3b4886a9703e7ce85bae942f6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-security__v2-BoBeI59O.js"
    }, {
      revision: "23b521659f84a71ea2cb93a1b364300f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-security__v2-C7gpP-Zr.js"
    }, {
      revision: "2dc4c6a27d84317032f8f7ce5ba61fc7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-security__v2-CM_OC0i3.js"
    }, {
      revision: "85d612222c0a815fc6fad46b4020497b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-security__v2-CSJc1hjM.js"
    }, {
      revision: "9c720a617dcc3a032479920dff07adc3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-security__v2-CWT1px7b.js"
    }, {
      revision: "01fc95c03342a0639fe77a78c8397055",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-security__v2-CZ4V4M9Z.js"
    }, {
      revision: "688173472e53d071bf16bc734ab6533d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-security__v2-CdZd64dt.js"
    }, {
      revision: "c688cf4c388d68d26f2b4d8523095b52",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-security__v2-DY4tQ4aB.js"
    }, {
      revision: "08c55f13030d9221005a934175f156f9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-security__v2-DZ6XT0OB.js"
    }, {
      revision: "e01b2520bcdac466550d444ce084a30d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-security__v2-De7yg2lc.js"
    }, {
      revision: "14265224657a8ceb0c50adc48921d207",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-security__v2-O2uVWNvL.js"
    }, {
      revision: "f27b559a73e7c131fbb136295aa6fb6e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-security__v2-eQO2EEwt.js"
    }, {
      revision: "1a5d8d83cad35b77e643358e01380d56",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-security__v2-g6Bi5y8_.js"
    }, {
      revision: "56fd13a428c88e74e96ec9744ef2ab1d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-security__v2-gVd4khgU.js"
    }, {
      revision: "50b5856db7aecd6a1d419725d70e266a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-security__v2-j0QdUqjF.js"
    }, {
      revision: "050e1614d2423d351b5f6063d63cd8e2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-security__v2-jdJqnLbT.js"
    }, {
      revision: "eee297a18e7a85a759efca6cf98f9e7f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-security__v2-oQI_SMGe.js"
    }, {
      revision: "11e7e4a10899bf8d36873ca48616e7d5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-security__v2-vQwrZyAV.js"
    }, {
      revision: "406f44f742975ce3af7fefc32ab5f5f2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-voice-debug__v2-C1IMWy5U.js"
    }, {
      revision: "c99cfe02d7bd522f02906061f5a7ebb9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-voice-debug__v2-CKZswd9b.js"
    }, {
      revision: "3b6ddec41da2a11a0ffe4af1f862b625",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-workflow-testbed__v2-BIUpQAG2.js"
    }, {
      revision: "783834d237941970450b6fdd14895711",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-workflow-testbed__v2-BKRqCmWj.js"
    }, {
      revision: "3c24c5bfe97a2d017d18f46265557d9d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-workflow-testbed__v2-BZGE5U7i.js"
    }, {
      revision: "f46e1119f5b6767034b007b83e589231",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-workflow-testbed__v2-C1DGE5kR.js"
    }, {
      revision: "907fe87f641d687f1ada978161e19252",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-workflow-testbed__v2-C2qm03la.js"
    }, {
      revision: "873c6da48ef437c41ef7bc8c5c14fa22",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-workflow-testbed__v2-C7EsBf9j.js"
    }, {
      revision: "d5e00cd7ec0f77cdf6c5e8bb984ba4cf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-workflow-testbed__v2-CGhle65_.js"
    }, {
      revision: "b651ba2da0f4ae33b971fdc0689e98bd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-workflow-testbed__v2-CHeAIz7e.js"
    }, {
      revision: "e857229c2e6b7620d81edcd5b7aaa1a6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-workflow-testbed__v2-CLq3Twcg.js"
    }, {
      revision: "16b97798eff09ab85fe18bd6ef7d7199",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/_restricted/restricted-feature-workflow-testbed__v2-CW3xsRX9.js"
    }, {
      revision: "ece44157b92b3ec656711879bb8c8c9a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/abap__v2-CbHCsTTm.js"
    }, {
      revision: "e639612796b8037fab262d9fcceae83d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/abnf__v2-CAzzflUy.js"
    }, {
      revision: "06afa19a1096befb1f36e71d43b1fabd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/academic__v2-DAohWwYt.js"
    }, {
      revision: "2e5fc036ada1ae7b5539d5f9ede9b25d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/access__v2-BMRxoqYs.js"
    }, {
      revision: "fecfcede59b9ecf8c3a4c06e7492763c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/accountRouteMapShared__v2-DDf8u1Zx.js"
    }, {
      revision: "edd74087ed2514db6d816e3c4f404f47",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/account__v2-CSjGGJp2.js"
    }, {
      revision: "6a6f2ab1afadfac55cf7366b515dfdbf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/actionTelemetry__v2-BMhpBG9F.js"
    }, {
      revision: "b2f2afca5170c7ad701efae12706c9cf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/actions__v2-96XQ0FIH.js"
    }, {
      revision: "11675ffd543fcd2ad0f0abf98dbec026",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/actionscript__v2-COn32CIJ.js"
    }, {
      revision: "8ffef3a5939f254843410ebe17d4e49a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ada__v2-9eG7E_8z.js"
    }, {
      revision: "fdc20a2bc9680c7371da527d604736d8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/adapter__v2-DrpYcuiG.js"
    }, {
      revision: "e113495168748738bbe0231ea0d3458b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/adminRole__v2-CHsNoKt2.js"
    }, {
      revision: "16c4bec46cff8f875dd060c8604f8bf2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/aether-core__v2-BwVPhUdQ.js"
    }, {
      revision: "2695316a0d026ca86c98f6ece158ed03",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/agda__v2-BRhU6Gzz.js"
    }, {
      revision: "2079456ad5439b767d501dc5b5d8b529",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/al__v2-B5yGt1Bm.js"
    }, {
      revision: "a5c2b2bbb6257359ac8a89b6b4bc8d70",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/allSourcesModel__v2-CxwgOIpf.js"
    }, {
      revision: "8726713f02f1ea8d2fbecf0df7d7ce57",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/analytics__v2-BMPkm2gl.js"
    }, {
      revision: "7bd46a38cb56daa58549ec2d74add717",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/analytics__v2-BPrcvLK-.js"
    }, {
      revision: "4bbc17819471fe67bff7e08cc801bae6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/analytics__v2-BkigV6du.js"
    }, {
      revision: "5840f2b99e31e8b2b894fbaca8aaf437",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/analytics__v2-C5mLOEUk.js"
    }, {
      revision: "2f211d62fd218777f227d1be942474bb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/analytics__v2-C687-JdN.js"
    }, {
      revision: "9d94a0a44ad708372534869ccfe0b5da",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/analytics__v2-C7gHIN4y.js"
    }, {
      revision: "fb0dcc15f9e573aee24501c2ba2bd210",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/analytics__v2-CETaufXJ.js"
    }, {
      revision: "9318d5da13f7a3316e5de79f9b559a1d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/analytics__v2-CNB3rvtJ.js"
    }, {
      revision: "b851fda59dd016c6f7f22a200633e9c4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/analytics__v2-CgzNIsq9.js"
    }, {
      revision: "77f1e367538f94f6acc3ba345784f13c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/analytics__v2-D7GoDw2G.js"
    }, {
      revision: "86561aaab9d5ab9b507a5ed9755642e0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/analytics__v2-DJW2A6y8.js"
    }, {
      revision: "c2a6722b55ec901e7ba2d246291caad8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/analytics__v2-DPcVxzwF.js"
    }, {
      revision: "3b960961eb65938b494ead6217a0a9ff",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/analytics__v2-DQTyGVt5.js"
    }, {
      revision: "396656c0ddc44cde2cd84e2a07ee01fe",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/analytics__v2-DoprEpJI.js"
    }, {
      revision: "e0b0258a617674ee56ad2da8a4eca96f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/analytics__v2-iAyjT5O-.js"
    }, {
      revision: "23230b5940b1e08957e0aef5e0edd9fd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/animationNames__v2-C_cPtS1e.js"
    }, {
      revision: "d96c0ef96017617e7271fed46c4487e2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/answerModeExtractors__v2-Bb_qKeo1.js"
    }, {
      revision: "7bb59893edb8c6d3db8a5423eb957e1e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/answerModeUtils__v2-CPmGXi1J.js"
    }, {
      revision: "72ee8cbd7d95a55fd7aa89636db1dcf1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/antlr4__v2-DOcCn1ZF.js"
    }, {
      revision: "2fec2d5c86699af66a769228d1568df3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/apacheconf__v2-CnHem7fl.js"
    }, {
      revision: "40fd405b4869a41c1fb4b195af3a4217",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/apex__v2-Cwgt9iBu.js"
    }, {
      revision: "f932f3ba902ec38d3c99deb1145ca7cb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/apiErrorMessage__v2-BeA5Ata8.js"
    }, {
      revision: "bf2a456fdfe2c9ead1542fddec6dd48c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/apiErrorMessages__v2-KkeFBoIv.js"
    }, {
      revision: "498587a2d9214c30f6bf86a1c2c9b40d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/apiOrgAttributionEvents__v2-uRMhz4mx.js"
    }, {
      revision: "1ba8661724bfd06d43d4304e16bf5290",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/apl__v2-DHNXvU-u.js"
    }, {
      revision: "399ca989691591d74d3a0bf03a1b77a7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/applescript__v2-C9vpCQzv.js"
    }, {
      revision: "b93295ac247c15decfa70443b3b85769",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/aql__v2-DLx1-T42.js"
    }, {
      revision: "eb0a4cb5265d5faa4a8db8aeda96e0cd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/arduino__v2-BS3uLcxk.js"
    }, {
      revision: "198ac57fd2e8e1382a97ba58be35b073",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/arff__v2-c4dO-hCL.js"
    }, {
      revision: "1d377be6836979e4729aa4d8e056755e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/artifact-actions__v2-B6aLDEWb.js"
    }, {
      revision: "24652b8aafb3e2a19ec50e54da5c4316",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/artifactCommentAnalytics__v2-D_Pcx99T.js"
    }, {
      revision: "e034cc9603d93f9d1e7e528ed2791d92",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/artifactOpenAnalytics__v2-CSJCmJ3C.js"
    }, {
      revision: "a4ee691757d6fe83a8750e77409a9774",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/artifactZip__v2-CaDpHB-y.js"
    }, {
      revision: "8273bee1191e6918aa869ac772908eee",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/asciidoc__v2-BH2Krnnk.js"
    }, {
      revision: "ac7db10e0360fc12379736907d8cecf8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ask-input-workspace-folders__v2-CN0_iFnM.js"
    }, {
      revision: "58eaa0da5fc61b18f7e85c35d9deb416",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ask-input__v2-Ds3jXCBQ.js"
    }, {
      revision: "6aad909e2e2185dac21d4bc4ce3102c2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ask-sidebar-sdk__v2-BVWUhYx0.js"
    }, {
      revision: "7de24366222bef85e3eef23c4c3921f4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/askContextPaneVisibility__v2-e9_Wo-kM.js"
    }, {
      revision: "b243c51e84ce5d9ccb40db5c5921db19",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/askWorkspaceFoldersPlugin__v2-Bx7qi-bc.js"
    }, {
      revision: "1c884e900c0a5b5862261d306f17f802",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/asm6502__v2-DuuNFW2v.js"
    }, {
      revision: "4ca01c4bcef464ccda218e5a5afd4c2a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/asmatmel__v2-D2xtRSat.js"
    }, {
      revision: "4826868b06a40e8532424b3a6fa0d275",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/aspnet__v2-xgDPnnEs.js"
    }, {
      revision: "26ebdedf2faaeb967f829912ef10c30a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/assetCapabilities__v2-BumEfRoX.js"
    }, {
      revision: "39b90f750d767e7a76bf76f675cfdc52",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/assetDataApi__v2-bRejQ47w.js"
    }, {
      revision: "f3aff28b9ffe5df33f2b1a53f18ca9f3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/assetMembersQuery__v2-rbHGw9Ue.js"
    }, {
      revision: "4e2b04c30d6f587aa32653e6c1e0cac5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/assetShareDataQuery__v2-BgE4ljx6.js"
    }, {
      revision: "4a7c38dc9c8fe05a1fcbf3704de24abd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/assetSharingAccess__v2-DaXdEPOw.js"
    }, {
      revision: "3a6d3ec58a01e4bf82f02c1bcb0c986b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/assetTypeGuards__v2-YAJWUJA9.js"
    }, {
      revision: "6eb5ab6c319a5ce055a57f67c2f43e07",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/autoRefillUtils__v2-Bu4ib7g8.js"
    }, {
      revision: "6b74e8635311c47ea2ad876e75b88af1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/autohotkey__v2-BlW8wC3-.js"
    }, {
      revision: "95fe2a0d2982036390f0dd2ea50805c4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/autoit__v2-DOGuHDEP.js"
    }, {
      revision: "7908b117569391d11650da5a50b1c669",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/automationActionMessages__v2-CGlI0nzO.js"
    }, {
      revision: "85d500b03e8a5178a139cb134fc28674",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/automationProjectSelectionAnalytics__v2-iAyjT5O-.js"
    }, {
      revision: "7a34ca1c4a6b7cade96f50355a30dbb5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/automationRunRoute__v2-DvSWRL7x.js"
    }, {
      revision: "bf34f375a522887c77857b17750a8862",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/automationScheduleState__v2-FOgfD4gk.js"
    }, {
      revision: "ad9153ea1a9fba7cd46546809c3f957d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/automationShareUrl__v2-CY1geVIE.js"
    }, {
      revision: "380169459402bc2676b3131cae625ce4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/automations-editor__v2-BF5wx_qJ.js"
    }, {
      revision: "932d24dd806c6c6d0c0240ff634499d7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/automations-v2__v2-DodAwhq5.js"
    }, {
      revision: "4d2cd956b2e11c3120d0dd4168511ee1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/availability__v2-DaXviwPH.js"
    }, {
      revision: "25f09bfa651cb148d6a3981cb9ef488a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/availableSharedCreditLimitUsersQuery__v2-CheAF7Ak.js"
    }, {
      revision: "987de92dfa28362c70ff76fe1c55cbb4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/avatarCompositor__v2-B4DCMidX.js"
    }, {
      revision: "f6bf216c67ae08cc93657f1457f8cac9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/avatarGeometry__v2-Hn4wi7cC.js"
    }, {
      revision: "62d6851e1248f8b76bea69d129537295",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/avatarImageCache__v2-qYXuP5kJ.js"
    }, {
      revision: "202269dcb61427f4a8e268806218637a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/avatarImageExport__v2-Xyt9_RTy.js"
    }, {
      revision: "067b892856676ea12c5dcc6d070ccdc2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/avatarPhoto__v2-DY70HAmt.js"
    }, {
      revision: "c758cec3b5611995e59776e98616fdb0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/avatarRenderer__v2-B796xFFR.js"
    }, {
      revision: "585ba4a7dae707b8dd9498f4e99c4b45",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/avatarSprite.worker__v2-BjxFsnwf.js"
    }, {
      revision: "cc17766e1c7e96251f107926896e7da5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/avatarThinkingExit__v2-NgcipdXw.js"
    }, {
      revision: "7ed961c73100ddcc946843e65d7db7ed",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/avisynth__v2-DbKB-q3Y.js"
    }, {
      revision: "860017ff4db7728fca4763c034d37d30",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/avro-idl__v2-a6OltpKI.js"
    }, {
      revision: "b5a028faf48568e2ec2f82d62d6dc866",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/babel-runtime__v2-CCe4l_r8.js"
    }, {
      revision: "a3ddd9b220b48a97ee65b98605797e4a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/band__v2-fEioRSWX.js"
    }, {
      revision: "d999855041eabb8247d77de8f7d7c134",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/base-ui__v2-DlZF4YQN.js"
    }, {
      revision: "18df71ca3ab374acc12d41966950b2f3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/bash__v2-Dqic-8qH.js"
    }, {
      revision: "31578fc75e4dc5a346c3a4fac6480ccf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/basic__v2-BGUTfIrW.js"
    }, {
      revision: "1a9e35a5633951883a795ad67e90d82b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/batch__v2-8noPoJE4.js"
    }, {
      revision: "5abcbfd3466c3d7ff8a44f0d2bd11893",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/bbcode__v2-xcOf2cfi.js"
    }, {
      revision: "7d04229a2c5dc16f9623e77c237fd894",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/bicep__v2-cOrtGR0N.js"
    }, {
      revision: "56527ca84a9915a52f1bc4b955d2810a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/billingUtils__v2-B-D8RG0t.js"
    }, {
      revision: "d41db0e9465ed3d161f981b337bc7173",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/billing__v2-CejZ5CF7.js"
    }, {
      revision: "ed9e60f1a75b47cd0222ed6fc57799a2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/billing__v2-CoC8VDw5.js"
    }, {
      revision: "8ec8715e3bab21a3b4993a61434d0ebd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/bindComputerAffiliate__v2-C3doLOhF.js"
    }, {
      revision: "7f2c11ec27f79df5d2e652521b1acc3e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/birb__v2-BeGkcWSs.js"
    }, {
      revision: "efaf43e52cd20d2af323506825058c85",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/bison__v2-D83vfvIG.js"
    }, {
      revision: "5b73ec4e4f1bde91878ae64359381176",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/blank.html__v2-C8JnyssG.js"
    }, {
      revision: "5c8d0997e5376c2f5a8a05d7a21ff77f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/bnf__v2-CevfT7nl.js"
    }, {
      revision: "b328524dc3106358ed06ee58da4ca47d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/bootstrap__v2-DvvflP4A.js"
    }, {
      revision: "6cf3806800de4dbbcf8cda736b302fcb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/brainSourceNavigation__v2-Ccf_Qg3m.js"
    }, {
      revision: "c3d4ab205848ffb668e8e335a5702732",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/brainfuck__v2-4une_yvC.js"
    }, {
      revision: "84a6e805c5099ec341870f48d383c14a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/branded-sources__v2-fOjGwKg0.js"
    }, {
      revision: "17cab04b1596b87e36dae5e537a1106a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/bridge__v2-BqvqvHWv.js"
    }, {
      revision: "d700b8722eb5775bdac9376d07a1a088",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/brightscript__v2-Pe7k-tlB.js"
    }, {
      revision: "9420f3f7aa0aa5b55140c931cf859509",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/bro__v2-BkvcTXLL.js"
    }, {
      revision: "99f6a4d066e6ad66f64e49a24a26f64c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/browser__v2-C_MFSXCK.js"
    }, {
      revision: "2b5a71be10490ad0a86128e4f4d45d3b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/browser__v2-DsTpFA1Y.js"
    }, {
      revision: "89570b554e3b7073a07c57632067f287",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/bsl__v2-BXpRUbTN.js"
    }, {
      revision: "4be11cd0a5a5415278fa5e7da83976f5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/buildDocxFile__v2-Cvfz98Lw.js"
    }, {
      revision: "6e1f4379a306dc17c34b52abd26f5c0a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/buildSkillFileFromEdits__v2-Cit0GziZ.js"
    }, {
      revision: "93b5f6913fda3dee8536b3e90995aaab",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/c__v2-CwO9l_Vx.js"
    }, {
      revision: "706fd7a303908936b5a57269bda94c68",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/canShareThreadsToSpace__v2-DLf5Rfx5.js"
    }, {
      revision: "279244a742c01920bebafe2024c5115c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/canvasFallbackAnalytics__v2-iAyjT5O-.js"
    }, {
      revision: "44c484e7e3af5045048d8bb00e8d8afe",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/capabilities__v2-5_T6RQ3d.js"
    }, {
      revision: "0a1943d3d099f10b52858b3fd3a5a336",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/capabilityMentionLinks__v2-DX2HfVgG.js"
    }, {
      revision: "7924711e9498aad6ca93e3b19b41673b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/categorizeWebResultForContextPane__v2-Diurfkal.js"
    }, {
      revision: "48aa3a59360922b972a43e7cc6245985",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/cfscript__v2-Dw8YYEz_.js"
    }, {
      revision: "c21d1f42d23e322d58d46b6f38739937",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/chaiscript__v2-CMZhj0FT.js"
    }, {
      revision: "28df4b80e39baf8249b67198293e0bd1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/channelReactions__v2-BUJiT7UZ.js"
    }, {
      revision: "d703ab55bd7a4b61b6a3bdf22518101c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/charts__v2-UD9RFB2X.js"
    }, {
      revision: "3ae1c86b7f08d8f6ee4fa89af74b8596",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/cil__v2-OIxK08UQ.js"
    }, {
      revision: "0fc3e0d05404b924f261795b84db735a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/citationHighlightAnalytics__v2-Bd4IRMC5.js"
    }, {
      revision: "b47d40c7e575984b538d541c023ee44e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/claimUtils__v2-Bwg6K05E.js"
    }, {
      revision: "b78160ad3d7a98c6a5d137b68b0569df",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/clampArrearsOverageCents__v2-DJRrSVRu.js"
    }, {
      revision: "aa6f088f5bd34e8cfa0c7f7f26996853",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/clickOnEnterOrSpace__v2-UaZCHhql.js"
    }, {
      revision: "b78d81e547f085a3c20cd9ebedf9f26e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/client__v2-4Z_ay4CP.js"
    }, {
      revision: "71ca7c1c509c533832d46d38aa11446b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/client__v2-6fj1laGG.js"
    }, {
      revision: "5bc46d8c61e4709413eb2e7560e86e52",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/client__v2-B0gWViF4.js"
    }, {
      revision: "18e7efd47c4c57a658d16bfa72db71f8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/client__v2-BJjk02TX.js"
    }, {
      revision: "d94c5d503e0f38ac68582490289d4ed9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/client__v2-BuV0vLgY.js"
    }, {
      revision: "cecee46fa2ecf21f0c9f8f64cf5f9979",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/client__v2-CEoNL_qI.js"
    }, {
      revision: "6a4ddc742387acc6261a7ebaf0244fa0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/client__v2-CEt_tKc6.js"
    }, {
      revision: "04b9222ae196c3a7ebe5a153d8fafbe6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/client__v2-CNPOsbmo.js"
    }, {
      revision: "d36f43cbed4e4e9c9446884f7e2a43d0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/client__v2-Cab894Mu.js"
    }, {
      revision: "df4e8ed03c2813d6dd71440bce06a9c5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/client__v2-CllWAY6W.js"
    }, {
      revision: "23c84a4da19e718fad596017ef0547e9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/client__v2-DMMwTXK0.js"
    }, {
      revision: "2f58a8098f0b4417a3963627b45783c9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/client__v2-Do_9tG2S.js"
    }, {
      revision: "5b9a257b1f693152399a75072a120359",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/clike__v2-CRWZ4WMn.js"
    }, {
      revision: "563092c7e36c368e76b1c9ee7b7262bb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/clojure__v2-C-L7pZtg.js"
    }, {
      revision: "01c4318d4eece61fa64ed745d7425336",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/cmake__v2-DjKHCtEg.js"
    }, {
      revision: "1b29924fe936acc22d99bb05eae312c6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/cobol__v2-CtsWNfJK.js"
    }, {
      revision: "c3602c0319e10ca8323b1022a812c569",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/codeFileContentKind__v2-DRe-MkPB.js"
    }, {
      revision: "c033adc2ee51d46989a1844961832c8e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/codeTheme__v2-Ca3_d9FG.js"
    }, {
      revision: "6c07ed03b43110072f26064665b55f78",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/coffeescript__v2-BcBZIMzS.js"
    }, {
      revision: "a6df0feebe7afa583c077cc0e7c24fe9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/collectionJoinRequestsQuery__v2-DMoP3cYR.js"
    }, {
      revision: "468471d6e610a9a748fd201eff236dc4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/colorUtils__v2-DbYz91ef.js"
    }, {
      revision: "61811641a9f72678be11da5013ec4688",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/comet-telemetry__v2-RVET3hRP.js"
    }, {
      revision: "d140a1ac53f147ed159145af8269ab4b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/comet__v2-BBihnqt7.js"
    }, {
      revision: "6e2ecb29509923c2349194a875e55850",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/components__v2-Zn4xgiNz.js"
    }, {
      revision: "7dd483c1f419c1dcc755c3a2d817fa41",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/composer-sdk__v2-Bw3ssoFJ.js"
    }, {
      revision: "35de6056c99ea42304aede8c4d03950a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/computer-affiliate-handoff__v2-B0J74Apd.js"
    }, {
      revision: "2dd3dc3f6bb305d887151e540f9e3c8b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/computer-ask-input__v2-DDWunq4O.js"
    }, {
      revision: "b9606e9b717f27306622275dd80679f1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/computer-command-menu__v2-B3D0-dLO.js"
    }, {
      revision: "bf149130b8f4e9479bdef920ee84a5b9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/computer-context-pane__v2-DIkUaiEA.js"
    }, {
      revision: "ca2942b027af123c586a2a326c1feebb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/computer-memory-components__v2-CupXvAQa.js"
    }, {
      revision: "d3aba93b277d55c75cee998786f37eeb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/computer-plugins__v2-CqSYq2S-.js"
    }, {
      revision: "f71270ca52ab98c6d1881c9163a27c7d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/computerDashboardGraphQLThreads__v2-HQWreVga.js"
    }, {
      revision: "8b552fa53977df72c065acfae94ce6b5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/computerDashboardRelayOptimisticMutations__v2-DzS5br6f.js"
    }, {
      revision: "1f09a289ec9f43231216dac81e655ced",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/computerExecutionDefaultQuery__v2-CYtK2QNM.js"
    }, {
      revision: "2e8bac25853d1ab8ddd843ae24cf5d29",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/computerKeys__v2-DYn6hN6o.js"
    }, {
      revision: "2a4a8c1e6984eac466c2523f448177af",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/computerOnboardingCardsQuery__v2-3jjZ7lWu.js"
    }, {
      revision: "df3db31bbd829e934e2de24dff7afeb5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/computerOnboardingV2Utils__v2-DduC_wQ9.js"
    }, {
      revision: "0f43f101579103d046fc64ac62b14d8d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/computerTaskMenuArchive__v2-BsClPcUi.js"
    }, {
      revision: "14b8936b56c35086f6cb2fa0d6a20a8a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/computerThreadPromptTitle__v2-Dj3w8TE2.js"
    }, {
      revision: "8c3b7165886605281b1dbe27aee0d242",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/computerVoiceActionUtils__v2-DMSB-9jI.js"
    }, {
      revision: "86c3b4876c1614c447f5161cd055aeef",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/computer__v2-C6eQE1BQ.js"
    }, {
      revision: "1a8d372cc38fb573217969aa09a568fe",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/computer__v2-Di9ZDap-.js"
    }, {
      revision: "df5fc719e5efb43495b5e60330d83d35",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/concurnas__v2-D-QaxBhO.js"
    }, {
      revision: "18a3403caedcb5ae10537033b9d8e0a5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/connectionIdentityLabel__v2-DKxHlbWJ.js"
    }, {
      revision: "51f44f6ed98077dfce7709decc2ac2dd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/connectorAuthTelemetry__v2-q0bDkeHj.js"
    }, {
      revision: "031c3910f0636738e9723925f803fd13",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/connectorAuth__v2-mUlzVj4I.js"
    }, {
      revision: "bded2f8eb843d411a7d5cdda3a5d3429",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/connectorConnectionPinsQuery__v2-CTsz6i6B.js"
    }, {
      revision: "04c0071c9702123b25325110d2b8930a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/connectorFormsClient__v2-By83Fbmk.js"
    }, {
      revision: "17f4c8d8c2c15f141e62bf67f8460a16",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/connectorMutations__v2-CGA-c4GK.js"
    }, {
      revision: "3a89e0e0f650a7f887ea42a707be3e5f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/connectorRow__v2-DWdPcGcW.js"
    }, {
      revision: "c63c6d6327b3965b69b74a16f09021f5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/connectorSettingsConfigQuery__v2-Dzzmadpl.js"
    }, {
      revision: "c1f9b76f24c4047bbe3bcfe4e066a86b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/connectorSettingsMessages__v2-FNqZs4c-.js"
    }, {
      revision: "1dea9e502507262f29442afec8b069b0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/connectorSourceMetadata__v2-C3uJQ46w.js"
    }, {
      revision: "f0a4aa4ec631299ecc27797ac5ef0fa2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/connectors-runtime__v2-BKWLiXaq.js"
    }, {
      revision: "125c535691cb060bc711da775a5dfe27",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/connectors-sdk__v2-Ca2WbBO5.js"
    }, {
      revision: "f852feb52ec523fa88451d44a0b26ece",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/connectors__v2-MUBsq-tw.js"
    }, {
      revision: "f452db1b6655318c57e60ec2517ed909",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/constants__v2-2JegJi7O.js"
    }, {
      revision: "a536292623fd8e74172d099a21bec43c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/constants__v2-8Leu3mB0.js"
    }, {
      revision: "fe7772f1183d613405090871f9caf68f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/constants__v2-B9kEQxi-.js"
    }, {
      revision: "a0018096a32b12ab28560be40ca8f8f6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/constants__v2-BKbtAaYa.js"
    }, {
      revision: "6f01355aecc2ec57f6c42e649d8a8dd0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/constants__v2-BVqY3QVH.js"
    }, {
      revision: "0c3b24196fc97922be25772c547ae777",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/constants__v2-CLtN5Khi.js"
    }, {
      revision: "a6f7afbd0dfcf673e9f5c3d1db355687",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/constants__v2-DzjlV81i.js"
    }, {
      revision: "56d9db41589c74e9cb55aa38572c3880",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/consts__v2-Df2n47cr.js"
    }, {
      revision: "d123c2dffd28116e41bd05bea928d86b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/consts__v2-Dty7iiCa.js"
    }, {
      revision: "9f5157909c0a2292d1fb74dd3ea5dd35",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/consts__v2-IiFetOo0.js"
    }, {
      revision: "57d993dbd343843aa8fb3d34e02d8eb9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/consumerSubscriptionBillingInfoQuery__v2-DdDXK5Qq.js"
    }, {
      revision: "511118df11f99f6adf31104d95db8e9b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/context-panel__v2-CvuItiAH.js"
    }, {
      revision: "9390a73d80fb9f0d6a0d6430061ae63e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/context__v2-CGiWm04H.js"
    }, {
      revision: "d0eb42de7cc1b060e7d3c126bf7d47d7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/convertToCreditsDisplay__v2-BV6YMBy1.js"
    }, {
      revision: "3f3e3f8bba8f11024a63a87b373b7791",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/copyContent__v2-DnIjF6GI.js"
    }, {
      revision: "49d361e9f660cfe76c6eda41c3756b56",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/copyUtils__v2-BCNixmxd.js"
    }, {
      revision: "f16bd1de3be124cc21e3c90bf4284fa0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/coq__v2-DBEL97fC.js"
    }, {
      revision: "767cb5d27c90e01e58e4f5e00955e2e1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/core__v2-Djxg131X.js"
    }, {
      revision: "378ae9b42616a72d17b130b7fee38b84",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/cpp__v2-BeIZx-vX.js"
    }, {
      revision: "702b6cd20709f9b93efa911af22e7daa",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/createCitationWebResultBase__v2-B4r-rfD_.js"
    }, {
      revision: "a18536ba500163590dc34e630724a0f3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/createDefaultTeammate__v2-C_aU4zpr.js"
    }, {
      revision: "750f686f44961189fb5dd8dc6b63e5d8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/createNeoOnboarding__v2-X7ggz86D.js"
    }, {
      revision: "290a66d03ddc55a9739b095905e993d4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/createRetainedSubscription__v2-Cbqc7Hm8.js"
    }, {
      revision: "e57c10580c99263b13431553f5924f91",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/createSidebarSubscription__v2-D2ayKRfj.js"
    }, {
      revision: "93542f0f26ae3462485b4a2cd6c152b0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/credentialFormsClient__v2-BYVNliPN.js"
    }, {
      revision: "acd509993412a260537000df662c3051",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/credentials-vault__v2-CuyEqfIo.js"
    }, {
      revision: "2c29fdbcdf065d24cc3577dd57da7c1d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/credentials-vault__v2-DS-Iz8Q4.js"
    }, {
      revision: "fce1cbf047f4fbdda97bc3e1d0bbc161",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/creditLimitMessages__v2-BqykdZZ5.js"
    }, {
      revision: "1fab52df962f9ad9f68d86cca69e0194",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/credits-usage-detail__v2-I2NQ7kfr.js"
    }, {
      revision: "154fecfb0d9b728a0630e611c51593ca",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/credits-usage__v2-Ailjgvdx.js"
    }, {
      revision: "5ac6058f7b523a3615b6a0f534b37c19",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/credits__v2-BcwwCV5g.js"
    }, {
      revision: "610134c303239c76118fb37122c59f12",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/credits__v2-DRu94kWW.js"
    }, {
      revision: "0ee2f9db2f08c90a5d0c381bee75d60b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/crystal__v2-DEYYt7ib.js"
    }, {
      revision: "abd87e3b671d24e42d7ad3bbd23b378a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/csharp__v2-CgMk7muj.js"
    }, {
      revision: "5df7d85a3003b5fee9a16ace5aab4ed3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/cshtml__v2-BWqsOaX1.js"
    }, {
      revision: "e3afed32a490b05b52378efd115d4eed",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/csp__v2-CJkYmsv_.js"
    }, {
      revision: "d8a62eeb80670c19d3481f75ef723fde",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/css-extras__v2-CGV_5lA3.js"
    }, {
      revision: "7fab1fa69f938728466d75915308ca1e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/css__v2-CtsYQ3r1.js"
    }, {
      revision: "2e66fbafc2a4b7c6549b0da2e29533b7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/csv__v2-DWHNIpLO.js"
    }, {
      revision: "5654cf3fd3b29c66708e85f76da77964",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/customCredentialsListQuery__v2-v_PuoETq.js"
    }, {
      revision: "16d7f4b6301bd1b393e998d6d0f7050e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/customSourceEdit__v2-D51tkwea.js"
    }, {
      revision: "b62acd670e17e72fb0218b07883f2006",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/customSourcesQuery__v2-Bs31gD7k.js"
    }, {
      revision: "71c54c2a13f102d26d931a901f6355cb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/customerPortal__v2-C8gfof3u.js"
    }, {
      revision: "55c208cd50b40d1cd5be951147d82cf7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/cypher__v2-DS4sRSkF.js"
    }, {
      revision: "049616e48241f0a07b2977a3b60a52c5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/d__v2-C7_U3erV.js"
    }, {
      revision: "81f0406057c2aa17783d64f443562897",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/dart__v2-BB-Jx6jM.js"
    }, {
      revision: "45bcc9b073d6d4c6f8c7ab40bdce684e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/data-privacy__v2-BW-NKPLB.js"
    }, {
      revision: "2662c5534291590fafeb0c13f9ce23ba",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/dataweave__v2-DA42XwIB.js"
    }, {
      revision: "ce7c1d0bec74c10e97bef64570f6b295",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/dateGroups__v2-Ck7_uP7L.js"
    }, {
      revision: "dae0c3098b9a9a11684cfdc62b4e3a8a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/dax__v2-LnxoGgby.js"
    }, {
      revision: "eff9754681d09f8e944efd4465682784",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/decagonMintlifyHandoff__v2-DS3sNekD.js"
    }, {
      revision: "631daa18193c85afefc8ce4200bf3a90",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/decorationHighlightShared__v2-5eqR4uFk.js"
    }, {
      revision: "ae645f76b13aef364b663dc1f3b5b449",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/defaultCreateContinuation__v2-BemVLK_S.js"
    }, {
      revision: "385293df67114ac4783ea8074e921f0b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/defaultCreditLimitQuery__v2-CgYNsPY8.js"
    }, {
      revision: "64ea8a473522ef9fd2a2a035b08c79ba",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/deleteCollectionMutation__v2-CxJfZBVa.js"
    }, {
      revision: "decab6f1b162ed8dada4df12c80adaff",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/deleteThreadMutation__v2-Bh1FbHav.js"
    }, {
      revision: "0454c3af29f75c4d5920c7579f48ced6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/delimitedTableDelimiter__v2-CDL6VRS1.js"
    }, {
      revision: "481646358f5416c0a96d633a61d45aa0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/desktopConnectionStore__v2-CA3nfuCI.js"
    }, {
      revision: "fe91df890d593c8a09f6548c3c9702ba",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/desktopTitleBarCover__v2-sA-Iiihm.js"
    }, {
      revision: "2ba101631359b28ffa1b844f8ee2d88b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/desktop__v2-CXmvdysD.js"
    }, {
      revision: "207c1c22ef87dcfe534d6d74abfd6bf5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/detailTabLabels__v2-3v_IfxRm.js"
    }, {
      revision: "4574cdf08604a572fd6482e0bad1638e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/details__v2-BLKiW5ri.js"
    }, {
      revision: "0cd16ef99d243d1e35742d4b080649c7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/details__v2-CoX-N5nL.js"
    }, {
      revision: "57b5e46559cdba91bc9efde9ba4d6acc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/device-typeahead__v2-JZp3T0Lm.js"
    }, {
      revision: "6881c1dd79cb611e12f96dc4d396defc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/devices__v2-ByaksB4l.js"
    }, {
      revision: "f99f4914613bf922c4778837743590d5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/devices__v2-DEQu67Gv.js"
    }, {
      revision: "6522e05468c858da56e9c40ae5a7aeb7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/dhall__v2-DduFwOxl.js"
    }, {
      revision: "1b541842b9a53f1eb2c9416e295b0379",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/diff__v2-iS0tHSsw.js"
    }, {
      revision: "6411ae59b850b078a78b1d2016141067",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/discover-article-source__v2-bbQgdsWk.js"
    }, {
      revision: "e91e50a59d36257f8e552118970cda45",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/discoverListFeedInfiniteQuery__v2-CXZCbSfi.js"
    }, {
      revision: "10b0002262d6878bfde34728dcdd5d38",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/discover__v2-CopeC98j.js"
    }, {
      revision: "7ec1ad0143bfcb2a0649ba7004a9b3bb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/dist__v2-BbKNoqEG.js"
    }, {
      revision: "246e13b337dec8e4d7f4263a72a00177",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/dist__v2-BkAPaPMh.js"
    }, {
      revision: "0e204f223aa44bca19a8bffed9dc56f0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/dist__v2-ByM2d3i8.js"
    }, {
      revision: "479f8c320d5a65d8ea291d66e610aa35",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/dist__v2-C2rBl7Fj.js"
    }, {
      revision: "c88b2b0335902e2d98ab4b9dcd75cdd5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/dist__v2-CK_Od1WE.js"
    }, {
      revision: "64b4ff58bafe7ea4d19cff0192747f6f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/dist__v2-CO-2hGtl.js"
    }, {
      revision: "b42c2238fb0735faa7b6c06e67d21edf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/dist__v2-DXPHifxx.js"
    }, {
      revision: "ac5bcea3d680a338f25055b6373c41cb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/dist__v2-DhcFZ3v-.js"
    }, {
      revision: "6356a1d031f81fe1303cf3bc6d9b2807",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/django__v2-vy64ROO4.js"
    }, {
      revision: "e9a51eb831b1f5fe7dbf3fc1bfeeacaa",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/dns-zone-file__v2-BwCnx2Jf.js"
    }, {
      revision: "a19d54c69b667650ce13771a634376ca",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/dobValidationError__v2-COORa7t0.js"
    }, {
      revision: "b7fae64d9176b20c7edc7fc8201ca182",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/docker__v2-D7GACL21.js"
    }, {
      revision: "c1688ff406b48cb5f7843ea735c3cd4d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/docx-parser__v2-g59apeSF.js"
    }, {
      revision: "2c9d8fb59235a66c64be04707d5f18ba",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/domHelpers__v2-BZTZkj7U.js"
    }, {
      revision: "990311c06dc77cd280b78e380c1ae3e9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/dot__v2-BLXVGOXF.js"
    }, {
      revision: "d9dca409cac73cebf9a2f9be4fdd7181",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/drawingml__v2-B3MW7-gC.js"
    }, {
      revision: "a6d447297ea0cb4c3d4dff0c268857d0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/easing__v2-W1DNkT6D.js"
    }, {
      revision: "17ece8554de1d8700af9e1ae44255d88",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ebnf__v2-DJiur9sx.js"
    }, {
      revision: "2a480b4e4871ccdf5fee29ec2f107ce9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/editAttachmentEvents__v2-iAyjT5O-.js"
    }, {
      revision: "c7d4bcb75d9590b0986ac56d4c6937a7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/editableParagraph__v2-Cx16oBOJ.js"
    }, {
      revision: "2126bf1630db27b8c743aaf222a9164d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/editorconfig__v2-DvQte59N.js"
    }, {
      revision: "543713e4f7c80dab05fef7570f4f07b8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/effortPopoverStore__v2-CW-FX813.js"
    }, {
      revision: "e3fa4a25c7ff81e3bbd860d82081e902",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/eiffel__v2-D-R9Xi8W.js"
    }, {
      revision: "5fd963d501b39c238ee4ca77a01be447",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ejs__v2-CQmKsYdk.js"
    }, {
      revision: "db0600c90f0fbc799d5f2587f02697e1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/elixir__v2-DE3aRhAj.js"
    }, {
      revision: "b15e27d0d745bcee56bed5623db479e3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/elm__v2-Bhh8MA6g.js"
    }, {
      revision: "f248bd37c7ee757b67b70bc436d5115a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/emailUtils__v2-CPAS6KMY.js"
    }, {
      revision: "6f7e9c448af116ed22ad01c2de41e3ae",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/embla-carousel-react.esm__v2-BbmMU0vq.js"
    }, {
      revision: "3328a795198a32539f9c7a380f3846e2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/emojiData.generated__v2-lpk3UvO5.js"
    }, {
      revision: "b2756521ded5ad21738a1b75673786bf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/encryption__v2-BS4WRJKF.js"
    }, {
      revision: "0eab423b1791ed14d17db29850dd29a8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/enterprise-apis__v2-DG-zqOjY.js"
    }, {
      revision: "f451bf34ccc7ba7efd9320bccb344321",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/entryAnswer__v2-CDhNFkPW.js"
    }, {
      revision: "8e4b9240ccb1e7f5471f33dbe61c299e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/environment__v2-CcOs2JDs.js"
    }, {
      revision: "1275b8a57dcca08134542c32d8db8c81",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/eppo-sdk__v2-DX1HSTzJ.js"
    }, {
      revision: "1a5a6f3e9c1f4c6d1cf1bd50db889fe7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/erb__v2-DKEKD4-C.js"
    }, {
      revision: "d8777fc4df4d283bd4864eebb4181791",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/erlang__v2-CrmnqBRP.js"
    }, {
      revision: "6af326e23bdac0c6b1a378ef37ac2c10",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/esm__v2-Dos-fZ4V.js"
    }, {
      revision: "05ee30bbff3c422c5935b4e52d1d6fd8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/etlua__v2-Qio_czkK.js"
    }, {
      revision: "58c1b5d1be6bf19363bd9f3e6ee09460",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/events__v2-BtSLoZGN.js"
    }, {
      revision: "dc13b932c7f5f78c16ea704cd609a452",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/events__v2-DI47JZmU.js"
    }, {
      revision: "2d0f515d60997f4730ba4b34a602ecc8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/everyoneRole__v2-CcZHoyE-.js"
    }, {
      revision: "b357d5f15375fcd0004a4585b4ac7460",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/excel-formula__v2-DNuZtpVO.js"
    }, {
      revision: "193afb634bd966ae51dd6a80905b4286",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/experimentation__v2-DHthjCgB.js"
    }, {
      revision: "862cb36506e5322c40cb9d8a76b3cd1e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/exportSlidesToDrive__v2-Bl0B_YbV.js"
    }, {
      revision: "8bb0683055177265c24e80dafec57bb0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/externalUrlIcon__v2-MBhD4BVP.js"
    }, {
      revision: "44aca5031a67073f017a2a01a37cbca3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/extractUploadErrorMessage__v2-BZ6dt6L9.js"
    }, {
      revision: "89f934cd21d3e00298571f9666474816",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/extractors__v2-CxKCyc2j.js"
    }, {
      revision: "f01043b7ebb015a415d433db83ff3523",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/factor__v2-BEYvivpF.js"
    }, {
      revision: "553efe4269979a2c5afbc9eebdffc31a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/false__v2-CjdreVNc.js"
    }, {
      revision: "40b99f1c3c8d7eaedfdfef9451b93e3d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/financeFilingViewerUtils__v2-B64v3SvL.js"
    }, {
      revision: "5bb9ecda2ff5a8dd1f22d6e7cbc0edfe",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/financePaths__v2-dbE-7Gtz.js"
    }, {
      revision: "d8dba1899ae49ead7202a0c0f11b853e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/financeProfileQuery__v2-CU0Yjd4n.js"
    }, {
      revision: "3546a84016d163aba2788fad3018e229",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/financeQuoteQuery__v2-BLaTuLsW.js"
    }, {
      revision: "11cb1ae6d953afcd493801bb85726746",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/finance__v2-i5kBxJ8b.js"
    }, {
      revision: "063b464a964f6cf76f2b58bf6d30c023",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/firestore-security-rules__v2-BFIQknIN.js"
    }, {
      revision: "1e74b781e176b2c4f556b0bfaa0c1be1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/floating-ui.react__v2-B8R1XNxt.js"
    }, {
      revision: "f5a58d8fd66e47d07f1a1ef9c5fbb364",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/flow__v2-Durm7qnY.js"
    }, {
      revision: "fea29ff89e0ef2ef35556d9b574d4ba6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/followupQueueing__v2-Cb4szGDg.js"
    }, {
      revision: "f05cb97328c8df3630a742eb1977613a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/fontLoader__v2-xcNJ2_E7.js"
    }, {
      revision: "91a1a808c077d53212ff2db378dba4cc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/format-number__v2-43MFB8T6.js"
    }, {
      revision: "3b85ad484ab0541d941c659d8cd0015b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/format__v2-DvpPu61k.js"
    }, {
      revision: "9d5f5c1535379551753361b902bcdb6a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/fortran__v2-l-rmiHi2.js"
    }, {
      revision: "d4024e0846ab736288845f303ed1e83b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/framer-motion__v2-qfjHl2WL.js"
    }, {
      revision: "82b3a6cf0a0590f83378fb272e9f5863",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/freshAssetUrl__v2-CMQJ96S9.js"
    }, {
      revision: "cff12b719b3285c8eaf83a065984e1a7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/fsharp__v2-YBj4dR4_.js"
    }, {
      revision: "391eed83eddbd8f1bbdfa1e3bf1c03d5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ftl__v2-19YM2BYZ.js"
    }, {
      revision: "b16c25eba5f191543f8b4fbf7bdfde57",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/fuse__v2-C4rDumf-.js"
    }, {
      revision: "683038dbb9ec14e1fe32c6c0905a9bc5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/gap__v2-BHX4sCCd.js"
    }, {
      revision: "f65c0ee4cb47eddfa72c19649a33112b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/gcode__v2-C-uvRxHx.js"
    }, {
      revision: "e2274864127b894278d28f7bf0ff95a7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/gdscript__v2-EOWsaz0y.js"
    }, {
      revision: "adc67a40e20ff0c7c29120c362eeeee8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/gedcom__v2-D8PWLhZE.js"
    }, {
      revision: "62d89e27ce25bf9866b16bf41cfa5f5c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/get-line-color__v2-uHNiOhC7.js"
    }, {
      revision: "7c337a2ff8ec52a14b85ef7099eae32d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/getApiConsoleUrl__v2-D1UpjYhi.js"
    }, {
      revision: "131e04c99fd6483920c2f42ae3ce581f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/getCategoryTitle__v2-EKJOh6IX.js"
    }, {
      revision: "48987a9db5ed0099272ef358c525ac75",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/getContentRendererUrl__v2-BiiQVrCl.js"
    }, {
      revision: "8dc5d8922c38953a37d3755baff8ad42",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/getCustomerPortal__v2-BQUUvcK7.js"
    }, {
      revision: "771f68b885d97e097c2bcd5058f2e51c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/getDecorationTonalStyle__v2-Cdz64Dmq.js"
    }, {
      revision: "62fc0373c67ede65bef2ac95df642c9c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/getErrorMessage__v2-Bk_lmgRX.js"
    }, {
      revision: "66a8aca2ea8e87386265cad72a5fb577",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/getImagesSearchResultsMutation__v2-CphZ1DM2.js"
    }, {
      revision: "39a9ef2451315febce226f1fcce0afee",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/getThreadMembers__v2-Bpfa8RDm.js"
    }, {
      revision: "f5609bac34bfe6cf7e30dfde575a3e1c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/getThreadUsageDisplayValue__v2-CSrBy84Z.js"
    }, {
      revision: "755c725f4f22db74e6edd3114177876f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/getUpsellIconComponent__v2-B_54BMkz.js"
    }, {
      revision: "51de0b1f3e0ff63ee4802dc309fc8c59",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/gherkin__v2-C59pR1hE.js"
    }, {
      revision: "ae47c5e6abcc72d3c58bd7c3d40740fc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/git__v2-Cgt94xIB.js"
    }, {
      revision: "dc84c98ea8236a9119639aa3d931bde5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/githubPullRequestUrl__v2-BDPIHPEM.js"
    }, {
      revision: "3931605da9c3fec4c7dee245a808cac3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/giveInContextFollowupAnswer__v2-D4GXhqZe.js"
    }, {
      revision: "e7a3effe1faa03bdc56e7cdc31a5d114",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/glsl__v2-2RA7BOWh.js"
    }, {
      revision: "257dd41b1c2c431ebd1b0e68c574a2b2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/gml__v2-Bbot8LML.js"
    }, {
      revision: "ce8065681a9de459587bf364660cc5f7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/gn__v2-C4Vla_wn.js"
    }, {
      revision: "57fdcaf3613bf8a8b39f959b8e4029a1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/go-module__v2-DGNjrpsL.js"
    }, {
      revision: "d26ad03eedda461c4bb8c9f34f41643b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/go__v2-BR9fdGjB.js"
    }, {
      revision: "c61c13017a5634b6bff2e74244f0eca2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/googleOneTapAutoSelect__v2-CJcnf9Yg.js"
    }, {
      revision: "a271c1db2460bfcfee5b6326ec369067",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/gradientAvatarSettings__v2-CzgjnoBn.js"
    }, {
      revision: "b93edef668c2ea6f7dfe04e18f6f1db2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/graphQLPinnedRows__v2-B6DdLon6.js"
    }, {
      revision: "b84fe19776a7897363dc15a85ba571f7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/graphql-preload__v2-Bz1_nLDt.js"
    }, {
      revision: "fa7cc7d1a5fe076b8e4925ed5b9d8e7d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/graphql-relay__v2-9Q2V8E5i.js"
    }, {
      revision: "c5c42168e76a528f8ae3ed7320040751",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/graphqlThreadAssets__v2-BGMfSdoy.js"
    }, {
      revision: "7ea9df641e37a03e14a065e6d78dedb4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/graphql__v2-DThZYgy9.js"
    }, {
      revision: "cfac32395f119aeeb43aa36616ef2ec6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/groovy__v2-BpxtSLPt.js"
    }, {
      revision: "ad8ee12527c30dd4bc9f80fb24334f5a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/guided-flow__v2-DzBWFDwN.js"
    }, {
      revision: "db1bbe74b0e54e11a2c492440fbeb382",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/haml__v2-CyrQsDer.js"
    }, {
      revision: "c43b3a1543fdd826f5e7d5443b6484e3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleAcknowledgeUpsell__v2-DF3-RSl3.js"
    }, {
      revision: "bdaad4e09d4f493d7ab9a41710b5e19e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleAddCredits__v2-D69uEjYX.js"
    }, {
      revision: "c7634aff27c4b1ea2d83196eed20e0b3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleAddThreadToProject__v2-B3VtFRt9.js"
    }, {
      revision: "55fafec9f7f611e4bdc161fd43ae9595",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleAdvancedSearchCheckoutModal__v2-DMoOkhpL.js"
    }, {
      revision: "a769d62b26de20f2e0dde2f7b81ce09a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleAllowBrowserAgentOnce__v2-DiP3iw42.js"
    }, {
      revision: "a7eb572eb933f1021d94d1b31bd8bbf3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleAlwaysAllowBrowserAgent__v2-bZwjznh9.js"
    }, {
      revision: "2ffa6c81490386c35d4d84610e88d763",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleCometDownload1moProIncentive__v2-DCGcGmpu.js"
    }, {
      revision: "487d8cfea89ee2a7a1a016c27b03413f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleCometDownload__v2-BMb0FWTb.js"
    }, {
      revision: "7e02a48e130a064f163c29e7cba2b254",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleComputerEducationalModal__v2-DZCtipt5.js"
    }, {
      revision: "3144a348d9bc4eb988533b798966711f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleComputerEmailHomepageAnnouncement__v2-BlPD42uh.js"
    }, {
      revision: "87603365fc5788410f6efc95ef313eaf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleComputerFreeTurnsHomepageAnnouncementModal__v2-nZYeumfZ.js"
    }, {
      revision: "d731d4dd5d6034c6c53fc6534846a067",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleConnectLocalBrowser__v2-B2UKLJxU.js"
    }, {
      revision: "5bfb1a52c8e8407b799fd9d1bd756dce",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleConnector__v2-7yuiBRtb.js"
    }, {
      revision: "d5a3aa151e1ff3b7e6a74a68d74fb941",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleContinueGeneration__v2-Di93LfH2.js"
    }, {
      revision: "e5d3ab5dd0a35a919694800411ba4400",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleConvertAutomationsToTeammate__v2-C-f36BDC.js"
    }, {
      revision: "e5128cabc6f5e8d451041fcd83ba0d5a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleConvertThreadToTeammate__v2-DY17_RP-.js"
    }, {
      revision: "9b02b6ece8100feaebc39926e00b80b5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleExpressAddCredits__v2-CQ--KZpn.js"
    }, {
      revision: "1d02b01136bd009d79ed5df36ab91053",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleFullscreenModal__v2-SUSynmf_.js"
    }, {
      revision: "5bacfb3dab4616a031d152d65fe6180c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleImageAnnouncementModal__v2-Dci9nVSw.js"
    }, {
      revision: "e2fe50e4d19bee77efa0dd6f87d430be",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleInstantHomepageAnnouncementModal__v2-D3PRcTLV.js"
    }, {
      revision: "f9ddd4a29cc42157ef09af42b69d8969",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleMergeAuthConnector__v2-DY0PA33d.js"
    }, {
      revision: "195f2559c16c88e02964b2a9f0ac552f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleMultiagentHomepageAnnouncementModal__v2-DDkqtCKZ.js"
    }, {
      revision: "ab0a39b0842ffb183b290f431eddbd98",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleNoCanvasGeneration__v2-DfCkvJgf.js"
    }, {
      revision: "74e8b55d5db38d859e63fe115f56aba7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleOpenEnterpriseConciergeModal__v2-RAFyCUsQ.js"
    }, {
      revision: "e5dbda525e74786adb04472f4710d486",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleOpenSheerIdModal__v2-zkAtU0X6.js"
    }, {
      revision: "b56e2c575390663d127db6e24f61b578",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleOpenVipAdvisorModal__v2-DVDHYLgW.js"
    }, {
      revision: "f48cdb6e019f1479d8cd2791685de975",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handlePermalink__v2-DeHLj68H.js"
    }, {
      revision: "7677a571237411b63ce3820b728e9777",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleProTrialEndHomepageUpsell__v2-CMZe8Ilj.js"
    }, {
      revision: "e46457951d1da4dcda9955111ae59cb0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleProUpgrade__v2-nvDp9Xey.js"
    }, {
      revision: "fff3214a4022a60b0b018f57eaaa46cb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleQuotaHomepageAnnouncementModal__v2-BzoqOl1q.js"
    }, {
      revision: "b905c9c395f48ecb19e18055f469b316",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleRewriteAnswer__v2-CDeyw8cH.js"
    }, {
      revision: "5d2b0fc0e8efd80bf5a4cf96f01ff9c5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleRunInComputer__v2-C53veVR1.js"
    }, {
      revision: "2f05ec6cb8296114e1fb64a8f8fcca3b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleSetDefaultBrowser__v2-ZAs_s8kL.js"
    }, {
      revision: "d554060517fc311cf1e5b4e0d34c23ee",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleSetUpAutomation__v2-NNy1h1EM.js"
    }, {
      revision: "db9aa7aeb8f15b18a22326c92fee7b72",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleShareLocation__v2-DHw23hN5.js"
    }, {
      revision: "22f249931819bbb5729549c7578a0123",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleSignUpOrLogin__v2-n1GQ7BGG.js"
    }, {
      revision: "744fb9de3ccff18911980254e4316834",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleSkipBrowserAgent__v2-OBj5aueU.js"
    }, {
      revision: "284d123b9370422b6638e816fe1fef68",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleSkipComplexQueryComputerRewrite__v2-C23LmVFk.js"
    }, {
      revision: "68fa5121a82e716b77fcd1eadb357c0f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleSubscriptionPromoAnnouncement__v2-DobTJmZR.js"
    }, {
      revision: "3c6f105ad8554c584aa43d80add33f9d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleSubscriptionPromo__v2-g6p3lh9v.js"
    }, {
      revision: "3333a508f011c31c055b4ccc598cefba",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleSwitchToControlBrowser__v2-BMtNdaTY.js"
    }, {
      revision: "96528ce305f77d605f47f64c48a6b372",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleThreadToSpace__v2-BNpLAUPk.js"
    }, {
      revision: "54a2a3a4fac5db568c74058e90f6ead2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handleToggleSources__v2-Bil9vhJw.js"
    }, {
      revision: "3901bf0ad32990afeb2d71f4d8c0e704",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/handlebars__v2-D09wMiwS.js"
    }, {
      revision: "8ea96e9bd3d330f5d6ad617d609ba328",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/haskell__v2-CqZecoom.js"
    }, {
      revision: "ecdad3d2fe7715976243c65f34fb8098",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/haxe__v2-BiMkqVqZ.js"
    }, {
      revision: "18992df031fa74cebed7dd65f5e88708",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/hcl__v2-00MvLh0O.js"
    }, {
      revision: "90aa2c797771c22e6687d2db213326b7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/healthIconRegistry__v2-aNMd4o6S.js"
    }, {
      revision: "edb1f5fe1df097ca4eaacb8f23b79f40",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/healthMutations__v2-PZ-VW-l8.js"
    }, {
      revision: "da8659044dc340bc4720269572a5acea",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/helpCenterLinks__v2-BrpNdOvH.js"
    }, {
      revision: "05106cf742c8721a997e0a90bde13dd2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/helpers__v2-cFx-qncM.js"
    }, {
      revision: "993bf8ad527ac4302052c1048be03201",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/historyState__v2-BDYANMhH.js"
    }, {
      revision: "14673187550ff2c32f506fdd99e412d7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/hls.js__v2-BlweUGvX.js"
    }, {
      revision: "bac9e33e2a7acdf16bf03e53b9e39d72",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/hlsl__v2-Qlm9oKsj.js"
    }, {
      revision: "ac7de176a9244112bf224210b855581d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/home-computer-connector-launcher__v2-BEN9Iop2.js"
    }, {
      revision: "17c4e9e6e35e9808c8358137dd3f4f61",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/home-computer-desktop-app-promo__v2-DmwCgxPt.js"
    }, {
      revision: "c2192e51d346493791e4efbc07a7334d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/hook__v2-96vcQ_AM.js"
    }, {
      revision: "d4dfc34416a659fcc6032b57273babd8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/hook__v2-BpabFlNM.js"
    }, {
      revision: "9b58a4d97bec018bca725a5ceb873357",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/hook__v2-CBer5RX1.js"
    }, {
      revision: "77953a9ba8d9d82884811b92c45ee6cc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/hook__v2-DQ6ALE2Y.js"
    }, {
      revision: "b378f151bbdf939cbe81e093490c5a13",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/hook__v2-IMkuQLkh.js"
    }, {
      revision: "d4adb41e01b46d0a53e2f4bb015833e3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/hook__v2-U98uAqmX.js"
    }, {
      revision: "af66e76ed0b34f43a736e15ca0822a35",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/hook__v2-sSeTaCY2.js"
    }, {
      revision: "af1061f47a0dd6eaf190bebd7ed27025",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/hooks__v2-7m061ECD.js"
    }, {
      revision: "bc34b6285e59ab1cba4ebdad61e34e71",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/hooks__v2-BQjDqFwD.js"
    }, {
      revision: "7f14014b935768bbd94bbf01669767fd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/hoon__v2-BvbUu79U.js"
    }, {
      revision: "4eea3defeff81b30d60cb9dd80003c44",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/hpkp__v2-Cu9gSA9B.js"
    }, {
      revision: "53be2ea6a62452841a0d61d81881935b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/hsts__v2-Dy9Fys02.js"
    }, {
      revision: "50cbbe37626991ea0d28e27ed0329121",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/http__v2-CrwYQP3Y.js"
    }, {
      revision: "2641936c48845c18856c4652a43240f3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/i18n__v2-Dc-CMja3.js"
    }, {
      revision: "e17eac9eeecbfcf3337ce3b08f00e030",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ichigojam__v2-D8-XFTqA.js"
    }, {
      revision: "95e93c5442f172e279dfb3d4dfbbfe20",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/icon__v2-nHXrwXYs.js"
    }, {
      revision: "9a8677be6b63af555a86aa44c22a76f0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/icu-message-format__v2-CwTtKbrM.js"
    }, {
      revision: "2835546bad4a49eebbc2934e6e8510b4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/identity__v2-CNoV-EKx.js"
    }, {
      revision: "cdb6ac7c2d999e73421b5c3c36452a25",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/idris__v2-CBiptSsW.js"
    }, {
      revision: "ef115bd88829deb13eabaeae75394e62",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/iecst__v2-0dtssZX1.js"
    }, {
      revision: "9210ae55026495824c0725bf73bbc7fe",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ignore__v2-DkqJ9-6F.js"
    }, {
      revision: "0dde761c912b42c3d601e33f4ade38bf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/incognitoThreadFollowupPlugin__v2-CkMIfveV.js"
    }, {
      revision: "4abe37af8faa74e67f67652fb2589a20",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/index.html__v2-B1PFzr91.js"
    }, {
      revision: "a16744c664d4dcee2c5821d80fc73fbd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/indexShared__v2-1zB7OsJC.js"
    }, {
      revision: "958e92291f2698ecfd8e739b81044c34",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/indexShared__v2-BuT2pCJC.js"
    }, {
      revision: "03ff366b79b9d06451374084613f88a7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/indexShared__v2-DvxkfOkf.js"
    }, {
      revision: "d08dd89f01489281ad9294767d00c5cc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/inform7__v2-BFP0Ox1e.js"
    }, {
      revision: "e3ca6aff3ec87edf78089bd157713925",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ini__v2-BLFiKf__.js"
    }, {
      revision: "de4823f84342f9f883b00549989178e4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/inlineEditQuery__v2-By8KZjUx.js"
    }, {
      revision: "2a39b450d5b1fecd3c5636672c878286",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/interactions__v2-Cbpu4MNx.js"
    }, {
      revision: "5ec70f5e9737a91987c316c6d8943e7b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/invalidatePluginConnectorMembership__v2-C-BLJiLI.js"
    }, {
      revision: "70e574f5e6ac069de66d0efac504be72",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/io__v2-DwTGp_oA.js"
    }, {
      revision: "3d0f1d8fb7a26d2f8fd07280df83bccf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/isMember__v2-pWtdodt7.js"
    }, {
      revision: "51fcdc1b289c3c76c0eadd0de29ba501",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/isOrgWideRole__v2-Z8wq91FZ.js"
    }, {
      revision: "d3fb2cb2a4f9c89354a0cfed63c15573",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/isProductEntitlementRole__v2-B786f_dj.js"
    }, {
      revision: "f4e1bf48c5d3205a4b600100ca6d5406",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/isRefundGrant__v2-Cui0AhRb.js"
    }, {
      revision: "01cb42ae15f87fb43634e13f9fe2fb2e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/isWebResultMemorySearchHistory__v2-Ba8oBOWW.js"
    }, {
      revision: "1112db30aa423c57af1eb4cf5d4c4541",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/j__v2-BmtMjC5J.js"
    }, {
      revision: "9b544da8ee4672277933e23fd93c89bf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/java__v2-MAEku54e.js"
    }, {
      revision: "286f380d77a57b4b06f9ded77eeee3c0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/javadoc__v2-Cx7Vk4Ct.js"
    }, {
      revision: "dca0302c9bc4cbe700dd2d3e8e3c80c8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/javadoclike__v2-DFWof83F.js"
    }, {
      revision: "95b45b91d83779a0102a93632e3c9e9b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/javascript__v2-D1MK5O4N.js"
    }, {
      revision: "b1a23f6c22876264772410c96175bf9d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/javastacktrace__v2-yV7mlT6g.js"
    }, {
      revision: "4cc2bc1085ccdb1ee7cc98c97e868cd6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/jexl__v2-C7gZkPek.js"
    }, {
      revision: "bd629efe3af0cdafeca843ce69255a89",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/jitProvisioning__v2-hHG0zRNB.js"
    }, {
      revision: "0cff53f8679bf8279c390855d5ed4cbc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/jolie__v2-C5MbmBqf.js"
    }, {
      revision: "87ca9c6086f1410b8bc2f27d194f9769",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/jq__v2-BAL9zi7F.js"
    }, {
      revision: "7ce87996e4807fa1489a5a962e226140",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/js-extras__v2-B3VKPRmm.js"
    }, {
      revision: "d2af1a2ca7b9b864d447209800513e27",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/js-templates__v2-Ce80nIPc.js"
    }, {
      revision: "cd7a4dcf5879e8736ffc865726b9123c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/jsdoc__v2-CdXt6A6r.js"
    }, {
      revision: "3a9fe42e9aea2e92418c6505f9ca6f03",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/json5__v2-BIEtJui2.js"
    }, {
      revision: "5f52810676f22b2642a51a07477bd9ad",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/json__v2-CvvCdKb9.js"
    }, {
      revision: "02f0fb4d030316ee24c711a99b1f4213",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/jsonp__v2-ClZuNJ7h.js"
    }, {
      revision: "930d8bdfdcb3ab4863e31605e8537911",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/jsstacktrace__v2-DmofSaLU.js"
    }, {
      revision: "255917b523f65fd9ead21c7bc90e49c1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/jsx__v2-BH4A8VZs.js"
    }, {
      revision: "734bc0ae15c38dfcada45f456aa8e753",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/jszip.min__v2-C0ZCaHbK.js"
    }, {
      revision: "ff6bd15ad2e779084ec9a6cf1bfeb9db",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/julia__v2-xkzs2eVb.js"
    }, {
      revision: "0fe179df3a35a63ff15126e45966fa51",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/katexCss__v2-Olb-n7WN.js"
    }, {
      revision: "c5b56f7c9a101d6596b4789239e85676",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/katex__v2--JwhqNR2.js"
    }, {
      revision: "24949c4d6cb957e63af18cdbcf49f5bb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/keepalived__v2-CGFYdVfB.js"
    }, {
      revision: "f7cddfdfffc97343320a711537df7ebf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/keyboardEvents__v2-Ckw8Rde2.js"
    }, {
      revision: "5443fcea2e4ef3083cf8884a84b2602b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/keyman__v2-BiSM8HbE.js"
    }, {
      revision: "9b5f6fdbb64a9a2c8db768c3250ea9c1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/koreanCompliance__v2-CwrVFS_6.js"
    }, {
      revision: "81bee2e5acd9a86911054ff61806e42d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/kotlin__v2-dCs7xJ5f.js"
    }, {
      revision: "dfca3d1cd025fa38e3dd2755d58ba4e8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/kumir__v2-jwZnnPmP.js"
    }, {
      revision: "0cf43cf6f6c70b250a9a6d1ffa05344b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/kusto__v2-B2mbSDEv.js"
    }, {
      revision: "9f7ce6e3dc7c5489226297da7c5048ca",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/labels__v2-BY3eELOi.js"
    }, {
      revision: "016b16d89ca803d02e4c8f070f5ccd20",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/latex__v2-BQkmNmRT.js"
    }, {
      revision: "3a6f592d79ecadc591937918da30f2cc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/latte__v2-BTiS_QkW.js"
    }, {
      revision: "20fe9b3f8e2828f5c62f162a125971bc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/layout-banner__v2-CQHlff9G.js"
    }, {
      revision: "d1b5a8024c4f106a391c266dac890e5a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/layout-floating__v2-DccPYSC8.js"
    }, {
      revision: "2f65040e46d12e5a3b1c2cf69dd6f388",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/layout-sidebar__v2-DHtRKvHg.js"
    }, {
      revision: "431c234c6a3767ac815ed433feac89a0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/layout__v2-Wl1LqAOa.js"
    }, {
      revision: "8a4718390ed2cb9a9699b583334403a6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/legacy__v2-C7cuz-es.js"
    }, {
      revision: "97ad8cab4248ae6b77c65e3f3d372f06",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/less__v2-D7hsRcAI.js"
    }, {
      revision: "7796826a78ec3a5ca9fda3c3fccf32a9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/lexical__v2-BvozZh6N.js"
    }, {
      revision: "9d6eb0d140d23c0b69ebfa7c6613d69a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/lib__v2-CojVg3Xh.js"
    }, {
      revision: "610e88223215aa2a3ff5eeabd5888456",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/lib__v2-DSbAm3d4.js"
    }, {
      revision: "c1816da5ff74a1a9f398141df1c2792d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/lib__v2-K4bs5oxS.js"
    }, {
      revision: "a63b5cec3175f76be3cd9cb35cae8bcc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/libesm__v2-DP9Udha_.js"
    }, {
      revision: "5c3439176797004a227ffe1c12876cf4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/library__v2-CNPVvE5b.js"
    }, {
      revision: "1c295082b64fabfedd616fbda20557f1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/lilypond__v2--NQcGquL.js"
    }, {
      revision: "28a9d302b8847fc2ee9e4bb9f3e9b2f6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/linearOrganizationApp__v2-1iJyJQU8.js"
    }, {
      revision: "bf97a46a2ad77a568cb8fcb85c1ebcc3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/linear__v2-BTesyWFL.js"
    }, {
      revision: "061bb1996fb85f529829ca2537860275",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/liquid__v2-Vkb5UMsb.js"
    }, {
      revision: "bb3c070197e93033f1c91bc2859e994c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/lisp__v2-DhpRv_G6.js"
    }, {
      revision: "94826176c65784e15f39323394208587",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/livemarkComponentsComponents__v2-D-fd7roG.js"
    }, {
      revision: "e2e480a42b58fb2d4f6f37460fd25490",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/livemarkComponents__v2-Dy-tEFW2.js"
    }, {
      revision: "80732c8aed995c30fac8cb26dc857456",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/livescript__v2-aI8amDct.js"
    }, {
      revision: "0bfe8292cae458b1ff0c5388f72d5d96",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/llvm__v2-pXLN-bzs.js"
    }, {
      revision: "50c35f4ff14fcafd55439df74683fcde",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/localCommentsComposerPlugin__v2-LGcoFnqi.js"
    }, {
      revision: "0370257db8b812e06fcf5cccb43b80f9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/localFile__v2-DN439CqX.js"
    }, {
      revision: "5cfec9412062618bc86a4235268dc18f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/localThreadRows__v2-GoGJ1OMB.js"
    }, {
      revision: "8b0807ea4367610d035638e1d3f15287",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/log__v2-CB9oy6Bi.js"
    }, {
      revision: "9e79a1a2e26a235bac836e963bcaa0d0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/lolcode__v2-B_b6QUSz.js"
    }, {
      revision: "71822eaf77b74cfb28c7ae9d152d59cd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/lua__v2-COTxW9Mx.js"
    }, {
      revision: "34f94dece05e8dd28ec9dc527dcd4efa",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/magma__v2-CinWHDc_.js"
    }, {
      revision: "baed7c9e7476577352e3ee54c77efb9c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/makefile__v2-BzvAdWCo.js"
    }, {
      revision: "e41b18c5a2863746638772cbbc5bf49c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/managedGpuActivation__v2-BmpIXltn.js"
    }, {
      revision: "bfb82a63babce6147120b1de07c662a0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/mapbox-gl__v2-Bv2vKBhN.js"
    }, {
      revision: "ee785d4171c965878a20374835c3aba0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/markdownTextAnchor__v2-EkRsghpA.js"
    }, {
      revision: "11dcc6666a1291e5230260505c15898f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/markdown__v2-Bajqmfry.js"
    }, {
      revision: "915d5ecc5198dcf94cccf476c6088590",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/markdown__v2-CYHZ0eWb.js"
    }, {
      revision: "9ccd02d25c13ed65d3db13b0410c2bf3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/markdown__v2-pas_W29_.js"
    }, {
      revision: "8424e42ab872fd1052aaa3002f2b2140",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/marketplacePopularity__v2-BOFZsq5q.js"
    }, {
      revision: "dcbf0b72d88b8d3d2adeea72491e350e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/marketplacePopularity__v2-LpFCCrw9.js"
    }, {
      revision: "e826b4808ae51082137377a5968e1b41",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/marketplaceSearchQuery__v2-BYB_HpSm.js"
    }, {
      revision: "fe1da9d71080d85ba654f340b2eebcde",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/markup-templating__v2--ZBAe-wI.js"
    }, {
      revision: "c72c49241269cf652ba50c49ae1b72ae",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/markup__v2-K50UXSwY.js"
    }, {
      revision: "62daf8940d767c06aa9dbd2065188a62",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/matlab__v2-C_I9A6F_.js"
    }, {
      revision: "3e2b6543acf969777707e74599845dbd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/maxscript__v2-C871pRqW.js"
    }, {
      revision: "18116a38c5e1f2f1d8a37fc2c32e21d9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/media__v2-CAOdbvnD.js"
    }, {
      revision: "18d5701bd41cd5c764962fd730a8b5e0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/mel__v2-No4BuNwD.js"
    }, {
      revision: "9527e71dd78f9160278b024e8e2b9b1a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/members__v2-DmjkgxJn.js"
    }, {
      revision: "fc01eec02c3295677ac4763360e7efb0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/memoriesInfiniteQuery__v2-Cvsxg1SG.js"
    }, {
      revision: "23999591b548b53d5fb6f923aecf3a0c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/memories__v2-CulxNITY.js"
    }, {
      revision: "59e5492839daf4ddd9aa59a08f8a1066",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/memoryPageLinks__v2-gou8d_Mh.js"
    }, {
      revision: "bbade12d8b387cb6f9b81807a5af0739",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/memory__v2-B36BMG7k.js"
    }, {
      revision: "cac65473dfa7f4d634676eb158d58962",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/mermaid__v2-DjmClPn6.js"
    }, {
      revision: "65d1c66c8a6ceb02744abb1d2c963a24",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/migrationAdminCopy__v2-C_bE0egP.js"
    }, {
      revision: "ac881113456c0b2fd4e97328ff7d42f8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/mizar__v2-B9UfDOle.js"
    }, {
      revision: "69729e11638e6d993fa2d28da62ef10a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/models__v2-MbMBUolN.js"
    }, {
      revision: "7de42b8aac598e46dde7db8ca71f445c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/modifiers.esm__v2-Cjzb1KJB.js"
    }, {
      revision: "0e114df1aeb4cc16d1bfade2a76e8be3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/modifySeatsPresentation__v2-DY8IhM0a.js"
    }, {
      revision: "559be0f55804ed8c8511b1c604c71422",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/modifySeatsState__v2-taTG-dxO.js"
    }, {
      revision: "683d261b91b3c8c27e83d8efa208321a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/mongodb__v2-3kglteMO.js"
    }, {
      revision: "c6883c95f42833047716726a90276386",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/monkey__v2-BkZIdmkf.js"
    }, {
      revision: "806adb7c6ce28c6c600d16f4251fdaad",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/moonscript__v2-BbbZ8Qr1.js"
    }, {
      revision: "e2bea85a53b40eec2329450cfff93381",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/motion__v2-Duts2UYB.js"
    }, {
      revision: "bc3647b4854eb94e89e8626ccc59d505",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/multiplayerProjectChrome__v2-BE1VGvcA.js"
    }, {
      revision: "8e81dca0f485391d33d4305460765418",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/multipleChoice__v2-58KJ3sWL.js"
    }, {
      revision: "4488c73d997b2b4bd249cbdf85fd2f16",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/myJoinRequestQuery__v2-Ciz_TBAP.js"
    }, {
      revision: "c851a741baa6a7b82965462b0d67354c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/n1ql__v2-D0swZJSY.js"
    }, {
      revision: "130348f30d51514c7f2fe91112e5f2c3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/n4js__v2-BK7x0fEV.js"
    }, {
      revision: "72a09a7980f2a25180bd77e490a38427",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/name__v2-C95fq6o1.js"
    }, {
      revision: "6154cd8deaca7482fbbbbe0aee89e34d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/nand2tetris-hdl__v2-Vs1bRBuM.js"
    }, {
      revision: "884f96c990d4e885f51d8459410c9022",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/naniscript__v2-B0zPj8HY.js"
    }, {
      revision: "4f52b77a561b6d29c2bd0741429ebf45",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/nasm__v2-D5FEHJO-.js"
    }, {
      revision: "e76e27ffa6de387ea54e8a707d5fb4ba",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/navItems__v2-C2lAWCmE.js"
    }, {
      revision: "10ee00b40dfa959f6f534f6cb8c5194d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/neoOnboardingThread__v2-BBi9yY0k.js"
    }, {
      revision: "e112d842f08af759bff6642bd17dfe92",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/neon__v2-SClzalcd.js"
    }, {
      revision: "8c00446e62dfaf36a62c6141ba1f2cdd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/nevod__v2-QIc-24WY.js"
    }, {
      revision: "ea2d19efb4992d8349903be6684ff0d2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/nginx__v2-DbXeRc-P.js"
    }, {
      revision: "f033fd4b174dba441792e941cd4c2913",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/nim__v2-CipLHrRP.js"
    }, {
      revision: "8c62b6f712b3f22cd4a97b88c39ca60c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/nix__v2-DFJ_Z5HA.js"
    }, {
      revision: "5f8b0a9a90ebc3e73b6643b153f1ab4e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/normalizeWebDimensions__v2-BWtom_Bo.js"
    }, {
      revision: "880325bed2149a311d4cdb670427aec5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/notificationPreferencesQuery__v2-pIb1AtwE.js"
    }, {
      revision: "0da84a5a8b052ff2b09f41734fcc9988",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/notificationPresentation__v2-BLSkvimh.js"
    }, {
      revision: "358a0943d4edd59d081c4eb5486efe38",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/notifications__v2-DbfhBBGa.js"
    }, {
      revision: "9e19b4bb97a160c2de31410b3013dd02",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/nsis__v2-D2Gch385.js"
    }, {
      revision: "3ce6e490bfacb04fd50f74b2a3e79408",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ntp__v2-B62WZWIr.js"
    }, {
      revision: "333eee796c787471c3702674835a0418",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/objectivec__v2-KLDlb_P3.js"
    }, {
      revision: "34e34d2ee771d85e9fdd9bd2256e7368",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ocaml__v2-B7rC-Or5.js"
    }, {
      revision: "39d390690265c7b01c0c6b634c18e494",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/omniSearchSelection__v2-BfK6oDPf.js"
    }, {
      revision: "126f7257e596f69b319fdf9f25ba5c8a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/onboarding-neo__v2-DisziO1V.js"
    }, {
      revision: "d844441275af2a4c346ef20a4416b552",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/onboardingDraftQuery__v2-CRCu44SL.js"
    }, {
      revision: "59a4726ba6a2b48055370b78e4a39cd0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/onboardingUtils__v2-1-Set4Wf.js"
    }, {
      revision: "e888ec508cc2f81a15514b561a9cc84d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/openComputerEducationModal__v2-CuRSg_RV.js"
    }, {
      revision: "65511f2608fc23d68329f108f6ae2d1a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/opencl__v2-B3QsiTnZ.js"
    }, {
      revision: "1c5162e7a5fc9293ecb7d667cd7d6946",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/openfeature__v2-hI7kQswW.js"
    }, {
      revision: "47630043f3764cb00cfe00554446f31a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/openqasm__v2-CnWP6A7i.js"
    }, {
      revision: "be3c67fc6efa09dd5f83ac51e4374a40",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/org-budget__v2-CVQ54tTl.js"
    }, {
      revision: "53e5fe04f03203d54f5eb9d4a7e150d1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/orgConnectorMigrationState__v2-C0FYpdNq.js"
    }, {
      revision: "8ad27bcef70ef2061c574cb7d9f50ded",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/orgConnectorMigrationsQuery__v2-B9JF-iPb.js"
    }, {
      revision: "5395b02e50db490b05171262b3044e35",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/orgMemberPoolCreditsQuery__v2-BE4ebDIT.js"
    }, {
      revision: "fa3d7af319bc8f3ca0cbca82c3fdc919",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/orgSubscriptionInfoQuery__v2-iFkxfRtX.js"
    }, {
      revision: "1a12aeedaa78156c96b7184d9354b1fe",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/org__v2-bJZ-DS-7.js"
    }, {
      revision: "71e432568752738adb7ca66105d9ddc5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/organizationCreditsQuery__v2-Co6eFs73.js"
    }, {
      revision: "b5219cd16d7675112d93a996b7d0ac3b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/organizationSourcesCatalogQuery__v2-CurkLGs7.js"
    }, {
      revision: "908a9987ffe5e00f29a3c72cabc8a2f4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/oz__v2-GRoxT8u2.js"
    }, {
      revision: "1bae91f777c7d08b8e4d27ac228ce10f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/page-components-home__v2-DfzFIqft.js"
    }, {
      revision: "2b78eaae5cce7fbae1694aa6a113e6f6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/page-identity__v2-dX_wpRDb.js"
    }, {
      revision: "a085f932dc7355e59983b42485a8345b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/pageTTVModules__v2-BCOBuh8D.js"
    }, {
      revision: "c8c3bb454b59be8b262e151839c888f3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/paidSeatCapacityConfirmation__v2-B5O6Ct6u.js"
    }, {
      revision: "31477be8bc21c14ba94e3ffe5e0e5ab6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/papaparse.min__v2-BfXU4olX.js"
    }, {
      revision: "dc2293dfb448f3d76d9f30fb79192f70",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/parigp__v2-Cu2CMBy2.js"
    }, {
      revision: "7ea9048c69f07e3b1a5d52a6fa7fd5c8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/parseOklch__v2-fTdZidwN.js"
    }, {
      revision: "215e0714b3e6136ab3daf98cda26db18",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/parser__v2-Cj03OAS6.js"
    }, {
      revision: "be5cf11af2fd2762c998678118e985eb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/partitionMessages__v2-Pe2sWxI7.js"
    }, {
      revision: "036f3ee86ee6377ac2c8a52433a7c394",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/pascal__v2-2Hn_dF1x.js"
    }, {
      revision: "adec35324293ba0a9cd2bc8e76660f20",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/pascaligo__v2-BXsLQYNM.js"
    }, {
      revision: "c56d9bfbdeef8685a678773aba7ff78a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/patchTypes__v2-_u9gUXvS.js"
    }, {
      revision: "08557480fcf19458ee95a95ee61ce67d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/patents__v2-DeFhTzB3.js"
    }, {
      revision: "65c25724640882fa18353090adc2813c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/paths__v2-Ba_BKrMO.js"
    }, {
      revision: "adb8a414f6e67098c90f0ff50d68cfad",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/paths__v2-CD_OcCG1.js"
    }, {
      revision: "72540aa479700d6f6d30b2d501549d44",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/paywallRedesignMessages__v2-bUqxsxG0.js"
    }, {
      revision: "a7270530a0cf97c90ddad39689cdfc4f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/paywallSegmentMetric__v2-CigKVi9d.js"
    }, {
      revision: "4c57bc6c22b89c2904a95d64a68054b6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/pcaxis__v2-CMLJIXjS.js"
    }, {
      revision: "82b2ad382c4170b29f20004e0de986a7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/peoplecode__v2-DQTOo5vu.js"
    }, {
      revision: "2334911563fdf8bf259f8b38d8b3162f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/perl__v2-DR5XtRRM.js"
    }, {
      revision: "97ec0dc43abf5e34bade4e7eb8ad40b3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/permissions__v2-B8cC2SfA.js"
    }, {
      revision: "01c6672802f8c1588f1bf82760fa4194",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/perplexify_me__v2-DaV6uKzX.js"
    }, {
      revision: "db98718ca8d6ff9dcb3f7fa906f5c6a1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/personalize__v2-DL5wdDNL.js"
    }, {
      revision: "a3ab501f8cf60d09d15919d4467397f2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/phoneBindingStatusQuery__v2-CWxtz45N.js"
    }, {
      revision: "1e4fbc6aefff433ebfab6b07c6d98e49",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/phoneVerificationStatusQuery__v2-Cf8VPkvg.js"
    }, {
      revision: "d0f0a5166e010b903c6d0125ede88576",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/php-extras__v2-jhRTaWTi.js"
    }, {
      revision: "35d115909b07cc390c57468993f5479d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/php__v2-Bp8zgixR.js"
    }, {
      revision: "22f5430ff301b3d224a8d559aeb3df1f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/phpdoc__v2-CkHddcWj.js"
    }, {
      revision: "28784bee091d8f974130ef66a6bde596",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/pinnedThreadItem__v2-RhbwEHGO.js"
    }, {
      revision: "b8af4c067f76acd84c57cf951a98b99e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/platform-components__v2-zGA6ZXIW.js"
    }, {
      revision: "d2cbe90b459f75c1bfbc8571382ad282",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/platform-core__v2-B1MBSjRw.js"
    }, {
      revision: "45bb0a63e156ee965ae10609d1417fec",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/plsql__v2-qY97TEJi.js"
    }, {
      revision: "a198737c0c1422f3d4113889966b6428",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/pluginAnalytics__v2-D3v6Xb58.js"
    }, {
      revision: "e9bb2822659dfec3a7d6c0ccb64a91dc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/pluginBreadcrumbEvent__v2-iAyjT5O-.js"
    }, {
      revision: "ee31dcaa656081c350ca26eb0a44fdae",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/pluginConnectorStatus__v2-m5D_RW3q.js"
    }, {
      revision: "930987162216bb8a14df9d46f5c1943b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/pluginDetailQuery__v2-DHAls-Ef.js"
    }, {
      revision: "2329a55ddd71c2a7c443778b3ce072f9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/pluginErrorMessage__v2-BpMDgD7J.js"
    }, {
      revision: "50ce602a5cb73077e1ac33dee430c018",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/pluginMemberCapabilitiesQuery__v2-BwxTKme6.js"
    }, {
      revision: "035131bd24b5a679b1ee32c6a1540f2a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/pluginSettingQuery__v2-MBfeeFLO.js"
    }, {
      revision: "540aa4decba8a50ae23858f9189ee97b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/pluginShareUrl__v2-yOUdkYhU.js"
    }, {
      revision: "65ceb00917523301f4f310905bb2d52f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/pluginSkillsQuery__v2-DL0QF3CK.js"
    }, {
      revision: "faa375648963b79cb3cc311f563875f2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/pluginsPageUrl__v2-phdCTKyx.js"
    }, {
      revision: "15aa51eb118c465f41b765f3c3c4ccf2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/plugins__v2-BjCL9YB0.js"
    }, {
      revision: "28902f35b5b034c2b9ec83df36cf174a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/popularityConstants__v2-Bc978Jj9.js"
    }, {
      revision: "b24ae919503767220171b6456e4c38ea",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/popularity__v2-Ww-uhu7c.js"
    }, {
      revision: "f84b969d9c4c3ec4880662f4ab9809e5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/postCheckoutOnboarding__v2-DX3AWUNV.js"
    }, {
      revision: "a59239bd3cfad67f5951f7cc2d2ae85c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/postRoleGroupsMutation__v2-zE22W69K.js"
    }, {
      revision: "6434e0e2c1f2b952ac4fef2db446a9f1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/powerquery__v2-Dsn9G7yj.js"
    }, {
      revision: "678fe5d4474c94e68dfe1f7d65a624b4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/powershell__v2-C7oiUIGP.js"
    }, {
      revision: "1a8b7360d3700f176ebf4b3c4e2110bf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/pplx-icons__v2-DQc6bhyw.js"
    }, {
      revision: "cd4a6f7863edafb73605c86ba329490c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/pplx-stream__v2-BktkSgNB.js"
    }, {
      revision: "3f48cbf2d0f15805f27c16065f2eb005",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/pptxgen.es__v2-CNh-iAPg.js"
    }, {
      revision: "0a48d6a722ef4d06bfbd556b17995c92",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/preferences__v2-DfewkhoZ.js"
    }, {
      revision: "953177b71d4340e928d02611a8c38177",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/primitives__v2-CEYId_pw.js"
    }, {
      revision: "7c5dd63322af25367aadf60ecc020d54",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/processing__v2-DFdeffxh.js"
    }, {
      revision: "fb02f387782d9d52d61a5a73ff126627",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/profileAvatarImage__v2-UpcLHVU5.js"
    }, {
      revision: "ca89ac452f25dcf2a09ff55627f20ff9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/profileToGradient__v2-JSf-fJWr.js"
    }, {
      revision: "128bb87f2128594cc383820af6722749",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/project-extensions__v2-HaY_sMjD.js"
    }, {
      revision: "204e69b0075baaa6df704dae364bc709",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/project-modal__v2-DansT0vE.js"
    }, {
      revision: "97555c9d15c47883f4286d689e9a6fcf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/projectAutomationsQuery__v2-BjiNA9jV.js"
    }, {
      revision: "31571c7a60b5b01caa67b6f5e06f191e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/projectCodeRepositoryBindingsQuery__v2-CxZRHoCQ.js"
    }, {
      revision: "449d08b917e37eb8480afb598736fbf5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/projectCodeRepositoryBindings__v2-B5iQwW5o.js"
    }, {
      revision: "b85ab9477197f71f08998ea3471be8c7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/projectComputerModelEligibility__v2-Dc25m-0Q.js"
    }, {
      revision: "14546262f325cebb29ab1473f1c1a845",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/projectFileCitationUrlQuery__v2-Zx7Hzq-N.js"
    }, {
      revision: "0b0fd64f5de9c1a5636b4e156c8c0380",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/projectFileTreeQuery__v2-QOEXWPhp.js"
    }, {
      revision: "78975f0e25327a0081f523971f4c286e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/projectGitHubAppReturn__v2-BjETOl-R.js"
    }, {
      revision: "51ef6756b6b95d8faef02629254cf0f6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/projectGitHubAppSetupFeedback__v2-C-aCQo-Z.js"
    }, {
      revision: "9c9eba4dcc80843584009e465c76e7db",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/projectGitHubAppStatusQuery__v2-CGKPExE8.js"
    }, {
      revision: "be66c01bd3c701c38825eae40d422010",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/projectGitHubApp__v2-AEcjQ3bq.js"
    }, {
      revision: "693a96afd1392bc339bc5f3c872dda51",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/projectOrderQuery__v2-DrD5V8LX.js"
    }, {
      revision: "a8d171deb15c297aad5d3529f49bde1d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/projectSessionMentionSearch__v2-CfDqScj5.js"
    }, {
      revision: "5b2c53f02a02dd4cacd9eac57353917b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/projectSettingsMessages__v2-Cz7zV9hC.js"
    }, {
      revision: "a46df846a844595476f1751fd8b2bc10",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/projectSettingsModalNavigation__v2-B8YL2HXL.js"
    }, {
      revision: "d1f697684d0f9c6052798584123f95b8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/projectSettingsNavigation__v2-Ind6jn-2.js"
    }, {
      revision: "ba9860a0b23d01ad25f9f5a437479d4f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/projectThreadsQueryKeys__v2-B6-TlWsc.js"
    }, {
      revision: "7af9ffc3d7961d4db64b974325108e5e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/prolog__v2-aKN_D68d.js"
    }, {
      revision: "02dbdb8e3f9ae309cd16dd4164297eae",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/promptOverrides__v2-BAcPylnM.js"
    }, {
      revision: "56fb1e8ba4d5b451e654cbbbb2700573",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/promql__v2-BncPTIJW.js"
    }, {
      revision: "804bd99a1fca1bf02547f98107d7915b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/prop-types__v2-qPt7EIMF.js"
    }, {
      revision: "bdc565aed539d630a73baafb2df11e4d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/properties__v2-D0l7d1Lm.js"
    }, {
      revision: "a80320ce0b2cf37af968da0902ead2dd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/proseClass__v2-Dfo1nGGI.js"
    }, {
      revision: "3740a7afae5a1d8d75987b04e8805708",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/protobuf__v2-PoIQOadv.js"
    }, {
      revision: "0cc618fd2d7a965a97ff807e9672dc2b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/protocol__v2-BGdp1Xo3.js"
    }, {
      revision: "85d36e5b0777a6dff813245c5c592a8f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/psl__v2-BkEq822Z.js"
    }, {
      revision: "2ac7195d36a20cd217b2da34a781c44c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/publishedAssetAccessQuery__v2-C1o7NdwN.js"
    }, {
      revision: "caf2ac57367f779bc2a6ded624acc35a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/pug__v2-DDQ78MD1.js"
    }, {
      revision: "e5ed9d3c790b6cc6b550bf0ae9fed383",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/puppet__v2-DnZl4I5n.js"
    }, {
      revision: "a817dc082689512ea7d32913f8b5d2c8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/pure__v2-B27_6oAf.js"
    }, {
      revision: "0ba891dd12406e31483e5fa8f1ca42d8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/purebasic__v2-DYvWgaPl.js"
    }, {
      revision: "713460653c97c258f7e4e896060f3ceb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/purescript__v2-D9OYzLVT.js"
    }, {
      revision: "5aca390a9c89867bfbc563e316e391ae",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/purify.es__v2-DzsAI8OM.js"
    }, {
      revision: "cf55d92135de6fc8ba95d29ad77ec245",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/putRole__v2-DXSoAUy_.js"
    }, {
      revision: "62a691f19ae2578b7e9544feb3b6554f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/python__v2-C1yXWMmR.js"
    }, {
      revision: "32ebf048314cd11eb3d7b1aaf95be321",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/q__v2-v7RT0Cf-.js"
    }, {
      revision: "be09396c2c34adc79adbbdebe9d25f78",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/qml__v2-AK91g-pO.js"
    }, {
      revision: "2f6d5c88bff9d5dc5f9a5d4498e54806",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/qore__v2-DiUeTYin.js"
    }, {
      revision: "a9ab089a83d15b2b4a3c1f52c503bc64",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/qrcode__v2-DCQNNcyV.js"
    }, {
      revision: "4286717fac461f77219c6aab20610c61",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/qsharp__v2-Cg8H5dyL.js"
    }, {
      revision: "6acfc180ec3a44f9af9d6d461ccb9e13",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/queries__v2-BvCHpqhG.js"
    }, {
      revision: "b0f50c9589c8c62639f3f15ee0e54a4f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/queryKeys__v2-Don0Wcvc.js"
    }, {
      revision: "49faf35051463baed12a3ee898f7e40b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/queryPrimerIconRegistry__v2-B-Xuh1HX.js"
    }, {
      revision: "a909fe5df3cd893228e71b3a572f8cc4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/querySourceDisplay__v2-BzNg1QGT.js"
    }, {
      revision: "d106e2505d2144a5799c0c32d3c2ba11",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/questionAttachmentUploadConfig__v2-CjhdEFvg.js"
    }, {
      revision: "f07207c7472c0a218f39af2673d2bc42",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/r__v2-D9akhcd3.js"
    }, {
      revision: "1c5f3229c1dfb0a4b9998bdaba102dfd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/racket__v2-Cw56PGXQ.js"
    }, {
      revision: "c63de2d8d066f19c9513344452c5db8c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/rbac__v2-DDlYOh8K.js"
    }, {
      revision: "097f613d5a2d2f3fecfaf74c2a9968ec",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/react-code-blocks.esm__v2-DuD7XKlm.js"
    }, {
      revision: "e3222a09d214e323a8ad0852702827c6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/react-query__v2-CtoTtrsH.js"
    }, {
      revision: "b1a91b535d0a10926fb7f04dc0738482",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/react-textarea-autosize.browser.esm__v2-BL81aexw.js"
    }, {
      revision: "00354ccb6732407411bbd032892a188b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/react-three-fiber.esm__v2-DDzdTt9a.js"
    }, {
      revision: "b5f7e4ffc54b603182a650e82da37b2e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/reason__v2-CiE4Wwmn.js"
    }, {
      revision: "011058ea0488eaa25101a53dcbf81127",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/recentAutomationGraphQL__v2-DrGyfZ5m.js"
    }, {
      revision: "2c2399660196e571f5298a6dc233ea9b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/recentThreadLink__v2-3Xm6UED5.js"
    }, {
      revision: "bbe381cddd39372d33e291e8a05ce16f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/recentViewersQuery__v2-D0e2-U9o.js"
    }, {
      revision: "0bb507c91bf0fafc66d4a85efeb26f99",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/recentlyCreatedSkills__v2-g_ebglLk.js"
    }, {
      revision: "fda9d6f2b0e682ffae80daeb4c0a75fb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/redirects__v2-9CG0u8qa.js"
    }, {
      revision: "19bf133962a96a58e6e1d2ef7ded5deb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/refreshRbacCachesAfterMutation__v2-JmvNvOdT.js"
    }, {
      revision: "6a95ac85be5b814172ec47c67df852a8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/refreshSubscriptionStatus__v2-B4DORlqA.js"
    }, {
      revision: "e040bd1c3eb436db9392a83e8bfafa06",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/regex__v2-B-uvck2N.js"
    }, {
      revision: "bdb5b668f67556bbc68129ee591b4012",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/registered__v2-JlHOy-jd.js"
    }, {
      revision: "800637456707bbdc583e77a53dac0488",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/registry__v2-Dre_i0Jp.js"
    }, {
      revision: "7ce4f26183547cff6f2bcdd28205912d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/rego__v2-CBt8DC0H.js"
    }, {
      revision: "7fa701cddc553b34ff18c641b538ff1f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/relatedQuerySources__v2-gpvYew1j.js"
    }, {
      revision: "5e1b5ec1df0111cbb66854b64ba3f16b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/removeThreadExpiry__v2-D_lFCl7L.js"
    }, {
      revision: "3ed7a690b28dfbd405cec2201961df15",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/removeUserFromCollection__v2-B2a36fxp.js"
    }, {
      revision: "90b2bf0389b44a4012ca7549a676bc78",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/renpy__v2-DNA3jjLR.js"
    }, {
      revision: "4b02a5bc3d45b88f1fbf976f849049dc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/requiresShareLink__v2-BTMUZiUj.js"
    }, {
      revision: "696a406205cf1d2927b91ffb23093853",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/resolveDocxUrl__v2-pgswlQFn.js"
    }, {
      revision: "b2004ad40fe8473c3b71bd206fc36ab7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/resolveSameSiteRedirect__v2-JgK0yqUn.js"
    }, {
      revision: "ec1dd17e9252c7ea4e0f182418bb0a22",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/resolveSpaBootstrapState__v2-DS5K8sNb.js"
    }, {
      revision: "7989f42e3c2dd1d2748cb249fffc2cdc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/rest__v2-Bko0EWV8.js"
    }, {
      revision: "cc11755314a6806a1e578585dbf06e49",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/revealedChannelProject__v2-D4cDTXHr.js"
    }, {
      revision: "576b39e2521d2ac475a60b224641e778",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/rich-inline__v2-qtfv44Bu.js"
    }, {
      revision: "9258ec365a0ccabb455061efc3968ed3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/rip__v2-RUsTGHD0.js"
    }, {
      revision: "050d981fe92bc325b4bc168b7a394b1a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/roboconf__v2-BVsi67wI.js"
    }, {
      revision: "8d1340f2994c69a54589133d3aeff86e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/robotframework__v2-DYpQUeMG.js"
    }, {
      revision: "a04fa98658f32895201a5c57d7f909bf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/roleLocalId__v2-E9IFR0hh.js"
    }, {
      revision: "5c01ef4af93a6d94fa00d21511bbd7f3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/rolldown-runtime__v2-C0FnF6B9.js"
    }, {
      revision: "2a0980053ad4222b9cdfac9253fc3002",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/routes__v2-B7N3EO1Z.js"
    }, {
      revision: "d3d2e09930cba76f0596164d1fcdd1bf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/ruby__v2-DMjPuv47.js"
    }, {
      revision: "4d1df6a3f3c8e37e1cf5e9f2f58aac6a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/rust__v2-HIJDOGxj.js"
    }, {
      revision: "73855be0f247cd2979aca750aa916814",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sas__v2-3IE0o6F6.js"
    }, {
      revision: "9bcf707a4c57676fc7d669bd27027019",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sass__v2-DbNo7DMq.js"
    }, {
      revision: "c6730b79e0475d31d201b0b535d719cc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/saveUserAIProfileMutation__v2-D9brpCP4.js"
    }, {
      revision: "2a567848e1f58fa6f592300f1291b1c1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/scala__v2-BjH8ppzr.js"
    }, {
      revision: "93396ceda4f52bf6beafe0aa993ede01",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/scheduleDateTime__v2-CPnoh0Rx.js"
    }, {
      revision: "20665b32176ddbe41ed5788ee21706a0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/scheduleRrule__v2-BAi1ze80.js"
    }, {
      revision: "dda0cab8700b0888f9794d315b8109f1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/scheduledTaskActionIcons__v2-BwiaF2S8.js"
    }, {
      revision: "f373bb7be929415d412c880d5a6ffe23",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/scheduledThreadUtils__v2-gB4LhMuo.js"
    }, {
      revision: "e2a63a69337c606357c2519529900a8e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/scheme__v2-DuXZ1sGJ.js"
    }, {
      revision: "96a553d00e8e2d9c95aa6ef0ccf80ea5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/scrollTo__v2-DCFWiOQx.js"
    }, {
      revision: "52061e53fcb523f54d55beaa34eb9698",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/scss__v2-wUEN0HJd.js"
    }, {
      revision: "9aae1fd2cfcb0d1817b1256281845c60",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/search-component-mobile__v2-GlUgJgTD.js"
    }, {
      revision: "70935a29b0df283311f0bfab2165e7c4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/search-component__v2-BNIgOUIm.js"
    }, {
      revision: "4d47e87e66c299726379e47d0ed644ec",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/search-components__v2-CsoKnjPp.js"
    }, {
      revision: "6f9bacd1e15565d5e009fa72164d3dbf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/search-loading-component__v2-BPno7Eeu.js"
    }, {
      revision: "943b858c36960bdeafff1b4860c8ba03",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/searchMediaInfo__v2-CHVBtnEd.js"
    }, {
      revision: "b70ccfce64038ce895af640d256aec05",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/searchProjects__v2-B4egrV7G.js"
    }, {
      revision: "ec54a6e0a689ab797c60703b51438d5a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/search__v2-whTsdFBZ.js"
    }, {
      revision: "e4bc53620b8896169e0035d57658c6c9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/seatPricePresentation__v2-BLO18jC7.js"
    }, {
      revision: "9d59b8e91de0d6d1d2d3fa00884fb0cc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/securityCollectionPath__v2-B4u_C4ww.js"
    }, {
      revision: "37fca859a6a9a69f44b665254638751f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/selectFrontmatterName__v2-DA7BMA6L.js"
    }, {
      revision: "b5894067a90a8ec3bd74966d9e108d83",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/semantic-colors__v2-REBHcjRG.js"
    }, {
      revision: "9daac74d51f08f90ab7ffefbac81bad8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sendSingularEventWithTemporaryIdentity__v2-_xauJFzw.js"
    }, {
      revision: "3fe57d59084b06181b0b28db3b5e4fc4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/session-typeahead__v2-BO-JqBXY.js"
    }, {
      revision: "7456f58107a893155e6acbc79a3aae80",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/session.html__v2-Ndm7oW2c.js"
    }, {
      revision: "94f4a50eda27f621b1649a4a8bf02d28",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sessionAssetUrl__v2-BiaDmaNV.js"
    }, {
      revision: "1990bffdd1ba0d938ab2794649c08784",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sessionMentionSearch__v2-D15XPJtv.js"
    }, {
      revision: "4df57d2ad5976e48cbc90b7bd73761d8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/settings-v2__v2-DVl5BKA2.js"
    }, {
      revision: "70b739fea93dc2c82995686e9f9d35a8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/settingsRoutes__v2-CtMEyKts.js"
    }, {
      revision: "0d6da7235ccde18bedc51263e200a24e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/settingsSearchNavigation__v2-ifFYH7ye.js"
    }, {
      revision: "aa77928d090d992426e7fa077aa6e179",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/settings__v2-BJTZ3lY7.js"
    }, {
      revision: "766ef481022a76de17cf65283536c2ed",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/shareTargetIdentity__v2-CT-EUPec.js"
    }, {
      revision: "10d1e28ab28aaa8cd442484c58efcb1a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sharedCreditLimitCache__v2-xQ9a8MrX.js"
    }, {
      revision: "8c91577de447c132b9404c36c3d92022",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sharedCreditLimitGroupsQuery__v2-7P40UqsA.js"
    }, {
      revision: "f395a7171dcbdb4ae19bc5a11d2c5b1c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sharedCreditLimitQuery__v2-BNpObdKJ.js"
    }, {
      revision: "92ed7c9e62d28991d49cf0b6be8aa089",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sharedCreditLimitUsersQuery__v2-DaSggaYR.js"
    }, {
      revision: "11b36ffc1e5fdf8af7a9a759fdda1e48",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sharedCreditLimitsQuery__v2-CzRLB89x.js"
    }, {
      revision: "fb21196f1f3c94d6bd10d1197a909d1e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sharedShared__v2-DwZrBz9d.js"
    }, {
      revision: "ba8f6bab9949730b99ac6a5a45c6a1e2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/shared__v2-C6dtTVH3.js"
    }, {
      revision: "913e5bafa07ea2f32b05c63ee0aa64f6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/shared__v2-CbUuw23X.js"
    }, {
      revision: "08612c600afe76692fd5642381066745",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/shell-session__v2-aieKHW7D.js"
    }, {
      revision: "bc954d52c50f5acf073dc6caae314839",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/shortcuts__v2-Ce5v64FI.js"
    }, {
      revision: "b0362ae9eed2d9305acdcc8f2732ebdd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sideChatTitle__v2-g1nwvjFU.js"
    }, {
      revision: "f6cd68ce2832a5ce21aca58b70cd3b45",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sidebar-artifact-preview__v2-X31CJT54.js"
    }, {
      revision: "bf0969b41c78b7d899a02326877f139c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sidebar-graphql-v2__v2-DFutiZE3.js"
    }, {
      revision: "ef133701296dc3e3d15fd563c001b2f9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sidebar-host-shared__v2-CKx2hLH7.js"
    }, {
      revision: "ea3387fb738030b76265ece63f7f909d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sidebar-sdk-renderer__v2-Dj0Eya9V.js"
    }, {
      revision: "cf6f83b4d698f22d4a5c313611bbbe3f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sidebar-thread-hover-details__v2-BUT222wY.js"
    }, {
      revision: "ce6df72ee1cce14dc5edae16d98b6387",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sidebarLiveUpdatesManager__v2-DAP-29Ma.js"
    }, {
      revision: "a41419ca9275289fa4118cb971fbb81a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sidebarProjectMetadata__v2-CopOmJiA.js"
    }, {
      revision: "9b16570b0a05e590777009d8e277e075",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sidebarRecentItemsGraphQLClient__v2-hl_cmuPw.js"
    }, {
      revision: "9e3c01d1341ce25f778ec7b7c98edcb3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sidebarRelayFreeSubscription__v2-yeT8mDPP.js"
    }, {
      revision: "5ca7f20f40d2dae2504a3cb8f54c217a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sidebarSubscription__v2-Cmj8-I2r.js"
    }, {
      revision: "4557ecaf2a30b4d5d061a89fbfb31328",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sidebarTeammatesStore__v2-Bs2r_kMB.js"
    }, {
      revision: "d97c1832919a59fa7d6aa6986b99fe52",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sidebarTeammates__v2-Bj1Axi-b.js"
    }, {
      revision: "4e26826eec44bfd3ed8629e000fb0d9a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/singular-sdk__v2-CEfv3o3y.js"
    }, {
      revision: "112af4381111e09996f31cee94bfd971",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/site-instructions__v2-CWuowqjF.js"
    }, {
      revision: "94bc31697148adc5dd5eb11b0d03bd48",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/skillAnalytics__v2-BDhZNBO_.js"
    }, {
      revision: "a26cf2bb3477412625edf3bc110a3e95",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/skillArchive__v2-CxF2Rdkd.js"
    }, {
      revision: "933e8f82baedccdf4a6383a17cc209ec",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/skillChatAction__v2-CPIlPSFD.js"
    }, {
      revision: "bce1b100262c540faa0370586c30cc32",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/skillChatAction__v2-YAtK68sW.js"
    }, {
      revision: "4e4dd33cb931a7ac2149219713bb90c9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/skillFileContentQuery__v2-CFVuFA7N.js"
    }, {
      revision: "b8e560fa13c4fb2d832f2a562277b2a5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/skillInstallationSuccessMessage__v2-BQgwd7vY.js"
    }, {
      revision: "e7c10c9048560d44367934415ad17be3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/skillVersionsQuery__v2-DvKWODyO.js"
    }, {
      revision: "0e213cc149102bfc0dffd936d717247c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/skillsListMatchers__v2-CES0frzm.js"
    }, {
      revision: "977fce515ed8f8e080ea25be6b14db02",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/skills__v2-DLRDBY6M.js"
    }, {
      revision: "70f9b5ec318c15ba5a623330f5a70f88",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/slackReconnect__v2-2Q0jId--.js"
    }, {
      revision: "0b53cbe6c5bb2514c02419fa56516dec",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/slug__v2-DSGIc6RK.js"
    }, {
      revision: "cbbfb047dddf0a2dd5aa3cd315443def",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/smali__v2-BRuCsY8Q.js"
    }, {
      revision: "13045f83c566b927a5392c843bfb3d66",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/smalltalk__v2-DXvuvuQE.js"
    }, {
      revision: "3b7775039dbf2235e0f0ad3514c114f1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/smarty__v2-D7oX9yfC.js"
    }, {
      revision: "577ac533da2a4273b70cdbfeb6bc0ffc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sml__v2-DQpD8V1j.js"
    }, {
      revision: "72e4a29789e4259513204c51b6737f03",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/solidity__v2-BJQAkjqv.js"
    }, {
      revision: "56008afeddd1cc100029b482fbedefaa",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/solution-file__v2-Bc8M7hzH.js"
    }, {
      revision: "f03e5b2b68d93d4671556fc61c31da25",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sortable.esm__v2-fzcRgwwT.js"
    }, {
      revision: "db898f9cd7f470638beb829839b5d68b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/source-suggestions__v2-vPmaE4wB.js"
    }, {
      revision: "29b7cf33d8ca1f7e17b601c9edea3915",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sourceBadgeShared__v2-nOSWRO-r.js"
    }, {
      revision: "9fbea8b44f399a6cecb86aea464207e1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sourceIds__v2-LdFkm13d.js"
    }, {
      revision: "146281a2acddffb765ff556d5d0db36b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/soy__v2-DQGNzNfd.js"
    }, {
      revision: "962717160f665c55aa184ecd46045447",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/spa-metadata__v2-DLEUFC4o.js"
    }, {
      revision: "27933efbbf45cf386b100389b8310ec1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/spa-shell__v2-zJcOQdf_.js"
    }, {
      revision: "bc9737ac713bfe3ae2765ac0930dbb26",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/space-connector-settings__v2-BidQ9cvQ.js"
    }, {
      revision: "0d1e36803a81093d45c9e18aa7f414c1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/space-slack-bindings__v2-CV7VYYOH.js"
    }, {
      revision: "d515c86ccd0b92dbd4f80c9f9062116f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/space-teams-bindings__v2-ChauiuPp.js"
    }, {
      revision: "b406d48fa2cb3dbffc190647a705b7b5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/spaceProjectThreadResult__v2-C66AGbf_.js"
    }, {
      revision: "ccf101c2d9b7f8c710043b135b0d333a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/spaceProjectThreadsGraphQLClient__v2-qGC7-yRH.js"
    }, {
      revision: "d122023851f7add54fb05b08006e1016",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/spaceProjectThreadsScopeCache__v2-Z1GeIwPZ.js"
    }, {
      revision: "5be01063440481610006e6b66a31f877",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/spaceSettingsMessages__v2-BVujEHs3.js"
    }, {
      revision: "56ae33a7f739de70ede6a3c10711c235",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/spaces-redesign__v2-HMxej58m.js"
    }, {
      revision: "2f44fb02635add6936ee39659000941e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/spacing__v2-CalDtbcD.js"
    }, {
      revision: "eef42c6352158f22d9b32ec9719cab47",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sparql__v2-DGLMbyTB.js"
    }, {
      revision: "e7f19875db28857f8157da0da3ab83c8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/splunk-spl__v2-BKQLZb_5.js"
    }, {
      revision: "efe4a990673f172f1df0a00a56584437",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/spreadsheetRangeRect__v2-Buic5Bxw.js"
    }, {
      revision: "f872296190dbc7dbba7d15eb8a69f64c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sqf__v2-BB1sRatr.js"
    }, {
      revision: "1480a5cb2098d5906f65c7f348c6deae",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sql__v2-BwddXJ-h.js"
    }, {
      revision: "510d59edf0db4ba5bfaed9f302d1ef10",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/squirrel__v2-BxewKkb6.js"
    }, {
      revision: "3a6fdf3a3f4887b32945aeeb4e8786e9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/src__v2-DjQHBuje.js"
    }, {
      revision: "fcd411e22073c32a65a021070558f079",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/stan__v2-CiCGDvb_.js"
    }, {
      revision: "c30dd9384f1ba7486fc514b53f40b5ae",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/standaloneTeammateState__v2-CMi7yxTj.js"
    }, {
      revision: "8faec2b402ee5ab70ec820d85ae34f79",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/startSpa__v2-bjdiJKDR.js"
    }, {
      revision: "2d5142a30eb1e656dba7fd47eec07ee6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/stock_widget__v2-C2HKm_FQ.js"
    }, {
      revision: "1dca0ce8bfbc2298511bd097cd577d90",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/streamingFrameTelemetry__v2-BiO-pPq2.js"
    }, {
      revision: "09c84d198a50d7cb5f7340897845b506",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/style__v2-De9FOSRf.css"
    }, {
      revision: "c6c5b625fc3fe433fb026dbe04801548",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/stylus__v2-C5Cc7d1q.js"
    }, {
      revision: "7459c3e8f167c8c70fc4f63ca4b8a02c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/sub-router__v2-C0lBxBTk.js"
    }, {
      revision: "062c80f60d41974c1c08f432359e1590",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/subscribeToNotificationMutation__v2-DPKjF1mo.js"
    }, {
      revision: "d74afa63e9f13dba071b37cbe0508f02",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/supportedLanguages__v2-Crd7p2F0.js"
    }, {
      revision: "634e792b6b6a79bb19f8bc7cdfd875da",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/supportedWidgets__v2-ByCaCLYc.js"
    }, {
      revision: "438322fba7f86dd3197eb2aa4b02c957",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/swift__v2-QTncpySK.js"
    }, {
      revision: "08a7171b576724c61bc1a4df40132691",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/syntaxHighlighting__v2-Cdz0eXpl.js"
    }, {
      revision: "d52631994bb411235ef88857fa3068c3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/systemd__v2-QY6seseN.js"
    }, {
      revision: "1123317aebe40d3e034ab209f3ef4e30",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/t4-cs__v2-s75i7k83.js"
    }, {
      revision: "1e7a85a155ca1be098824d65efb6873b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/t4-templating__v2-CjsJr-ak.js"
    }, {
      revision: "f02b8ceb9eafce0bb2ba138eb4585be0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/t4-vb__v2-BZgAATc0.js"
    }, {
      revision: "fac66d7ef87b6f8624aa20873ec2dc5e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/talk-to-sales__v2-Db_csGkr.js"
    }, {
      revision: "679045dae943db74323e735593a2698f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/tap__v2-D7x5mbyh.js"
    }, {
      revision: "44e3f6748e9a6487c15beaa3d7c82746",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/tasksKeys__v2-DyhIA73Q.js"
    }, {
      revision: "b85a74d7b1b78b858d4b47ef0dd441a9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/tcl__v2-B83-iUn9.js"
    }, {
      revision: "9e5c751e71cfe2107b2d02e4dfffb62d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/teammate.html__v2-DGRrY4Wj.js"
    }, {
      revision: "b65b246c9a4be37d8365e8d490049221",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/teammateDateTime__v2-BdU3Y0Uj.js"
    }, {
      revision: "6f36e25e80dcdda366be190fd43eeaff",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/teammateDeleteMessages__v2-CFqj22nq.js"
    }, {
      revision: "769e746f3b723a8cc9848c09deb57770",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/teammateOnboardingAnalytics__v2-DLMQYIaq.js"
    }, {
      revision: "74af7210cda8e66d311f6c2600da0bef",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/teammateOnboardingApi__v2-pG5dNIWo.js"
    }, {
      revision: "f7352e833e6d4ef808f530c2682eb00c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/teammateProfileGradient__v2-BzSpCVNC.js"
    }, {
      revision: "a49270099f23e2abf7b8fa9eca48cbe1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/teammateProjectRoute__v2-Ac7ZEShW.js"
    }, {
      revision: "fd0bb6b3b0f8b2d9b0f54b8287bfa1e9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/teammateProject__v2-DRWIdbDT.js"
    }, {
      revision: "27195c975a9710699aa2a20b4717cf78",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/teammatePullRequestRoute__v2-C7DagD2z.js"
    }, {
      revision: "c70a5507b51c0c62e79836eca7c76cdc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/teammateRepositoryAnalytics__v2-jGzRK7eu.js"
    }, {
      revision: "b9fb86f97a3e43153d3720028d43161a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/teammateRepositoryBindings__v2-B6HZaiDi.js"
    }, {
      revision: "7b651ff2ebb03ddd4fc0fd5573b5b2ed",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/teammateSidebarConnection__v2-BYSKkaWx.js"
    }, {
      revision: "09d3734a044e888fc391a569c51e15dd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/teammateThreadContext__v2-tyyaozvM.js"
    }, {
      revision: "92ce5743e7ee3ba24895b5cd9d35258e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/teammateUnreadCountSource__v2-CF1ctRyY.js"
    }, {
      revision: "2a6d6a1847ae02ab9cca610ad4fec39c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/templateAttribution__v2-PjzD0wax.js"
    }, {
      revision: "aef5abf2d4c8922a478b40df02b3fc87",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/templateCreationIntent__v2-DRA1I1NY.js"
    }, {
      revision: "39e40fc2fea37c2f6691943cd0689528",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/templateFallbackGradient__v2-CvXNM6OC.js"
    }, {
      revision: "d3ba2f781e54f28b9e2f66c448229360",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/templateShareIntent__v2-D5wfLGm5.js"
    }, {
      revision: "84423930c451a8091b25251c7e7a7e4d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/templateSourceFieldUtils__v2-DvOFG33m.js"
    }, {
      revision: "eac4f9600c54165317c7fb730576887e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/temporal-polyfill__v2-DVsOPSUY.js"
    }, {
      revision: "7706a595cab0c07aa1c475c70977fbee",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/textEditSelection__v2-B-1pvygI.js"
    }, {
      revision: "cc9c88a04733e735ea732dbcee254766",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/textLimitUtils__v2-CExOyThi.js"
    }, {
      revision: "fe38d858c7e33996208c6bb43c29c8cd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/textile__v2-B8yamOa8.js"
    }, {
      revision: "8d850dc072d9df8db30da158fe0533ff",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/themeSettingsHref__v2-DjtY6mpG.js"
    }, {
      revision: "1f84a7e227b7f4c630cabfcbf74a3479",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/theme__v2-cc1RvBzh.js"
    }, {
      revision: "5dc6ee5853248af304994f9aab3525ad",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/themes-composer-menu__v2-BESyvgWM.js"
    }, {
      revision: "d80dbf237e4cef018904d6df079ccef3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/themes__v2-BOPnaTUm.js"
    }, {
      revision: "92d1bdd4eb2258f35104930be93408ac",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/thread-list__v2-u48kMlOE.js"
    }, {
      revision: "0f55b95d8733e206ae4f91625efd38b3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/threadApp__v2-CvYvkE1F.js"
    }, {
      revision: "3aea9c3ad56b799a4592bac6ec7379ef",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/threadCallMessages__v2-DluCFsPh.js"
    }, {
      revision: "2732f4ea663684e6aeb0e26e1142a6bf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/threadChildWorkers__v2-r8wdUQpv.js"
    }, {
      revision: "a41966768a2de997e2d034fc338bc315",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/threadEntriesPreload__v2-B4TwcfSt.js"
    }, {
      revision: "e5b5cd936aaebf9a2b0d0f3eee593b52",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/threadEntryIndexUtils__v2-3KWtWSlv.js"
    }, {
      revision: "9a800d36bebd1eb8373f0398d2eed681",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/threadLiveUpdates__v2-BWg2esvZ.js"
    }, {
      revision: "b6924cb2b3bc533d8c0315ad607f0b6b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/threadRelayEnvironment__v2-3zprzv5I.js"
    }, {
      revision: "0568119ea10fd81fe092c0f90d9fcfa6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/threadSharingAdapters__v2-DtJnQs7v.js"
    }, {
      revision: "4c6ebed7a72bf6852f6428846db09a7e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/threadStatusSummary__v2-Bb7A7Wc1.js"
    }, {
      revision: "4c9778e83ec1bd85ae6f858855bb400b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/three__v2-DLA2vBYu.js"
    }, {
      revision: "2fab13270a8636fe3f9bc2dfc20699e2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/tierContentSupport__v2-Pyi_h_-_.js"
    }, {
      revision: "8fbdddf22e4290d282b36b32cd4c8c69",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/toml__v2-CHo4DPZe.js"
    }, {
      revision: "625afeacdaf58dd9ae8d1e1efadebd92",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/totpErrors__v2-CBcVY93B.js"
    }, {
      revision: "8eb956cece2b2e4ddd3472cdf170268e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/totpStatusQuery__v2-DjR8sZ5F.js"
    }, {
      revision: "83b53c3acfee90ff535eac7985782a6a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/transport__v2-0F0onJDM.js"
    }, {
      revision: "5409df838902f8221c6b8b21b95efe97",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/tremor__v2-Dj_BK6rN.js"
    }, {
      revision: "2377bbee1cc0c8973016031258d90e49",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/tsx__v2-BOylnkuB.js"
    }, {
      revision: "a75e4a811cd1dfa25560e404f49d242b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/tt2__v2-ZpZbdeaG.js"
    }, {
      revision: "fde4920160a425507ee730af4e953535",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/turtle__v2-CHgsFIId.js"
    }, {
      revision: "bedfc69a1b8ad855877c62ace943f969",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/twig__v2-BRa05-PV.js"
    }, {
      revision: "d96f91c9219002ba4c10ffc511393f73",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/types__v2-CxISb79J.js"
    }, {
      revision: "8ef3ac9b4a9fb2d226769bf34c6ea4b5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/types__v2-DkulOjG0.js"
    }, {
      revision: "99095d354e48e6901474d6a2cc6cb40a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/types__v2-DyoVC8bc.js"
    }, {
      revision: "91ab149c0aca3745ddf5eebad7877ec3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/types__v2-XhiZ3qmO.js"
    }, {
      revision: "79bce6c72d6b58c64d787d1570d699c5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/types__v2-Yg-am7QP.js"
    }, {
      revision: "1c54459261b26a05c07f5ac188117731",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/types__v2-bVnRrX9V.js"
    }, {
      revision: "e9f1c2b032da8be5d980d590b9cbe164",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/types__v2-xhGgOUF4.js"
    }, {
      revision: "a08ee1453ff20b5de3916fa8d5672f82",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/typescript__v2-IRstPOhC.js"
    }, {
      revision: "398db9f564ae43060e1b806098cfde4b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/typoscript__v2-DdrohrEZ.js"
    }, {
      revision: "efc479a9b96c8ea889549044c68f87e1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/unrealscript__v2-12gD_DQn.js"
    }, {
      revision: "bd96b1aab640a1ff7d501ab564dcaf47",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/unsubscribeFromNotificationMutation__v2-_wGCdzZ9.js"
    }, {
      revision: "807df02d130fc8713e1cbc9c2a60386c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/uorazor__v2-ihHinPZ1.js"
    }, {
      revision: "1d53848407ff912b8c6d1442d0db8c73",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/updates__v2-dGb9IEuv.js"
    }, {
      revision: "9d25e078edf9ba83a816687708486108",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/uploadMultipartFile__v2-Br07iA4E.js"
    }, {
      revision: "72b18e2af5567f3dc309e131cf27a993",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/uploadedAvatarUrl__v2-xQ6njNEF.js"
    }, {
      revision: "60edb44324c930be763636b1d3bb425c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/uri__v2-ezMRSAze.js"
    }, {
      revision: "7e1f623a4a5b8b698aead38d25dad26f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/usage-analytics__v2-B2Y3X2N_.js"
    }, {
      revision: "61669829ff7e30e483a39e872fed9a05",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useAPIGroupSettingsEnabled__v2-BNZaL9RB.js"
    }, {
      revision: "e8331584aec68f6bdabecbb5180c9a77",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useAccountSettingsGateContext__v2-BmQUfOK0.js"
    }, {
      revision: "a60813e6ecaf96b28197fd56c258dc0c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useActions__v2-BTi9a7t7.js"
    }, {
      revision: "2211052008d18f53a8eb2aa105434e43",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useAddGroupMembers__v2-CPIVOnJ0.js"
    }, {
      revision: "3820c475793f4c7f4ffe1aff428b45dd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useAddOrMoveToProject__v2-B1hGXZzw.js"
    }, {
      revision: "2bfec04a1df6ef086437ca22fd7cbc76",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useAgentProfile__v2-COvs9ibv.js"
    }, {
      revision: "82fd457439943de2cc2d09560e86af9d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useAgentStatus__v2-BtUQSmsa.js"
    }, {
      revision: "1b58a5aba2b8590c11041c1aa703340a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useArtifactCompact__v2-BAExiAGC.js"
    }, {
      revision: "d12a48334d4b989566b05e4882c51391",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useArtifactsSelection__v2-vQ5AeIhO.js"
    }, {
      revision: "c8bb00b1caedb75f00b201f4996db816",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useAssetGalleryAnalytics__v2-lpv03WcB.js"
    }, {
      revision: "944f66d7667a2697fc1443f931be6716",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useAssetPanel__v2-D9pO9I8C.js"
    }, {
      revision: "e4b6144c354fd2ecf8ab68d537cc9ae6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useAssetPublishControl__v2-6YqU83So.js"
    }, {
      revision: "dedabf857035f1dce5f671f2a1b8d554",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useAssetShareData__v2-Cx1TBFlN.js"
    }, {
      revision: "7b844fe18e89100efb5a3805b54c3c03",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useAttentionGlow__v2-COXEpm_R.js"
    }, {
      revision: "7c487f35c1a5c40b8e42f62a4e00d4ab",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useAutomationActions__v2-Dv1cIwv8.js"
    }, {
      revision: "dadaad07e756247bd3677b2702271416",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useAutomationPanelUrl__v2-BI9zqcRJ.js"
    }, {
      revision: "37fe5b5e7c46ab634cf738d0cb53b7e4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useAutomationPanel__v2-DAkKV7G3.js"
    }, {
      revision: "f2129fbe8c121b84a5fb247214fd38f4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useAutomationSharePopover__v2-CsF8JN9L.js"
    }, {
      revision: "73d2f18f45a302b6494f850b922e59cb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useAutomationTemplates__v2-hC96jfHJ.js"
    }, {
      revision: "278d56ae66e9bef667665a45b1f07518",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useBulkCollectionInviteMutation__v2-BhOXCTIj.js"
    }, {
      revision: "d07b38b2b0035cb399bf9e7c5e22b8f6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useBusinessReviewSetup__v2-DAsZFVA_.js"
    }, {
      revision: "d5b268c72632b9a1f0a5d6db1448ca3f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCanDeleteCustomSource__v2-CCMxD-rV.js"
    }, {
      revision: "28e2ed654360b249b9836f7da941ad7d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCanEditCreditsUsage__v2-Dw2YyKoi.js"
    }, {
      revision: "cbc70906d147ea0c08c88b04101d9a26",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCanManageOrgPlugins__v2-D63azfEj.js"
    }, {
      revision: "9248c656b2d168504cffd2f7f3523d22",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCanManageOrgSkills__v2-LrF6PcKk.js"
    }, {
      revision: "e7e47de14a72d9890c77c0224f8d2e85",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCanModifyCustomSource__v2-CpkbKYz7.js"
    }, {
      revision: "ce0b057a8a214df4a6df162529586efa",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCanShareThreadPublicly__v2-COz-BoHQ.js"
    }, {
      revision: "c9db38170193ccab0e6ad12237137396",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCanSubscriptionPayNow__v2-Cf7gdzCg.js"
    }, {
      revision: "beaf101fa182179086b7ae6c8971deda",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCanUploadToOrgMarketplace__v2-qQZgzuGP.js"
    }, {
      revision: "b5a710fb5bd3a40d87b2daeba4f321d6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCanViewUsageSettings__v2-CEm0slrl.js"
    }, {
      revision: "c91be76291f4f1c4d6b810b740830837",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCanWriteProjectFiles__v2-BjH3F3JZ.js"
    }, {
      revision: "c2350091135bd46cbe614a39ab729fe8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCancelDowngrade__v2-D0O3WhfY.js"
    }, {
      revision: "d5aae107fdb08b4eac591dbb6774d7fd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useChaseEmptyPages__v2-DJnB_Y8y.js"
    }, {
      revision: "2c530901f6931c345614fcfe3dc64e7b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCheckoutData__v2-C08w-cMy.js"
    }, {
      revision: "24d77bb9b3af477c336b3a978b7dd3f5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCitationClickHandler__v2-vy88IiM7.js"
    }, {
      revision: "6aa3cf49506e23188bff1efdf7ad36d0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCitationHighlightOutcome__v2-Sn33x1Ge.js"
    }, {
      revision: "3b15d77cb645c6f3f72a56dd4c256b92",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useClaimSourceKindPresentation__v2-CthYYu-C.js"
    }, {
      revision: "9a22da6c1319fcb3f129d5af749dbc8e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCloseOnNavigation__v2-BOdouFeB.js"
    }, {
      revision: "5af13609ce7d79d5551e00068476f220",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCollectionInviteMutations__v2-DRoiqJX-.js"
    }, {
      revision: "4ab92eea664681a683319938be16c9f4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCollectionJoinRequestAdminMutations__v2-BTVLCPgV.js"
    }, {
      revision: "c546553bd7d303026fa97c47a691c158",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCollectionJoinRequests__v2-DisDSg80.js"
    }, {
      revision: "5e4ee7faaaf55b74de4cfe53d769d10d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCollectionsQuery__v2-lddLinD8.js"
    }, {
      revision: "a1879b235248e044e2dab70102538cf3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCometPolicy__v2-CtVKUHIf.js"
    }, {
      revision: "8995ee8238625cbad74117224fd06980",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useComputerMemoryInteractive__v2-eILzHLO1.js"
    }, {
      revision: "ea86bcabd7315161f06043ff002573db",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useComputerRelatedQuerySubmitter__v2-C0Q9FMvG.js"
    }, {
      revision: "2c0d9fa07610e2501f669709bdca59f4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useComputerSideChatActions__v2-CTPFqZLr.js"
    }, {
      revision: "2487821e2e7800ce5ecb9df86fe037c7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useComputerTaskArchive__v2-BPIOXPqq.js"
    }, {
      revision: "cd715f1f372855507ce830a7135a6185",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useComputerThreadEntriesSource__v2-fo4OE-jy.js"
    }, {
      revision: "17c8d6fee86094c059a44c12850471d3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useConfirmComputerTaskArchive__v2-BbuTguo6.js"
    }, {
      revision: "a9d938b8efaaed8d568b8b1acfe86d4f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useConfirmDeleteTask__v2-BXks-YTi.js"
    }, {
      revision: "2686432122d99d77425218f216d1cd86",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useConnectionNicknamePrompt__v2-CC5eve6A.js"
    }, {
      revision: "508b599409044f68d0e22545f91d93fd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useConnectorActionUrl__v2-VlzPugYS.js"
    }, {
      revision: "bd3d4415fe5f2a5dd7df03d40dc2602e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useConnectorAuthorName__v2-d3VY1aMp.js"
    }, {
      revision: "093030be9ac0df363bbb85ebf6da76cc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useConnectorConnectionPins__v2-DUw2hZCt.js"
    }, {
      revision: "855de3cbab1265d61cb311de6983575c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useConnectorDetailCommands__v2-BmLTWY5d.js"
    }, {
      revision: "ca9cec1732ada0eaf6ea525363a9a655",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useConnectorDisconnect__v2-DogyemeJ.js"
    }, {
      revision: "125bbb1aaea0131fa97f8f0750382a91",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useConnectorPageSource__v2-CKBbbx_E.js"
    }, {
      revision: "d45c96ab6c587cde631158e9087d8806",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useConnectorSelectorRows__v2-Ck7vvzBW.js"
    }, {
      revision: "39fedbe583ce122ff8b96473064142eb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useConnectorSettingsConfig__v2-CZqDplKo.js"
    }, {
      revision: "3073107f959bde6b17f93872497bccc0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useConnectorSharedSettings__v2-TkAGADrF.js"
    }, {
      revision: "4b2c4d83b77a42a621b52a24e2ddc715",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useConnectorTools__v2-DRvIJBwY.js"
    }, {
      revision: "4536afc8669e51112764d212204b67d0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useConsumerPlanCreditAmounts__v2-BaXifkY5.js"
    }, {
      revision: "29dc93eafda29c508254d6273e03b309",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useContextPaneFocus__v2-DJpDMzxu.js"
    }, {
      revision: "7847ae5cdaec2b5e56397961ff2d01d4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useContextPaneWorkerSelection__v2-BBbTx6Ox.js"
    }, {
      revision: "b4a1a189d2ac1132d58ef340ecfff82d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCopyLink__v2-DR7U12Dz.js"
    }, {
      revision: "d5ae2c92c58a5d58f573c61a53f9d7d8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCreateCustomConnectorAsPluginEnabledVariation__v2-By8IraKy.js"
    }, {
      revision: "1edb46b829f9a9d1584d13a96427b4cf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCreateCustomCredential__v2-Cj_h5Dz3.js"
    }, {
      revision: "7fa5f6c2d998a1724f65ac66101049bc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCreatePlugin__v2-CrGLpEsz.js"
    }, {
      revision: "1a12db6c9326db086ea996f39c552569",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCreateSpaceModal__v2-pJuQNLqt.js"
    }, {
      revision: "bc5e78425f18604338432b8ed4a7977c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCredentialKindLabels__v2-CniM85af.js"
    }, {
      revision: "76c21726d781f8a1af14c410ce04753c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCredentialScopeCopy__v2-C2JSHxxi.js"
    }, {
      revision: "e7106b6b83aec3411e08bfdc51492659",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCreditLimitValue__v2-DKAaeNfl.js"
    }, {
      revision: "749106cdb431cf2561e6590c6eef9bb2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCreditRequestActions__v2-Dcx-dvfW.js"
    }, {
      revision: "f7afce17937226da24a894d8d91252ce",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCustomConnectorActions__v2-CwWvnoQt.js"
    }, {
      revision: "cd6314fe1e4f7d1abd3286f28bcc5c5f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useCustomConnectorsAllowed__v2-BnMHaUhw.js"
    }, {
      revision: "d9d430b2e90cfc71b2a98114d6cc3ed8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useDeleteSpaceModal__v2-C8aogfm0.js"
    }, {
      revision: "562a9cda9305477279e727299ba08110",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useDeleteThreadConfirmation__v2-BK_567tY.js"
    }, {
      revision: "194ef36725af4c3ccc00a446dbac0efb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useDetailOrigin__v2-DjjFesCm.js"
    }, {
      revision: "926eba56314c603b69b0bb1138121e03",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useDiscoverSources__v2-f1Sk8PLg.js"
    }, {
      revision: "6e5137e9d00e8ecc5a8505f0f8bb72ef",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useDiscoveryArticleReport__v2-DtNetf5k.js"
    }, {
      revision: "750b7f10c4adf7081297ab098498e69e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useDownloadFile__v2-DbPCidFp.js"
    }, {
      revision: "71ec0a9b68a4d1b5c940b1751126d41b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useDownloadableAsset__v2-CX1KnA9V.js"
    }, {
      revision: "4b89f11ad83a8393fecb4b53d83f553b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useEmojiColor__v2-BsWIkj1n.js"
    }, {
      revision: "0208ebcebf69ff3a1be43624f96a5f30",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useEntTeamNamePostCheckoutVariation__v2-CspL5kCQ.js"
    }, {
      revision: "a05d4d0fc034e97cf61909f37a41d5a3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useEnterpriseAnalytics__v2-DLf_lRIL.js"
    }, {
      revision: "71b12793cfe3b0d521a70d16011bde67",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useEnterpriseProFeatures__v2-OPSQu3Ny.js"
    }, {
      revision: "5388eb2ab246a3931e52311871d23cf5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useEnterpriseUbbConfig__v2-BJlmJMk8.js"
    }, {
      revision: "ec047981b53d83ba685556b32798bdb1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useEntryRefsShared__v2-bp4Hvtfh.js"
    }, {
      revision: "de2f5a24dc3b8b615ebe42e84a2e26dd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useExploreAssistantConfig__v2-CaYKxTHD.js"
    }, {
      revision: "74f809393fa7b145038e190044585b19",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useFableRetentionTerms__v2-CjNZtv81.js"
    }, {
      revision: "51a9add3b9e2c50a4b6951531000ae40",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useFeatureAccessSelection__v2-Bk_axN9v.js"
    }, {
      revision: "86262b4d4454da78c85b7ac5ff18449a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useFilteredConnectors__v2-DVD008A7.js"
    }, {
      revision: "9eeb735ea46fe4312bdb3e1682684289",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useFinanceProviderConnect__v2-CEXyOKhP.js"
    }, {
      revision: "06203fd85c18ef789d9d6d5c729d0c42",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useFinanceSearchBarPresentation__v2-DEwaLaYR.js"
    }, {
      revision: "706c0034d93c7970ff66081ef746a4e3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useFocusIntoView__v2-B2hjHVRu.js"
    }, {
      revision: "0d99361be10ef347aaf382eb7704304a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useGalleryItems__v2-CgXFjql4.js"
    }, {
      revision: "c6f8e3515ce0594e329f4826d7534018",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useGetCreditPurchaseRewards__v2-C5KsCYbV.js"
    }, {
      revision: "e65da86a484b9cffa150a3990171570f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useGetCreditsBalance__v2-CXSyWSD1.js"
    }, {
      revision: "d685e5989e25198633513d647b96778a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useGetCreditsSettings__v2-Bo0dR99N.js"
    }, {
      revision: "34753dcc0631013d271f4df8149b66b2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useGetCustomerShoppingInfo__v2-D5JAXrbM.js"
    }, {
      revision: "030647324b78bec64aa11cc2b918b37d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useGetDowngradeSubscriptionPreview__v2-DB70GcPf.js"
    }, {
      revision: "e80bf711d9ef5e300baa8b5d7461c04d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useGetOrgMemberPoolCredits__v2-ZtXC_jT5.js"
    }, {
      revision: "d8affea355c1eb31658b93da52d85ef7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useGetOrgSuggestions__v2-kT3BlfWx.js"
    }, {
      revision: "a93bc0abc64eb6bdb486e08bdfc0af4e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useGetPreferMetric__v2-BEnoFksT.js"
    }, {
      revision: "08e58784d3bb9d7fe1aa8fe8b0d8382c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useGetPrices__v2-DkdJiH4v.js"
    }, {
      revision: "3ede505cd37516c3730ad5aec12d5f97",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useGetQuota__v2-CnzoRCDx.js"
    }, {
      revision: "223fb0b080d11f560fc29346e8e9ca89",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useGetRecentItemsWithActiveStreams__v2-VUtFj7Or.js"
    }, {
      revision: "b0268d6e80c7acb9bea1020d52be70e6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useGetSubscriptionBillingInfo__v2-BXFhVOeL.js"
    }, {
      revision: "22b7afb2709c5c3a6bc8beae6b9518bc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useGetSubscriptionChanges__v2-BL6Nvbgn.js"
    }, {
      revision: "111efcf456802ad5af011196f74e2628",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useGetSwitchBillingIntervalPreview__v2-CenrD6id.js"
    }, {
      revision: "12d619f38eb0bb2f6580c0d357dde05c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useGitHubScopeAccountSelection__v2-CMwMqB9N.js"
    }, {
      revision: "7cdfb40e5e32abe870d2507a9289c5ea",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useGlobalGateContext__v2-7oPNymrH.js"
    }, {
      revision: "11880f5917b9c3c5a9e1f41cac849b8f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useHandleTeammateCreationDenial__v2-BHxkxhql.js"
    }, {
      revision: "b634c51660a647670ff43e0e3a3b8cd1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useHasConnectorsAccess__v2-DwwxwKTf.js"
    }, {
      revision: "711e4b10e0e533f70a978661ef7c20b6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useHealthAnalytics__v2-syCtTWIZ.js"
    }, {
      revision: "7840c95790cdc5488a45e7808677786e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useHealthAttributes__v2-BO0CaYv5.js"
    }, {
      revision: "b032aa6178f8f7255285f04d53effb4e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useHealthAuthPopup__v2-BGzD-3qV.js"
    }, {
      revision: "cd39d50b85c10c4918d4422f534afd80",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useHealthConnectorSteps__v2-BGI81IJE.js"
    }, {
      revision: "d6d5e5e21deb0f37bcd9000c183822cf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useHealthConnectors__v2-m82odpui.js"
    }, {
      revision: "6c5b95f2f31e258e72816e4159448f89",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useHealthDashboardTabStore__v2-DBAV0GRE.js"
    }, {
      revision: "98161c17526bbbe879433fc533335f7b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useHealthFilesPreview__v2-CdG_IwHF.js"
    }, {
      revision: "34a0c253c5418348a58ccddf58efc3a3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useHealthLists__v2-CUuS49P8.js"
    }, {
      revision: "a0e5c6381a4a99b57f1a3d646b3df40a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useHealthProviderConnectionToast__v2-COHMcmSH.js"
    }, {
      revision: "959e8056762e18f397048390fa888d1f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useHighlightOnTarget__v2-Dc0N5vp_.js"
    }, {
      revision: "a6ccd836d680c2a8b9e5d5e1cd0486c1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useHomePrimaryNavVisibility__v2-CqGMDqLL.js"
    }, {
      revision: "90428085f00929e4303fb2f56b3d791a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useHomepageWidgetUpsellSlotPlan__v2-61GNFAk9.js"
    }, {
      revision: "32321ebfa89b087e3a24fa917e6f58c3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useInViewEffect__v2-xdmIZYBl.js"
    }, {
      revision: "0f0db39c7699f8b79500453da6a06026",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useInlineComposerTemplateEnabled__v2-S-feupzQ.js"
    }, {
      revision: "b4c6c0bc3f34467a0db2f0c79de1026b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useInsightsReportingState__v2-D9YP9irO.js"
    }, {
      revision: "f4015f19c407c7a5f90501b53c438bc5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useInstallTeammatePlugin__v2-BaVVrSRK.js"
    }, {
      revision: "efc2c3b567682227be34d3f52569adad",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useInstantiateTemplate__v2-CFRqr3WP.js"
    }, {
      revision: "976ad1859db2adfacf7592e9d4d56f17",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useIntent__v2-DwwFccCD.js"
    }, {
      revision: "b68468f644b24b564cd4836d1b7b72fb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useIsBillingInArrears__v2-B3xgqFxj.js"
    }, {
      revision: "018975b31139f8d19eaf1ed16c61843f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useIsCustomRbacAllowed__v2-CZzkF2EP.js"
    }, {
      revision: "b7af26fd818911f9a3c03e53a2621f4f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useIsHealthEnabled__v2-XE2VPGiz.js"
    }, {
      revision: "3c698955dff8b6466f1dc43381d887c5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useIsLikelyBusinessOwner__v2-y4ButK1b.js"
    }, {
      revision: "a5ab8568dd9df3db0fdd2be820401587",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useIsNonPayingProUser__v2-BmHdN5v_.js"
    }, {
      revision: "0a37eec5866317f80d7edc093436e75a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useIsOrgAdmin__v2-Dttp1AcP.js"
    }, {
      revision: "2487421da064f66c86f230709b0ec607",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useIsReadOnly__v2-B12nPifQ.js"
    }, {
      revision: "63e203c0bd5821d1d7c7706a50eff543",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useIsSharingPermissionsUiEnabled__v2-BmORk_uO.js"
    }, {
      revision: "e667be318955b8c903710f90f48918f9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useIsSourcePermissionPending__v2-CovpXZAY.js"
    }, {
      revision: "92c83ddff3accba6961d65b11229a3c1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useIsThreadAuthor__v2-Bb1JvHqS.js"
    }, {
      revision: "6ba98ac07e5a7eec634ea9144f3a01d8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useIsolatedThreadState__v2-BblyOA9y.js"
    }, {
      revision: "bfbf13c932835c82eb10ac106af6ceed",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useKnowledgeGroupLabels__v2-wpN64TSm.js"
    }, {
      revision: "21c9f14ce90399a46a97904d55c3164b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useLaunchEnterpriseNeoOnboarding__v2-BxZtNrkv.js"
    }, {
      revision: "88c08aa1f1e87c0fe29452c257e3d4c8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useLeaveSpaceModal__v2-DxX7-TjP.js"
    }, {
      revision: "296edbf2ba79020b50b8a2337a832673",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useLoadMoreEntryMedia__v2-DpB1IUpY.js"
    }, {
      revision: "3d3fe7671e0996da67b0a0f3f631002d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useManagedGpuRows__v2-CRQw4cT8.js"
    }, {
      revision: "07ade2b36579de199aadf1d00774b958",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useMarkThreadRead__v2-C9Rc1rCp.js"
    }, {
      revision: "183af2a3aeb16bd06129d6753dd5040e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useMarkdownArtifactComments__v2-CfK99Cz1.js"
    }, {
      revision: "6328fd480105602fd9c1a2857352ad4e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useMcpAvailable__v2-7yIUNtdt.js"
    }, {
      revision: "53e1cd854ba530ebc38af5d3a64a4cec",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useMigrationRoleOptions__v2-DB5abPbl.js"
    }, {
      revision: "e7195cddc1fc6e1cb3ccd67bdeb78680",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useMixedIntervalSubscriptionEnabled__v2-IXSiTm98.js"
    }, {
      revision: "90b8c74543c23ed3eedffb0687fd39f4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useModifySeats__v2-BibsiMEN.js"
    }, {
      revision: "f9e28d683b37998537f78932666aba34",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useMultiConnectionDisplayEnabled__v2-07_MJrkG.js"
    }, {
      revision: "9610932d08dbfa6b242eadc343cbcbe9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useMyPendingJoinRequest__v2-Bk-DTGYO.js"
    }, {
      revision: "a3b6bbe7649bc0a357d810d9009aec96",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useNativePptxViewer__v2-8b6tTnXF.js"
    }, {
      revision: "fa70c96e6d4322686713f5432fd770a2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useNotificationToasts__v2-IQlZF0EW.js"
    }, {
      revision: "4b1cd37d85dcd8a0c8cbca973a066c35",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useOpenAttachment__v2-uk9ug6t9.js"
    }, {
      revision: "6b5ee1fbc556fabbe6d84ab726888f4e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useOpenConnectorDetailModal__v2-DodffPsP.js"
    }, {
      revision: "c25f7726396aa456730620df67af4bd0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useOpenCreatedItems__v2-0OFoFJr8.js"
    }, {
      revision: "df75e70f006e79c74d1a7db3282418b0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useOpenCreatedTeammate__v2-BOyFih26.js"
    }, {
      revision: "2c526799e96945c84f3b40dbeaa1fcb2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useOpenFilePanel__v2-BvkzRQ9o.js"
    }, {
      revision: "2e22df371c718aba2807fbbeb59c7760",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useOpenMemorySearchHistoryModal__v2-D8ObhlZ6.js"
    }, {
      revision: "d893607216bdc1a0d0d257e09b5e4dfa",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useOpenPluginDetailModal__v2-D9NdHdYq.js"
    }, {
      revision: "df0df72275f884cf62347be8bbc296af",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useOpenPromotionalCreditsToast__v2-sSOVJPZv.js"
    }, {
      revision: "15c9acd21381fb0bbff99c43c94d2ef7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useOpenWorker__v2-Ce30DBeJ.js"
    }, {
      revision: "149d7c968b5856554adb1b6f5dc13550",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useOrgBilling__v2-DYf9ERh-.js"
    }, {
      revision: "0105bccbc766f0962dd167ab0ae6c142",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useOrgConnectorCounts__v2-UNTHczWO.js"
    }, {
      revision: "dbd71b96c322887fc745d012b5fd08ed",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useOrgConnectorMigrationInputs__v2-Ck2mhjz1.js"
    }, {
      revision: "643ae6891a6641037d4f2175da09ef2f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useOrgConnectorMigrations__v2-lr9Jbsav.js"
    }, {
      revision: "c86458b471487c149c624d7f01a25e31",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useOrgInviteSeatCapacitySubmission__v2-CoFGC6sr.js"
    }, {
      revision: "1fbce6f0bba84ae3c56c1421884ee094",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useOrgModelAccess__v2-CppV11Le.js"
    }, {
      revision: "bba58288dd68af4cf61f0c446cd3dc5b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useOrgPremiumSecureFeatures__v2-CuPcTJaF.js"
    }, {
      revision: "4544c21ca8b51ce507e36bb0b1e4ea19",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useOrgSeatInfo__v2-DU4yfE1h.js"
    }, {
      revision: "50f6bcc0621ff3e7426ee491a5803ec1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useOrgShareableInviteLink__v2-B6eZUSO4.js"
    }, {
      revision: "775e5b52158b7794c371438b1a09bf50",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useOrgSkillsPermissionState__v2-DN-7uFtS.js"
    }, {
      revision: "f9f7195ccd034bcaf08a9fe08feef84a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useOrgSourceAuth__v2-Bxm4chDA.js"
    }, {
      revision: "03b27b3d6b1d7be1f8ee1de1849e72ea",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useOrgSourcePermissions__v2-4f7uQQmQ.js"
    }, {
      revision: "0623d0adce1ed3e6c4697558b77d3e19",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useOrgSubscriptionInfo__v2-B3W0dmJE.js"
    }, {
      revision: "9bd1819e390c177a6c0b46b00e96cc42",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useOrgUsers__v2-CCIjZoDr.js"
    }, {
      revision: "3edc61c79c14f2dfe090bffa96302a1b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useOrganizationLinearApp__v2-E_L20mPA.js"
    }, {
      revision: "115f5afaff192321f47bfb70a7d85cce",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useOrganizationMembers__v2-DUzseevP.js"
    }, {
      revision: "785f75feb9aa53bc2691ec2204c91bc2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useOrganizationModelPreferences__v2-LA_0hmc_.js"
    }, {
      revision: "85f3ec2309f794fad194b654a443fb5a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useOrganizationSharingSuggestions__v2-cJF3cLji.js"
    }, {
      revision: "fce8e6392c53bcf9c78f101ea6e2b6ac",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useOverflowPan__v2-uPoNLLng.js"
    }, {
      revision: "c75151023d789d92cb080357ab65bc91",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/usePageVisibility__v2-DY6BBH1O.js"
    }, {
      revision: "119d058f2007c2e50be53bc4692dc5ab",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useParsedHealthAttributes__v2-CbrfNNb6.js"
    }, {
      revision: "96cb1407ce399d9099cfd4be90f0ef55",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/usePatentsSubmitsToComputer__v2-DfB9YVpP.js"
    }, {
      revision: "05e1307b94b07354450a6a901c7dcb9e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/usePaywallModalShell__v2-Bg-SuFC8.js"
    }, {
      revision: "50d886b9ea146c423ae8c320c599aa1d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/usePhoneBindingAvailable__v2-Bp4CfCrx.js"
    }, {
      revision: "7b389994bd1b75287f1329521fa484db",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/usePinnedFilesQuery__v2-yIkY_cOH.js"
    }, {
      revision: "e151d32bdb2adbb7e851cc39641e6cb7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/usePinnedItemsQuery__v2-CWoG8SPq.js"
    }, {
      revision: "aa87e0875aac59775478338882d94766",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/usePlaceCard__v2-BWijwJwH.js"
    }, {
      revision: "9d0473e4333d5801974c9f39fc3a4dca",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/usePlanCreditBonus__v2-IWDYUia1.js"
    }, {
      revision: "d3c5de15274a783f83836e1b4090e035",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/usePluginCategories__v2-DcbGJ9gh.js"
    }, {
      revision: "2cdfa77f6ec663e95812d03b7b8f3d8e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/usePluginConnectorConnection__v2-ClB22R8a.js"
    }, {
      revision: "584c00576eb6fe45ff2a632e5156032f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/usePluginDetail__v2-DzvrNPIL.js"
    }, {
      revision: "aed01484a9295a21c83a651506ee329d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/usePluginItemModel__v2-CkDjEGyk.js"
    }, {
      revision: "34ccf070c1a2731bb40469f4efc52a5c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/usePluginLifecyclePolicy__v2-BxrPW4iN.js"
    }, {
      revision: "6cf3983b8e5324d94e5add2b54569dcb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/usePluginSettingControls__v2-BnYr_CwN.js"
    }, {
      revision: "974f655a7d5117f9dbab414341ecd44e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/usePluginSetting__v2-mVSFfI-Y.js"
    }, {
      revision: "9d009b2a908520ce300ccfa27a4a2eff",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/usePluginSkills__v2-crSMpT5q.js"
    }, {
      revision: "8f22e13a2e8c3302593c78e21ffbcc70",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/usePluginTransferAction__v2-DJcmdSGj.js"
    }, {
      revision: "b36e8cc057f80b6dea878c631e572519",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/usePluginUploadFlow__v2-BaRpePyt.js"
    }, {
      revision: "6c286f8abc7762da2cb271d0e9085013",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/usePluginsByScope__v2-C3XPDw-x.js"
    }, {
      revision: "4b3334cd0a163efd6c3b9d9f61c33a31",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/usePluginsPageFilters__v2-DwGGoCg8.js"
    }, {
      revision: "29465c2aea81660c9b5b0e2557e45c4c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/usePluginsSearchQuery__v2-BvnAdmN4.js"
    }, {
      revision: "655b4d065b26890f1fe59fe064d58555",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/usePopover__v2-CiSjIgnK.js"
    }, {
      revision: "f42909d5063495a8eb9e43b94be3bf70",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/usePostCheckoutSubscriptionCloseHandler__v2-Dcs77cJq.js"
    }, {
      revision: "6f59eb2f67875189619279c5c2a041a8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/usePostCheckoutSubscriptionSuccessLifecycle__v2-B7ArPD9M.js"
    }, {
      revision: "3a69534918458cd69c11ea09f9e39dc2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useProductNewToolsDefaultEditor__v2-BdNL1HKp.js"
    }, {
      revision: "a816c748a59be2dca3a6133b318f073c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useProgressiveOnboardingAnalyticsShared__v2-C0OM7Qpa.js"
    }, {
      revision: "2daaa3be43ac63f9be27322511610144",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useProjectBrainAvailability__v2-DV_9Ic4T.js"
    }, {
      revision: "a9999ae7fd67bca01dc48dcd4f0162c7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useProjectChannelStatus__v2-BcALeSFo.js"
    }, {
      revision: "7bf28a48f57c529e39aaaa6e0f8eb78f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useProjectEnvironmentInstrumentation__v2-B3oB0Csw.js"
    }, {
      revision: "e9c85e8cd8b1b9dea798031893b6cd3b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useProjectGeneralField__v2-CGVhhCar.js"
    }, {
      revision: "690e77090d84f46186f4861bd4010786",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useProjectHref__v2-BtTGYhzD.js"
    }, {
      revision: "7d9f4a2274b0bd30c3bba737bb8faf30",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useProjectSettings__v2-CT1mii1x.js"
    }, {
      revision: "b763fb1310b32b390b9dfd23bf4cca8f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useProjectSort__v2-CIr_2Kg2.js"
    }, {
      revision: "f9fc3cc3d80b4d751ffd4dfb5946188d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useProjectSourceUpload__v2-DAAV6F-1.js"
    }, {
      revision: "217415e710357eaf9c7793f63ebbba4a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/usePurchaseCredits__v2-DwKZUixR.js"
    }, {
      revision: "03a2fdfca821d1849f621a636f737947",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useRealtimeVoice__v2--OaO8Dd2.js"
    }, {
      revision: "358a28c1baf041701f8d9cb9b5333c29",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useRecentItemsQuery__v2-BLfTHCo7.js"
    }, {
      revision: "7595ad0b5336dd465b52172897dd9a1e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useRecentSkillsFirst__v2-etWWgWvQ.js"
    }, {
      revision: "d1716b763359c8291b86f5dc64cb1559",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useRecentViewers__v2-DV5lsWyR.js"
    }, {
      revision: "c30064ef7b149a102cba7958e698f2be",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useRefreshOnAutomationMutation__v2-sLCpL3m8.js"
    }, {
      revision: "4072031559aebf12d450978d0692ba86",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useRemoteboxPortSharingFlag__v2-B9f-tpui.js"
    }, {
      revision: "2a05a0212479b377619d2bc55776f831",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useRemoveLink__v2-DllklSix.js"
    }, {
      revision: "42d24bf7c7eff8a35355c31a79ee1cb2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useRemoveMediaItemFromSectionSelectedImages__v2-hFiXG5Gj.js"
    }, {
      revision: "29fdefe7babe2a8cd94e528c6a0c1315",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useRemoveRoleGroupEdge__v2-DuTBub_p.js"
    }, {
      revision: "f6c3e1a2d3d18501008509902a029768",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useRemoveWatchlistSubscription__v2-BJ9O6Z2I.js"
    }, {
      revision: "44be7a300dc19799248a27902e63d278",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useReplacePluginFile__v2-DGs9otC5.js"
    }, {
      revision: "01b445510862cc4ebd73187cc68150a3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useReplaceSkillFile__v2-BM8UmyZ7.js"
    }, {
      revision: "9be084bebcf41172d4fe9e564d03daf4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useResolvedOrganizationDisplayName__v2-Dw0GmZyr.js"
    }, {
      revision: "512e3703cf8381c2adeaa12be8966a94",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useResolvedThreadResult__v2-CGXLUcBz.js"
    }, {
      revision: "da76cc5aa56423c3b793dfd31908d6e5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useResumeSubscription__v2-DbAX-hml.js"
    }, {
      revision: "0e8c1ff4e08b6998d4e0f99cc63b5ae5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useResyncConnectorTools__v2-D5cehbRE.js"
    }, {
      revision: "3a29b7ac9a7b47b5739484e9052c1c5c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useRoleMembers__v2-IRFzmy-N.js"
    }, {
      revision: "fdfa897525f65519683fefbccc5cf286",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useRoles__v2-Cr_bGgaL.js"
    }, {
      revision: "698a4979db6d161e0a9bf6d220e86298",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSaveUserAIProfileMutation__v2-CiJIQzHK.js"
    }, {
      revision: "41ed9a955b786ba6dd00fa7edbac2961",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useScheduledTasksNotificationPermissions__v2-BedS1sG4.js"
    }, {
      revision: "697e924e58bc25932703ba45aff717cc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useScrollBarSize__v2-b3s6uZvl.js"
    }, {
      revision: "fecd6b0dff22369aab330578931b02bb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useScrollFadeMask__v2-CfmSowQ8.js"
    }, {
      revision: "c45876595aed7de851ab440fddbfb648",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useScrollOverflow__v2-BnxUdOvB.js"
    }, {
      revision: "daa862afc78359af5547708871e40d39",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useScrollPositionPersistence__v2-u3-eBoUr.js"
    }, {
      revision: "1db1c3258a8f1be2a2c06252adc8f828",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useScrollToUrlHash__v2-C8FD48i7.js"
    }, {
      revision: "4aa11a28218271e421cd179d2689001c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSearchParamInput__v2-DvgNtjM_.js"
    }, {
      revision: "e4f30a7515995075bc69f36a666a46f4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSeatPaymentMethod__v2-DMPSEQAh.js"
    }, {
      revision: "2f8a9fd4f3529aae83d53e8c5b091599",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSelectSearchModeForPrimer__v2-DZoTZLY9.js"
    }, {
      revision: "4dc86ce0a5e368bd7d4ed82e92c8f1f3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSemanticLayerSetupStep__v2-AHN7hU0w.js"
    }, {
      revision: "ca58d9f934274bc6c105927fb4da5e93",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSerpTabsData__v2-Rio7BjVn.js"
    }, {
      revision: "39b9ff7f0bf95288b136810f588cae72",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSetThreadAccess__v2-BBPzrsVS.js"
    }, {
      revision: "af4be773faa7a498eb0b20afe413786b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSetThreadTitleAPI__v2-pvXApVCK.js"
    }, {
      revision: "81b1fcc84fc10a9157f817f9df1ddcbe",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSetThreadTitle__v2-C8sqiOZX.js"
    }, {
      revision: "07ee19aeddfcc35a1a39c3cd3da954da",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSettingsHash__v2-BL6f87y_.js"
    }, {
      revision: "9d7b7ed01a26a56e34c78b4d85d89f80",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useShareCopyLinkFollowup__v2-XucRowyK.js"
    }, {
      revision: "b5770fa5e923e3d0c2487b43f1e6d657",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useShareIcon__v2-BEa8cWH1.js"
    }, {
      revision: "ef8d26526c47115866a44abd805d07d9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSharePopoverDeeplinkOpen__v2-BQukfupr.js"
    }, {
      revision: "bbfd6b5e59ab30cda511a72bee868261",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useShouldShowComputerSplash__v2-DRju_k5K.js"
    }, {
      revision: "b4e6823e5216f7c4d0bf6dc7ec83fc60",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useShowFinancePortfolio__v2-BGRl7rwl.js"
    }, {
      revision: "5a16f8b6beb8c1b489d1d5990e8686bb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useShownTabFile__v2-Dk_c5rLq.js"
    }, {
      revision: "6ce55d9a81122592be23340acbf35614",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSidebarRecentItemsGraphQL__v2-DEEgnVCO.js"
    }, {
      revision: "a4d34cbccfaf980a62bdc485fadc1969",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSidebarTeammatesData__v2-C9Q3Q4zI.js"
    }, {
      revision: "7a3a5bc6f513a4d9ddde3df08cf77373",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSkillActionPermissions__v2-BZ6ojCW-.js"
    }, {
      revision: "d3d4d65b74f187d5666e2c2162fa8026",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSkillActions__v2-tLP-7kqF.js"
    }, {
      revision: "e86d0b2bc175b311c428edc0e57a6d99",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSkillAuthorName__v2-B6ZJZiSs.js"
    }, {
      revision: "37f4a34782c17be30c97aa327ecb713e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSkillDetail__v2-Dy2aiOZ4.js"
    }, {
      revision: "a800779975aa56dd5bcc74193aa139c1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSkillFileBrowser__v2-CdPeDM8R.js"
    }, {
      revision: "b332737f0c1732e111bb8d684b88b107",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSkillFileContent__v2-6cP9RkN6.js"
    }, {
      revision: "c9f036b48ffd145db955faaab64e23fa",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSkillImprovementConfigVariation__v2-DzDEBqNL.js"
    }, {
      revision: "2fc1b94c08fde4e97dea60a83b605737",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSkillItemModel__v2-C0Y9Ztvb.js"
    }, {
      revision: "3f7abd045e09d963da4399d89c697e97",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSkillPrefillChatExecutors__v2-Cim82Eeg.js"
    }, {
      revision: "a94a2279c627027576cf807e0123a5a7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSkillTryInChatAction__v2-C_1Ylgae.js"
    }, {
      revision: "ba522fdcfc778c1878c766c8b35f38f0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSkillUploadFlow__v2-Bs7tEGmV.js"
    }, {
      revision: "32094491b99565a431dacf3065db1856",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSkills__v2-BWNqzbdo.js"
    }, {
      revision: "f94577697de42d2b2c2c952b348398cf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSpaceIconChooserContentWidth__v2-CS8r81lD.js"
    }, {
      revision: "e1d48bb4d6f34444bf9f0a4ecb5b3b4a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSpaceMenuState__v2-GSQkAAfz.js"
    }, {
      revision: "0f108b6f28b25ed21fb4fb9d4f607f26",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSpacePermissions__v2-BdQTrSre.js"
    }, {
      revision: "a7f786eb179bd0d44e9c6fc189544a4d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSpaceSelectModal__v2-Cu191yyV.js"
    }, {
      revision: "5f3859317ee4e0e5a54c1854f4a90e77",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSpaceSlackBindingsQuery__v2-DuiNd3_y.js"
    }, {
      revision: "f43d6b952848e7cdbc2c8546814a3d71",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSpaceTeamsBindingsQuery__v2-WCA6HnlY.js"
    }, {
      revision: "ea22ff884ec2d4d8ddba6aad98988f6d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSpendLimitUpgrade__v2-DyG-urOm.js"
    }, {
      revision: "ecfcac161f59b5e07677308e623273eb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useStopEntry__v2-CSWeX9f7.js"
    }, {
      revision: "b84a4ba071e7c7e1015d70c46736209c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useStripeReturnTrackingEffect__v2-C0VClLe8.js"
    }, {
      revision: "1df0869ae5c0bbc82fc9c45b2b5e17c2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useStructuredInputsInThreadEnabled__v2-DGjKnh1F.js"
    }, {
      revision: "9c72034fcc048a67ee8ab4019108515d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSuggestDropdownKeyDown__v2-BQt7Ngzx.js"
    }, {
      revision: "658816fa7e32ee73937841cfc19cea8f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useSwapThreadCollection__v2-bMjmpClZ.js"
    }, {
      revision: "f1167265929d706ed477a6cec77cb4b5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useTeammateAccessDecision__v2-S34KqLh4.js"
    }, {
      revision: "4356ab604c0e6069b553e018c138d57c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useTeammateAccessGate__v2-CSzltuRn.js"
    }, {
      revision: "80c4084955caaf8819eab82d7ead0eba",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useTeammateComputerModel__v2--5NcNH_d.js"
    }, {
      revision: "5ecaec57d6171e46fbd73423ed5fd8d5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useTeammateConnectorSettingsOverrides__v2-BXOfP1Wi.js"
    }, {
      revision: "10d27fcae2c57daf6d1fa3fafa099afe",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useTeammateGitHubPersonalAuthorization__v2-CsKQk6Ar.js"
    }, {
      revision: "c573ff297a11fa29ab3a849c3fc5cf94",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useTeammateGitHubRepositoryPicker__v2-DqGYi0ns.js"
    }, {
      revision: "487cd9be5a977ad6f2bc4bbc0431373e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useTeammateIncognitoComposerGate__v2-C6Qfcvj1.js"
    }, {
      revision: "fc30b98d6d82daf84a87170f0a3e48fa",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useTeammateMaxUpsell__v2-CiXpdiYW.js"
    }, {
      revision: "c74c366059f56b03104b42d159c832ee",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useTeammateProjectPermissions__v2-BWoEKGH5.js"
    }, {
      revision: "9de556e174990a216354873689bdba4c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useTeammatePullRequestLocalComments__v2-Dv8h0uf5.js"
    }, {
      revision: "9899a38303be79842414e063aca57b7a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useTeammateTemplateSharing__v2-CxF8T8l7.js"
    }, {
      revision: "c09cfd0bfd30d1700e8faebed698a0bd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useTeammatesCollectionExpansion__v2-D6o2_F8Q.js"
    }, {
      revision: "6db57ab4e2debeb7760b280fcba43a95",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useTeammatesCollectionShell__v2-BzQsOWG3.js"
    }, {
      revision: "dd570a4802a8ac8304bb7c3410624916",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useTeammatesEnterpriseVisibility__v2-DW3EERsD.js"
    }, {
      revision: "f6e939d127810546aec0b5f5ae7bf526",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useTemplateFieldValues__v2-ZyTYBr2y.js"
    }, {
      revision: "1b4ee272338620c9e85b3104c9721b61",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useTextEditSelection__v2-DHRcctDO.js"
    }, {
      revision: "b6c422b5ddb025620f4dc7237593717b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useThinScrollbarWidth__v2-2G2gpf2p.js"
    }, {
      revision: "83b94139eafb9453a70f6ceed9ea7b43",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useThreadAccessErrorRedirect__v2-BAlUALk0.js"
    }, {
      revision: "a08644cc0e00514c9f6d79ee3c9f575c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useThreadActivity__v2-cpgQtV7a.js"
    }, {
      revision: "c4ecd9e7b3688e8c72f7b58732a0f693",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useThreadCallControl__v2-C03Q3UOh.js"
    }, {
      revision: "77660891fd4aa4294fe66a2cbab36f49",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useThreadChildRoster__v2-DGSnZgSZ.js"
    }, {
      revision: "036ccccf11a2fe385523098f0b6c4eb9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useThreadCollection__v2-Du9wlDFO.js"
    }, {
      revision: "af803552c624d9148faff81ad69287ae",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useThreadComposerAttachments__v2-C5PS8OhL.js"
    }, {
      revision: "68eb98643fce52fcd1bf1fefb802f51b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useThreadContentPanelClose__v2-B7jEeCBX.js"
    }, {
      revision: "dfe51212eeaeb43587d134b4425390e4",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useThreadEditAttachments__v2-0AxcSySI.js"
    }, {
      revision: "fe8add834f0b309f5bf74ea984a0f183",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useThreadFilterParams__v2-Dwbz34QA.js"
    }, {
      revision: "b776dcc819093cd065c8fa95546414bc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useThreadHistoryState__v2-CxdSs913.js"
    }, {
      revision: "bcfe730a5f2bb0b22ef6483fd7278ee8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useThreadInlineClaimRegistry__v2-C50bl-EX.js"
    }, {
      revision: "2800cea990eb22b078271a59958d7469",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useThreadMutations__v2-iuJSdAQV.js"
    }, {
      revision: "f608463c7a37101909a13932cdbd3416",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useThreadPinAction__v2-DMQgZgya.js"
    }, {
      revision: "b71763b4ed08b61dc72f5750070a6521",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useThreadPostLoadBlocking__v2-0lrWaOiE.js"
    }, {
      revision: "c4922f7b1f0320676efab21850bec9a8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useThreadScrollToEnd__v2-CCDeQWLd.js"
    }, {
      revision: "5c87e55103c312f5a790c87ad937e095",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useThreadsQuery__v2--4YFp4if.js"
    }, {
      revision: "91b1edb1bae52ae1f6456ac4d5499f5a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useTierMetaData__v2-BXVzCc32.js"
    }, {
      revision: "ae0569f91c30bc945476dc0d56b82ca7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useTitleRewriteAnimation__v2-ugF5h3xT.js"
    }, {
      revision: "513c18e7276fc1e5fa157b270d43f6dd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useTrackCitationClickEvents__v2-CUOtVrz_.js"
    }, {
      revision: "d85c5d81169705fe6140d57890322a15",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useTrackContextPaneEvent__v2-MwnYMCnG.js"
    }, {
      revision: "e847b6e764dc14f481600b7b04b2131f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useTrackSkillCardAction__v2-oTHALYyH.js"
    }, {
      revision: "fde419cdfb1b0226b34ee6413979942a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useTrackThreadContentPanelClosed__v2--3irJWcg.js"
    }, {
      revision: "e33d3745206e533a2adf904e56faadac",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useTransientThread__v2-EwuHIdfz.js"
    }, {
      revision: "df6f60f99a729916872512a277d2bedc",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useTweenedPath__v2-Bh20YFW1.js"
    }, {
      revision: "d987721a3420dc123948010405f834c9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useUniqueImages__v2-ClXVeR5f.js"
    }, {
      revision: "4188c92ab79bdc57da49595e626f53ff",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useUnreadNotificationCount__v2-xEn85E3I.js"
    }, {
      revision: "c6cf45d2a3ed2e612df0469fa13cb62e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useUnsavedChangesNavigationGuard__v2-Cl-Bg7b1.js"
    }, {
      revision: "8f2f0dde940275e155f05ce7425265e0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useUpdateArticleSectionImage__v2-CPcTpMu4.js"
    }, {
      revision: "7858a13fb47214596868058acd6564e5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useUpdateAssetAccess__v2-CDZYLYVP.js"
    }, {
      revision: "1b51219a1c5550b155e8452c612fcfa7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useUpdateAutoTopupMutation__v2-BsbpaYe6.js"
    }, {
      revision: "03dc19ffc4dc372a6eb4b973fb6ffd0e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useUpdateInstantiatedSource__v2-CyW3dTNZ.js"
    }, {
      revision: "c508bd9e3f4754ef60294e56a1261840",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useUpdateOrgAutoReload__v2-BabacZ8C.js"
    }, {
      revision: "1866504569a48c5bcd3c63a72e4599cd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useUpdateOrgName__v2-CXYB9q5r.js"
    }, {
      revision: "89446b05b38bed77702f739b1392b219",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useUpdateRoleComputerEffortPolicy__v2-Bkfh8ElU.js"
    }, {
      revision: "a907c8c829e11ddda1571279f88a5c84",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useUpdateRoleComputerSpeedPolicy__v2-DkKONagj.js"
    }, {
      revision: "217e2bd54c66e5ff4274e6d1c2b79ff6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useUpdateRolePermission__v2-DCdDCCGK.js"
    }, {
      revision: "8c35e6aad6cdf25eee6f4c05e6689fc0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useUpdateSettingsMutation__v2-DR_NC72D.js"
    }, {
      revision: "b40e5fce14e2a402eb52f4e39444854b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useUpdateSourcePermission__v2-C_Qj3c42.js"
    }, {
      revision: "080a561f78d1dec9095d8b263434e0ab",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useUpdateThreadAccess__v2-DpQYMY0X.js"
    }, {
      revision: "ca1e9ee1ca2c17402899245148872033",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useUpgradeRequest__v2-DpchteXY.js"
    }, {
      revision: "77749230196153ad9dbcc133bda6db61",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useUpsertSkillSetting__v2-DcMx0Rti.js"
    }, {
      revision: "3d6d30eddd261828e51389935f6ab20d",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useUsageBasedBillingDataV3__v2-DvCmoAyP.js"
    }, {
      revision: "90fdb691a2b46b4d2937606ffa1ebef9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useUserPreviousSubscriptionQuery__v2-DR6mUkGZ.js"
    }, {
      revision: "59307154132d6991f4e9adaae2b05bbf",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useUserProfileQuery__v2-DqFhvF_q.js"
    }, {
      revision: "3d41c8551f5442209b2c991c2901d726",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useUserSpaces__v2-CIwVGS2V.js"
    }, {
      revision: "a6da07a5cd39b0555de05a7ba82065a2",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useVersioningChain__v2-DB-TuXUK.js"
    }, {
      revision: "a6bbd4b17054e5806c3ce1d90d77d7f3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useViewerPan__v2-D49Z5TxI.js"
    }, {
      revision: "a3b2cefbfce0798cde25e9ce385efa35",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useViewerToolbarCompact__v2-BmiQ-Q-L.js"
    }, {
      revision: "87eeecf89bcffc7f8a523bedc1edbbff",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useViewerZoomGesture__v2-DYT18sDf.js"
    }, {
      revision: "3256e9f7bbc30fd3ddebfdff16f9eb50",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useViewerZoom__v2-CQbIGSiB.js"
    }, {
      revision: "f0a7c7abb11910252b7dce224bdd06e1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useVisitorLoginGateOnMount__v2-BvGLtl-J.js"
    }, {
      revision: "b0973f0efa9cfd07c1ee3b5093e7ed7c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useWatchlistQuery__v2-B_HfCnYL.js"
    }, {
      revision: "02fc5c57bea29ebe6f798aadc54439a8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useWebTeammatesUiVariation__v2-BIvm9PWo.js"
    }, {
      revision: "7cc0e24a65557cfc566c8471f5af7527",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useWidgetTracking__v2-CLfVXxbW.js"
    }, {
      revision: "946752c46080e6cc00cb98915c0e9160",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useWindowSize__v2-O1cig7B6.js"
    }, {
      revision: "a9108e9745a64ad17ee44f004d1b0655",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useWorkflowItems__v2-xBCTS2cJ.js"
    }, {
      revision: "42e279c61103f9b4ecf125a9fb847bf5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/useWorkflowOverlay__v2-6xfj4Vto.js"
    }, {
      revision: "4a567de2870790158efd98f262d03ee9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/userQuestionWizardAdapter__v2-BlaUiNo6.js"
    }, {
      revision: "4a20dfe425eb5e1abba74418088b3c5c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/userQuestionsVisibility__v2-BcIdRnVq.js"
    }, {
      revision: "287a5792fdc0f514071df93c787e3c50",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/userTasksQuery__v2-DsTzYJc7.js"
    }, {
      revision: "1afd10889759fc2927e28963be011f8b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/utils__v2-8ksXUYiD.js"
    }, {
      revision: "3ccb019ccf3bc425e2f7dd3fe4c767d3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/utils__v2-B13YP_qg.js"
    }, {
      revision: "67d18087b35ff0268d3e90c640b5ec83",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/utils__v2-B85JZbnL.js"
    }, {
      revision: "53732699962b60910d5a481d315d0edb",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/utils__v2-BYUviYsO.js"
    }, {
      revision: "4b20947d763104505dca69a40284611f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/utils__v2-C1KvlAaX.js"
    }, {
      revision: "5939066e0947265646ee603eb7f05289",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/utils__v2-CyRbh8BV.js"
    }, {
      revision: "40474895eca36adc73b888f3c73b6fcd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/utils__v2-DAk3BWL1.js"
    }, {
      revision: "c0295831d7592ccbaeaee0258c80f7ae",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/utils__v2-DjjlbaGe.js"
    }, {
      revision: "3b7e65872526ecf6f87a26a3750268e9",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/v__v2-DG18VFSQ.js"
    }, {
      revision: "ccaf1b5142a2e554a7bf7bab6a9c81bd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/vala__v2-CgfOQ_oR.js"
    }, {
      revision: "7e68a931de2da560586a71ba6ca4ac25",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/validateUBBConfig__v2-Chza-1uy.js"
    }, {
      revision: "b4ecd60c7ba8788096a6a9697e63ab3e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/validation__v2-BmeMnrFz.js"
    }, {
      revision: "730326de1da1c526e43a71224d9b7593",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/vbnet__v2-euqpX5RJ.js"
    }, {
      revision: "1b1a745fbf787385b0c454cf20940a2e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/velocity__v2-rFIzwdUV.js"
    }, {
      revision: "3e42a02f80275e659ad81e0f1a2eb54c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/vendors__v2-Dbxk2xdh.js"
    }, {
      revision: "a843b6197d81f09d955e88acb13bf9b7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/verification__v2-CEeH9b8G.js"
    }, {
      revision: "ffa12b959c111e71cab67fd9925c35f1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/verilog__v2-cvQQKFJ3.js"
    }, {
      revision: "efccfc0f51acd9a4f77ac830bdeffaff",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/vertical-finance.html__v2-CtrmWVTU.js"
    }, {
      revision: "d4903333c8dd2619358283b537c57ff0",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/vhdl__v2-DnouwEQu.js"
    }, {
      revision: "60e944a373d4965897285e07f4368d47",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/viewerAdminRefusal__v2-D3-pAXcX.js"
    }, {
      revision: "078eedf6554cea9737bcdaca6913ce01",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/vim__v2-DtRT6bZ1.js"
    }, {
      revision: "a8cb73286bc29d815fd94f6903f6def3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/visual-basic__v2-CaAb09s_.js"
    }, {
      revision: "2b5f61a070f8726907b7a9ef17786422",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/visualizationRendererSources__v2-C0z4LYrM.js"
    }, {
      revision: "bc3aa6533c122828864e13ac9e4610cd",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/vite__v2-CYtfOYgs.js"
    }, {
      revision: "8ed526ba7621ffeeb919217358904ce8",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/voiceCalls__v2-Ci9xbkZO.js"
    }, {
      revision: "360c5c60063e8c2d75883fcd929cf0be",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/voiceProvider__v2-BJYOzOmA.js"
    }, {
      revision: "ec656b20cb91a47c6b385cee8e95dab7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/voices__v2-bKj8MDTH.js"
    }, {
      revision: "634f59ddae881053e728eac4608e4a19",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/warpscript__v2-C7kSOwX2.js"
    }, {
      revision: "61f11d72c64a281018336afb54ce6e5f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/wasm__v2-CfouMYu9.js"
    }, {
      revision: "73d427d38107b5b6f3a69621d66ec329",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/watchlistAutosuggestionsQuery__v2-CoTNSwaH.js"
    }, {
      revision: "e618094d9d93775f5cafcde56aa7703b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/watchlistTickersQuery__v2-CZr0b6Do.js"
    }, {
      revision: "39a719e0ebea8e8085b98912c4dfc89b",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/weatherQuery__v2-FF5UhlMK.js"
    }, {
      revision: "6236f4f74e930b6598a9024489468e42",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/weatherShared__v2-BrGVVsYY.js"
    }, {
      revision: "d5644f09b78e593ebd34fc489037f685",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/web-idl__v2-xvuwne6H.js"
    }, {
      revision: "4cd2d2490b2ea86cfc55c683d2c4479f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/webNotificationState__v2-CNK4HMeN.js"
    }, {
      revision: "47d58d9da818698f246508b01dfaa341",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/webglUtils__v2-TPL2jQAd.js"
    }, {
      revision: "ceaa14d98c935da2cfd4d826a891f7d3",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/wiki__v2-D7bXeDwO.js"
    }, {
      revision: "6fac52ed25bcc7aff9ad92db1d36afe1",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/windowsLegacyAppSignedInHandoff__v2-BKWNns4d.js"
    }, {
      revision: "9a46f0941d858464e3d05c8f9c08e161",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/wizard__v2-DrZ0M4Dw.js"
    }, {
      revision: "1cf1897e03453d902f15ebe3a4fa2319",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/wolfram__v2-C-t-7lFw.js"
    }, {
      revision: "a1d808341ea3879eaa4fd99d3b5471fe",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/workbox-window.prod.es5__v2-DsELeUxu.js"
    }, {
      revision: "2649a101b8705a10807471a0773da9f5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/workerBundle__v2-Q2hh7yy5.js"
    }, {
      revision: "f8d233c990f310cde5afcd4810825582",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/workflowOverlayShared__v2-DtNpz2zl.js"
    }, {
      revision: "0f8a33bc3bde0928d2dca84bb5f63da5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/workflowWorkers__v2-P9xNAG7n.js"
    }, {
      revision: "167cf645d6e82b80e4a91f03dc256276",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/wren__v2-BMoUkSYy.js"
    }, {
      revision: "c063686483a78dfdb2df5a512e42ec1e",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/xeora__v2-B1uSnFiK.js"
    }, {
      revision: "665dd168a47ef75ed99bc305c572ecf6",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/xlsxScreener__v2-LLKfgefF.js"
    }, {
      revision: "f6006c1062572c4d4a9f561cd47e479c",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/xml-doc__v2-D6WiVpgq.js"
    }, {
      revision: "27a6b7493b71bc6e5881e15f1130c41f",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/xojo__v2-COA5x-Sk.js"
    }, {
      revision: "79acc2fed0651958d40296688d702aef",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/xquery__v2-CcXLikrd.js"
    }, {
      revision: "2ca50b56e6307da22ae4c5fa64e76139",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/yaml__v2-DowKRlOO.js"
    }, {
      revision: "211603b6b87ad269a04f9ece9195afe5",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/yang__v2-DoMw2ix0.js"
    }, {
      revision: "f75d6c1105c33fd63eb35f52d3d274b7",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/zig__v2-BCDFrNmd.js"
    }, {
      revision: "f8d3e79dea64a226c7a289a85fc87f7a",
      url: "https://pplx-next-static-public.perplexity.ai/_spa/assets/zoomAnalytics__v2-BoHAlD8D.js"
    }].filter(e => typeof e == `string` ? !t.test(e) && n.test(e) : !t.test(e.url) && n.test(e.url)));
    let r = new Set([`colorScheme`, `colorSchemeTheme`, `pplx.chosen-locale`, `pplx.is-incognito`]);
    function i(e) {
      return r.has(e.name ?? ``);
    }
    if (self.cookieStore) {
      self.cookieStore.addEventListener(`change`, e => {
        let {
          changed: t,
          deleted: n
        } = e;
        if (t.some(i) || n.some(i)) {
          caches.delete(G);
          caches.delete(lt);
        }
      });
    }
  };
  var Nt = () => {
    self.addEventListener(`push`, e => {
      if (e.data) {
        try {
          let t = e.data.json();
          let n = t.url ?? `/`;
          let r = J(n);
          let i = ut(n);
          let a = t.data?.account_id ?? undefined;
          let o = bt(t.tag, a);
          e.waitUntil(Et().then(async e => {
            if (!e) {
              await Z(`web push notification dropped`, {
                campaign_id: Q(t),
                notification_id: $(t),
                dropReason: e === false ? `signed_out` : `session_check_failed`
              }, AbortSignal.timeout(Ct)).catch(() => undefined);
              return;
            }
            let n = await self.clients.matchAll({
              type: `window`,
              includeUncontrolled: true
            });
            let s = Z(`web push notification received`, {
              campaign_id: Q(t),
              notification_id: $(t),
              notificationTag: o,
              destinationUrl: r
            });
            if (!t.show_when_visible && (await yt(n, r, i, a))) {
              await s;
              return;
            }
            await Promise.all([s, self.registration.showNotification(t.title, {
              body: t.body,
              icon: t.icon ?? `/favicon.svg`,
              tag: o,
              silent: false,
              data: {
                url: r,
                campaign_id: Q(t),
                notification_id: $(t),
                tag: o,
                ...(a ? {
                  account_id: a
                } : {}),
                ...(t.data?.first_entry_uuid ? {
                  first_entry_uuid: t.data.first_entry_uuid
                } : {})
              }
            })]);
          }));
        } catch {}
      }
    });
    self.addEventListener(`notificationclick`, e => {
      e.notification.close();
      let t = J(String(e.notification.data?.url ?? `/`));
      let n = e.notification.data;
      let r = n?.account_id ?? undefined;
      let i = xt(t, r);
      e.waitUntil(self.clients.matchAll({
        type: `window`,
        includeUncontrolled: true
      }).then(async a => {
        let o = Z(`web push notification clicked`, {
          campaign_id: n?.campaign_id,
          notification_id: n?.notification_id,
          notificationTag: n?.tag ?? e.notification.tag,
          destinationUrl: t
        });
        let s = (await Promise.all(a.filter(mt).map(async e => ({
          client: e,
          state: await pt(e, t)
        })))).filter(({
          state: e
        }) => X(e, r));
        for (let {
          client: e,
          state: n
        } of s) {
          if (n.handlesTarget && (await ht(e, t, r))) {
            return Promise.all([e.focus(), o]);
          }
        }
        let c = s.filter(({
          state: e
        }) => !e.handlesTarget);
        let l = q(t);
        if ((l?.pathname.startsWith(`/computer/tasks/`) || l?.pathname.startsWith(`/session/`)) && l.searchParams.has(`sideChat`)) {
          for (let {
            client: e,
            state: n
          } of c) {
            let i = n.url ? q(n.url) : null;
            if (i?.origin === l.origin && i?.pathname === l.pathname && (await ht(e, t, r))) {
              return Promise.all([e.focus(), o]);
            }
          }
          return Promise.all([self.clients.openWindow(i), o]);
        }
        for (let {
          client: e,
          state: t
        } of c) {
          if (t.url && q(t.url)?.href === l?.href) {
            return Promise.all([e.focus(), o]);
          }
        }
        for (let {
          client: e,
          state: t
        } of c) {
          if (t.url && n?.first_entry_uuid && t.url.includes(n.first_entry_uuid)) {
            return Promise.all([e.focus(), o]);
          }
        }
        return Promise.all([self.clients.openWindow(i), o]);
      }));
    });
    self.addEventListener(`notificationclose`, e => {
      let t = e.notification.data;
      let n = J(String(t?.url ?? `/`));
      e.waitUntil(Z(`web push notification dismissed`, {
        campaign_id: t?.campaign_id,
        notification_id: t?.notification_id,
        notificationTag: t?.tag ?? e.notification.tag,
        destinationUrl: n
      }));
    });
  };
  var Pt = !!new URL(self.location.href).searchParams.get(at);
  var Ft = !!new URL(self.location.href).searchParams.get(ot);
  if (!Pt) {
    Mt({
      disableHtmlCaching: Ft
    });
  }
  Nt();
  self.skipWaiting();
});
//# sourceMappingURL=service-worker.js.map