// GLOBAL_FETCHES 预取（对应源码 index.html:343-380）：
			// 在模块包下载/执行期间并行预取首屏四个请求，RootLayout 启动链路按
			// config → (session, settings) 顺序消费（models 由 getModels 自取）。
			// 语义：session/config/settings 非 2xx 时 reject 响应 JSON；
			// models 为裸 fetch 不判错；无 token 时 models 链在 session 后串行、
			// settings 直接为 false。
			(function () {
				var token = localStorage.getItem('token');
				var activeCookieV2 = localStorage.getItem('web_session_mode') === 'cookie_v2';
				var pendingCookieV2OAuth =
					sessionStorage.getItem('web_session_pending_mode') === 'cookie_v2' &&
					!!sessionStorage.getItem('oauth_provider');
				// 同 globalCnOAuthExit.ts：退出后只允许本标签页正在完成的登录/授权使用 Cookie。
				var readOAuthExit = function () {
					return "" === 'global-cn' ? localStorage.getItem('global_cn_oauth_exit') : null;
				};
				var oauthExit = readOAuthExit();
				var pendingTokenV2OAuth =
					sessionStorage.getItem('web_session_pending_mode') === 'token_v2' &&
					!!sessionStorage.getItem('oauth_provider');
				var path = location.pathname.replace(/\/+$/, '');
				var blockedRoute = "" === 'global-cn' &&
					!((location, storage) => (function isGlobalCnOAuthRoute(location, storage, validateRedirect, selectLoginIntent) {
  const path = location.pathname.replace(/\/+$/, "");
  const params = new URLSearchParams(location.search);
  const authorizePath = "/auth/oauth/authorize";
  const fields = ["client_id", "redirect_uri", "response_type", "state"];
  const isAuthorizeRedirect = (redirect) => !!redirect && redirect.startsWith(`${authorizePath}?`) && fields.every((key) => !!new URLSearchParams(redirect.slice(authorizePath.length)).get(key));
  if (path === authorizePath) return fields.every((key) => !!params.get(key));
  if (!["/auth", "/auth/verify", "/auth/verify_email", "/auth/reset-password"].includes(path)) {
    return false;
  }
  if (selectLoginIntent(params, validateRedirect)) return true;
  try {
    if (path !== "/auth") {
      const emailQuery = storage.getItem("global_cn_oauth_email_query");
      return !!emailQuery && !!selectLoginIntent(new URLSearchParams(emailQuery), validateRedirect);
    }
    const savedAt = Number(storage.getItem("sso_authorize_saved_at"));
    const age = Date.now() - savedAt;
    const savedIntent = isAuthorizeRedirect(storage.getItem("oauth_authorize_redirect")) || !!validateRedirect(storage.getItem("sso_redirect")) || savedAt > 0 && age >= 0 && age < 30 * 60 * 1e3 && fields.every((key) => !!storage.getItem(key));
    const mode = storage.getItem("web_session_pending_mode");
    return savedIntent && (!!new URLSearchParams(location.hash.slice(1)).get("token") || !!storage.getItem("oauth_provider") && (mode === "token_v2" || mode === "cookie_v2"));
  } catch {
    return false;
  }
})(location, storage, value => (function validateSsoRedirect(sso_redirect, testHost) {
  if (!sso_redirect) return null;
  try {
    const url = new URL(decodeURIComponent(sso_redirect));
    if (url.protocol === "vscode:" && url.hostname === "aminer.codegeex") {
      return url.toString();
    }
    if (url.protocol === "vscode-insiders:" && url.hostname === "aminer.codegeex") {
      return url.toString();
    }
    if (url.protocol === "zcode:") {
      return url.toString();
    }
    if (url.protocol !== "https:") return null;
    if (url.port) return null;
    const hostname = url.hostname.toLowerCase();
    const isIPv4 = /^(?:\d{1,3}\.){3}\d{1,3}$/.test(hostname);
    const isIPv6 = hostname.includes(":");
    if (isIPv4 || isIPv6) return null;
    const allowedHosts = /* @__PURE__ */ new Set([
      "zread.ai",
      "test.cgx.dev",
      "z.ai",
      ...testHost ? [testHost] : []
    ]);
    if (!allowedHosts.has(hostname)) return null;
    return url.toString();
  } catch {
    return null;
  }
})(value, null), (function selectGlobalCnOAuthLoginIntent(params, validateRedirect) {
  const fields = ["client_id", "redirect_uri", "response_type", "state"];
  if (fields.every((key) => !!params.get(key))) {
    return new URLSearchParams(fields.map((key) => [key, params.get(key)]));
  }
  const sso = params.get("sso_redirect");
  if (sso && validateRedirect(sso)) return new URLSearchParams({ sso_redirect: sso });
  const redirect = params.get("redirect");
  const prefix = "/auth/oauth/authorize?";
  if (redirect?.startsWith(prefix)) {
    const nested = new URLSearchParams(redirect.slice(prefix.length));
    if (fields.every((key) => !!nested.get(key))) return new URLSearchParams({ redirect });
  }
  return null;
})))(location, sessionStorage);
				var freshOAuth =
					(path === '/auth' && (pendingTokenV2OAuth || pendingCookieV2OAuth)) ||
					(path === '/auth/oauth/authorize' &&
						!!oauthExit && sessionStorage.getItem('global_cn_oauth_login_version') === oauthExit);
				var oauthExitBlocked = function () {
					return blockedRoute || readOAuthExit() !== oauthExit || (!!oauthExit && !freshOAuth);
				};
				var cookieV2 = activeCookieV2 || pendingCookieV2OAuth;
				var base = window.WEBUI_BASE_URL || '';
				// 文档 §3.1：同源用 same-origin，跨 origin 部署（pnpm run dev 直连 8080）必须 include，
				// 否则会话 Cookie 根本发不出去。
				var crossOrigin = false;
				try {
					crossOrigin = !!base && new URL(base, location.href).origin !== location.origin;
				} catch (e) {}
				var lang = localStorage.locale ?? (navigator.language.includes('zh') ? 'zh-CN' : 'en-US');
				var config = {
					credentials: cookieV2 && !crossOrigin ? 'same-origin' : 'include',
					headers: Object.assign(
						{
							Accept: 'application/json',
							'Content-Type': 'application/json'
						},
						!cookieV2 && token ? { Authorization: 'Bearer ' + token } : {},
						{ 'Accept-Language': lang }
					)
				};
				// 抛出物带上 HTTP 状态和 Retry-After：cookie_v2 的会话恢复要据此区分可重试
				// （429/503/网络错误）并退避；非 JSON 的错误体也要兜住，不然 reject 的是 SyntaxError。
				var throwIfNotOk = function (res) {
					if (!res.ok) {
						var meta = { status: res.status };
						var retryAfter = Number(res.headers.get('Retry-After'));
						if (retryAfter > 0) meta.retry_after_seconds = retryAfter;
						return res.json().then(
							function (e) {
								if (e && typeof e === 'object' && !Array.isArray(e)) throw Object.assign(meta, e);
								throw Object.assign(meta, { detail: e });
							},
							function () {
								throw meta;
							}
						);
					}
					return res.json();
				};
				// token_v2（docs/features/account-login.md「续期」）：access 约 1 小时过期，新不新鲜只以服务端为准。
				// token_v2 会话每次启动都先续期（仍新鲜时服务端原样交还，不重新签发），config、会话、模型、设置都排在续期后面、
				// 带续期后的 token 发出。此前 config 一开始就带着本地旧 access 并行发出，access 一过期就 401，拿不到配置直接进 /error；
				// 上一版又按本地估算的剩余时间跳过续期，过期 access 被网关降级成游客。
				// 游客与旧 token：config 照旧立即发——旧 token 的无感升级要先看 config 里后端是否支持 token_v2。
				// 403 USER_BLOCKED 保留凭据并让 RootLayout 展示封禁页；网络错误、5xx、429 保留原 token 照常预取；
				// 其余失败：token_v2 会话确已失效，清本地凭据按未登录继续；升级被拒（游客 token、旧 token 已停用，409）保留原 token。
				var tokenV2 = localStorage.getItem('web_session_mode') === 'token_v2';
				// 上一版在这里记 access 剩余时间（web_session_access_deadline），改为以服务端 expires_in 为准后不再使用
				localStorage.removeItem('web_session_access_deadline');
				var bearer = function () {
					var current = localStorage.getItem('token');
					config.headers = Object.assign({}, config.headers);
					if (!cookieV2 && current) config.headers.Authorization = 'Bearer ' + current;
					else delete config.headers.Authorization;
					return current;
				};
				var refresh = function () {
					if (oauthExitBlocked()) return Promise.resolve();
					return fetch(base + '/api/v1/auths/refresh', {
						method: 'POST',
						credentials: 'include',
						headers: Object.assign({ 'X-WebUI-CSRF': '1' }, config.headers),
						body: '{}'
					}).then(
						async function (res) {
							if (oauthExitBlocked()) return;
							// 封禁不代表凭据失效；用同一错误拒绝预取，避免拿旧 token 继续请求或变成游客。
							if (res.status === 403) {
								var error = await res.json().catch(function () {
									return null;
								});
								if (oauthExitBlocked()) return;
								if (
									error &&
									(error.code === 'USER_BLOCKED' || (error.detail && error.detail.code === 'USER_BLOCKED'))
								) {
									throw error;
								}
							}
							// 只有已是 token_v2 会话的续期失败才清本地凭据；升级被拒（如游客 token）时原 token 仍然有效。
							// 网络错误、5xx、429 是暂时故障，不清；与 tokenSession.ts 的分类一致。
							if (tokenV2 && !res.ok && res.status < 500 && res.status !== 429) {
								localStorage.removeItem('token');
								localStorage.removeItem('web_session_mode');
								return;
							}
							// 升级被拒（游客 token、已停用的旧 token）：记下时间，一段时间内的页面加载不再重复尝试。
							// 不能按 token 值记：游客 token 每次查询会话都会换新，按值比较永远对不上。
							if (res.status === 409) {
								localStorage.setItem('web_session_upgrade_declined', String(Date.now()));
								return;
							}
							if (!res.ok) return;
							return res.json().then(function (body) {
								if (oauthExitBlocked()) return;
								var data = (body && body.data) || {};
								if (!data.token) return;
								localStorage.setItem('token', data.token);
								localStorage.setItem('web_session_mode', 'token_v2');
								// 服务端给的剩余秒数（按网关时钟算），RootLayout 据此排到期前续期；旧网关没有时为 null
								window.TOKEN_SESSION_EXPIRY = {
									token: data.token,
									expiresIn: typeof data.expires_in === 'number' && data.expires_in >= 0 ? data.expires_in : null,
									receivedAt: Date.now()
								};
							});
						},
						function () {}
					);
				};
				var fetchConfig = function () {
					var request = config;
					if (oauthExitBlocked()) {
						var headers = Object.assign({}, config.headers);
						delete headers.Authorization;
						request = { credentials: 'omit', headers: headers };
					}
					return fetch(base + '/api/config', request).then(throwIfNotOk);
				};
				// 第三方登录刚回跳：续期 Cookie 已由回调写好，本地还没有 access（或只有游客 token），先取回来。
				var refreshFirst = !oauthExitBlocked() && !cookieV2 && (pendingTokenV2OAuth || (tokenV2 && !!token));
				var conf = refreshFirst ? null : fetchConfig();
				var ready = refreshFirst
					? refresh()
					: oauthExitBlocked() || cookieV2 || !token
					? Promise.resolve()
					: conf.then(
							function (c) {
								var ws = c && c.web_session;
								// 被拒后 24 小时内不再尝试；登录成功会清掉这个标记（见 activateTokenV2Session）
								var declinedAt = Number(localStorage.getItem('web_session_upgrade_declined')) || 0;
								var declined = Date.now() - declinedAt < 86400000;
								if (ws && ws.token_v2_issue_enabled === true && !declined) return refresh();
							},
							function () {}
						);
				var authed = ready.then(bearer);
				if (!conf) conf = authed.then(fetchConfig);
				var session = authed.then(function () {
					if (oauthExitBlocked()) return null;
					return fetch(
						base + '/api/v1/auths/' + (cookieV2 ? '?session_mode=cookie_v2' : ''),
						config
					).then(throwIfNotOk);
				});
				var models = authed.then(function (current) {
					if (oauthExitBlocked()) return;
					return current || cookieV2
						? fetch(base + '/api/models', config)
						: session.then(function () {
								if (!oauthExitBlocked()) return fetch(base + '/api/models', config);
							});
				});
				var settings = authed.then(function (current) {
					if (oauthExitBlocked()) return false;
					return (
						(current || cookieV2) &&
						fetch(base + '/api/v1/users/user/settings', config).then(throwIfNotOk)
					);
				});
				// RootLayout 等启动续期落定才开始到期前续期，避免两边同时续期
				window.TOKEN_SESSION_READY = ready;
				window.GLOBAL_FETCHES = {
					session: session,
					config: conf,
					models: models,
					settings: settings,
					oauthExitBlocked: oauthExitBlocked
				};
				// 预取可能早于 RootLayout 消费就 reject（如 session 401），先挂 no-op catch
				// 防 unhandledrejection；消费方仍从原 promise 拿到 rejection。
				session.catch(function () {});
				conf.catch(function () {});
				if (models) models.catch(function () {});
				if (settings) settings.catch(function () {});
			})();