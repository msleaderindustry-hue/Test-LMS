// 22_sql_trainer.js — SQL LAB Hyper-FX v11 для Ultimate LMS (стили изолированы, синхронизация с темой LMS и Firestore)
(function () {
  'use strict';
  if (window.SqlTrainerLMS) return;
  if (typeof React === 'undefined') { console.error('SQL LAB: React не найден'); return; }

const STORE_KEY = 'lms_sql_studio_v2';
const AI_PROXY_URL = 'https://gemini-proxy-lms.msleaderindustry.workers.dev';
const REDUCE = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

function esc(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
/* Разрешает только безопасные теги <code>, <b>, <i>, <br> — защита от XSS из ответов ИИ */
function safeHtml(s) {
  return esc(s).replace(/&lt;(\/?)(code|b|i|br|pre)\s*&gt;/gi, '<$1$2>');
}
function lev(a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}

/* ---- Изоляция стилей: все правила получают префикс .sqllab-root, чтобы не ломать стили LMS ---- */
function scopeSel(s, scope) {
  s = s.trim();
  if (!s) return s;
  if (s === ':root') return scope;
  if (s.indexOf(':root') === 0) return scope + s.slice(5);
  return scope + ' ' + s;
}
function scopeCss(css, scope) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, '');
  let i = 0, out = '';
  while (i < css.length) {
    const open = css.indexOf('{', i);
    if (open < 0) break;
    const head = css.slice(i, open).trim();
    let depth = 1, j = open + 1;
    while (j < css.length && depth) { const c = css[j]; if (c === '{') depth++; else if (c === '}') depth--; j++; }
    const body = css.slice(open + 1, j - 1);
    if (/^@(media|supports)/i.test(head)) out += head + '{' + scopeCss(body, scope) + '}';
    else if (head.charAt(0) === '@') out += head + '{' + body + '}';
    else out += head.split(',').map(x => scopeSel(x, scope)).join(',') + '{' + body + '}';
    i = j;
  }
  return out;
}

const SQL_LAB_CSS = String.raw`
:root{--bg:#060b16;--shell-bg:rgba(11,18,34,.82);--surface:#0f192e;--surface-2:#091122;--surface-hover:#152340;
--border:rgba(148,163,184,.14);--border-2:rgba(56,189,248,.24);--text:#f0f6ff;--muted:#8fa6c9;--faint:#586e91;
--accent:#0ea5e9;--accent-deep:#2563eb;--accent-2:#38bdf8;--accent-soft:rgba(14,165,233,.16);--accent-ring:rgba(56,189,248,.48);
--green:#10b981;--green-bright:#34d399;--green-soft:rgba(16,185,129,.14);--amber-bright:#fbbf24;--amber-soft:rgba(245,158,11,.15);
--red:#ef4444;--red-soft:rgba(239,68,68,.15);--cyan-bright:#60a5fa;--cyan-soft:rgba(59,130,246,.16);
--shadow:0 24px 60px rgba(0,0,0,.48);--card-shadow:0 8px 26px rgba(0,0,0,.26);--ease:cubic-bezier(.22,1,.36,1);color-scheme:dark}
:root[data-theme="light"]{--bg:#eef4fb;--shell-bg:rgba(255,255,255,.9);--surface:#fff;--surface-2:#f3f7fd;--surface-hover:#e8f1fb;
--border:rgba(15,23,42,.09);--border-2:rgba(14,165,233,.22);--text:#0c172a;--muted:#475c7a;--faint:#8da0ba;
--accent:#0284c7;--accent-deep:#1d4ed8;--accent-2:#0284c7;--accent-soft:rgba(2,132,199,.1);--accent-ring:rgba(2,132,199,.36);
--green:#059669;--green-bright:#059669;--green-soft:rgba(5,150,105,.1);--amber-bright:#b45309;--amber-soft:rgba(217,119,6,.11);
--red:#dc2626;--red-soft:rgba(220,38,38,.1);--cyan-bright:#2563eb;--cyan-soft:rgba(37,99,235,.1);
--shadow:0 16px 40px rgba(12,23,42,.08);--card-shadow:0 4px 16px rgba(12,23,42,.05);color-scheme:light}
:root{color:var(--text);font-family:'Montserrat',system-ui,-apple-system,sans-serif;-webkit-font-smoothing:antialiased;width:100%;position:relative}
*,*::before,*::after{box-sizing:border-box}
button,input,textarea,select{font-family:inherit;-webkit-tap-highlight-color:transparent}
button{appearance:none;-webkit-appearance:none;margin:0;padding:0;height:auto;min-height:0;min-width:0;max-width:none;background:none;border:0;box-shadow:none;letter-spacing:normal;text-transform:none;line-height:normal;cursor:pointer;touch-action:manipulation}
button:focus-visible,textarea:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
svg{display:block;flex-shrink:0}
::-webkit-scrollbar{width:6px;height:6px}::-webkit-scrollbar-thumb{background:var(--border-2);border-radius:99px}::-webkit-scrollbar-track{background:transparent}

@keyframes slFade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes slFadeIn{from{opacity:0}to{opacity:1}}
@keyframes slView{from{opacity:0;transform:translateY(14px);filter:blur(5px)}to{opacity:1;transform:none;filter:none}}
@keyframes slToast{0%{opacity:0;transform:translate(-50%,8px) scale(.9)}12%{opacity:1;transform:translate(-50%,0) scale(1.03)}85%{opacity:1;transform:translate(-50%,-14px)}100%{opacity:0;transform:translate(-50%,-26px)}}
@keyframes slBeam{0%,100%{background-position:0 50%}50%{background-position:100% 50%}}
@keyframes slPing{0%{transform:scale(1);opacity:.75}75%,100%{transform:scale(2.5);opacity:0}}
@keyframes slDash{to{stroke-dashoffset:-28}}
@keyframes slRow{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}
@keyframes slScan{0%{background-position:-200% 0}100%{background-position:200% 0}}
@keyframes slPipe{0%{transform:translateX(-100%)}100%{transform:translateX(220%)}}
@keyframes slGlow{0%,100%{box-shadow:0 0 0 0 rgba(14,165,233,.28),0 6px 20px rgba(14,165,233,.3)}50%{box-shadow:0 0 0 6px rgba(14,165,233,0),0 10px 28px rgba(14,165,233,.48)}}
@keyframes slSheen{0%{transform:translateX(-120%) skewX(-18deg)}100%{transform:translateX(260%) skewX(-18deg)}}
@keyframes slChip{0%{opacity:0;transform:scale(.72) translateY(6px)}65%{opacity:1;transform:scale(1.06)}100%{opacity:1;transform:none}}
@keyframes slTick{0%{opacity:0;transform:translateY(5px)}12%,88%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-5px)}}
@keyframes slFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
@keyframes slSilk{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(-18px,6px,0)}}
@keyframes slHalo{0%,100%{transform:scale(1);opacity:.72}50%{transform:scale(1.06);opacity:1}}
@keyframes slFlow{0%{background-position:0 50%}100%{background-position:220% 50%}}
@keyframes slGrow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes slBump{0%{transform:scale(1)}40%{transform:scale(1.18)}100%{transform:scale(1)}}
@keyframes slShake{0%,100%{transform:translateX(0)}18%{transform:translateX(-9px)}36%{transform:translateX(8px)}54%{transform:translateX(-6px)}72%{transform:translateX(4px)}}
@keyframes slPopOk{0%{transform:scale(.94);box-shadow:0 0 0 0 rgba(52,211,153,.55)}45%{transform:scale(1.025)}100%{transform:scale(1);box-shadow:0 0 0 22px rgba(52,211,153,0)}}
@keyframes slRipple{to{transform:scale(1);opacity:0}}
@keyframes slConf{0%{transform:translate3d(0,-10px,0) rotate(0);opacity:1}100%{transform:translate3d(var(--dx),105vh,0) rotate(var(--rot));opacity:.9}}
@keyframes slMsgL{from{opacity:0;transform:translateX(-16px)}to{opacity:1;transform:none}}
@keyframes slMsgR{from{opacity:0;transform:translateX(16px)}to{opacity:1;transform:none}}
@keyframes slDots{0%,80%,100%{transform:translateY(0);opacity:.4}40%{transform:translateY(-5px);opacity:1}}

.lms-shell{max-width:1240px;margin:0 auto;background:var(--shell-bg);backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px);border:1px solid var(--border);border-radius:26px;padding:22px;box-shadow:var(--shadow);display:flex;flex-direction:column;gap:16px;position:relative}
.lms-shell::after{content:"";position:absolute;top:0;left:48px;right:48px;height:1px;background:linear-gradient(90deg,transparent,rgba(14,165,233,.55),rgba(16,185,129,.45),transparent);pointer-events:none}
.lms-header-unified{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:16px;padding-bottom:16px;border-bottom:1px solid var(--border)}
.lab-brand{display:inline-flex;align-items:center;gap:11px;flex-shrink:0}
.lab-prism{width:38px;height:38px;border-radius:12px;background:linear-gradient(145deg,rgba(14,165,233,.22),rgba(37,99,235,.26));border:1px solid rgba(56,189,248,.4);display:grid;place-items:center;box-shadow:0 6px 18px rgba(14,165,233,.22);transition:transform .35s var(--ease)}
.lab-brand:hover .lab-prism{transform:translateY(-2px) scale(1.06)}
.lab-brand-txt{display:flex;flex-direction:column;gap:1px}
.lab-wordmark{font-size:15px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;line-height:1.1}
.lab-wordmark b{background:linear-gradient(90deg,#38bdf8,#60a5fa);-webkit-background-clip:text;background-clip:text;color:transparent}
.lab-mini-sub{font-size:10.5px;font-weight:600;color:var(--muted)}
.top-right{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.stat-pill{height:36px;padding:0 13px;border-radius:999px;font-size:12px;font-weight:700;display:inline-flex;align-items:center;gap:6px;border:1px solid var(--border);background:var(--surface-2);font-variant-numeric:tabular-nums;position:relative;overflow:hidden}
.stat-pill.done{color:var(--green-bright);background:var(--green-soft);border-color:rgba(16,185,129,.28)}
.stat-pill.xp{color:var(--amber-bright);background:var(--amber-soft);border-color:rgba(245,158,11,.28)}
.stat-pill.streak{color:var(--accent-2);background:var(--accent-soft);border-color:rgba(14,165,233,.3)}
.stat-pill.bump{animation:slBump .55s var(--ease)}
.main-nav{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:4px;padding:4px;background:var(--surface-2);border:1px solid var(--border);border-radius:15px;position:relative}
.nav-tab{height:36px;border:1px solid transparent;background:transparent;color:var(--muted);border-radius:11px;font-size:12px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:0 8px;transition:all .2s var(--ease);white-space:nowrap;position:relative;overflow:hidden;z-index:1}
.nav-tab:hover{color:var(--text);background:rgba(148,163,184,.07)}
.nav-tab.active{background:rgba(14,165,233,.18);border-color:rgba(56,189,248,.48);color:#e0f2fe;box-shadow:0 0 18px rgba(14,165,233,.2)}
:root[data-theme="light"] .nav-tab.active{background:rgba(2,132,199,.12);border-color:rgba(2,132,199,.32);color:#0369a1}
.nav-tab .live{width:7px;height:7px;border-radius:50%;background:var(--green-bright);box-shadow:0 0 8px var(--green-bright)}
.nav-ind{position:absolute;bottom:2px;height:3px;border-radius:3px;z-index:2;pointer-events:none;background:linear-gradient(90deg,#0ea5e9,#38bdf8,#6366f1);box-shadow:0 0 12px rgba(14,165,233,.8);transition:left .5s var(--ease),width .5s var(--ease)}
.page{display:flex;flex-direction:column;gap:16px;animation:slFade .28s var(--ease)}
.page.view-in>*{animation:slView .5s var(--ease) both}

.btn{height:40px;border:1px solid var(--border-2);background:var(--surface-2);color:var(--text);padding:0 16px;border-radius:13px;font-size:13px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap;transition:all .18s var(--ease);position:relative;overflow:hidden}
.btn:hover:not(:disabled){background:var(--surface-hover);border-color:var(--accent-ring);transform:translateY(-2px)}
.btn:active:not(:disabled){transform:scale(.96)}
.btn:disabled{opacity:.42;cursor:not-allowed}
.btn.sm{height:35px;padding:0 12px;font-size:12px;border-radius:11px;gap:6px}
.btn.primary,.btn.primary:hover:not(:disabled){background:linear-gradient(135deg,#0ea5e9,#2563eb);color:#fff;border-color:rgba(125,211,252,.4);box-shadow:0 6px 20px rgba(14,165,233,.3)}
.btn.primary:hover:not(:disabled){filter:brightness(1.08);box-shadow:0 8px 26px rgba(14,165,233,.44)}
.btn.good,.btn.good:hover:not(:disabled){background:linear-gradient(135deg,#10b981,#059669);color:#fff;border-color:transparent;box-shadow:0 6px 18px rgba(16,185,129,.28)}
.btn.soft{background:var(--accent-soft);border-color:rgba(14,165,233,.32);color:var(--accent-2)}
:root[data-theme="light"] .btn.soft{color:#0369a1}
.btn.soft:hover:not(:disabled){background:rgba(14,165,233,.24)}
.btn.warn{background:var(--amber-soft);border-color:rgba(245,158,11,.32);color:var(--amber-bright)}
.btn.glow{animation:slGlow 3.4s ease-in-out infinite}
.btn.glow:hover{animation:none}
.btn.primary::after,.btn.good::after{content:"";position:absolute;top:0;left:0;width:40%;height:100%;pointer-events:none;background:linear-gradient(100deg,transparent,rgba(255,255,255,.28),transparent);transform:translateX(-120%) skewX(-18deg)}
.btn.primary:hover::after,.btn.good:hover::after{animation:slSheen .9s var(--ease)}
.fx-ripple{position:absolute;border-radius:50%;pointer-events:none;background:rgba(255,255,255,.35);transform:scale(0);animation:slRipple .65s var(--ease) forwards}
.btn.soft .fx-ripple,.btn:not(.primary):not(.good) .fx-ripple,.nav-tab .fx-ripple,.kw-btn .fx-ripple,.seg-tab .fx-ripple{background:rgba(14,165,233,.28)}

.badge{height:24px;padding:0 10px;border-radius:999px;font-size:10.5px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;display:inline-flex;align-items:center;justify-content:center;gap:4px;white-space:nowrap}
.badge.easy{background:var(--green-soft);color:var(--green-bright);border:1px solid rgba(16,185,129,.22)}
.badge.mid,.badge.med{background:var(--amber-soft);color:var(--amber-bright);border:1px solid rgba(245,158,11,.22)}
.badge.hard{background:var(--accent-soft);color:var(--accent-2);border:1px solid rgba(14,165,233,.28)}
.badge.cyan{background:var(--cyan-soft);color:var(--cyan-bright);border:1px solid rgba(99,102,241,.25)}
.card{background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:20px;box-shadow:var(--card-shadow);position:relative;overflow:hidden}
.card.top-bar::before,.mod-card::before,.er-svg-card::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#0ea5e9,#38bdf8,#3b82f6,#0ea5e9);background-size:240% 100%;animation:slBeam 6s ease infinite;z-index:2}
.card-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px}
.card-title{display:inline-flex;align-items:center;gap:9px;font-size:15px;font-weight:800;letter-spacing:-.01em}
.card-title svg{color:var(--accent-2)}
.card-sub{font-size:12px;color:var(--muted);line-height:1.45}
.card>*:not(.card-bg-art),.mod-card>*:not(.card-bg-art),.er-svg-card>*:not(.card-bg-art),.exam-mode-card>*:not(.card-bg-art){position:relative;z-index:1}
.card-bg-art{position:absolute;inset:0;pointer-events:none;z-index:0;overflow:hidden;opacity:.9}
:root[data-theme="light"] .card-bg-art{opacity:.55}
.card-bg-art svg{width:100%;height:100%}
.silk-a{animation:slSilk 12s ease-in-out infinite}.silk-b{animation:slSilk 15s ease-in-out infinite reverse}.halo-g{transform-origin:88% 20%;animation:slHalo 9s ease-in-out infinite}

.sql-hero{position:relative;display:grid;grid-template-columns:minmax(0,1.04fr) minmax(0,.96fr);align-items:center;gap:22px;padding:28px 30px;border-radius:22px;background:linear-gradient(135deg,rgba(12,21,40,.96),rgba(14,25,46,.88) 55%,rgba(16,32,60,.94));border:1px solid var(--border);box-shadow:var(--card-shadow);overflow:hidden}
:root[data-theme="light"] .sql-hero{background:linear-gradient(135deg,#fff,#f1f7fe 60%,#e7f1fd)}
.sql-hero-left{position:relative;z-index:2;display:flex;flex-direction:column;gap:14px}
.sql-hero-kicker{display:inline-flex;align-items:center;gap:9px;font-size:11.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.sql-hero-kicker i{width:7px;height:7px;border-radius:50%;background:#38bdf8;box-shadow:0 0 10px rgba(56,189,248,.9)}
.sql-hero-title{margin:0;font-size:clamp(30px,4.1vw,46px);font-weight:800;line-height:1.08;letter-spacing:-.03em}
.sql-hero-title span{display:block;background:linear-gradient(95deg,#38bdf8,#60a5fa 45%,#818cf8,#38bdf8);background-size:220% auto;-webkit-background-clip:text;background-clip:text;color:transparent;animation:slFlow 6s linear infinite}
.sql-hero-sub{margin:0;font-size:14.5px;line-height:1.55;color:var(--muted);max-width:440px}
.hero-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.sql-hero .hero-actions .btn{height:38px;padding:0 13px;font-size:12.5px}
.graph-stage{position:relative;z-index:2;height:252px;padding-bottom:42px;border-radius:18px;background:rgba(7,13,26,.65);border:1px solid rgba(56,189,248,.2);overflow:hidden;display:flex;align-items:center;justify-content:center}
:root[data-theme="light"] .graph-stage{background:rgba(241,247,254,.85);border-color:rgba(2,132,199,.18)}
.graph-stage svg{width:100%;height:100%}
.gs-node{fill:var(--surface);stroke:rgba(56,189,248,.34);stroke-width:1.3}
.gs-node-core{fill:rgba(14,165,233,.16);stroke:rgba(56,189,248,.65);stroke-width:1.6}
.gs-title{fill:var(--text);font-family:'JetBrains Mono',monospace;font-size:11.5px;font-weight:700}
.gs-sub{fill:var(--muted);font-size:9.5px;font-weight:600}
.gs-line{fill:none;stroke:url(#slGsGrad);stroke-width:2;opacity:.85}
.gs-pulse{filter:drop-shadow(0 0 6px #38bdf8)}
.graph-ticker{position:absolute;left:14px;right:14px;bottom:10px;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 11px;border-radius:10px;background:rgba(10,18,34,.82);border:1px solid rgba(56,189,248,.22);font-family:'JetBrains Mono',monospace;font-size:10.5px;color:#bae6fd}
:root[data-theme="light"] .graph-ticker{background:rgba(255,255,255,.88);color:#0369a1}
.graph-ticker-txt{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;animation:slTick 3.4s ease-in-out infinite}
.graph-ticker-live{display:inline-flex;align-items:center;gap:5px;flex-shrink:0;font-family:'Montserrat',sans-serif;font-size:9.5px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:#34d399}
.graph-ticker-live i{width:6px;height:6px;border-radius:50%;background:#34d399;box-shadow:0 0 8px #34d399;animation:slPing 2s ease-out infinite}

.intro-banner{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;padding:16px 20px;border-radius:18px;background:linear-gradient(135deg,rgba(14,165,233,.14),rgba(16,185,129,.1));border:1px solid rgba(56,189,248,.34)}
.intro-banner-left{display:flex;align-items:center;gap:14px;min-width:0;flex:1}
.intro-ic{width:46px;height:46px;border-radius:14px;flex-shrink:0;background:linear-gradient(135deg,#0ea5e9,#2563eb);color:#fff;display:grid;place-items:center;box-shadow:0 8px 22px rgba(14,165,233,.32)}
.kpi-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
.kpi-card{background:var(--surface);border:1px solid var(--border);border-radius:18px;padding:16px 18px;display:flex;align-items:center;gap:14px;box-shadow:var(--card-shadow);transition:border-color .2s,transform .2s var(--ease),box-shadow .25s;position:relative}
.kpi-card:hover{border-color:var(--border-2);transform:translateY(-3px)}
.kpi-ic{width:44px;height:44px;border-radius:13px;display:grid;place-items:center;flex-shrink:0;transition:transform .3s var(--ease)}
.kpi-card:hover .kpi-ic{transform:scale(1.1) rotate(-4deg)}
.kpi-ic.violet{background:rgba(14,165,233,.15);color:#38bdf8}.kpi-ic.emerald{background:rgba(16,185,129,.16);color:#34d399}
.kpi-ic.amber{background:rgba(245,158,11,.16);color:#fbbf24}.kpi-ic.indigo{background:rgba(99,102,241,.16);color:#818cf8}
:root[data-theme="light"] .kpi-ic.violet{color:#2563eb}:root[data-theme="light"] .kpi-ic.emerald{color:#059669}
:root[data-theme="light"] .kpi-ic.amber{color:#d97706}:root[data-theme="light"] .kpi-ic.indigo{color:#4f46e5}
.kpi-meta{min-width:0;display:flex;flex-direction:column;gap:3px}
.kpi-label{font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.kpi-val{font-size:23px;font-weight:800;line-height:1.15;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.course-toolbar{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;padding:14px 18px;border-radius:18px;background:var(--surface);border:1px solid var(--border)}
.rank-track{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 12px;border-radius:14px;background:var(--surface-2);border:1px solid var(--border);flex-wrap:wrap;flex:1;min-width:280px}
.rank-info{display:flex;align-items:center;gap:10px;min-width:138px}
.rank-badge-ic{width:34px;height:34px;border-radius:10px;background:linear-gradient(135deg,rgba(14,165,233,.22),rgba(16,185,129,.2));border:1px solid rgba(14,165,233,.35);color:var(--accent-2);display:grid;place-items:center;flex-shrink:0}
.rank-steps{flex:1;min-width:240px;display:grid;grid-template-columns:repeat(4,1fr);position:relative;gap:6px;align-items:center}
.rank-line-bg{position:absolute;left:12%;right:12%;top:11px;height:2px;background:var(--border);border-radius:99px}
.rank-line-fill{position:absolute;left:12%;top:11px;height:2px;background:linear-gradient(90deg,#0ea5e9,#38bdf8,#6366f1);box-shadow:0 0 10px rgba(14,165,233,.55);border-radius:99px;transform-origin:left;animation:slGrow 1.2s var(--ease) .25s both;z-index:1}
.rank-node{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:5px;text-align:center}
.rank-dot{width:22px;height:22px;border-radius:50%;background:var(--surface);border:2px solid var(--border-2);display:grid;place-items:center;font-size:10px;font-weight:800;color:var(--muted);transition:all .3s var(--ease)}
.rank-node.reached .rank-dot{background:linear-gradient(135deg,#0ea5e9,#10b981);border-color:transparent;color:#fff;box-shadow:0 0 12px rgba(14,165,233,.45)}
.rank-node span{font-size:10.5px;font-weight:700;color:var(--muted)}.rank-node.reached span{color:var(--text)}
.filter-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.filter-pill{height:34px;padding:0 14px;border-radius:999px;border:1px solid var(--border);background:var(--surface-2);color:var(--muted);font-size:12px;font-weight:700;display:inline-flex;align-items:center;gap:6px;transition:all .18s var(--ease)}
.filter-pill:hover{color:var(--text);border-color:var(--border-2)}
.filter-pill.active,.filter-pill.active:hover{background:linear-gradient(135deg,#0ea5e9,#2563eb);border-color:transparent;color:#fff;box-shadow:0 4px 14px rgba(14,165,233,.28)}

.modules-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;align-items:stretch}
.mod-card{background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:20px;display:flex;flex-direction:column;gap:14px;position:relative;overflow:hidden;box-shadow:var(--card-shadow)}
.ai-mod-span{grid-column:1/-1}
.mod-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
.mod-head h3{margin:0;font-size:15.5px;font-weight:800}
.mod-head small{display:block;margin-top:4px;font-size:12px;color:var(--muted);line-height:1.45}
.mod-bar{height:6px;border-radius:99px;background:var(--surface-2);border:1px solid var(--border);overflow:hidden}
.mod-bar i{display:block;height:100%;background:linear-gradient(90deg,#0ea5e9,#38bdf8,#6366f1);border-radius:99px;transition:width .5s var(--ease)}
.lesson-grid{display:flex;flex-direction:column;gap:8px;position:relative;padding-left:22px}
.lesson-grid.no-line{padding-left:0}
.lesson-grid::before{content:"";position:absolute;left:10px;top:20px;bottom:20px;width:2px;background:linear-gradient(180deg,#0ea5e9,#38bdf8 50%,#10b981);opacity:.42;border-radius:99px;pointer-events:none}
.lesson-grid.no-line::before,.lesson-grid.no-line .lesson-btn::before{display:none}
.lesson-btn{width:100%;height:auto;flex-shrink:0;text-align:left;display:grid;grid-template-columns:32px minmax(0,1fr) 82px;align-items:center;gap:12px;padding:11px 13px;border-radius:14px;border:1px solid var(--border);background:var(--surface-2);color:var(--text);transition:transform .25s var(--ease),border-color .2s,background .2s;position:relative;overflow:hidden}
.lesson-btn::before{content:"";position:absolute;left:-12px;top:50%;width:12px;height:2px;background:linear-gradient(90deg,rgba(14,165,233,.55),var(--border-2));transform:translateY(-50%)}
.lesson-btn.solved::before{background:linear-gradient(90deg,#10b981,rgba(16,185,129,.75))}
.lesson-btn::after{content:"";position:absolute;top:0;left:0;width:36%;height:100%;pointer-events:none;background:linear-gradient(100deg,transparent,rgba(56,189,248,.12),transparent);transform:translateX(-120%) skewX(-20deg)}
.lesson-btn:hover{border-color:var(--accent-ring);background:var(--surface-hover);transform:translateX(5px)}
.lesson-btn:hover::after{animation:slSheen .85s var(--ease)}
.lesson-btn.solved{border-color:rgba(16,185,129,.3)}
.lesson-num{width:32px;height:32px;border-radius:10px;background:var(--surface);border:1px solid var(--border);display:grid;place-items:center;font-size:12px;font-weight:800;color:var(--muted);font-variant-numeric:tabular-nums;position:relative;z-index:2;transition:transform .2s var(--ease)}
.lesson-btn:hover .lesson-num{transform:scale(1.1) rotate(-4deg);border-color:var(--accent-ring);color:var(--accent-2)}
.lesson-btn.solved .lesson-num{background:var(--green-soft);border-color:rgba(16,185,129,.32);color:var(--green-bright);box-shadow:0 0 12px rgba(16,185,129,.3)}
.ai-quick-row .lesson-num{background:var(--accent-soft);border-color:rgba(56,189,248,.35);color:var(--accent-2)}
.l-info{min-width:0;display:flex;flex-direction:column;gap:2px}
.l-info strong{font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.l-info small{font-size:11px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lesson-btn .badge{width:82px}

.ws-top{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:12px 16px;background:var(--surface);border:1px solid var(--border);border-radius:16px}
.ws-crumb{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.ws-lesson-nav{display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:14px;background:var(--surface-2);border:1px solid var(--border)}
.ws-step-btn{height:32px;padding:0 11px;border-radius:10px;border:1px solid transparent;background:transparent;color:var(--text);font-size:12px;font-weight:700;display:inline-flex;align-items:center;gap:6px;transition:all .18s var(--ease);white-space:nowrap}
.ws-step-btn:hover:not(:disabled){background:var(--surface-hover);border-color:var(--border-2)}
.ws-step-btn:active:not(:disabled){transform:scale(.96)}
.ws-step-btn:disabled{opacity:.32;cursor:not-allowed}
.ws-step-btn.next:not(:disabled){background:linear-gradient(135deg,#0ea5e9,#2563eb);color:#fff;box-shadow:0 3px 12px rgba(14,165,233,.28)}
.ws-step-btn.next:hover:not(:disabled){filter:brightness(1.08);box-shadow:0 5px 16px rgba(14,165,233,.40)}
.ws-step-btn.done:not(:disabled){background:linear-gradient(135deg,#10b981,#059669);color:#fff;box-shadow:0 3px 12px rgba(16,185,129,.28)}
.ws-step-mid{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:0 12px;min-width:96px;border-left:1px solid var(--border);border-right:1px solid var(--border)}
.ws-step-mid b{font-size:12px;font-weight:800;color:var(--text);font-variant-numeric:tabular-nums;line-height:1}
.ws-step-mid b span{color:var(--muted);font-weight:600}
.ws-step-bar{width:70px;height:3px;border-radius:99px;background:var(--border);overflow:hidden}
.ws-step-bar i{display:block;height:100%;background:linear-gradient(90deg,#0ea5e9,#38bdf8,#34d399);border-radius:99px;transition:width .35s var(--ease)}
.ws-grid{display:grid;grid-template-columns:minmax(0,1.06fr) minmax(0,.94fr);gap:16px;align-items:start}
.ws-col{display:flex;flex-direction:column;gap:16px;min-width:0}
.theory-box{background:var(--surface-2);border:1px solid var(--border);border-radius:14px;padding:14px 16px}
.theory-box h4{margin:0 0 6px;font-size:11.5px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:var(--accent-2);display:flex;align-items:center;gap:6px}
.theory-box p{margin:0;font-size:13px;line-height:1.58}
.theory-example{margin-top:10px;padding:10px 12px;border-radius:11px;background:rgba(14,165,233,.08);border:1px solid rgba(14,165,233,.22);font-family:'JetBrains Mono',monospace;font-size:12px;line-height:1.55;overflow-x:auto}
.theory-example .cm{color:var(--muted);display:block;font-size:11px;margin-top:3px}
.task-goal{padding:14px 16px;border-radius:14px;background:rgba(16,185,129,.07);border:1px solid rgba(16,185,129,.25)}
.task-goal-label{display:inline-block;font-size:10.5px;font-weight:800;text-transform:uppercase;letter-spacing:.07em;color:var(--green-bright);margin-bottom:6px}
.task-goal-text{font-size:13.5px;line-height:1.6}
code{font-family:'JetBrains Mono',monospace}
.task-goal-text code,.help-panel code,.intro-term code,.ai-msg code{font-size:12px;padding:2px 6px;border-radius:6px;background:var(--surface-2);border:1px solid var(--border);color:var(--accent-2)}
.help-panel,.ai-panel{display:none;padding:12px 14px;border-radius:13px;font-size:12.5px;line-height:1.55}
.help-panel.open,.ai-panel.open{display:block;animation:slFade .2s var(--ease)}
.help-panel{background:var(--amber-soft);border:1px solid rgba(245,158,11,.28)}
.ai-panel{background:var(--accent-soft);border:1px solid rgba(14,165,233,.32)}
.seg-tabs{display:inline-flex;gap:4px;padding:4px;background:var(--surface-2);border:1px solid var(--border);border-radius:12px}
.seg-tab{height:30px;border:0;background:transparent;color:var(--muted);padding:0 12px;border-radius:9px;font-size:11.5px;font-weight:700;transition:all .18s var(--ease);white-space:nowrap;position:relative;overflow:hidden}
.seg-tab:hover{color:var(--text)}
.seg-tab.active,.seg-tab.active:hover{background:linear-gradient(135deg,#0ea5e9,#2563eb);color:#fff;box-shadow:0 3px 10px rgba(14,165,233,.3)}
.kw-bar{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}
.kw-btn{height:28px;padding:0 10px;border-radius:8px;border:1px solid var(--border);background:var(--surface-2);color:var(--accent-2);font-family:'JetBrains Mono',monospace;font-size:11px;font-weight:700;transition:all .15s;position:relative;overflow:hidden}
:root[data-theme="light"] .kw-btn{color:#1d4ed8}
.kw-btn:hover{border-color:var(--accent-ring);background:var(--accent-soft)}
.kw-btn.col{color:var(--green-bright);border-color:rgba(16,185,129,.22)}
.kw-btn.col:hover{background:var(--green-soft);border-color:rgba(16,185,129,.42)}

.code-frame{border-radius:14px;border:1px solid var(--border-2);background:var(--surface-2);overflow:hidden;transition:border-color .18s,box-shadow .35s var(--ease)}
.code-frame:focus-within{border-color:var(--accent);box-shadow:0 0 0 1px var(--accent-ring),0 0 32px rgba(14,165,233,.22)}
.code-editor-wrap{display:grid;grid-template-columns:36px minmax(0,1fr);position:relative;min-height:136px}
.code-gutter{padding:14px 6px;text-align:right;user-select:none;font-family:'JetBrains Mono',monospace;font-size:12px;line-height:1.65;color:var(--faint);border-right:1px solid var(--border);background:rgba(15,23,42,.25)}
:root[data-theme="light"] .code-gutter{background:rgba(241,245,249,.6)}
.code-layer{position:relative;min-height:136px;overflow:hidden}
.code-hl,.sql-textarea{margin:0;padding:14px 16px;font-family:'JetBrains Mono',monospace;font-size:13.5px;line-height:1.65;white-space:pre-wrap;overflow-wrap:break-word;word-break:normal;tab-size:2;letter-spacing:0}
.code-hl{position:absolute;inset:0;pointer-events:none;color:var(--text);overflow:hidden}
.sql-textarea{position:relative;z-index:2;display:block;width:100%;min-height:136px;resize:vertical;border:0;outline:0;background:transparent;color:transparent;caret-color:var(--accent-2)}
.sql-textarea::selection{background:rgba(56,189,248,.32);color:transparent}
.hl-kw,.hl-fn{color:#38bdf8;font-weight:700}.hl-tbl{color:#34d399;font-weight:700}.hl-str{color:#fbbf24}.hl-num{color:#f472b6}.hl-cm{color:var(--faint)}
:root[data-theme="light"] .hl-kw{color:#1d4ed8}:root[data-theme="light"] .hl-fn{color:#0284c7}:root[data-theme="light"] .hl-tbl{color:#059669}
:root[data-theme="light"] .hl-str{color:#b45309}:root[data-theme="light"] .hl-num{color:#db2777}
.code-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 14px;border-top:1px solid var(--border);background:rgba(15,23,42,.35)}
:root[data-theme="light"] .code-foot{background:rgba(241,245,249,.75)}
.sql-pipeline{display:flex;align-items:center;overflow-x:auto;padding:10px 12px;border-radius:13px;background:var(--surface-2);border:1px solid var(--border);margin-bottom:12px}
.pipe-step{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:9px;border:1px solid var(--border);background:var(--surface);font-family:'JetBrains Mono',monospace;font-size:10.5px;font-weight:700;color:var(--faint);white-space:nowrap;flex-shrink:0;transition:all .24s var(--ease)}
.pipe-step .p-dot{width:6px;height:6px;border-radius:50%;background:var(--faint);transition:all .24s}
.pipe-step.active{color:var(--text);border-color:rgba(14,165,233,.45);background:var(--accent-soft);box-shadow:0 0 14px rgba(14,165,233,.18)}
.pipe-step.active .p-dot{background:#34d399;box-shadow:0 0 8px rgba(52,211,153,.8)}
.pipe-line{width:22px;height:0;flex-shrink:0;border-top:2px dashed var(--border-2);position:relative;overflow:hidden}
.pipe-line.active{height:2px;border-top:0;background:linear-gradient(90deg,#0ea5e9,#38bdf8,#10b981);box-shadow:0 0 8px rgba(14,165,233,.45)}
.pipe-line.active::after{content:"";position:absolute;top:0;left:0;width:48%;height:100%;background:linear-gradient(90deg,transparent,#fff,transparent);animation:slPipe 1.5s linear infinite}
.builder-box{display:flex;flex-direction:column;gap:12px}
.builder-bay{min-height:76px;padding:12px;border-radius:14px;border:1.5px dashed var(--border-2);background:repeating-linear-gradient(90deg,transparent,transparent 22px,rgba(148,163,184,.04) 22px,rgba(148,163,184,.04) 23px),var(--surface-2);display:flex;flex-wrap:wrap;gap:8px;align-items:flex-start}
.builder-pool{display:flex;flex-wrap:wrap;gap:8px}
.builder-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:11.5px;color:var(--muted)}
.sql-chip{height:34px;padding:0 12px;border-radius:10px;border:1px solid var(--border-2);background:var(--surface-2);color:var(--text);font-family:'JetBrains Mono',monospace;font-size:12px;font-weight:700;transition:all .15s var(--ease)}
.sql-chip.kw{color:var(--accent-2);border-color:rgba(14,165,233,.3)}
:root[data-theme="light"] .sql-chip.kw{color:#1d4ed8}
.sql-chip:hover:not(:disabled){border-color:var(--accent);transform:translateY(-1px);box-shadow:0 4px 14px rgba(14,165,233,.22)}
.sql-chip:disabled{opacity:.32;cursor:default}
.sql-chip.picked,.sql-chip.picked:hover{display:inline-flex;align-items:center;gap:6px;background:linear-gradient(135deg,#0ea5e9,#2563eb);border-color:transparent;color:#fff;animation:slChip .34s var(--ease) both}
.chip-ord{width:18px;height:18px;border-radius:6px;background:rgba(255,255,255,.22);font-size:10px;font-weight:800;display:inline-grid;place-items:center}

.verdict{display:none;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:12px 14px;border-radius:13px;margin-bottom:12px;font-size:12.5px;font-weight:600;line-height:1.45}
.verdict.show{display:flex;animation:slFade .2s var(--ease)}
.verdict.ok{background:var(--green-soft);border:1px solid rgba(16,185,129,.35);color:var(--green-bright)}
.verdict.warn{background:var(--amber-soft);border:1px solid rgba(245,158,11,.35);color:var(--amber-bright)}
.verdict.err{background:var(--red-soft);border:1px solid rgba(239,68,68,.35);color:#f87171}
:root[data-theme="light"] .verdict.err{color:#dc2626}
.verdict.fx-ok{animation:slPopOk .8s var(--ease)}.verdict.fx-err{animation:slShake .5s ease}.verdict.fx-warn{animation:slBump .45s var(--ease)}
.verdict-msg{display:flex;align-items:flex-start;gap:9px;min-width:0;flex:1}
.verdict-msg svg{margin-top:2px}
.dml-note{margin-bottom:10px;padding:9px 12px;border-radius:11px;background:var(--accent-soft);border:1px solid rgba(14,165,233,.3);font-size:12px}
.tbl-wrap{width:100%;overflow:auto;border-radius:14px;border:1px solid var(--border);background:var(--surface-2)}
.sql-table{width:100%;border-collapse:collapse;font-size:12.5px;font-variant-numeric:tabular-nums}
.sql-table thead th{position:sticky;top:0;z-index:2;text-align:left;padding:10px 13px;background:var(--surface);border-bottom:1px solid var(--border-2);font-family:'JetBrains Mono',monospace;font-size:11px;font-weight:700;color:var(--accent-2);white-space:nowrap}
:root[data-theme="light"] .sql-table thead th{color:#1d4ed8}
.sql-table tbody td{padding:9px 13px;border-bottom:1px solid var(--border);white-space:nowrap}
.sql-table tbody tr{animation:slRow .26s var(--ease) both;animation-delay:calc(min(var(--r,0),12)*24ms);transition:background .2s,box-shadow .2s}
.sql-table tbody tr:last-child td{border-bottom:0}
.sql-table tbody tr:nth-child(even){background:rgba(148,163,184,.03)}
.sql-table tbody tr:hover{background:var(--accent-soft);box-shadow:inset 3px 0 0 var(--accent)}
.sql-table td.null{color:var(--faint);font-style:italic}
.sql-table th.col-bad{color:#f87171;background:rgba(239,68,68,.12)}
.sql-table td.cell-ok{background:rgba(16,185,129,.1)}
.sql-table td.cell-diff{background:rgba(239,68,68,.16);color:#fca5a5;font-weight:700;box-shadow:inset 0 0 0 1px rgba(239,68,68,.38)}
:root[data-theme="light"] .sql-table td.cell-diff{color:#b91c1c;background:rgba(220,38,38,.12)}
.diff-legend{display:flex;align-items:center;gap:12px;flex-wrap:wrap;font-size:11.5px;color:var(--muted);margin-bottom:8px}
.diff-legend span{display:inline-flex;align-items:center;gap:5px}
.diff-dot{width:9px;height:9px;border-radius:3px;display:inline-block}.diff-dot.ok{background:rgba(16,185,129,.55)}.diff-dot.bad{background:rgba(239,68,68,.65)}
.empty-box{padding:28px 18px;text-align:center;font-size:12.5px;color:var(--muted)}

.er-svg-card{background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:18px;position:relative;overflow:hidden;box-shadow:var(--card-shadow)}
.er-links{display:flex;flex-wrap:wrap;gap:8px}
.er-link{padding:7px 12px;border-radius:10px;background:var(--accent-soft);border:1px solid rgba(14,165,233,.3);font-family:'JetBrains Mono',monospace;font-size:11.5px;font-weight:700;color:var(--accent-2)}
.er-svg-wrap{width:100%;overflow-x:auto}.er-svg{width:100%;min-width:680px;height:210px}
.er-flow-path{fill:none;stroke:url(#slErGrad);stroke-width:2.4;stroke-dasharray:8 6;animation:slDash 1.4s linear infinite}
.er-flow-path-alt{fill:none;stroke:url(#slErGrad2);stroke-width:2.4;stroke-dasharray:3 6;stroke-linecap:round;animation:slDash 1.1s linear infinite}
.er-flow-under{fill:none;stroke:rgba(148,163,184,.16);stroke-width:5}
.er-node-box{fill:var(--surface-2);stroke:var(--border-2);stroke-width:1.4;rx:14}
.er-node-head{fill:rgba(14,165,233,.16)}
.er-node-title{fill:var(--text);font-size:13px;font-weight:800}.er-node-sub{fill:var(--muted);font-family:'JetBrains Mono',monospace;font-size:11px}
.er-rel-pill{fill:var(--surface);stroke:rgba(14,165,233,.45);stroke-width:1.2}.er-rel-txt{fill:var(--accent-2);font-family:'JetBrains Mono',monospace;font-size:10.5px;font-weight:800}
.schema-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.schema-card{background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:18px;display:flex;flex-direction:column;gap:14px;box-shadow:var(--card-shadow)}
.schema-col-list{display:flex;flex-direction:column;gap:6px}
.schema-col-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 11px;border-radius:11px;background:var(--surface-2);border:1px solid var(--border);color:var(--text)}
button.schema-col-row{display:flex;align-items:center;justify-content:space-between;width:100%;height:auto;flex-shrink:0;text-align:left;transition:border-color .15s}button.schema-col-row:hover{border-color:var(--accent-ring)}
.schema-col-row code{font-size:12px;font-weight:700}.schema-col-row small{font-family:'JetBrains Mono',monospace;font-size:10.5px;color:var(--muted);font-weight:700}
.pk-tag,.fk-tag{display:inline-block;padding:1px 6px;border-radius:5px;font-family:'JetBrains Mono',monospace;font-size:9.5px;font-weight:800;margin-left:4px}
.pk-tag{background:var(--amber-soft);color:var(--amber-bright)}.fk-tag{background:var(--cyan-soft);color:var(--cyan-bright)}
.cheat-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.cheat-card{background:var(--surface);border:1px solid var(--border);border-radius:18px;padding:18px;display:flex;flex-direction:column;gap:10px;box-shadow:var(--card-shadow);transition:border-color .18s,transform .18s var(--ease);position:relative;overflow:hidden}
.cheat-card:hover{border-color:var(--accent-ring);transform:translateY(-3px)}
.cheat-card>*:not(.card-bg-art){position:relative;z-index:1}
.cheat-card h3{margin:0;font-family:'JetBrains Mono',monospace;font-size:14.5px;font-weight:800;color:var(--accent-2)}
:root[data-theme="light"] .cheat-card h3{color:#1d4ed8}
.cheat-card p{margin:0;font-size:12.5px;color:var(--muted);line-height:1.5}
.cheat-code{padding:11px 13px;border-radius:12px;background:var(--surface-2);border:1px solid var(--border);font-family:'JetBrains Mono',monospace;font-size:12px;line-height:1.55;white-space:pre-wrap;word-break:break-word}
.sb-grid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,.65fr);gap:16px;align-items:start}
.hist-list{display:flex;flex-direction:column;gap:8px;max-height:460px;overflow:auto}
.hist-item{display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-start;gap:6px;width:100%;height:auto;min-height:0;flex-shrink:0;text-align:left;padding:11px 13px;border-radius:12px;border:1px solid var(--border);background:var(--surface-2);color:var(--text);font-family:'JetBrains Mono',monospace;font-size:11.5px;line-height:1.48;white-space:normal;overflow-wrap:anywhere;word-break:break-word;overflow:hidden;transition:border-color .15s,background .15s}
.hist-item:hover{border-color:var(--accent-ring);background:var(--surface-hover)}
.hist-sql{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;width:100%}
.hist-item small{display:block;width:100%;margin:0;padding-top:4px;border-top:1px solid var(--border);font-family:'Montserrat',sans-serif;font-size:10.5px;font-weight:600;color:var(--muted);white-space:nowrap}

.ai-studio-grid{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,.88fr);gap:16px;align-items:start}
.ai-form-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px}
.ai-field{display:flex;flex-direction:column;gap:6px}
.ai-field label{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--muted)}
.ai-select,.ai-input{height:40px;padding:0 13px;border-radius:12px;border:1px solid var(--border-2);background:var(--surface-2);color:var(--text);font-size:13px;font-weight:600;outline:0;transition:border-color .18s,box-shadow .18s}
.ai-select:focus,.ai-input:focus{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}
.ai-loading-bar{display:none;height:4px;border-radius:99px;overflow:hidden;background:var(--surface-2);margin-top:12px}
.ai-loading-bar.active{display:block}
.ai-loading-bar i{display:block;height:100%;background:linear-gradient(90deg,transparent,#0ea5e9,#38bdf8,#10b981,transparent);background-size:200% 100%;animation:slScan 1.1s linear infinite}
.ai-chat-log{display:flex;flex-direction:column;gap:10px;max-height:360px;overflow:auto;padding:12px;border-radius:14px;background:var(--surface-2);border:1px solid var(--border);margin-bottom:12px}
.ai-msg{padding:11px 14px;border-radius:14px;font-size:13px;line-height:1.55;max-width:92%}
.ai-msg pre{margin:8px 0;padding:10px 12px;border-radius:10px;background:var(--surface-2);border:1px solid var(--border-2);font-family:'JetBrains Mono',monospace;font-size:12px;line-height:1.5;color:var(--accent-2);overflow-x:auto;white-space:pre-wrap}
.ai-msg.bot{align-self:flex-start;background:var(--surface);border:1px solid var(--border);border-left:3px solid var(--accent);animation:slMsgL .4s var(--ease)}
.ai-msg.user{align-self:flex-end;background:linear-gradient(135deg,rgba(14,165,233,.24),rgba(37,99,235,.18));border:1px solid rgba(14,165,233,.38);animation:slMsgR .35s var(--ease)}
.ai-dots{display:inline-flex;gap:5px;padding:12px 15px;border-radius:14px;background:var(--surface);border:1px solid var(--border);align-self:flex-start}
.ai-dots i{width:7px;height:7px;border-radius:50%;background:var(--accent-2);animation:slDots 1.1s ease-in-out infinite}
.ai-dots i:nth-child(2){animation-delay:.15s}.ai-dots i:nth-child(3){animation-delay:.3s}
.ai-chat-bar{display:flex;gap:8px}.ai-chat-bar .ai-input{flex:1;min-width:0}
.ai-lesson-card-row{display:grid;grid-template-columns:34px minmax(0,1fr) auto;align-items:center;gap:10px;padding:11px 13px;border-radius:14px;background:var(--surface-2);border:1px solid var(--border);transition:border-color .18s,transform .18s var(--ease)}
.ai-lesson-card-row:hover{border-color:var(--accent-ring);transform:translateX(3px)}

.exam-setup-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.exam-mode-card{appearance:none;background:var(--surface);border:1px solid var(--border);border-radius:18px;padding:20px;min-height:142px;width:100%;display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-start;gap:10px;box-shadow:var(--card-shadow);cursor:pointer;text-align:left;white-space:normal;color:var(--text);position:relative;overflow:hidden;transition:border-color .2s,transform .2s var(--ease)}
.exam-mode-card:hover{border-color:var(--accent-ring);transform:translateY(-3px)}
.exam-mode-card.selected{border-color:var(--accent);background:linear-gradient(155deg,rgba(14,165,233,.16),var(--surface));box-shadow:0 0 0 1px var(--accent-ring),var(--card-shadow)}
.exam-hud{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:14px 18px;border-radius:18px;background:var(--surface);border:1px solid var(--border)}
.exam-timer{font-family:'JetBrains Mono',monospace;font-size:18px;font-weight:800;padding:6px 14px;border-radius:12px;background:var(--surface-2);border:1px solid var(--border-2);color:var(--green-bright);font-variant-numeric:tabular-nums}
.exam-timer.low{color:#f87171;border-color:rgba(239,68,68,.45);background:var(--red-soft)}
.exam-dots{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.exam-dot{width:28px;height:28px;border-radius:9px;border:1px solid var(--border-2);background:var(--surface-2);font-size:11.5px;font-weight:800;color:var(--muted);display:grid;place-items:center}
.exam-dot.cur{border-color:var(--accent);color:var(--text);background:var(--accent-soft)}
.exam-dot.ok{border-color:rgba(16,185,129,.45);background:var(--green-soft);color:var(--green-bright)}
.exam-dot.bad{border-color:rgba(239,68,68,.45);background:var(--red-soft);color:#f87171}
.exam-report-top{display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap}
.exam-score-big{font-size:44px;font-weight:800;letter-spacing:-.03em;line-height:1;background:linear-gradient(135deg,#38bdf8,#34d399);-webkit-background-clip:text;background-clip:text;color:transparent}
.exam-review-row{padding:13px 15px;border-radius:14px;background:var(--surface-2);border:1px solid var(--border);display:flex;flex-direction:column;gap:6px}
.exam-review-row.ok{border-left:3px solid #10b981}.exam-review-row.bad{border-left:3px solid #ef4444}
.exam-review-sql{font-family:'JetBrains Mono',monospace;font-size:11.5px;padding:8px 10px;border-radius:9px;background:var(--surface);border:1px solid var(--border);overflow-x:auto}

.intro-steps-bar{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
.intro-step-pill{padding:10px 12px;border-radius:13px;border:1px solid var(--border);background:var(--surface-2);color:var(--muted);text-align:left;display:flex;flex-direction:column;gap:3px;transition:all .2s var(--ease)}
.intro-step-pill:hover{border-color:var(--accent-ring);color:var(--text)}
.intro-step-pill.active{background:var(--accent-soft);border-color:var(--accent);color:var(--text);box-shadow:0 4px 16px rgba(14,165,233,.22)}
.intro-step-pill small{font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:var(--accent-2)}
.intro-step-pill strong{font-size:12px;font-weight:700;line-height:1.25}
.intro-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:16px;align-items:start}
.intro-term-list{display:flex;flex-direction:column;gap:10px;margin-top:12px}
.intro-term{padding:12px 14px;border-radius:13px;background:var(--surface-2);border:1px solid var(--border)}
.intro-term strong{display:block;font-size:13.5px;color:var(--accent-2);margin-bottom:3px}
.intro-term p{margin:0;font-size:12.5px;line-height:1.55}
.anatomy-row{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
.anatomy-chip,.anatomy-chip:hover{padding:9px 13px;border-radius:11px;border:1px solid var(--border-2);background:var(--surface-2);color:var(--text);font-family:'JetBrains Mono',monospace;font-size:12.5px;font-weight:700;transition:all .18s var(--ease)}
.anatomy-chip.active,.anatomy-chip.active:hover{background:linear-gradient(135deg,#0ea5e9,#2563eb);border-color:transparent;color:#fff;box-shadow:0 6px 18px rgba(14,165,233,.32)}
.anatomy-explain{padding:13px 15px;border-radius:13px;background:rgba(14,165,233,.1);border:1px solid rgba(56,189,248,.32);font-size:13px;line-height:1.55}
.mini-demo-tbl{width:100%;border-collapse:collapse;font-size:12px;margin-top:10px;border-radius:12px;overflow:hidden;border:1px solid var(--border)}
.mini-demo-tbl th{background:rgba(14,165,233,.14);color:var(--accent-2);padding:8px 10px;text-align:left;font-family:'JetBrains Mono',monospace;font-size:11px}
.mini-demo-tbl td{padding:8px 10px;border-top:1px solid var(--border);background:var(--surface-2)}
.mini-demo-tbl tr.hl td{background:rgba(16,185,129,.12);color:var(--green-bright);font-weight:700}

.ai-code-block{margin:8px 0;padding:10px 12px;border-radius:10px;background:var(--surface-2);border:1px solid var(--border-2);font-family:'JetBrains Mono',monospace;font-size:12px;line-height:1.5;color:var(--accent-2);overflow-x:auto;white-space:pre}
.sl-confetti{position:fixed;inset:0;pointer-events:none;z-index:999;overflow:hidden}
.sl-confetti i{position:absolute;top:0;width:8px;height:12px;border-radius:2px;animation:slConf var(--t) ease-in forwards;animation-delay:var(--d)}
.lms-modal-backdrop{position:fixed;inset:0;z-index:1001;background:rgba(4,8,18,.68);backdrop-filter:blur(8px);display:none;align-items:center;justify-content:center;padding:16px}
.lms-modal-backdrop.open{display:flex;animation:slFadeIn .2s ease}
.lms-modal-backdrop.open .lms-modal{animation:slFade .25s var(--ease)}
.lms-modal{width:100%;max-width:410px;background:var(--surface);border:1px solid var(--border-2);border-radius:20px;padding:22px;box-shadow:var(--shadow);position:relative;overflow:hidden}
.lms-modal::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#0ea5e9,#ef4444)}
.lms-modal h3{margin:0 0 8px;font-size:17px;font-weight:800}
.lms-modal p{margin:0 0 18px;font-size:13px;color:var(--muted);line-height:1.55}
.lms-modal-actions{display:flex;justify-content:flex-end;gap:8px}

@media (max-width:1120px){.lms-header-unified{grid-template-columns:1fr auto;grid-template-areas:"brand right" "nav nav";gap:12px}.lms-header-unified .lab-brand{grid-area:brand}.lms-header-unified .top-right{grid-area:right}.lms-header-unified .main-nav{grid-area:nav}}
@media (max-width:1040px){.schema-grid{grid-template-columns:1fr}.ws-grid,.sb-grid,.ai-studio-grid{grid-template-columns:1fr}.kpi-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:920px){.sql-hero{grid-template-columns:1fr;padding:22px 18px}.graph-stage{height:200px}.intro-grid{grid-template-columns:1fr}.intro-steps-bar{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:860px){.exam-setup-grid{grid-template-columns:1fr}}
@media (max-width:820px){.modules-grid,.cheat-grid{grid-template-columns:1fr}}
@media (max-width:640px){.lms-shell{padding:14px;border-radius:20px;gap:12px}.main-nav{grid-template-columns:repeat(3,minmax(0,1fr))}.lab-mini-sub{display:none}.kpi-grid{gap:10px}.kpi-card{padding:13px 14px;gap:11px;border-radius:16px}.kpi-ic{width:38px;height:38px;border-radius:11px}.kpi-val{font-size:19px}.hero-actions{width:100%;display:grid;grid-template-columns:1fr 1fr}.sql-hero .hero-actions .btn.primary{grid-column:1/-1}.lesson-btn{grid-template-columns:30px minmax(0,1fr) 74px;gap:10px;padding:10px 11px}.lesson-btn .badge{width:74px;font-size:10px}.ws-top{padding:10px 12px}.card,.mod-card,.schema-card,.cheat-card{padding:15px;border-radius:17px}.rank-steps{min-width:100%}.ai-form-grid{grid-template-columns:1fr}.lesson-grid{padding-left:16px}.lesson-grid::before{left:6px}.lesson-btn::before{left:-10px;width:10px}}
@media (max-width:440px){.main-nav{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (prefers-reduced-motion:reduce){.page.view-in>*,.sql-hero-title span,.silk-a,.silk-b,.halo-g,.graph-ticker-txt,.btn.glow,.rank-line-fill,.card.top-bar::before,.mod-card::before,.er-svg-card::before,.er-flow-path,.er-flow-path-alt,.pipe-line.active::after{animation:none!important}.sql-table tbody tr{animation:none}}

/* ===== SQL LAB HYPER-FX v11 LAYER ===== */
@keyframes slfxPop{from{opacity:0;transform:translateY(14px) scale(.94)}to{opacity:1;transform:none}}
@keyframes slfxSlide{from{opacity:0;transform:translateX(-16px)}to{opacity:1;transform:none}}
@keyframes slfxRise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
@keyframes slfxFall{from{transform:translateY(-110%)}to{transform:translateY(420px)}}
@keyframes slfxBob{0%,100%{transform:translateY(0) rotate(var(--r,0deg))}50%{transform:translateY(-9px) rotate(calc(var(--r,0deg) * -1))}}
@keyframes slfxSpark{0%{opacity:0;transform:translate(0,0)}18%{opacity:.95}100%{opacity:0;transform:translate(var(--x,8px),-220px)}}
@keyframes slfxAurora{0%{transform:translate(-6%,-4%) scale(1)}50%{transform:translate(6%,5%) scale(1.14)}100%{transform:translate(-3%,7%) scale(1.04)}}
@keyframes slfxWave{0%,100%{transform:scaleY(.2)}50%{transform:scaleY(1)}}
@keyframes slfxGrid{to{background-position:0 26px}}
@keyframes slfxKey{0%,70%,100%{transform:none;border-bottom-width:2px}78%,88%{transform:translateY(2px);border-bottom-width:1px;color:var(--green-bright)}}
@keyframes slfxPip{0%{transform:scale(.4);opacity:.4}60%{transform:scale(1.18)}100%{transform:scale(1);opacity:1}}
@keyframes slfxRing{0%{opacity:.6;transform:scale(.92)}100%{opacity:0;transform:scale(1.32)}}
@keyframes slfxBlink{0%,100%{opacity:1}50%{opacity:.3}}
@keyframes slfxScan{0%{transform:translateY(-110%)}65%,100%{transform:translateY(280%)}}
@keyframes slfxDraw{from{stroke-dashoffset:70}to{stroke-dashoffset:0}}
@keyframes slfxAttn{0%,100%{box-shadow:0 0 0 0 rgba(14,165,233,.75)}50%{box-shadow:0 0 0 14px rgba(14,165,233,0)}}
@keyframes slfxToastIn{from{opacity:0;transform:translateX(70px) scale(.92)}to{opacity:1;transform:none}}
@keyframes slfxToastOut{to{opacity:0;transform:translateX(46px) scale(.95)}}
@keyframes slfxBar{to{transform:scaleX(0)}}
@keyframes slfxTerm{0%{opacity:0;transform:translateX(-10px)}12%,100%{opacity:1;transform:none}}

/* Brand prism sheen */
.lab-prism{position:relative;overflow:hidden}
.lab-prism::after{content:"";position:absolute;inset:0;background:linear-gradient(120deg,transparent 25%,rgba(255,255,255,.35) 50%,transparent 75%);transform:translateX(-130%);animation:slSheen 4.6s ease-in-out infinite}

/* Hero SQL Rain + Aurora + Floating Chips */
.sql-hero::before{content:"";position:absolute;inset:-30%;z-index:0;pointer-events:none;background:radial-gradient(circle at 26% 36%,rgba(14,165,233,.24),transparent 42%),radial-gradient(circle at 74% 64%,rgba(16,185,129,.18),transparent 42%),radial-gradient(circle at 55% 15%,rgba(99,102,241,.2),transparent 38%);filter:blur(34px);animation:slfxAurora 15s ease-in-out infinite alternate}
.slfx-rain{position:absolute;inset:0;z-index:1;pointer-events:none;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,rgba(0,0,0,.25),#000 58%);mask-image:linear-gradient(90deg,rgba(0,0,0,.25),#000 58%)}
.slfx-rain span{position:absolute;top:0;writing-mode:vertical-rl;text-orientation:upright;white-space:nowrap;font:700 10.5px 'JetBrains Mono',Consolas,monospace;letter-spacing:3px;background:linear-gradient(180deg,transparent,#38bdf8 65%,#34d399);-webkit-background-clip:text;background-clip:text;color:transparent;opacity:var(--o,.42);transform:translateY(-110%);animation:slfxFall var(--t,9s) linear var(--d,0s) infinite}
:root[data-theme="light"] .slfx-rain span{opacity:.24}
.slfx-chip{position:absolute;z-index:4;padding:4px 9px;border-radius:9px;font:800 10px 'JetBrains Mono',monospace;color:#38bdf8;background:rgba(15,25,46,.86);border:1px solid rgba(56,189,248,.42);box-shadow:0 8px 18px rgba(0,0,0,.28),0 0 14px -4px #0ea5e9;animation:slfxBob 5.8s ease-in-out var(--d,0s) infinite}
:root[data-theme="light"] .slfx-chip{background:rgba(255,255,255,.92);color:#0284c7;box-shadow:0 6px 14px rgba(14,165,233,.18)}
.slfx-spark{position:absolute;bottom:-6px;z-index:3;width:4px;height:4px;border-radius:50%;background:#34d399;box-shadow:0 0 10px #34d399;opacity:0;animation:slfxSpark var(--t,5s) ease-in var(--d,0s) infinite}
.graph-stage::after{content:"";position:absolute;left:0;right:0;top:0;height:36px;pointer-events:none;background:linear-gradient(180deg,transparent,rgba(56,189,248,.16),transparent);animation:slfxScan 5.2s ease-in-out infinite}

/* Cursor spotlight + 3D tilt on cards */
.kpi-card,.mod-card,.cheat-card,.exam-mode-card,.schema-card{position:relative;overflow:hidden;transition:transform .24s cubic-bezier(.16,1,.3,1),border-color .2s,box-shadow .25s}
.kpi-card::after,.cheat-card::after,.exam-mode-card::after,.lesson-btn .slfx-spot{content:"";position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .28s;background:radial-gradient(210px circle at var(--mx,50%) var(--my,50%),rgba(56,189,248,.16),transparent 72%)}
.kpi-card:hover::after,.cheat-card:hover::after,.exam-mode-card:hover::after{opacity:1}
.kpi-card:hover,.cheat-card:hover,.exam-mode-card:hover{transform:perspective(750px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) translateY(-4px);box-shadow:0 16px 34px -10px rgba(14,165,233,.28),0 0 0 1px var(--accent-ring)}
.kpi-card{animation:slfxPop .5s cubic-bezier(.16,1,.3,1) backwards}
.kpi-card:nth-child(2){animation-delay:.07s}.kpi-card:nth-child(3){animation-delay:.14s}.kpi-card:nth-child(4){animation-delay:.21s}
.mod-card{animation:slfxRise .55s cubic-bezier(.16,1,.3,1) backwards}
.mod-card:nth-child(2){animation-delay:.08s}.mod-card:nth-child(3){animation-delay:.16s}.mod-card:nth-child(4){animation-delay:.24s}
.lesson-btn{animation:slfxSlide .42s cubic-bezier(.16,1,.3,1) backwards}
.lesson-btn:nth-child(1){animation-delay:30ms}.lesson-btn:nth-child(2){animation-delay:70ms}.lesson-btn:nth-child(3){animation-delay:110ms}.lesson-btn:nth-child(4){animation-delay:150ms}.lesson-btn:nth-child(5){animation-delay:190ms}
.cheat-card{animation:slfxPop .46s cubic-bezier(.16,1,.3,1) backwards}
.cheat-card:nth-child(2){animation-delay:45ms}.cheat-card:nth-child(3){animation-delay:90ms}.cheat-card:nth-child(4){animation-delay:135ms}.cheat-card:nth-child(5){animation-delay:180ms}.cheat-card:nth-child(6){animation-delay:225ms}
.mod-bar i{position:relative;overflow:hidden}
.mod-bar i::after{content:"";position:absolute;inset:0;background:linear-gradient(45deg,rgba(255,255,255,.26) 25%,transparent 25%,transparent 50%,rgba(255,255,255,.26) 50%,rgba(255,255,255,.26) 75%,transparent 75%);background-size:20px 20px;animation:slPipe 1.2s linear infinite}

/* Upgraded Theory Box + DataGrip Example Card */
.theory-box{position:relative;overflow:hidden;padding:16px 18px 16px 22px;border-radius:16px;background:linear-gradient(150deg,rgba(14,165,233,.11),transparent 62%),var(--surface-2);transition:border-color .22s,box-shadow .26s}
.theory-box:hover{border-color:var(--border-2);box-shadow:0 12px 28px -14px rgba(14,165,233,.4)}
.theory-box::before{content:"";position:absolute;left:0;top:14px;bottom:14px;width:3px;border-radius:3px;background:linear-gradient(180deg,#38bdf8,#34d399)}
.slfx-ex-card{margin-top:12px;border:1px solid var(--border-2);border-radius:13px;overflow:hidden;background:var(--surface);box-shadow:0 10px 26px -14px rgba(0,0,0,.45);transition:border-color .22s,transform .2s}
.slfx-ex-card:hover{border-color:var(--accent);transform:translateY(-1px)}
.slfx-ex-top{display:flex;align-items:center;gap:8px;padding:7px 11px;background:rgba(14,165,233,.09);border-bottom:1px solid var(--border);font:700 10.5px 'JetBrains Mono',monospace;color:var(--muted)}
.slfx-ex-dots{display:inline-flex;gap:5px}.slfx-ex-dots i{width:8px;height:8px;border-radius:50%}.slfx-ex-dots i:nth-child(1){background:#fb7185}.slfx-ex-dots i:nth-child(2){background:#fbbf24}.slfx-ex-dots i:nth-child(3){background:#34d399}
.slfx-ex-copy{margin-left:auto;font:700 10px 'Montserrat',sans-serif;color:var(--accent-2);padding:2px 8px;border-radius:6px;border:1px solid rgba(56,189,248,.32);background:rgba(14,165,233,.12);cursor:pointer;transition:all .16s}
.slfx-ex-copy:hover{background:var(--accent);color:#fff;border-color:transparent}
.slfx-ex-code{padding:11px 13px;font:12.5px/1.6 'JetBrains Mono',monospace;overflow-x:auto;white-space:pre-wrap;color:var(--text)}
.slfx-ex-note{padding:6px 13px 9px;font-size:11px;color:var(--muted);border-top:1px dashed var(--border)}

/* DataGrip-style Editor Active Line + Status Bar + Typing Glow */
.code-frame{position:relative;counter-reset:slln var(--ln,1) slcol var(--col,1)}
.code-frame::before{content:"";position:absolute;top:0;left:0;right:0;height:2px;z-index:5;pointer-events:none;background:linear-gradient(90deg,#0ea5e9,#34d399,#6366f1,#0ea5e9);background-size:300% 100%;animation:slFlow 5.5s linear infinite}
.code-frame.slfx-typing{box-shadow:0 0 0 1px var(--accent),0 0 36px rgba(14,165,233,.32)}
.code-layer::before{content:"";position:absolute;left:0;right:0;z-index:1;pointer-events:none;height:22.2px;top:calc(14px + (var(--ln,1) - 1) * 22.2px - var(--st,0px));background:rgba(56,189,248,.09);border-top:1px solid rgba(56,189,248,.18);border-bottom:1px solid rgba(56,189,248,.18);opacity:0;transition:opacity .25s}
.code-frame:focus-within .code-layer::before{opacity:1}
.code-gutter .slfx-cur{color:#38bdf8;font-weight:800;text-shadow:0 0 10px rgba(56,189,248,.7)}
.slfx-statusbar{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:4px 14px;font:700 10.5px 'JetBrains Mono',monospace;color:#fff;background:linear-gradient(90deg,#0284c7,#2563eb 55%,#0ea5e9);background-size:200% 100%;animation:slFlow 12s linear infinite}
.slfx-statusbar span::before{content:"Ln " counter(slln) ", Col " counter(slcol) "   ·   SQL Engine v11   ·   UTF-8"}

/* Interactive Lesson Quest + Live SQL Terminal */
.slfx-quest{position:relative;overflow:hidden;display:flex;flex-direction:column;gap:13px;padding:16px 18px;border:1px solid var(--border);border-radius:18px;background:linear-gradient(165deg,rgba(14,165,233,.11),transparent 65%),var(--surface);box-shadow:var(--card-shadow)}
.slfx-quest::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.4;background-image:linear-gradient(var(--border) 1px,transparent 1px),linear-gradient(90deg,var(--border) 1px,transparent 1px);background-size:26px 26px;-webkit-mask-image:linear-gradient(180deg,transparent,#000 85%);mask-image:linear-gradient(180deg,transparent,#000 85%);animation:slfxGrid 3.2s linear infinite}
.slfx-quest>*{position:relative;z-index:1}
.slfx-quest.complete{border-color:rgba(16,185,129,.55);box-shadow:0 0 34px -12px rgba(16,185,129,.5)}
.slfx-q-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.slfx-q-title{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:800;color:var(--text)}
.slfx-q-title svg{color:var(--accent-2)}
.slfx-q-xp{display:inline-flex;align-items:center;gap:5px;padding:4px 11px;border-radius:99px;font-size:11px;font-weight:800;color:var(--amber-bright);background:var(--amber-soft);border:1px solid rgba(245,158,11,.36)}
.slfx-quest.complete .slfx-q-xp{color:var(--green-bright);background:var(--green-soft);border-color:rgba(16,185,129,.42)}
.slfx-qbar{height:5px;border-radius:99px;background:var(--surface-2);overflow:hidden}
.slfx-qbar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#0ea5e9,#38bdf8,#34d399);transition:width .6s cubic-bezier(.16,1,.3,1)}
.slfx-steps{display:flex;flex-direction:column;gap:6px}
.slfx-step{width:100%;display:flex;align-items:center;gap:10px;padding:8px 11px;border-radius:11px;font-size:12px;font-weight:600;color:var(--muted);border:1px solid var(--border);background:var(--surface-2);text-align:left;transition:all .2s var(--ease)}
.slfx-step:hover{transform:translateX(3px);border-color:var(--border-2);color:var(--text)}
.slfx-step.current{color:var(--text);border-color:var(--accent);background:var(--accent-soft);box-shadow:0 8px 20px -12px var(--accent)}
.slfx-step.done{color:var(--text);border-color:rgba(16,185,129,.35);background:var(--green-soft)}
.slfx-step.bad{color:var(--text);border-color:rgba(239,68,68,.45);background:var(--red-soft)}
.slfx-sdot{width:22px;height:22px;border-radius:50%;flex-shrink:0;display:grid;place-items:center;font:800 10px 'JetBrains Mono',monospace;border:1.5px solid var(--border-2);color:var(--muted)}
.slfx-step.current .slfx-sdot{border-color:var(--accent);color:var(--accent-2)}
.slfx-step.done .slfx-sdot{background:var(--green);border-color:var(--green);color:#fff;animation:slfxPip .45s var(--ease)}
.slfx-step.bad .slfx-sdot{background:var(--red);border-color:var(--red);color:#fff}
.slfx-stag{margin-left:auto;font-size:9.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--faint)}
.slfx-step.current .slfx-stag{color:var(--accent-2)}.slfx-step.done .slfx-stag{color:var(--green-bright)}.slfx-step.bad .slfx-stag{color:#f87171}
.slfx-win{display:flex;align-items:center;gap:12px;padding:11px 13px;border-radius:13px;border:1px solid rgba(16,185,129,.42);background:var(--green-soft);animation:slfxPop .45s var(--ease)}
.slfx-win svg{color:var(--green-bright);flex-shrink:0}
.slfx-win circle,.slfx-win path{stroke-dasharray:70;stroke-dashoffset:70;animation:slfxDraw .7s ease forwards}
.slfx-keys{display:flex;flex-wrap:wrap;gap:8px 14px;font-size:11px;color:var(--muted)}
.slfx-keys span{display:inline-flex;align-items:center;gap:5px}
.slfx-keys kbd{font:700 10px 'JetBrains Mono',monospace;padding:2px 6px;border-radius:6px;border:1px solid var(--border-2);border-bottom-width:2px;background:var(--surface-2);color:var(--accent-2);animation:slfxKey 4.6s ease-in-out infinite}
.slfx-keys span:nth-child(2) kbd{animation-delay:1.5s}.slfx-keys span:nth-child(3) kbd{animation-delay:3s}
.slfx-term{display:flex;flex-direction:column;gap:3px;padding:11px 13px;border-radius:12px;border:1px solid var(--border);background:var(--surface-2);font:11.5px/1.55 'JetBrains Mono',monospace;color:var(--muted)}
.slfx-tl{animation:slfxTerm .45s ease-out backwards}.slfx-tl b{color:var(--green-bright)}.slfx-tl.ok{color:var(--green-bright);font-weight:700}.slfx-tl.bad{color:#f87171;font-weight:700}
.slfx-tl.last::after{content:"";display:inline-block;width:7px;height:12px;margin-left:5px;vertical-align:-2px;background:var(--accent-2);animation:slfxBlink 1s steps(1) infinite}
.slfx-wave{margin-top:8px;display:flex;align-items:flex-end;gap:3px;height:28px}
.slfx-wave i{flex:1;max-width:8px;height:100%;border-radius:3px;background:linear-gradient(180deg,#38bdf8,#34d399);opacity:.58;transform-origin:bottom;animation:slfxWave 1.6s ease-in-out infinite;animation-delay:calc(var(--i,0) * 65ms)}
.slfx-attn{animation:slfxAttn .75s ease-in-out 2!important}

@media (prefers-reduced-motion:reduce){.slfx-rain,.slfx-spark,.slfx-wave{display:none!important}}

`;

/* ================= ДАННЫЕ КУРСА ================= */
const DB_SEED = {
  students: {
    label: 'Ученики (students)', desc: 'Профили учеников LMS, их группа, средний балл, скорость печати и город.',
    cols: [
      { name: 'id', type: 'INT', key: 'PK', desc: 'Уникальный номер ученика' },
      { name: 'name', type: 'TEXT', desc: 'Имя ученика' },
      { name: 'group_name', type: 'TEXT', desc: 'Учебная группа (A1 / B2)' },
      { name: 'score', type: 'INT', desc: 'Средний балл по тестам (0–100)' },
      { name: 'typing_cpm', type: 'INT', desc: 'Скорость печати (знаков/мин)' },
      { name: 'city', type: 'TEXT', desc: 'Город проживания' }
    ],
    rows: [
      { id: 1, name: 'Жахонгир', group_name: 'A1', score: 96, typing_cpm: 240, city: 'Ургенч' },
      { id: 2, name: 'Суннатилло', group_name: 'A1', score: 84, typing_cpm: 195, city: 'Хива' },
      { id: 3, name: 'Умар', group_name: 'B2', score: 72, typing_cpm: 168, city: 'Ургенч' },
      { id: 4, name: 'Юлдуз', group_name: 'B2', score: 91, typing_cpm: 215, city: 'Ташкент' },
      { id: 5, name: 'Азиз', group_name: 'A1', score: 64, typing_cpm: 145, city: 'Ургенч' },
      { id: 6, name: 'Малика', group_name: 'B2', score: 88, typing_cpm: 260, city: 'Хива' },
      { id: 7, name: 'Тимур', group_name: 'A1', score: 93, typing_cpm: 230, city: 'Ташкент' },
      { id: 8, name: 'Дилноза', group_name: 'B2', score: 79, typing_cpm: 185, city: 'Ургенч' }
    ]
  },
  products: {
    label: 'Товары и курсы (products)', desc: 'Каталог учебных курсов, техники и аксессуаров с ценой и остатком.',
    cols: [
      { name: 'id', type: 'INT', key: 'PK', desc: 'Уникальный номер товара' },
      { name: 'title', type: 'TEXT', desc: 'Название позиции' },
      { name: 'category', type: 'TEXT', desc: 'Категория (Техника, Курсы, Аксессуары)' },
      { name: 'price', type: 'INT', desc: 'Цена (в у.е.)' },
      { name: 'stock', type: 'INT', desc: 'Остаток на складе' }
    ],
    rows: [
      { id: 1, title: 'Клавиатура Pro', category: 'Техника', price: 420, stock: 12 },
      { id: 2, title: 'Мышь Wireless', category: 'Техника', price: 180, stock: 25 },
      { id: 3, title: 'Монитор 27', category: 'Техника', price: 1450, stock: 4 },
      { id: 4, title: 'Курс Excel', category: 'Курсы', price: 250, stock: 99 },
      { id: 5, title: 'Курс Python', category: 'Курсы', price: 350, stock: 99 },
      { id: 6, title: 'Коврик XL', category: 'Аксессуары', price: 90, stock: 40 },
      { id: 7, title: 'Наушники Studio', category: 'Техника', price: 510, stock: 7 },
      { id: 8, title: 'Блокнот LMS', category: 'Аксессуары', price: 45, stock: 60 }
    ]
  },
  orders: {
    label: 'Заказы (orders)', desc: 'Покупки учеников — связывает students.id и products.id.',
    cols: [
      { name: 'id', type: 'INT', key: 'PK', desc: 'Номер заказа' },
      { name: 'student_id', type: 'INT', key: 'FK', desc: 'Ссылка на students.id' },
      { name: 'product_id', type: 'INT', key: 'FK', desc: 'Ссылка на products.id' },
      { name: 'qty', type: 'INT', desc: 'Количество штук' },
      { name: 'total', type: 'INT', desc: 'Итоговая сумма заказа' },
      { name: 'status', type: 'TEXT', desc: 'Статус (paid / pending / cancelled)' }
    ],
    rows: [
      { id: 101, student_id: 1, product_id: 1, qty: 1, total: 420, status: 'paid' },
      { id: 102, student_id: 2, product_id: 4, qty: 1, total: 250, status: 'paid' },
      { id: 103, student_id: 4, product_id: 5, qty: 2, total: 700, status: 'paid' },
      { id: 104, student_id: 3, product_id: 2, qty: 1, total: 180, status: 'pending' },
      { id: 105, student_id: 6, product_id: 3, qty: 1, total: 1450, status: 'paid' },
      { id: 106, student_id: 1, product_id: 6, qty: 2, total: 180, status: 'paid' },
      { id: 107, student_id: 5, product_id: 8, qty: 3, total: 135, status: 'cancelled' },
      { id: 108, student_id: 7, product_id: 7, qty: 1, total: 510, status: 'paid' }
    ]
  }
};
function cloneDb() { return JSON.parse(JSON.stringify(DB_SEED)); }

const MODULES = [
  { id: 1, title: 'Модуль 1. Основы выборки', desc: 'SELECT, FROM, уникальные значения DISTINCT и понятные псевдонимы AS.' },
  { id: 2, title: 'Модуль 2. Фильтрация и сортировка', desc: 'WHERE, AND / OR, поиск LIKE, сортировка ORDER BY и ограничение LIMIT.' },
  { id: 3, title: 'Модуль 3. Агрегация и отчёты', desc: 'COUNT, SUM, AVG, группировка GROUP BY и фильтр групп HAVING.' },
  { id: 4, title: 'Модуль 4. Связи таблиц (JOIN)', desc: 'Объединение orders, students и products для реальных бизнес-отчётов.' },
  { id: 5, title: 'Модуль 5. Условия и изменение данных', desc: 'CASE WHEN, LEFT JOIN + IS NULL, добавление INSERT, обновление UPDATE и удаление DELETE.' }
];

const L = (id, mod, title, level, cls, xp, table, theory, example, exampleNote, desc, hint1, hint2, solution, blocks) =>
  ({ id, mod, title, level, cls, xp, table, theory, example, exampleNote, desc, hint1, hint2, solution, blocks });

const LESSONS = [
  L(1, 1, 'Выбрать всю таблицу', 'База', 'easy', 15, 'students',
    'Команда SELECT запрашивает данные из таблицы, а звёздочка * означает «показать все столбцы». После FROM указывается имя нужной таблицы.',
    'SELECT * FROM products;', 'Покажет все товары и все их столбцы.',
    'Выведи все столбцы и все строки из таблицы <code>students</code>.',
    'Напиши SELECT *, затем FROM и имя таблицы учеников.', '<code>SELECT * FROM ___ ;</code>',
    'SELECT * FROM students;', ['SELECT', '*', 'FROM', 'students', 'products', 'WHERE']),
  L(2, 1, 'Выбрать нужные столбцы', 'База', 'easy', 15, 'students',
    'Чтобы не перегружать таблицу лишними данными, после SELECT перечисляют только нужные имена столбцов через запятую.',
    'SELECT title, price FROM products;', 'Вернёт только названия и цены товаров.',
    'Выведи только <code>name</code> и <code>score</code> из таблицы <code>students</code>.',
    'Замени звёздочку * на два имени столбца через запятую.', '<code>SELECT name, ___ FROM students;</code>',
    'SELECT name, score FROM students;', ['SELECT', 'name,', 'score', 'city', 'FROM', 'students', '*']),
  L(3, 1, 'Уникальные значения (DISTINCT)', 'База', 'easy', 20, 'students',
    'Ключевое слово DISTINCT сразу после SELECT убирает повторяющиеся строки и оставляет только уникальные значения.',
    'SELECT DISTINCT category FROM products;', 'Покажет список уникальных категорий без дублей.',
    'Выведи список всех уникальных городов (<code>city</code>) из таблицы <code>students</code>.',
    'Поставь DISTINCT между SELECT и city.', '<code>SELECT DISTINCT ___ FROM students;</code>',
    'SELECT DISTINCT city FROM students;', ['SELECT', 'DISTINCT', 'city', 'group_name', 'FROM', 'students']),
  L(4, 1, 'Красивые названия (AS)', 'База', 'easy', 20, 'products',
    'Оператор AS позволяет задать столбцу в результате короткое или более понятное имя (псевдоним).',
    'SELECT name AS student_name FROM students;', 'В итоговой таблице столбец будет называться student_name.',
    'Выведи <code>title</code> как <code>item</code> и <code>price</code> из таблицы <code>products</code>.',
    'Используй title AS item, затем запятую и price.', '<code>SELECT title AS ___, price FROM products;</code>',
    'SELECT title AS item, price FROM products;', ['SELECT', 'title', 'AS', 'item,', 'price', 'FROM', 'products']),
  L(5, 2, 'Простое условие (WHERE)', 'База', 'easy', 20, 'students',
    'WHERE отбирает только те строки, которые соответствуют условию. Можно использовать операторы =, !=, >, <, >=, <=.',
    'SELECT title, price FROM products WHERE price > 300;', 'Оставит только товары дороже 300.',
    'Выведи <code>name</code> и <code>score</code> учеников из <code>students</code>, у которых <code>score >= 90</code>.',
    'После FROM students допиши WHERE и условие для score.', '<code>SELECT name, score FROM students WHERE score >= ___;</code>',
    'SELECT name, score FROM students WHERE score >= 90;', ['SELECT', 'name,', 'score', 'FROM', 'students', 'WHERE', 'score >= 90', 'score < 90']),
  L(6, 2, 'Двойное условие (AND)', 'Средний', 'mid', 25, 'products',
    'Чтобы потребовать выполнения сразу двух условий, их соединяют оператором AND. Текстовые значения всегда берутся в одинарные кавычки.',
    "SELECT name FROM students WHERE city = 'Хива' AND score > 80;", 'Найдёт учеников из Хивы с баллом выше 80.',
    'Из <code>products</code> выведи <code>title</code> и <code>price</code> товаров категории <code>Техника</code> дешевле <code>500</code>.',
    "Первое условие: category = 'Техника', второе: price < 500.", "<code>SELECT title, price FROM products WHERE category = 'Техника' AND ___;</code>",
    "SELECT title, price FROM products WHERE category = 'Техника' AND price < 500;",
    ['SELECT', 'title,', 'price', 'FROM', 'products', 'WHERE', "category = 'Техника'", 'AND', 'price < 500', 'OR']),
  L(7, 2, 'Топ-3 по скорости (ORDER BY + LIMIT)', 'Средний', 'mid', 25, 'students',
    'ORDER BY сортирует строки (ASC — по возрастанию, DESC — по убыванию), а LIMIT ограничивает количество выводимых строк.',
    'SELECT title, price FROM products ORDER BY price DESC LIMIT 2;', 'Покажет 2 самых дорогих товара.',
    'Выведи <code>name</code> и <code>typing_cpm</code> трёх самых быстрых учеников из <code>students</code> (по убыванию).',
    'Отсортируй по typing_cpm DESC и добавь LIMIT 3.', '<code>SELECT name, typing_cpm FROM students ORDER BY ___ DESC LIMIT 3;</code>',
    'SELECT name, typing_cpm FROM students ORDER BY typing_cpm DESC LIMIT 3;',
    ['SELECT', 'name,', 'typing_cpm', 'FROM', 'students', 'ORDER BY', 'typing_cpm', 'DESC', 'ASC', 'LIMIT 3']),
  L(8, 2, 'Поиск по шаблону (LIKE)', 'Средний', 'mid', 25, 'products',
    'Оператор LIKE ищет текст по шаблону. Символ % заменяет любое количество символов.',
    "SELECT name FROM students WHERE name LIKE 'А%';", 'Найдёт все имена, начинающиеся на букву А.',
    'Найди в <code>products</code> все товары, название (<code>title</code>) которых начинается со слова <code>Курс</code>. Выведи <code>title</code> и <code>price</code>.',
    "Используй WHERE title LIKE 'Курс%'.", "<code>SELECT title, price FROM products WHERE title LIKE '___%';</code>",
    "SELECT title, price FROM products WHERE title LIKE 'Курс%';",
    ['SELECT', 'title,', 'price', 'FROM', 'products', 'WHERE', 'title', 'LIKE', "'Курс%'", "'Техника%'"]),
  L(9, 3, 'Подсчёт строк (COUNT)', 'Средний', 'mid', 25, 'orders',
    'Функция COUNT(*) считает количество строк, попавших в выборку. Часто используется вместе с WHERE.',
    "SELECT COUNT(*) FROM students WHERE city = 'Ургенч';", 'Вернёт число учеников из Ургенча.',
    "Посчитай количество оплаченных заказов (<code>status = 'paid'</code>) в таблице <code>orders</code> через <code>COUNT(*)</code>.",
    "Считаем строки через COUNT(*) с фильтром status = 'paid'.", "<code>SELECT COUNT(*) FROM orders WHERE status = '___';</code>",
    "SELECT COUNT(*) FROM orders WHERE status = 'paid';", ['SELECT', 'COUNT(*)', 'FROM', 'orders', 'WHERE', "status = 'paid'", "status = 'pending'"]),
  L(10, 3, 'Сумма и среднее (SUM / AVG)', 'Средний', 'mid', 30, 'orders',
    'SUM(столбец) складывает все числовые значения, а AVG(столбец) вычисляет среднее арифметическое.',
    'SELECT AVG(price) FROM products;', 'Покажет среднюю цену по всему каталогу.',
    "Посчитай общую выручку <code>SUM(total)</code> по оплаченным (<code>status = 'paid'</code>) заказам в таблице <code>orders</code>.",
    "Используй SUM(total) и условие WHERE status = 'paid'.", '<code>SELECT SUM(total) FROM orders WHERE ___;</code>',
    "SELECT SUM(total) FROM orders WHERE status = 'paid';", ['SELECT', 'SUM(total)', 'AVG(total)', 'FROM', 'orders', 'WHERE', "status = 'paid'"]),
  L(11, 3, 'Группировка (GROUP BY)', 'Профи', 'hard', 35, 'products',
    'GROUP BY объединяет строки с одинаковым значением столбца в группы, чтобы посчитать итог (COUNT, SUM, AVG) отдельно для каждой группы.',
    'SELECT city, COUNT(*) FROM students GROUP BY city;', 'Покажет, сколько учеников в каждом городе.',
    'Для каждой категории (<code>category</code>) в <code>products</code> выведи <code>category</code> и количество товаров <code>COUNT(*)</code>.',
    'Укажи GROUP BY category в конце запроса.', '<code>SELECT category, COUNT(*) FROM products GROUP BY ___;</code>',
    'SELECT category, COUNT(*) FROM products GROUP BY category;', ['SELECT', 'category,', 'COUNT(*)', 'FROM', 'products', 'GROUP BY', 'category', 'ORDER BY']),
  L(12, 3, 'Фильтр групп (GROUP BY + HAVING)', 'Профи', 'hard', 40, 'students',
    'WHERE фильтрует отдельные строки ДО группировки, а HAVING фильтрует уже готовые группы ПОСЛЕ GROUP BY.',
    'SELECT category, COUNT(*) FROM products GROUP BY category HAVING COUNT(*) > 2;', 'Оставит только категории, где больше 2 товаров.',
    'Выведи <code>city</code> и количество учеников <code>COUNT(*)</code> из <code>students</code> только для тех городов, где учеников больше <code>2</code>.',
    'Сгруппируй по city и добавь HAVING COUNT(*) > 2.', '<code>SELECT city, COUNT(*) FROM students GROUP BY city HAVING ___;</code>',
    'SELECT city, COUNT(*) FROM students GROUP BY city HAVING COUNT(*) > 2;',
    ['SELECT', 'city,', 'COUNT(*)', 'FROM', 'students', 'GROUP BY', 'city', 'HAVING', 'COUNT(*) > 2', 'WHERE']),
  L(13, 4, 'Первое объединение (JOIN)', 'Профи', 'hard', 40, 'orders',
    'JOIN соединяет строки из двух таблиц по общему ключу (например, orders.student_id = students.id), чтобы рядом с суммой заказа показать имя ученика.',
    'SELECT students.name, orders.id FROM orders JOIN students ON orders.student_id = students.id;', 'Показывает имя ученика напротив номера его заказа.',
    'Объедини <code>orders</code> и <code>students</code> по <code>orders.student_id = students.id</code>. Выведи <code>students.name</code> и <code>orders.total</code>.',
    'После FROM orders напиши JOIN students ON orders.student_id = students.id.', '<code>SELECT students.name, orders.total FROM orders JOIN students ON ___;</code>',
    'SELECT students.name, orders.total FROM orders JOIN students ON orders.student_id = students.id;',
    ['SELECT', 'students.name,', 'orders.total', 'FROM', 'orders', 'JOIN', 'students', 'ON', 'orders.student_id = students.id']),
  L(14, 4, 'JOIN + фильтр и сортировка', 'Профи', 'hard', 45, 'orders',
    'После JOIN можно спокойно добавлять WHERE и ORDER BY. Чтобы избежать путаницы, уточняйте таблицу перед столбцом: orders.status.',
    'SELECT students.name, orders.total FROM orders JOIN students ON orders.student_id = students.id WHERE orders.total >= 500;', 'Крупные заказы с именами покупателей.',
    "Выведи <code>students.name</code> и <code>orders.total</code> для оплаченных заказов (<code>orders.status = 'paid'</code>), отсортировав по <code>orders.total DESC</code>.",
    "Соедини orders и students, отфильтруй orders.status = 'paid' и отсортируй по orders.total DESC.",
    '<code>SELECT students.name, orders.total FROM orders JOIN students ON orders.student_id = students.id WHERE ___ ORDER BY orders.total DESC;</code>',
    "SELECT students.name, orders.total FROM orders JOIN students ON orders.student_id = students.id WHERE orders.status = 'paid' ORDER BY orders.total DESC;",
    ['SELECT', 'students.name,', 'orders.total', 'FROM', 'orders', 'JOIN', 'students', 'ON', 'orders.student_id = students.id', 'WHERE', "orders.status = 'paid'", 'ORDER BY', 'orders.total DESC']),
  L(15, 4, 'Какие товары купили (orders + products)', 'Профи', 'hard', 45, 'orders',
    'Таблица orders также связана с каталогом products через поле orders.product_id = products.id.',
    'SELECT products.title, orders.qty FROM orders JOIN products ON orders.product_id = products.id;', 'Показывает название товара и количество в заказе.',
    "Объедини <code>orders</code> и <code>products</code>. Выведи <code>products.title</code> и <code>orders.total</code> для оплаченных заказов (<code>orders.status = 'paid'</code>) с суммой <code>orders.total >= 400</code>.",
    'Соедини по orders.product_id = products.id и добавь два условия через AND.',
    "<code>SELECT products.title, orders.total FROM orders JOIN products ON orders.product_id = products.id WHERE orders.status = 'paid' AND ___;</code>",
    "SELECT products.title, orders.total FROM orders JOIN products ON orders.product_id = products.id WHERE orders.status = 'paid' AND orders.total >= 400;",
    ['SELECT', 'products.title,', 'orders.total', 'FROM', 'orders', 'JOIN', 'products', 'ON', 'orders.product_id = products.id', 'WHERE', "orders.status = 'paid'", 'AND', 'orders.total >= 400']),
  L(16, 4, 'Финальный отчёт: выручка по ученикам', 'Профи', 'hard', 55, 'orders',
    'Комбинируя JOIN, WHERE, GROUP BY и ORDER BY, можно строить настоящие аналитические отчёты прямо из базы данных.',
    'SELECT products.category, SUM(orders.total) FROM orders JOIN products ON orders.product_id = products.id GROUP BY products.category;', 'Выручка по категориям товаров.',
    'Посчитай сумму оплаченных покупок <code>SUM(orders.total)</code> для каждого ученика (<code>students.name</code>) через <code>JOIN</code> и <code>GROUP BY students.name</code>, отсортировав по убыванию суммы.',
    "JOIN students, WHERE orders.status = 'paid', GROUP BY students.name, ORDER BY SUM(orders.total) DESC.",
    "<code>SELECT students.name, SUM(orders.total) FROM orders JOIN students ON orders.student_id = students.id WHERE orders.status = 'paid' GROUP BY ___ ORDER BY SUM(orders.total) DESC;</code>",
    "SELECT students.name, SUM(orders.total) FROM orders JOIN students ON orders.student_id = students.id WHERE orders.status = 'paid' GROUP BY students.name ORDER BY SUM(orders.total) DESC;",
    ['SELECT', 'students.name,', 'SUM(orders.total)', 'FROM', 'orders', 'JOIN', 'students', 'ON', 'orders.student_id = students.id', 'WHERE', "orders.status = 'paid'", 'GROUP BY', 'students.name', 'ORDER BY', 'SUM(orders.total) DESC']),
  L(17, 5, 'Условный столбец (CASE WHEN)', 'Профи', 'hard', 45, 'students',
    'Конструкция CASE WHEN условие THEN значение ELSE другое END позволяет создавать вычисляемые категории прямо в SELECT.',
    "SELECT name, CASE WHEN score >= 85 THEN 'Отлично' ELSE 'Норма' END AS grade FROM students;", 'Присвоит каждому ученику текстовую оценку.',
    "Выведи <code>name</code> и новый столбец <code>level</code> через <code>CASE WHEN score >= 90 THEN 'Профи' ELSE 'База' END AS level</code> из <code>students</code>.",
    "Используй CASE WHEN score >= 90 THEN 'Профи' ELSE 'База' END AS level.",
    "<code>SELECT name, CASE WHEN score >= 90 THEN 'Профи' ELSE 'База' END AS level FROM students;</code>",
    "SELECT name, CASE WHEN score >= 90 THEN 'Профи' ELSE 'База' END AS level FROM students;",
    ['SELECT', 'name,', "CASE WHEN score >= 90 THEN 'Профи' ELSE 'База' END", 'AS', 'level', 'FROM', 'students', 'WHERE', 'ORDER BY']),
  L(18, 5, 'Добавить строку (INSERT INTO)', 'Средний', 'mid', 35, 'students',
    'Команда INSERT INTO таблица (столбцы) VALUES (значения) добавляет новую запись в таблицу.',
    "INSERT INTO products (id, title, category, price, stock) VALUES (9, 'Вебкамера', 'Техника', 320, 10);", 'Добавит 9-й товар в каталог products.',
    "Добавь нового ученика в <code>students</code>: <code>id = 9</code>, <code>name = 'Сардор'</code>, <code>group_name = 'A1'</code>, <code>score = 95</code>, <code>typing_cpm = 250</code>, <code>city = 'Ургенч'</code>.",
    'Укажи INSERT INTO students (id, name, group_name, score, typing_cpm, city) VALUES (...).',
    "<code>INSERT INTO students (id, name, group_name, score, typing_cpm, city) VALUES (9, 'Сардор', 'A1', 95, 250, 'Ургенч');</code>",
    "INSERT INTO students (id, name, group_name, score, typing_cpm, city) VALUES (9, 'Сардор', 'A1', 95, 250, 'Ургенч');",
    ['INSERT INTO', 'students', '(id, name, group_name, score, typing_cpm, city)', 'VALUES', "(9, 'Сардор', 'A1', 95, 250, 'Ургенч')", 'DELETE FROM', 'products']),
  L(19, 5, 'Обновить записи (UPDATE ... SET)', 'Средний', 'mid', 35, 'products',
    'Команда UPDATE таблица SET столбец = значение WHERE условие меняет данные в подходящих строках. Всегда пиши WHERE, чтобы не обновить всю таблицу!',
    "UPDATE students SET score = 100 WHERE name = 'Жахонгир';", 'Обновит балл только одному ученику.',
    "Обнови цену (<code>price = 199</code>) у товара с названием <code>title = 'Мышь Wireless'</code> в таблице <code>products</code>.",
    "Напиши UPDATE products SET price = 199 WHERE title = 'Мышь Wireless'.", "<code>UPDATE products SET price = 199 WHERE title = 'Мышь Wireless';</code>",
    "UPDATE products SET price = 199 WHERE title = 'Мышь Wireless';",
    ['UPDATE', 'products', 'SET', 'price = 199', 'WHERE', "title = 'Мышь Wireless'", 'DELETE FROM', 'students']),
  L(20, 5, 'Удалить строки (DELETE FROM)', 'Профи', 'hard', 40, 'orders',
    'Команда DELETE FROM таблица WHERE условие удаляет строки, подходящие под условие. Без WHERE удалятся все строки таблицы.',
    'DELETE FROM students WHERE score < 65;', 'Удалит учеников с баллом ниже 65.',
    "Удали все отменённые заказы (<code>status = 'cancelled'</code>) из таблицы <code>orders</code>.",
    "Используй DELETE FROM orders WHERE status = 'cancelled'.", "<code>DELETE FROM orders WHERE status = 'cancelled';</code>",
    "DELETE FROM orders WHERE status = 'cancelled';",
    ['DELETE FROM', 'orders', 'WHERE', "status = 'cancelled'", "status = 'paid'", 'UPDATE', 'students']),
  L(21, 5, 'Кто ничего не купил (LEFT JOIN + IS NULL)', 'Профи', 'hard', 50, 'students',
    'LEFT JOIN сохраняет все строки левой таблицы, даже если пары в правой нет — там будет NULL. Условие IS NULL отбирает именно такие строки.',
    'SELECT products.title FROM products LEFT JOIN orders ON orders.product_id = products.id WHERE orders.id IS NULL;', 'Покажет товары, которые ни разу не заказывали.',
    'Найди учеников, у которых нет ни одного заказа: выведи <code>students.name</code> из <code>students</code> через <code>LEFT JOIN orders</code> и условие <code>orders.id IS NULL</code>.',
    'Соедини students LEFT JOIN orders ON orders.student_id = students.id и оставь строки, где orders.id IS NULL.',
    '<code>SELECT students.name FROM students LEFT JOIN orders ON orders.student_id = students.id WHERE ___;</code>',
    'SELECT students.name FROM students LEFT JOIN orders ON orders.student_id = students.id WHERE orders.id IS NULL;',
    ['SELECT', 'students.name', 'FROM', 'students', 'LEFT JOIN', 'orders', 'ON', 'orders.student_id = students.id', 'WHERE', 'orders.id IS NULL', 'JOIN'])
];
const CORE_COUNT = LESSONS.length;

const CHEATSHEET = [
  { cmd: 'SELECT / FROM', desc: 'Выбирает указанные столбцы (или * для всех) из таблицы.', code: 'SELECT name, score FROM students;' },
  { cmd: 'DISTINCT', desc: 'Убирает повторяющиеся строки из результата.', code: 'SELECT DISTINCT city FROM students;' },
  { cmd: 'WHERE + AND / OR', desc: 'Фильтрует строки по одному или нескольким условиям.', code: "SELECT title, price FROM products WHERE category = 'Техника' AND price < 500;" },
  { cmd: 'LIKE / BETWEEN / IN', desc: 'Шаблон текста (% — любые символы), диапазон и список значений.', code: "SELECT name, score FROM students WHERE score BETWEEN 80 AND 90 OR city IN ('Хива', 'Ташкент');" },
  { cmd: 'ORDER BY + LIMIT', desc: 'Сортирует результат (ASC/DESC) и ограничивает число строк.', code: 'SELECT name, typing_cpm FROM students ORDER BY typing_cpm DESC LIMIT 3;' },
  { cmd: 'COUNT / SUM / AVG / MIN / MAX', desc: 'Агрегатные функции для подсчёта, суммы, среднего и крайних значений.', code: "SELECT COUNT(*), SUM(total), MAX(total) FROM orders WHERE status = 'paid';" },
  { cmd: 'GROUP BY + HAVING', desc: 'Группирует строки и фильтрует готовые группы.', code: 'SELECT city, COUNT(*) FROM students GROUP BY city HAVING COUNT(*) > 1;' },
  { cmd: 'JOIN ... ON (2 и 3 таблицы)', desc: 'Объединяет связанные таблицы по ключам PK = FK.', code: 'SELECT students.name, products.title, orders.total FROM orders JOIN students ON orders.student_id = students.id JOIN products ON orders.product_id = products.id;' },
  { cmd: 'LEFT JOIN + IS NULL', desc: 'Находит строки без пары в другой таблице.', code: 'SELECT students.name FROM students LEFT JOIN orders ON orders.student_id = students.id WHERE orders.id IS NULL;' },
  { cmd: 'CASE WHEN ... END', desc: 'Создаёт вычисляемый столбец по условию прямо в SELECT.', code: "SELECT name, CASE WHEN score >= 90 THEN 'Профи' ELSE 'База' END AS level FROM students;" },
  { cmd: 'INSERT INTO ... VALUES', desc: 'Добавляет новую строку в таблицу.', code: "INSERT INTO students (id, name, group_name, score, typing_cpm, city) VALUES (9, 'Сардор', 'A1', 95, 250, 'Ургенч');" },
  { cmd: 'UPDATE ... SET ... WHERE', desc: 'Изменяет значения у строк по условию. Без WHERE изменятся все строки!', code: "UPDATE products SET price = 199 WHERE title = 'Мышь Wireless';" },
  { cmd: 'DELETE FROM ... WHERE', desc: 'Удаляет строки по условию. Без WHERE удалится всё!', code: "DELETE FROM orders WHERE status = 'cancelled';" }
];
const SANDBOX_PRESETS = [
  { label: 'Топ учеников по баллам', sql: 'SELECT name, group_name, score, typing_cpm FROM students ORDER BY score DESC;' },
  { label: 'Выручка по категориям', sql: "SELECT products.category, SUM(orders.total) AS revenue FROM orders JOIN products ON orders.product_id = products.id WHERE orders.status = 'paid' GROUP BY products.category ORDER BY revenue DESC;" },
  { label: 'Средний балл по городам', sql: 'SELECT city, COUNT(*) AS cnt, AVG(score) AS avg_score FROM students GROUP BY city ORDER BY avg_score DESC;' },
  { label: 'Все оплаченные заказы', sql: "SELECT orders.id, students.name, orders.total FROM orders JOIN students ON orders.student_id = students.id WHERE orders.status = 'paid' ORDER BY orders.total DESC;" },
  { label: 'Кто что купил (3 таблицы)', sql: "SELECT students.name, products.title, orders.qty, orders.total FROM orders JOIN students ON orders.student_id = students.id JOIN products ON orders.product_id = products.id WHERE orders.status = 'paid' ORDER BY orders.total DESC;" }
];

/* ================= SQL-ДВИЖОК ================= */
let AMBIG = null;   // неоднозначные столбцы текущего запроса
let QTABLES = null; // таблицы и псевдонимы, подключённые в запросе

const KNOWN_TYPOS = { FORM: 'FROM', FRM: 'FROM', WEHRE: 'WHERE', WHRE: 'WHERE', WERE: 'WHERE', SLECT: 'SELECT', SELCT: 'SELECT', SELEKT: 'SELECT', GRUP: 'GROUP', GROPU: 'GROUP', GRUOP: 'GROUP', ODER: 'ORDER', ORDR: 'ORDER', ORDRE: 'ORDER', HAVNG: 'HAVING', HAVIN: 'HAVING', LIMT: 'LIMIT', LIMTI: 'LIMIT', DISTICT: 'DISTINCT', DISTINKT: 'DISTINCT', JION: 'JOIN', JOINN: 'JOIN', UPDAT: 'UPDATE', DELET: 'DELETE', INSRT: 'INSERT', VALUS: 'VALUES', COUT: 'COUNT' };

function splitTopLevel(str, sep) {
  const out = []; let cur = '', q = '', depth = 0;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (q) { cur += ch; if (ch === q) q = ''; continue; }
    if (ch === "'" || ch === '"') { q = ch; cur += ch; }
    else if (ch === '(') { depth++; cur += ch; }
    else if (ch === ')') { depth = Math.max(0, depth - 1); cur += ch; }
    else if (depth === 0 && ch === sep) { out.push(cur.trim()); cur = ''; }
    else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
function splitByKeyword(str, kw) {
  const res = []; let cur = '', q = '', depth = 0;
  const re = new RegExp('^\\s+' + kw + '\\s+', 'i');
  const isAnd = kw.toUpperCase() === 'AND';
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (q) { cur += ch; if (ch === q) q = ''; continue; }
    if (ch === "'" || ch === '"') { q = ch; cur += ch; continue; }
    if (ch === '(') { depth++; cur += ch; continue; }
    if (ch === ')') { depth = Math.max(0, depth - 1); cur += ch; continue; }
    if (depth === 0) {
      const m = str.slice(i).match(re);
      if (m && !(isAnd && /\bBETWEEN\s+\S+$/i.test(cur))) { res.push(cur.trim()); cur = ''; i += m[0].length - 1; continue; }
    }
    cur += ch;
  }
  if (cur.trim()) res.push(cur.trim());
  return res;
}
function stripOuterParens(c) {
  c = c.trim();
  while (c.charAt(0) === '(' && c.charAt(c.length - 1) === ')') {
    let d = 0, q = '', wraps = true;
    for (let i = 0; i < c.length; i++) {
      const ch = c[i];
      if (q) { if (ch === q) q = ''; continue; }
      if (ch === "'" || ch === '"') { q = ch; continue; }
      if (ch === '(') d++; else if (ch === ')') { d--; if (d === 0 && i < c.length - 1) { wraps = false; break; } }
    }
    if (!wraps) break;
    c = c.slice(1, -1).trim();
  }
  return c;
}

function getField(row, expr) {
  const key = String(expr).trim();
  const low = key.toLowerCase();
  if (key.indexOf('.') < 0 && AMBIG && row.__src && AMBIG.has(low)) {
    throw new Error('Столбец «' + key + '» есть сразу в нескольких таблицах — укажи, из какой именно, например students.' + key + ' или orders.' + key + '.');
  }
  if (Object.prototype.hasOwnProperty.call(row, key)) return row[key];
  for (const k of Object.keys(row)) if (k.toLowerCase() === low) return row[k];
  if (key.indexOf('.') >= 0) {
    const pref = low.split('.')[0];
    if (QTABLES && row.__src && !QTABLES.has(pref)) throw new Error('Таблица «' + pref + '» не подключена к запросу. Добавь её через JOIN ... ON.');
  }
  const short = low.indexOf('.') >= 0 ? low.split('.').pop() : low;
  for (const k of Object.keys(row)) if (k.toLowerCase() === short || k.toLowerCase().endsWith('.' + short)) return row[k];
  throw new Error('Неизвестный столбец «' + key + '». Проверь название в схеме таблицы.');
}
function parseLiteral(tok) {
  const t = String(tok).trim();
  if ((t.charAt(0) === "'" && t.charAt(t.length - 1) === "'" && t.length >= 2) || (t.charAt(0) === '"' && t.charAt(t.length - 1) === '"' && t.length >= 2)) return t.slice(1, -1);
  if (/^-?\d+(\.\d+)?$/.test(t)) return Number(t);
  if (/^null$/i.test(t)) return null;
  return undefined;
}
function isNum(v) { return typeof v === 'number' || (typeof v === 'string' && v.trim() !== '' && !isNaN(Number(v))); }
function cmpVals(a, b) { return isNum(a) && isNum(b) ? Number(a) - Number(b) : String(a).localeCompare(String(b), 'ru'); }

function evalCond(row, condStr) {
  const c = stripOuterParens(condStr);
  const orP = splitByKeyword(c, 'OR'); if (orP.length > 1) return orP.some(p => evalCond(row, p));
  const andP = splitByKeyword(c, 'AND'); if (andP.length > 1) return andP.every(p => evalCond(row, p));
  const notM = c.match(/^NOT\s+(.+)$/i); if (notM) return !evalCond(row, notM[1]);

  const nullM = c.match(/^([\w.]+)\s+IS\s+(NOT\s+)?NULL$/i);
  if (nullM) { const v = getField(row, nullM[1]); const isN = v === null || v === undefined; return nullM[2] ? !isN : isN; }
  const betM = c.match(/^([\w.]+)\s+(NOT\s+)?BETWEEN\s+(.+?)\s+AND\s+(.+)$/i);
  if (betM) {
    const v = getField(row, betM[1]); if (v == null) return false;
    const inR = cmpVals(v, parseLiteral(betM[3])) >= 0 && cmpVals(v, parseLiteral(betM[4])) <= 0;
    return betM[2] ? !inR : inR;
  }
  const likeM = c.match(/^([\w.]+)\s+(NOT\s+)?LIKE\s+(['"])(.*)\3$/i);
  if (likeM) {
    const v = getField(row, likeM[1]); if (v == null) return false;
    const pat = '^' + likeM[4].replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*').replace(/_/g, '.') + '$';
    const ok = new RegExp(pat, 'i').test(String(v));
    return likeM[2] ? !ok : ok;
  }
  const inM = c.match(/^([\w.]+)\s+(NOT\s+)?IN\s*\((.+)\)$/i);
  if (inM) {
    const v = getField(row, inM[1]); if (v == null) return false;
    const ok = splitTopLevel(inM[3], ',').map(parseLiteral).some(x => x != null && x == v);
    return inM[2] ? !ok : ok;
  }
  const cmpM = c.match(/^(.+?)\s*(!=|<>|>=|<=|=|>|<)\s*(.+)$/);
  if (!cmpM) throw new Error('Не удалось разобрать условие «' + c + '». Проверь операторы (=, >, <, >=, <=, LIKE, BETWEEN, IN) и кавычки у текста.');
  const left = getField(row, cmpM[1]);
  let right = parseLiteral(cmpM[3]);
  if (right === undefined) {
    if (/^[\w.]+$/.test(cmpM[3].trim())) right = getField(row, cmpM[3]);
    else throw new Error('Не понял значение «' + cmpM[3].trim() + '». Текст берут в одинарные кавычки, числа пишут без кавычек.');
  }
  if (left == null || right == null) return false;
  const d = cmpVals(left, right), op = cmpM[2];
  if (op === '=') return d === 0 || left == right;
  if (op === '!=' || op === '<>') return !(d === 0 || left == right);
  if (op === '>') return d > 0; if (op === '<') return d < 0; if (op === '>=') return d >= 0; return d <= 0;
}

function evalAgg(spec, gRows) {
  const fn = spec.fn, arg = spec.arg;
  if (fn === 'COUNT') return arg === '*' ? gRows.length : gRows.filter(r => getField(r, arg) != null).length;
  const vals = gRows.map(r => getField(r, arg)).filter(v => v != null);
  if (!vals.length) return null;
  if (fn === 'MIN' || fn === 'MAX') {
    const sorted = vals.slice().sort(cmpVals);
    return fn === 'MIN' ? sorted[0] : sorted[sorted.length - 1];
  }
  const nums = vals.map(Number).filter(Number.isFinite);
  if (!nums.length) return null;
  const sum = nums.reduce((a, b) => a + b, 0);
  return Math.round((fn === 'SUM' ? sum : sum / nums.length) * 100) / 100;
}
function evalCaseExpr(row, expr) {
  const m = expr.match(/^CASE\s+(.+?)\s+END$/i);
  if (!m) return undefined;
  let body = m[1].trim(), elseVal = null;
  const elseM = body.match(/\s+ELSE\s+(.+)$/i);
  if (elseM) { const lit = parseLiteral(elseM[1]); elseVal = lit !== undefined ? lit : getField(row, elseM[1]); body = body.slice(0, elseM.index).trim(); }
  const whenRe = /WHEN\s+(.+?)\s+THEN\s+(.+?)(?=\s+WHEN\s+|$)/gi;
  let wm;
  while ((wm = whenRe.exec(body)) !== null) {
    if (evalCond(row, wm[1])) { const lit = parseLiteral(wm[2]); return lit !== undefined ? lit : getField(row, wm[2]); }
  }
  return elseVal;
}

function precheckSql(sql) {
  const s = String(sql || '').trim();
  if (!s) return 'Редактор пуст — напиши SQL-запрос или собери его из блоков.';
  let bare = '', q = '';
  for (const ch of s) { if (q) { if (ch === q) q = ''; continue; } if (ch === "'" || ch === '"') { q = ch; continue; } bare += ch; }
  if (q) return 'Не закрыта кавычка: текст в условиях берут в одинарные кавычки с обеих сторон, например \'Ургенч\'.';
  let d = 0; for (const ch of bare) { if (ch === '(') d++; else if (ch === ')') { d--; if (d < 0) break; } }
  if (d !== 0) return 'Скобки не сбалансированы: на каждую «(» нужна своя «)».';
  if (/;/.test(bare.replace(/;+\s*$/, ''))) return 'В редакторе должен быть один запрос. Убери лишнюю «;» или выполняй запросы по одному.';
  if (/==/.test(bare)) return 'В SQL сравнение пишется одним знаком равенства «=», а не «==».';
  const first = (s.match(/^[A-Za-z_]+/) || [''])[0].toUpperCase();
  if (!['SELECT', 'INSERT', 'UPDATE', 'DELETE'].includes(first)) {
    const guess = ['SELECT', 'INSERT', 'UPDATE', 'DELETE'].find(k => lev(first, k) <= 2);
    return 'Запрос должен начинаться с SELECT, INSERT INTO, UPDATE или DELETE FROM.' + (guess ? ' Возможно, ты имел в виду ' + guess + '?' : '');
  }
  for (const w of (bare.match(/[A-Za-z_]+/g) || [])) {
    const fix = KNOWN_TYPOS[w.toUpperCase()];
    if (fix) return 'Похоже на опечатку: «' + w + '». Возможно, нужно ' + fix + '.';
  }
  if (first === 'SELECT') {
    if (/^SELECT\s+(DISTINCT\s+)?FROM\b/i.test(bare)) return 'После SELECT нужно указать столбцы (или *), и только потом FROM.';
    if (!/\bFROM\b/i.test(bare)) return 'В запросе нет FROM — укажи, из какой таблицы брать данные.';
    if (/,\s*FROM\b/i.test(bare)) return 'Лишняя запятая перед FROM — после последнего столбца запятая не нужна.';
  }
  return null;
}

function runSQL(rawSql, opts) {
  opts = opts || {};
  const db = opts.db || cloneDb();
  const pre = precheckSql(rawSql);
  if (pre) throw new Error(pre);
  const sql = String(rawSql).trim().replace(/;+\s*$/, '').replace(/\s+/g, ' ');
  const colsOf = t => db[t].cols.map(c => c.name);
  const needTable = (n, raw) => { if (!db[n]) throw new Error('Таблица «' + raw + '» не найдена. Доступны: ' + Object.keys(db).join(', ') + '.'); };

  const insM = sql.match(/^INSERT\s+INTO\s+([a-zA-Z_]\w*)\s*\(([^)]*)\)\s*VALUES\s*\((.*)\)$/i);
  if (insM) {
    const t = insM[1].toLowerCase(); needTable(t, insM[1]);
    const cols = splitTopLevel(insM[2], ',').map(c => c.trim());
    const vals = splitTopLevel(insM[3], ',').map(v => {
      const p = parseLiteral(v);
      if (p === undefined) throw new Error('Не понял значение «' + v + '». Текст берут в одинарные кавычки, числа пишут без кавычек.');
      return p;
    });
    if (cols.length !== vals.length) throw new Error('Столбцов указано ' + cols.length + ', а значений ' + vals.length + ' — их должно быть поровну.');
    const row = {}; colsOf(t).forEach(c => { row[c] = null; });
    cols.forEach((c, i) => {
      const meta = db[t].cols.find(m => m.name.toLowerCase() === c.toLowerCase());
      if (!meta) throw new Error('В таблице ' + t + ' нет столбца «' + c + '». Есть: ' + colsOf(t).join(', ') + '.');
      if (meta.type === 'INT' && vals[i] !== null && typeof vals[i] !== 'number') throw new Error('Столбец ' + meta.name + ' числовой (INT) — значение нужно писать числом без кавычек.');
      row[meta.name] = vals[i];
    });
    const pk = db[t].cols.find(c => c.key === 'PK');
    if (pk && db[t].rows.some(r => r[pk.name] === row[pk.name])) throw new Error('Строка с ' + pk.name + ' = ' + row[pk.name] + ' уже есть в таблице ' + t + ': первичный ключ должен быть уникальным.');
    db[t].rows.push(row);
    return { columns: colsOf(t), aliased: colsOf(t).map(() => false), rows: db[t].rows.map(r => Object.assign({}, r)), dml: 'Добавлена 1 строка в ' + t };
  }
  const updM = sql.match(/^UPDATE\s+([a-zA-Z_]\w*)\s+SET\s+(.+?)(?:\s+WHERE\s+(.+))?$/i);
  if (updM) {
    const t = updM[1].toLowerCase(); needTable(t, updM[1]);
    const assigns = splitTopLevel(updM[2], ',').map(a => {
      const am = a.match(/^(\w+)\s*=\s*(.+)$/);
      if (!am) throw new Error('Проверь присваивание в SET: «' + a + '». Нужно столбец = значение.');
      const meta = db[t].cols.find(m => m.name.toLowerCase() === am[1].toLowerCase());
      if (!meta) throw new Error('В таблице ' + t + ' нет столбца «' + am[1] + '».');
      const lit = parseLiteral(am[2]);
      if (lit === undefined) throw new Error('Значение «' + am[2] + '» не распознано: текст берут в одинарные кавычки, числа пишут без кавычек.');
      if (meta.type === 'INT' && lit !== null && typeof lit !== 'number') throw new Error('Столбец ' + meta.name + ' числовой (INT) — значение нужно писать числом.');
      return { col: meta.name, val: lit };
    });
    const hits = db[t].rows.filter(r => !updM[3] || evalCond(r, updM[3]));
    hits.forEach(r => assigns.forEach(a => { r[a.col] = a.val; }));
    return { columns: colsOf(t), aliased: colsOf(t).map(() => false), rows: db[t].rows.map(r => Object.assign({}, r)), dml: 'Обновлено строк в ' + t + ': ' + hits.length + (updM[3] ? '' : '. Внимание: без WHERE изменяются ВСЕ строки!') };
  }
  const delM = sql.match(/^DELETE\s+FROM\s+([a-zA-Z_]\w*)(?:\s+WHERE\s+(.+))?$/i);
  if (delM) {
    const t = delM[1].toLowerCase(); needTable(t, delM[1]);
    const keep = db[t].rows.filter(r => delM[2] ? !evalCond(r, delM[2]) : false);
    const removed = db[t].rows.length - keep.length;
    db[t].rows = keep;
    return { columns: colsOf(t), aliased: colsOf(t).map(() => false), rows: keep.map(r => Object.assign({}, r)), dml: 'Удалено строк из ' + t + ': ' + removed + (delM[2] ? '' : '. Внимание: без WHERE удаляются ВСЕ строки!') };
  }
  if (!/^SELECT\s+/i.test(sql)) throw new Error('Не удалось разобрать команду. Поддерживаются SELECT, INSERT INTO, UPDATE и DELETE FROM.');

  const re = /^SELECT\s+(DISTINCT\s+)?(.+?)\s+FROM\s+([a-zA-Z_]\w*)(?:\s+(?:AS\s+)?(?!INNER\b|LEFT\b|JOIN\b|WHERE\b|GROUP\b|HAVING\b|ORDER\b|LIMIT\b)([a-zA-Z_]\w*))?((?:\s+(?:(?:INNER|LEFT)\s+)?JOIN\s+[a-zA-Z_]\w*(?:\s+(?:AS\s+)?(?!ON\b)[a-zA-Z_]\w*)?\s+ON\s+[\w.]+\s*=\s*[\w.]+)*)(?:\s+WHERE\s+(.+?))?(?:\s+GROUP\s+BY\s+([\w.,\s]+?))?(?:\s+HAVING\s+(.+?))?(?:\s+ORDER\s+BY\s+(.+?))?(?:\s+LIMIT\s+(\d+))?$/i;
  const m = sql.match(re);
  if (!m) throw new Error('Проверь порядок частей запроса: SELECT … FROM … [JOIN … ON …] [WHERE …] [GROUP BY …] [HAVING …] [ORDER BY …] [LIMIT …]. Частая причина — пропущен пробел, запятая или ON после JOIN.');

  const isDistinct = Boolean(m[1]), selectRaw = m[2].trim();
  const baseTbl = m[3].toLowerCase(), baseAlias = (m[4] || baseTbl).toLowerCase();
  const joinsRaw = (m[5] || '').trim(), whereClause = m[6], groupClause = m[7], havingClause = m[8], orderClause = m[9];
  const limitNum = m[10] ? Number(m[10]) : null;
  needTable(baseTbl, m[3]);

  AMBIG = new Set(); QTABLES = new Set([baseTbl, baseAlias]);
  try {
    let rows = db[baseTbl].rows.map(r => {
      const o = { __src: true };
      for (const k of Object.keys(r)) { o[k] = r[k]; o[baseAlias + '.' + k] = r[k]; o[baseTbl + '.' + k] = r[k]; }
      return o;
    });
    const joinedTables = [];
    if (joinsRaw) {
      const jRe = /(?:(INNER|LEFT)\s+)?JOIN\s+([a-zA-Z_]\w*)(?:\s+(?:AS\s+)?(?!ON\b)([a-zA-Z_]\w*))?\s+ON\s+([\w.]+)\s*=\s*([\w.]+)/gi;
      let jm;
      while ((jm = jRe.exec(joinsRaw)) !== null) {
        const type = (jm[1] || 'INNER').toUpperCase(), jt = jm[2].toLowerCase(), ja = (jm[3] || jt).toLowerCase();
        needTable(jt, jm[2]);
        joinedTables.push(jt); QTABLES.add(jt); QTABLES.add(ja);
        db[jt].cols.forEach(c => { if (rows.length && Object.prototype.hasOwnProperty.call(rows[0], c.name)) AMBIG.add(c.name.toLowerCase()); });
        const joined = [];
        for (const r1 of rows) {
          let matched = false;
          for (const r2 of db[jt].rows) {
            const merged = Object.assign({}, r1);
            for (const k of Object.keys(r2)) { if (!(k in merged)) merged[k] = r2[k]; merged[ja + '.' + k] = r2[k]; merged[jt + '.' + k] = r2[k]; }
            if (getField(merged, jm[4]) == getField(merged, jm[5])) { joined.push(merged); matched = true; }
          }
          if (!matched && type === 'LEFT') {
            const merged = Object.assign({}, r1);
            db[jt].cols.forEach(c => { if (!(c.name in merged)) merged[c.name] = null; merged[ja + '.' + c.name] = null; merged[jt + '.' + c.name] = null; });
            joined.push(merged);
          }
        }
        rows = joined;
      }
    }
    if (whereClause) rows = rows.filter(r => evalCond(r, whereClause));

    const rawCols = selectRaw === '*' ? null : splitTopLevel(selectRaw, ',');
    const specs = rawCols ? rawCols.map(c => {
      const asM = c.match(/^(.+?)\s+AS\s+([a-zA-Z_]\w*)$/i);
      const expr = (asM ? asM[1] : c).trim();
      if (!asM && /^[\w.]+\s+[\w.]+$/.test(expr) && !/^(DISTINCT)\b/i.test(expr)) throw new Error('Похоже, между столбцами пропущена запятая: «' + expr + '». Столбцы в SELECT перечисляют через запятую.');
      const aggM = expr.match(/^(COUNT|SUM|AVG|MIN|MAX)\s*\(\s*(\*|[\w.]+)\s*\)$/i);
      const label = (asM ? asM[2] : (expr.indexOf('.') >= 0 && !/\(/.test(expr) ? expr.split('.').pop() : expr)).trim();
      return { expr, label, aliased: Boolean(asM), agg: aggM ? { fn: aggM[1].toUpperCase(), arg: aggM[2] } : null };
    }) : null;
    const hasAgg = specs && specs.some(s => s.agg);
    let columns = [], aliased = [], outRows = [];

    const orders = orderClause ? splitTopLevel(orderClause, ',').map(part => {
      const om = part.match(/^(.+?)(?:\s+(ASC|DESC))?$/i);
      return { col: om[1].trim(), desc: Boolean(om[2] && om[2].toUpperCase() === 'DESC') };
    }) : [];
    const sortItems = (items, valOf) => items.sort((a, b) => {
      for (const o of orders) {
        const va = valOf(a, o.col), vb = valOf(b, o.col);
        if (va == null && vb == null) continue; if (va == null) return o.desc ? 1 : -1; if (vb == null) return o.desc ? -1 : 1;
        const c = cmpVals(va, vb); if (c !== 0) return o.desc ? -c : c;
      }
      return 0;
    });

    if (groupClause || hasAgg) {
      if (!specs) throw new Error('С GROUP BY нужно перечислить столбцы и агрегаты, а не писать *.');
      const groupCols = groupClause ? splitTopLevel(groupClause, ',') : [];
      const groups = new Map();
      for (const r of rows) {
        const k = groupCols.length ? JSON.stringify(groupCols.map(gc => getField(r, gc))) : '__ALL__';
        if (!groups.has(k)) groups.set(k, []);
        groups.get(k).push(r);
      }
      if (!rows.length && !groupCols.length) groups.set('__ALL__', []);
      columns = specs.map(s => s.label); aliased = specs.map(s => s.aliased);
      const items = [];
      for (const g of groups.values()) {
        const out = {}, env = {};
        specs.forEach(s => {
          if (!s.agg && groupCols.length && !groupCols.some(gc => gc.toLowerCase() === s.expr.toLowerCase() || gc.toLowerCase().split('.').pop() === s.expr.toLowerCase().split('.').pop()))
            throw new Error('Столбец «' + s.expr + '» нужно добавить в GROUP BY или обернуть в агрегатную функцию (COUNT, SUM, AVG…).');
          const v = s.agg ? evalAgg(s.agg, g) : (g.length ? getField(g[0], s.expr) : null);
          out[s.label] = v; env[s.label] = v; env[s.expr] = v;
          if (s.expr.indexOf('.') >= 0) env[s.expr.split('.').pop()] = v;
        });
        if (havingClause) {
          const hv = havingClause.replace(/(COUNT|SUM|AVG|MIN|MAX)\s*\(\s*(\*|[\w.]+)\s*\)/gi, (f, fn, arg) => { const v = evalAgg({ fn: fn.toUpperCase(), arg }, g); return v == null ? 'NULL' : String(v); });
          const cm = hv.match(/^(-?\d+(?:\.\d+)?)\s*(!=|<>|>=|<=|=|>|<)\s*(-?\d+(?:\.\d+)?)$/);
          if (cm) {
            const a = Number(cm[1]), b = Number(cm[3]), op = cm[2];
            const ok = op === '=' ? a === b : (op === '!=' || op === '<>') ? a !== b : op === '>' ? a > b : op === '<' ? a < b : op === '>=' ? a >= b : a <= b;
            if (!ok) continue;
          } else if (!evalCond(env, hv)) continue;
        }
        items.push({ out, env });
      }
      if (orders.length) sortItems(items, (it, col) => getField(it.env, col));
      outRows = items.map(i => i.out);
    } else {
      let items;
      if (!specs) {
        columns = colsOf(baseTbl); joinedTables.forEach(jt => colsOf(jt).forEach(c => { if (!columns.includes(c)) columns.push(c); }));
        aliased = columns.map(() => false);
        items = rows.map(r => { const o = {}; columns.forEach(c => { o[c] = r[c]; }); return { src: r, out: o }; });
      } else {
        columns = specs.map(s => s.label); aliased = specs.map(s => s.aliased);
        items = rows.map(r => { const o = {}; specs.forEach(s => { o[s.label] = /^CASE\s+/i.test(s.expr) ? evalCaseExpr(r, s.expr) : getField(r, s.expr); }); return { src: r, out: o }; });
      }
      if (isDistinct) { const seen = new Set(); items = items.filter(it => { const sig = JSON.stringify(columns.map(c => it.out[c])); if (seen.has(sig)) return false; seen.add(sig); return true; }); }
      if (orders.length) sortItems(items, (it, col) => { try { return getField(it.src, col); } catch (e) { return getField(it.out, col); } });
      outRows = items.map(i => i.out);
    }
    if (limitNum !== null) outRows = outRows.slice(0, limitNum);
    return { columns, aliased, rows: outRows };
  } finally { AMBIG = null; QTABLES = null; }
}

/* Сравнение результата ученика с эталоном */
function diagnoseDiff(actual, expected, orderMatters) {
  if (actual.columns.length !== expected.columns.length)
    return { ok: false, msg: 'Ожидалось столбцов: ' + expected.columns.length + ' (' + expected.columns.join(', ') + '), а в твоём запросе: ' + actual.columns.length + ' (' + actual.columns.join(', ') + ').' };
  if (actual.rows.length !== expected.rows.length)
    return { ok: false, msg: 'Ожидалось строк: ' + expected.rows.length + ', а получилось: ' + actual.rows.length + '. Проверь условие WHERE / LIMIT / GROUP BY / JOIN.' };
  const nv = v => (v == null ? 'NULL' : String(v));
  const norm = (res, r) => JSON.stringify(res.columns.map(c => nv(r[c])));
  const a = actual.rows.map(r => norm(actual, r)), e = expected.rows.map(r => norm(expected, r));
  const sameSet = a.slice().sort().join('|') === e.slice().sort().join('|');
  if (!sameSet) return { ok: false, msg: 'Данные в строках отличаются от ожидаемых. Открой вкладку «Ожидаемый результат» и сравни; расхождения подсвечены красным.' };
  for (let i = 0; i < expected.columns.length; i++) {
    if (expected.aliased && expected.aliased[i] && actual.columns[i].toLowerCase() !== expected.columns[i].toLowerCase())
      return { ok: false, msg: 'Данные верные, но столбец должен называться «' + expected.columns[i] + '» (а у тебя «' + actual.columns[i] + '»). Задай имя через AS.' };
  }
  if (orderMatters && !a.every((v, i) => v === e[i])) return { ok: false, msg: 'Набор строк верный, но порядок другой. Проверь ORDER BY (ASC / DESC).' };
  return { ok: true };
}

/* Токенизатор блоков для сгенерированных уроков (числа и * тоже блоки!) */
function tokenizeForBlocks(sql) {
  const parts = sql.replace(/;\s*$/, '').match(/GROUP\s+BY|ORDER\s+BY|LEFT\s+JOIN|'[^']*'|\d+(?:\.\d+)?|[A-Za-z_][A-Za-z0-9_.*()]*|>=|<=|!=|<>|[=<>(),*]/gi) || [];
  const merged = [];
  for (let i = 0; i < parts.length; i++) {
    if (parts[i] === ',' && merged.length) merged[merged.length - 1] += ',';
    else merged.push(parts[i]);
  }
  return merged;
}
function starterSql(l) {
  const s = l.solution || '';
  if (/^INSERT/i.test(s)) return 'INSERT INTO ' + l.table + ' () VALUES ();';
  if (/^UPDATE/i.test(s)) return 'UPDATE ' + l.table + ' SET  WHERE ;';
  if (/^DELETE/i.test(s)) return 'DELETE FROM ' + l.table + ' WHERE ;';
  return 'SELECT  FROM ' + l.table + ';';
}

/* ================= ПРИЛОЖЕНИЕ ================= */
const ART = {
  waves: '<div class="card-bg-art" aria-hidden="true"><svg viewBox="0 0 1000 260" preserveAspectRatio="none"><defs><linearGradient id="slW1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0ea5e9" stop-opacity="0"/><stop offset=".35" stop-color="#0ea5e9" stop-opacity=".14"/><stop offset=".7" stop-color="#38bdf8" stop-opacity=".12"/><stop offset="1" stop-color="#10b981" stop-opacity="0"/></linearGradient><linearGradient id="slW2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0ea5e9" stop-opacity="0"/><stop offset=".3" stop-color="#38bdf8" stop-opacity=".42"/><stop offset=".68" stop-color="#38bdf8" stop-opacity=".34"/><stop offset="1" stop-color="#34d399" stop-opacity="0"/></linearGradient></defs><g class="silk-a"><path d="M-40 185C180 95 360 235 580 140S880 180 1040 120L1040 260-40 260Z" fill="url(#slW1)"/><path d="M-40 185C180 95 360 235 580 140S880 180 1040 120" fill="none" stroke="url(#slW2)" stroke-width="1.8"/><path d="M-40 202C190 115 370 248 590 156S890 196 1040 138" fill="none" stroke="url(#slW2)" stroke-width="1.1"/></g><g class="silk-b"><path d="M-40 135C210 215 420 55 650 150S920 105 1040 145" fill="none" stroke="url(#slW2)" stroke-width="1.4"/></g></svg></div>',
  orbits: '<div class="card-bg-art" aria-hidden="true"><svg viewBox="0 0 560 360" preserveAspectRatio="xMaxYMin slice"><defs><radialGradient id="slO1" cx=".88" cy=".18" r=".55"><stop offset="0" stop-color="#0ea5e9" stop-opacity=".22"/><stop offset="1" stop-color="#0ea5e9" stop-opacity="0"/></radialGradient><linearGradient id="slO2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38bdf8" stop-opacity=".36"/><stop offset="1" stop-color="#10b981" stop-opacity=".05"/></linearGradient></defs><rect width="560" height="360" fill="url(#slO1)"/><g class="halo-g"><circle cx="490" cy="68" r="76" fill="none" stroke="url(#slO2)" stroke-width="1.3"/><circle cx="490" cy="68" r="126" fill="none" stroke="url(#slO2)" stroke-width="1.1"/><circle cx="490" cy="68" r="182" fill="none" stroke="url(#slO2)" stroke-width=".95"/></g></svg></div>',
  streams: '<div class="card-bg-art" aria-hidden="true"><svg viewBox="0 0 560 360" preserveAspectRatio="none"><defs><linearGradient id="slS1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#38bdf8" stop-opacity="0"/><stop offset=".35" stop-color="#38bdf8" stop-opacity=".34"/><stop offset=".72" stop-color="#10b981" stop-opacity=".3"/><stop offset="1" stop-color="#10b981" stop-opacity="0"/></linearGradient><linearGradient id="slS2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38bdf8" stop-opacity=".1"/><stop offset="1" stop-color="#10b981" stop-opacity="0"/></linearGradient></defs><g class="silk-a"><path d="M-30 95C120 25 240 180 410 95S530 110 590 85L590 145C510 175 455 120 390 150S110 85-30 145Z" fill="url(#slS2)"/><path d="M-30 95C120 25 240 180 410 95S530 110 590 85" fill="none" stroke="url(#slS1)" stroke-width="1.6"/><path d="M-30 115C120 45 240 200 410 115S530 130 590 105" fill="none" stroke="url(#slS1)" stroke-width="1.1"/></g><g class="silk-b"><path d="M-30 280C160 210 310 330 590 245" fill="none" stroke="url(#slS1)" stroke-width="1.3"/></g></svg></div>'
};
const ART_MAP = { waves: 'waves', aurora: 'waves', orbits: 'orbits', circuit: 'orbits', streams: 'streams', diagonals: 'streams' };
const artOf = v => ART[ART_MAP[v] || 'waves'];

const ICONS = {
  db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6"/>',
  map: '<path d="M3 6l6-2.5 6 2.5 6-2.5v14.5l-6 2.5-6-2.5-6 2.5V6zM9 3.5v14.5M15 6v14.5"/>',
  code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15"/>',
  table: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18M9 9v11M15 9v11"/>',
  book: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11a2 2 0 0 1 2 2v14a2 2 0 0 0-2-1.5H4V5.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13a2 2 0 0 0-2 2v14a2 2 0 0 1 2-1.5h7V5.5z"/>',
  play: '<polygon points="6,4 20,12 6,20" fill="currentColor"/>',
  bulb: '<path d="M9 18h6m-5 3h4M8 15a7 7 0 1 1 8 0v2H8z"/>',
  sparkle: '<path d="M12 3l2 5.4L19.4 10.4 14 12.4 12 17.8l-2-5.4-5.4-2 5.4-2L12 3z"/>',
  check: '<path d="M5 12.5l4.2 4.2L19 7" stroke-width="2.2"/>',
  alert: '<path d="M12 9v4m0 4h.01M10.3 3.9L2 18a1.5 1.5 0 0 0 1.3 2.2h17.4A1.5 1.5 0 0 0 22 18L13.7 3.9a1.5 1.5 0 0 0-3.4 0z"/>',
  back: '<path d="M19 12H5m6-6-6 6 6 6" stroke-width="2"/>', next: '<path d="M5 12h14m-6-6 6 6-6 6" stroke-width="2"/>',
  trash: '<path d="M4 7h16M9 7V5h6v2m2 0v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V7h10z"/>',
  download: '<path d="M12 3v12m0 0l-4-4m4 4l4-4M4.5 16.5v2.5a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-2.5"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8m-3 0h3v3m-5 2l2 2"/>',
  refresh: '<path d="M4 12a8 8 0 0 1 13.7-5.6M20 12a8 8 0 0 1-13.7 5.6"/><path d="M16.8 3.6v3.6h-3.6M7.2 20.4v-3.6h3.6"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
  award: '<circle cx="12" cy="8" r="5"/><path d="M8.5 12.5L7 21l5-2.5L17 21l-1.5-8.5"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/>',
  flame: '<path d="M12 3c1 3.5 4.5 5 4.5 9.5A4.5 4.5 0 0 1 12 17a4.5 4.5 0 0 1-4.5-4.5C7.5 10 9 9 9.5 7c1 .8 1.5 1.8 1.5 3 0-2.5.2-5 1-7z"/>'
};
function ic(name, s) {
  s = s || 16;
  return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
}
function highlightSQL(sql) {
  const re = /('[^']*'?|"[^"]*"?)|(--[^\n]*)|\b(\d+(?:\.\d+)?)\b|\b(COUNT|SUM|AVG|MIN|MAX)\b(?=\s*\()|\b(students|products|orders)\b|\b(SELECT|DISTINCT|FROM|WHERE|AND|OR|NOT|ORDER|BY|GROUP|HAVING|INNER|LEFT|JOIN|ON|AS|LIMIT|DESC|ASC|LIKE|IN|IS|NULL|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CASE|WHEN|THEN|ELSE|END|BETWEEN)\b/gi;
  let out = '', last = 0, m;
  while ((m = re.exec(sql)) !== null) {
    out += esc(sql.slice(last, m.index));
    const cls = m[1] ? 'hl-str' : m[2] ? 'hl-cm' : m[3] ? 'hl-num' : m[4] ? 'hl-fn' : m[5] ? 'hl-tbl' : 'hl-kw';
    out += '<span class="' + cls + '">' + esc(m[0]) + '</span>';
    last = m.index + m[0].length;
    if (m[0].length === 0) re.lastIndex++;
  }
  return out + esc(sql.slice(last)) + '\n';
}
function renderPipelineHtml(sql) {
  const s = String(sql || '').replace(/'[^']*'/g, "''").toUpperCase();
  const steps = [['FROM', /\bFROM\b/], ['JOIN', /\bJOIN\b/], ['WHERE', /\bWHERE\b/], ['GROUP BY', /\bGROUP\s+BY\b/], ['HAVING', /\bHAVING\b/], ['SELECT', /\bSELECT\b/], ['ORDER BY', /\bORDER\s+BY\b/], ['LIMIT', /\bLIMIT\b/]].map(x => [x[0], x[1].test(s)]);
  return '<div class="sql-pipeline" title="Порядок выполнения SQL-запроса">' + steps.map((st, i) => {
    const nextOn = i < steps.length - 1 && st[1] && steps.slice(i + 1).some(x => x[1]);
    return '<span class="pipe-step' + (st[1] ? ' active' : '') + '"><i class="p-dot"></i>' + st[0] + '</span>' + (i < steps.length - 1 ? '<span class="pipe-line' + (nextOn ? ' active' : '') + '"></span>' : '');
  }).join('') + '</div>';
}
function tableHtml(res) {
  if (!res || !res.rows.length) return '<div class="empty-box">Подходящих строк не найдено (0 строк).</div>';
  return '<table class="sql-table"><thead><tr>' + res.columns.map(c => '<th>' + esc(c) + '</th>').join('') + '</tr></thead><tbody>' +
    res.rows.map((r, ri) => '<tr style="--r:' + ri + '">' + res.columns.map(c => r[c] == null ? '<td class="null">NULL</td>' : '<td>' + esc(r[c]) + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
}
function tableDiffHtml(actual, expected) {
  if (!actual || !actual.rows.length) return '<div class="empty-box">Подходящих строк не найдено (0 строк).</div>';
  const legend = '<div class="diff-legend"><span><i class="diff-dot ok"></i>Совпадает с эталоном</span><span><i class="diff-dot bad"></i>Расхождение (наведи на ячейку)</span></div>';
  const ths = actual.columns.map((c, ci) => { const ec = expected.columns[ci]; const bad = ec !== undefined && expected.aliased && expected.aliased[ci] && ec.toLowerCase() !== c.toLowerCase(); return '<th class="' + (bad ? 'col-bad' : '') + '" title="' + (bad ? 'Ожидался столбец: ' + esc(ec) : '') + '">' + esc(c) + '</th>'; }).join('');
  const key = (res, r) => JSON.stringify(res.columns.map(c => (r[c] == null ? 'NULL' : String(r[c]))));
  const expSet = {}; expected.rows.forEach(r => { const k = key(expected, r); expSet[k] = (expSet[k] || 0) + 1; });
  const trs = actual.rows.map((r, ri) => {
    const k = key(actual, r); const present = expSet[k] > 0; if (present) expSet[k]--;
    const tds = actual.columns.map((c, ci) => {
      const v = r[c] == null ? 'NULL' : r[c];
      const er = expected.rows[ri]; const ev = er ? er[expected.columns[ci]] : undefined;
      const same = present || (er && String(v) === String(ev == null ? 'NULL' : ev));
      return '<td class="' + (same ? 'cell-ok' : 'cell-diff') + '" title="' + (same ? 'Совпадает' : 'Такой строки нет в эталоне') + '">' + esc(v) + '</td>';
    }).join('');
    return '<tr style="--r:' + ri + '">' + tds + '</tr>';
  }).join('');
  return legend + '<table class="sql-table"><thead><tr>' + ths + '</tr></thead><tbody>' + trs + '</tbody></table>';
}
const stmtType = sql => ((String(sql || '').trim().match(/^[A-Za-z]+/) || [''])[0]).toUpperCase();
function todayStr(d) { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }

async function askAI(prompt, ms) {
  const ctl = typeof AbortController === 'function' ? new AbortController() : null;
  const t = setTimeout(() => ctl && ctl.abort(), ms || 14000);
  try {
    const res = await fetch(AI_PROXY_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }), signal: ctl ? ctl.signal : undefined });
    if (!res.ok) throw new Error('http ' + res.status);
    const data = await res.json();
    const parts = (data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts) || [];
    const txt = parts.filter(p => p.text && !p.thought).map(p => p.text).join(' ').trim();
    if (!txt) throw new Error('empty');
    return txt;
  } finally { clearTimeout(t); }
}

function mountSqlLab(rootEl) {
  let disposed = false;
  const timers = new Set();
  const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); if (!disposed) fn(); }, ms); timers.add(t); return t; };
  const $ = id => rootEl.querySelector('#' + id);

  rootEl.innerHTML = `
    <div class="lms-shell">
      <header class="lms-header-unified">
        <div class="lab-brand">
          <span class="lab-prism" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none"><defs><linearGradient id="slPrism" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#38bdf8"/><stop offset="1" stop-color="#6366f1"/></linearGradient></defs><polygon points="12,2.5 21,7.5 12,12.5 3,7.5" stroke="url(#slPrism)" stroke-width="1.9" fill="rgba(56,189,248,.16)" stroke-linejoin="round"/><path d="M3 12.2L12 17.2L21 12.2" stroke="#38bdf8" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 16.6L12 21.6L21 16.6" stroke="#60a5fa" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
          <div class="lab-brand-txt"><span class="lab-wordmark">SQL <b>LAB</b></span><span class="lab-mini-sub">Лаборатория данных</span></div>
        </div>
        <nav class="main-nav" id="sqlLabNav" aria-label="Разделы SQL Lab"></nav>
        <div class="top-right">
          <span class="stat-pill streak" id="sqlStreakPill" title="Дней подряд с решёнными задачами"></span>
          <span class="stat-pill done" id="sqlDonePill"></span>
          <span class="stat-pill xp" id="sqlXpPill"></span>
        </div>
      </header>
      <main class="page" id="sqlLabApp"></main>
    </div>
    <div class="lms-modal-backdrop" id="sqlResetModal" role="dialog" aria-modal="true" aria-labelledby="sqlResetTitle">
      <div class="lms-modal">
        <h3 id="sqlResetTitle">Сбросить прогресс курса?</h3>
        <p>Пройденные уроки, XP, серия и лучший результат экзамена будут обнулены, чтобы пройти курс заново. Свои ИИ-уроки это не удалит.</p>
        <div class="lms-modal-actions"><button type="button" class="btn sm" id="sqlCancelReset">Отмена</button><button type="button" class="btn sm primary" id="sqlConfirmReset">Сбросить</button></div>
      </div>
    </div>`;
  const appEl = $('sqlLabApp'), navEl = $('sqlLabNav');

  /* ---------- состояние и сохранение (строго Firestore per-UID, без localStorage!) ---------- */
  try { localStorage.removeItem(STORE_KEY); } catch (_) {}
  function emptySaved() {
    return { solved: [], xp: 0, customLessons: [], bestExam: 0, introDone: false, attempts: {}, streak: { count: 0, last: '' }, resetAt: 0 };
  }
  let saved = emptySaved();
  let sessionHistory = [], sessionAiChat = [];
  let activeUid = null, cloudReady = false, cloudTimer = null, unsubAuth = null, unsubDoc = null;

  function cloudPayload() {
    return {
      solved: saved.solved || [],
      xp: Number(saved.xp || 0),
      bestExam: Number(saved.bestExam || 0),
      introDone: !!saved.introDone,
      attempts: saved.attempts || {},
      streak: saved.streak || { count: 0, last: '' },
      resetAt: saved.resetAt || 0,
      customLessons: (saved.customLessons || []).slice(-30),
      updatedAt: Date.now()
    };
  }
  function cloudPush() {
    try {
      const u = window.auth && window.auth.currentUser;
      if (!u || !window.db || !cloudReady || u.uid !== activeUid) return;
      window.db.collection('users').doc(u.uid).set({ sqlProgress: cloudPayload() }, { merge: true }).catch(() => {});
    } catch (_) {}
  }
  function persist() {
    if (!cloudReady) return;
    clearTimeout(cloudTimer);
    cloudTimer = setTimeout(cloudPush, 350);
  }
  function applyCloudDoc(sp) {
    if (!sp || typeof sp !== 'object') {
      saved = emptySaved();
    } else {
      saved = {
        solved: Array.isArray(sp.solved) ? sp.solved : [],
        xp: Number(sp.xp || 0),
        customLessons: Array.isArray(sp.customLessons) ? sp.customLessons : [],
        bestExam: Number(sp.bestExam || 0),
        introDone: !!sp.introDone,
        attempts: sp.attempts && typeof sp.attempts === 'object' ? sp.attempts : {},
        streak: sp.streak && typeof sp.streak === 'object' ? sp.streak : { count: 0, last: '' },
        resetAt: Number(sp.resetAt || 0)
      };
    }
    prevPill = { xp: saved.xp, done: saved.solved.length };
    if (view !== 'exam' || !examState || examState.phase !== 'active') render();
    else updateTopStats();
  }
  function bindUserCloud(u) {
    if (unsubDoc) { try { unsubDoc(); } catch (_) {} unsubDoc = null; }
    clearTimeout(cloudTimer);
    saved = emptySaved();
    sessionHistory = [];
    sessionAiChat = [];
    activeUid = u ? u.uid : null;
    cloudReady = false;
    if (!u || !window.db) { render(); return; }
    const ref = window.db.collection('users').doc(u.uid);
    if (typeof ref.onSnapshot === 'function') {
      unsubDoc = ref.onSnapshot(doc => {
        if (disposed || activeUid !== u.uid) return;
        cloudReady = true;
        applyCloudDoc(doc.exists && doc.data() ? doc.data().sqlProgress : null);
      }, () => { cloudReady = true; });
    } else {
      ref.get().then(doc => {
        if (disposed || activeUid !== u.uid) return;
        cloudReady = true;
        applyCloudDoc(doc.exists && doc.data() ? doc.data().sqlProgress : null);
      }).catch(() => { cloudReady = true; });
    }
  }
  function initCloud() {
    const a = window.auth;
    if (!a || !window.db) { cloudReady = true; return; }
    if (a.currentUser) bindUserCloud(a.currentUser);
    if (typeof a.onAuthStateChanged === 'function') {
      unsubAuth = a.onAuthStateChanged(u => {
        if (disposed) return;
        if ((u ? u.uid : null) !== activeUid) bindUserCloud(u);
      });
    }
  }

  const allLessons = () => LESSONS.concat(Array.isArray(saved.customLessons) ? saved.customLessons : []);
  const nextCustomId = () => allLessons().reduce((m, l) => Math.max(m, Number(l.id) || 0), CORE_COUNT) + 1;
  const coreSolved = () => saved.solved.filter(id => id <= CORE_COUNT).length;
  function streakNow() {
    const s = saved.streak || {}; if (!s.last) return 0;
    const y = new Date(); y.setDate(y.getDate() - 1);
    return (s.last === todayStr() || s.last === todayStr(y)) ? s.count : 0;
  }
  function bumpStreak() {
    const t = todayStr(); if (saved.streak.last === t) return;
    const y = new Date(); y.setDate(y.getDate() - 1);
    saved.streak = { count: saved.streak.last === todayStr(y) ? (saved.streak.count || 0) + 1 : 1, last: t };
  }

  let view = 'course', curLessonId = 1, inputMode = 'code', resultTab = 'mine';
  let pickedBlocks = [], activeBlocks = [], peekedSolution = false, hintsUsed = 0;
  let currentSql = '', lastResult = null, lastVerdict = null, lastDml = null;
  let sandboxDb = cloneDb(), sandboxSql = SANDBOX_PRESETS[0].sql, sandboxRes = null, sandboxErr = '', sbRefTable = 'students';
  let courseFilter = 'all';
  let examState = null, examSetup = { count: 5, diff: 'mix' };
  let introStep = 0, introAnatomyIdx = 0, introDemoRan = false;
  let prevPill = { xp: saved.xp, done: saved.solved.length };

  function scrollTop() { try { rootEl.scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth', block: 'start' }); } catch (_) {} }
  function toast(txt) {
    let host = document.getElementById('slCenterToastHost');
    if (!host) {
      host = document.createElement('div');
      host.id = 'slCenterToastHost';
      host.style.cssText = 'position:fixed;top:22px;right:22px;z-index:99999;display:flex;flex-direction:column;gap:8px;pointer-events:none;max-width:min(360px,calc(100vw - 24px));';
      document.body.appendChild(host);
    }
    host.innerHTML = '';
    const isXp = /XP/.test(txt);
    const isLight = rootEl.getAttribute('data-theme') === 'light';
    const el = document.createElement('div');
    el.setAttribute('role', 'status');
    el.style.cssText = 'position:relative;overflow:hidden;display:flex;align-items:center;gap:12px;padding:12px 18px 15px 12px;border-radius:16px;font-family:Montserrat,system-ui,sans-serif;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);' +
      (isLight ? 'background:rgba(255,255,255,.94);color:#0c172a;border:1px solid rgba(14,165,233,.32);box-shadow:0 18px 42px rgba(12,23,42,.16);' : 'background:linear-gradient(135deg,rgba(15,25,46,.95),rgba(19,35,66,.95));color:#f0f6ff;border:1px solid rgba(56,189,248,.42);box-shadow:0 20px 48px rgba(0,0,0,.48);') +
      'opacity:0;transform:translateX(44px) scale(.94);transition:opacity .32s cubic-bezier(.22,1,.36,1),transform .4s cubic-bezier(.34,1.4,.64,1);';
    const icBg = isXp ? 'background:rgba(245,158,11,.18);color:#fbbf24;' : 'background:rgba(16,185,129,.18);color:#34d399;';
    const barGrad = isXp ? 'linear-gradient(90deg,#fbbf24,#f97316)' : 'linear-gradient(90deg,#34d399,#38bdf8)';
    el.innerHTML = '<span style="flex-shrink:0;width:36px;height:36px;border-radius:11px;display:grid;place-items:center;' + icBg + '">' + ic(isXp ? 'sparkle' : 'check', 18) + '</span>' +
      '<div style="min-width:0"><small style="display:block;font-size:9.5px;font-weight:800;letter-spacing:.09em;text-transform:uppercase;opacity:.68">' + (isXp ? 'SQL LAB · НАГРАДА' : 'SQL LAB · ГОТОВО') + '</small><b style="display:block;font-size:13px;font-weight:800;line-height:1.3;margin-top:2px">' + esc(txt) + '</b></div>' +
      '<i style="position:absolute;left:0;bottom:0;width:100%;height:3px;background:' + barGrad + ';transform-origin:left;transform:scaleX(1);transition:transform 2.2s linear"></i>';
    host.appendChild(el);
    requestAnimationFrame(() => {
      el.style.opacity = '1'; el.style.transform = 'translateX(0) scale(1)';
      const bar = el.querySelector('i'); if (bar) requestAnimationFrame(() => { bar.style.transform = 'scaleX(0)'; });
    });
    later(() => { el.style.opacity = '0'; el.style.transform = 'translateX(36px) scale(.95)'; }, 2150);
    later(() => { if (el.parentNode === host) el.remove(); }, 2550);
  }
  function celebrate() {
    try { if (typeof window.confetti === 'function') { window.confetti({ particleCount: 60, spread: 75, origin: { y: 0.35 }, colors: ['#0ea5e9', '#34d399', '#38bdf8', '#fbbf24'] }); return; } } catch (_) {}
    if (REDUCE) return;
    const box = document.createElement('div'); box.className = 'sl-confetti'; box.setAttribute('aria-hidden', 'true');
    const cols = ['#0ea5e9', '#34d399', '#38bdf8', '#fbbf24', '#6366f1'];
    for (let i = 0; i < 44; i++) { const p = document.createElement('i'); p.style.cssText = 'left:' + (Math.random() * 100) + '%;background:' + cols[i % cols.length] + ';--dx:' + ((Math.random() - .5) * 220).toFixed(0) + 'px;--rot:' + ((Math.random() - .5) * 900).toFixed(0) + 'deg;--t:' + (1.2 + Math.random() * 1.1).toFixed(2) + 's;--d:' + (Math.random() * .35).toFixed(2) + 's'; box.appendChild(p); }
    rootEl.appendChild(box); later(() => box.remove(), 2800);
  }
  function copyText(text) {
    const ok = () => toast('SQL скопирован в буфер');
    const fb = () => { try { const t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(t); t.select(); document.execCommand('copy'); document.body.removeChild(t); ok(); } catch (_) {} };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok).catch(fb); else fb();
  }

  function updateTopStats() {
    const total = allLessons().length;
    const done = $('sqlDonePill'), xp = $('sqlXpPill'), st = $('sqlStreakPill');
    done.textContent = saved.solved.length + ' / ' + total + ' · ∞';
    xp.textContent = saved.xp + ' XP';
    const sn = streakNow(); st.innerHTML = ic('flame', 14) + '<span>' + sn + ' дн.</span>';
    st.style.display = sn > 0 ? '' : 'none';
    if (!REDUCE) {
      if (saved.xp !== prevPill.xp) { xp.classList.remove('bump'); void xp.offsetWidth; xp.classList.add('bump'); }
      if (saved.solved.length !== prevPill.done) { done.classList.remove('bump'); void done.offsetWidth; done.classList.add('bump'); }
    }
    prevPill = { xp: saved.xp, done: saved.solved.length };
  }

  /* ---------- навигация ---------- */
  let prevInd = null;
  function placeInd() {
    const act = navEl.querySelector('.nav-tab.active'); if (!act) return;
    let ind = navEl.querySelector('.nav-ind');
    const l = act.offsetLeft + act.offsetWidth * 0.28, w = act.offsetWidth * 0.44;
    if (!ind) {
      ind = document.createElement('i'); ind.className = 'nav-ind';
      ind.style.left = (prevInd && !REDUCE ? prevInd.l : l) + 'px'; ind.style.width = (prevInd && !REDUCE ? prevInd.w : w) + 'px';
      navEl.appendChild(ind); void ind.offsetWidth;
    }
    ind.style.left = l + 'px'; ind.style.width = w + 'px'; prevInd = { l, w };
  }
  function renderNav() {
    const items = [['course', 'map', 'Курс'], ['exam', 'timer', 'Экзамен'], ['ai', 'sparkle', 'ИИ-учитель'], ['schema', 'table', 'Схема БД'], ['cheat', 'book', 'Шпаргалка'], ['sandbox', 'code', 'Песочница']];
    navEl.innerHTML = '';
    items.forEach(it => {
      const id = it[0], active = view === id || ((view === 'lesson' || view === 'intro') && id === 'course');
      const b = document.createElement('button'); b.type = 'button';
      b.className = 'nav-tab' + (active ? ' active' : ''); if (active) b.setAttribute('aria-current', 'page');
      b.innerHTML = ic(it[1], 15) + '<span>' + it[2] + '</span>' + (id === 'exam' && examState && examState.phase === 'active' ? '<i class="live" title="Экзамен идёт"></i>' : '');
      b.onclick = () => go(id);
      navEl.appendChild(b);
    });
    requestAnimationFrame(() => { if (!disposed) placeInd(); });
  }
  function go(v) { view = v; render(true); scrollTop(); }
  function render(animate) {
    renderNav(); updateTopStats();
    appEl.classList.remove('view-in');
    if (view === 'course') renderCourse();
    else if (view === 'intro') renderIntro();
    else if (view === 'lesson') renderLesson();
    else if (view === 'exam') renderExam();
    else if (view === 'ai') renderAi();
    else if (view === 'schema') renderSchema();
    else if (view === 'cheat') renderCheat();
    else renderSandbox();
    if (animate && !REDUCE) { void appEl.offsetWidth; appEl.classList.add('view-in'); later(() => appEl.classList.remove('view-in'), 900); }
    startTicker(); animateCountUps();
  }
  const onResize = () => { prevInd = null; const old = navEl.querySelector('.nav-ind'); if (old) old.remove(); placeInd(); };
  window.addEventListener('resize', onResize);

  /* ripple */
  const onRipple = e => {
    if (REDUCE) return;
    const b = e.target.closest && e.target.closest('.btn,.nav-tab,.kw-btn,.seg-tab'); if (!b || b.disabled || !rootEl.contains(b)) return;
    const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2, s = document.createElement('span');
    s.className = 'fx-ripple'; s.style.cssText = 'width:' + d + 'px;height:' + d + 'px;left:' + (e.clientX - r.left - d / 2) + 'px;top:' + (e.clientY - r.top - d / 2) + 'px';
    b.appendChild(s); later(() => s.remove(), 700);
  };
  rootEl.addEventListener('pointerdown', onRipple, true);
  /* Tactile FX: cursor spotlight, 3D tilt, DataGrip editor active line & typing glow */
  const onFxMove = e => {
    const c = e.target && e.target.closest && e.target.closest('.kpi-card,.cheat-card,.exam-mode-card');
    if (!c || !rootEl.contains(c)) return;
    const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    c.style.setProperty('--mx', x + 'px'); c.style.setProperty('--my', y + 'px');
    if (!REDUCE) {
      c.style.setProperty('--rx', ((y / r.height - 0.5) * -7).toFixed(2) + 'deg');
      c.style.setProperty('--ry', ((x / r.width - 0.5) * 7).toFixed(2) + 'deg');
    }
  };
  const onFxOut = e => {
    const c = e.target && e.target.closest && e.target.closest('.kpi-card,.cheat-card,.exam-mode-card');
    if (c && !c.contains(e.relatedTarget)) { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); }
  };
  const syncEditorCursor = ta => {
    if (!ta || !ta.classList || !ta.classList.contains('sql-textarea')) return;
    const frame = ta.closest('.code-frame'), layer = ta.closest('.code-layer'), gut = frame && frame.querySelector('.code-gutter');
    if (!frame || !layer) return;
    const pos = ta.selectionStart || 0, before = ta.value.slice(0, pos);
    const ln = before.split('\n').length, col = pos - before.lastIndexOf('\n');
    frame.style.setProperty('--ln', String(ln)); frame.style.setProperty('--col', String(col));
    layer.style.setProperty('--ln', String(ln)); layer.style.setProperty('--st', ta.scrollTop + 'px');
    if (gut) {
      const totalLines = Math.max(4, ta.value.split('\n').length);
      gut.innerHTML = Array.from({ length: totalLines }, (_, i) => '<div class="' + (i + 1 === ln ? 'slfx-cur' : '') + '">' + (i + 1) + '</div>').join('');
    }
  };
  const onFxKey = e => syncEditorCursor(e.target);
  const onFxInput = e => {
    syncEditorCursor(e.target);
    const frame = e.target && e.target.closest && e.target.closest('.code-frame');
    if (!frame || REDUCE) return;
    frame.classList.add('slfx-typing');
    clearTimeout(frame._slfxT);
    frame._slfxT = later(() => frame.classList.remove('slfx-typing'), 360);
  };
  rootEl.addEventListener('pointermove', onFxMove, true);
  rootEl.addEventListener('pointerout', onFxOut, true);
  rootEl.addEventListener('keyup', onFxKey, true);
  rootEl.addEventListener('click', onFxKey, true);
  rootEl.addEventListener('focusin', onFxKey, true);
  rootEl.addEventListener('input', onFxInput, true);
  rootEl.addEventListener('scroll', onFxKey, true);


  /* ---------- общие редакторы ---------- */
  function bindEditor(taId, hlId, gutId, pipeId) {
    const ta = $(taId), hl = $(hlId), gut = $(gutId); if (!ta || !hl || !gut) return;
    const sync = () => {
      hl.innerHTML = highlightSQL(ta.value);
      const lines = Math.max(4, ta.value.split('\n').length);
      gut.innerHTML = Array.from({ length: lines }, (_, i) => i + 1).join('<br>');
      hl.scrollTop = ta.scrollTop; hl.scrollLeft = ta.scrollLeft;
      if (pipeId) { const ph = $(pipeId); if (ph) ph.innerHTML = renderPipelineHtml(ta.value); }
    };
    ta.addEventListener('input', sync);
    ta.addEventListener('scroll', () => { hl.scrollTop = ta.scrollTop; hl.scrollLeft = ta.scrollLeft; });
    ta.addEventListener('keydown', e => {
      if (e.key === 'Tab' && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
        e.preventDefault(); const s = ta.selectionStart, en = ta.selectionEnd;
        ta.value = ta.value.slice(0, s) + '  ' + ta.value.slice(en); ta.selectionStart = ta.selectionEnd = s + 2; ta.dispatchEvent(new Event('input'));
      }
    });
    if (typeof ResizeObserver === 'function') { const ro = new ResizeObserver(() => { hl.scrollTop = ta.scrollTop; }); ro.observe(ta); cleanups.push(() => ro.disconnect()); }
    sync();
  }
  const cleanups = [];
  function insertIntoTa(ta, snippet, after) {
    if (!ta) return;
    const s = ta.selectionStart == null ? ta.value.length : ta.selectionStart, e = ta.selectionEnd == null ? ta.value.length : ta.selectionEnd;
    const sp = s > 0 && !/\s$/.test(ta.value.slice(0, s)) ? ' ' : '';
    ta.value = ta.value.slice(0, s) + sp + snippet + ta.value.slice(e);
    ta.dispatchEvent(new Event('input')); ta.focus(); ta.selectionStart = ta.selectionEnd = s + sp.length + snippet.length;
    if (after) after(ta.value);
  }
  function editorHtml(prefix, value, placeholder, runLabel, extraBtns) {
    return `<div id="${prefix}Pipe">${renderPipelineHtml(value)}</div>
      <div class="kw-bar" id="${prefix}Kw"></div>
      <div class="code-frame"><div class="code-editor-wrap">
        <div class="code-gutter" id="${prefix}Gut" aria-hidden="true">1<br>2<br>3<br>4</div>
        <div class="code-layer"><pre class="code-hl" id="${prefix}Hl" aria-hidden="true"></pre>
        <textarea class="sql-textarea" id="${prefix}Ta" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="SQL-редактор" placeholder="${esc(placeholder)}">${esc(value)}</textarea></div></div>
        <div class="code-foot"><span class="card-sub">Ctrl + Enter — выполнить · Tab — отступ</span>
        <div style="display:flex;gap:8px;flex-wrap:wrap">${extraBtns || ''}<button type="button" class="btn sm" id="${prefix}Copy">${ic('copy', 13)}<span>Копировать</span></button><button type="button" class="btn sm" id="${prefix}Clear">${ic('trash', 13)}<span>Очистить</span></button><button type="button" class="btn primary" id="${prefix}Run">${ic('play', 14)}<span>${runLabel}</span></button></div></div><div class="slfx-statusbar"><span></span><b>LIVE</b></div></div>`;
  }
  const KEYWORDS = ['SELECT', 'DISTINCT', 'FROM', 'WHERE', 'AND', 'OR', 'ORDER BY', 'DESC', 'GROUP BY', 'HAVING', 'COUNT(*)', 'SUM()', 'AVG()', 'JOIN', 'LEFT JOIN', 'ON', 'LIMIT', 'LIKE', 'BETWEEN', 'IS NULL', 'CASE WHEN', 'INSERT INTO', 'UPDATE', 'DELETE FROM'];
  function fillKeywords(prefix, onPick) {
    const bar = $(prefix + 'Kw'); if (!bar) return;
    KEYWORDS.forEach(kw => { const b = document.createElement('button'); b.type = 'button'; b.className = 'kw-btn'; b.textContent = kw; b.onclick = () => onPick(kw); bar.appendChild(b); });
  }
  function wireEditor(prefix, run, onChange) {
    const ta = $(prefix + 'Ta');
    ta.addEventListener('input', () => onChange(ta.value));
    ta.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); run(ta.value); } });
    bindEditor(prefix + 'Ta', prefix + 'Hl', prefix + 'Gut', prefix + 'Pipe');
    $(prefix + 'Copy').onclick = () => copyText(ta.value);
    $(prefix + 'Clear').onclick = () => { ta.value = ''; ta.dispatchEvent(new Event('input')); ta.focus(); };
    $(prefix + 'Run').onclick = () => run(ta.value);
    return ta;
  }

  /* ---------- КУРС ---------- */
  let tickerId = null;
  const HERO_QUERIES = ['SELECT students.name, orders.total FROM orders JOIN students ON orders.student_id = students.id;', 'SELECT city, AVG(score) AS avg_score FROM students GROUP BY city ORDER BY avg_score DESC;', 'SELECT students.name FROM students LEFT JOIN orders ON orders.student_id = students.id WHERE orders.id IS NULL;', 'SELECT category, COUNT(*) FROM products GROUP BY category HAVING COUNT(*) > 1;'];
  
  const SQL_RAIN_TOKENS = ['SELECT *', 'FROM students', 'JOIN orders ON', 'GROUP BY city', 'HAVING COUNT(*)', 'ORDER BY DESC', 'WHERE score >= 90', 'LEFT JOIN', 'IS NULL', 'PK -> FK', 'SUM(total)', 'AVG(score)', 'DISTINCT', 'LIMIT 3', 'CASE WHEN', 'INSERT INTO', 'UPDATE SET', 'DELETE FROM'];
  const SQL_HERO_CHIPS = [['PK', '5%', '6%', '0s', '-5deg'], ['FK', '88%', '5%', '1.1s', '4deg'], ['JOIN', '3%', '74%', '2.0s', '-4deg'], ['1:N', '86%', '70%', '.7s', '5deg']];
  function sqlRainHtml() {
    return '<div class="slfx-rain" aria-hidden="true">' + SQL_RAIN_TOKENS.map((t, i) => '<span style="left:' + (2 + i * (96 / SQL_RAIN_TOKENS.length)).toFixed(1) + '%;--d:' + ((i * 1.23) % 6.5).toFixed(2) + 's;--t:' + (7.5 + (i * 0.85) % 5.5).toFixed(1) + 's;--o:' + (0.3 + (i % 4) * 0.14).toFixed(2) + '">' + esc(t) + '</span>').join('') + '</div>';
  }
  function sqlStageFxHtml() {
    return SQL_HERO_CHIPS.map(c => '<span class="slfx-chip" style="left:' + c[1] + ';top:' + c[2] + ';--d:' + c[3] + ';--r:' + c[4] + '">' + c[0] + '</span>').join('') +
      Array.from({ length: 10 }, (_, i) => '<i class="slfx-spark" style="left:' + (8 + i * 9) + '%;--d:' + ((i * 0.77) % 4.5).toFixed(2) + 's;--t:' + (3.8 + (i % 4) * 0.8).toFixed(1) + 's;--x:' + ((i % 2 ? 1 : -1) * (6 + (i % 4) * 5)) + 'px"></i>').join('');
  }
  function animateCountUps() {
    if (REDUCE || typeof requestAnimationFrame === 'undefined') return;
    rootEl.querySelectorAll('.kpi-val[data-count]').forEach(el => {
      const target = Number(el.dataset.count) || 0;
      const suffix = el.dataset.suffix || '';
      if (target <= 0) return;
      const t0 = performance.now(), dur = 750;
      const tick = now => {
        if (disposed) return;
        const p = Math.min(1, (now - t0) / dur);
        const cur = Math.round(target * (1 - Math.pow(1 - p, 3)));
        el.textContent = cur + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  function startTicker() {
    if (tickerId) { clearInterval(tickerId); tickerId = null; }
    if (!$('heroSqlTicker')) return;
    let i = 0;
    tickerId = setInterval(() => { const t = $('heroSqlTicker'); if (!t) { clearInterval(tickerId); tickerId = null; return; } i = (i + 1) % HERO_QUERIES.length; t.style.animation = 'none'; void t.offsetWidth; t.textContent = HERO_QUERIES[i]; t.style.animation = ''; }, 3400);
  }
  function rankName(n) { return n >= CORE_COUNT ? 'Архитектор БД' : n >= 14 ? 'Аналитик' : n >= 6 ? 'Практик' : 'Новичок'; }

  function lessonRow(l, note) {
    const ok = saved.solved.includes(l.id), b = document.createElement('button');
    b.type = 'button'; b.className = 'lesson-btn' + (ok ? ' solved' : '');
    b.innerHTML = '<span class="lesson-num">' + (ok ? ic('check', 14) : l.id) + '</span><span class="l-info"><strong>' + esc(l.title) + '</strong><small>' + note + ' · +' + l.xp + ' XP</small></span><span class="badge ' + l.cls + '">' + esc(l.level) + '</span>';
    b.onclick = () => openLesson(l.id);
    return b;
  }
  function renderCourse() {
    const allL = allLessons(), cs = coreSolved(), pct = Math.round((cs / CORE_COUNT) * 100);
    const next = allL.find(l => !saved.solved.includes(l.id)) || allL[0];
    const counts = { all: allL.length, easy: allL.filter(l => l.cls === 'easy').length, mid: allL.filter(l => l.cls === 'mid').length, hard: allL.filter(l => l.cls === 'hard').length, todo: allL.filter(l => !saved.solved.includes(l.id)).length };
    const lineW = Math.min(76, Math.round((cs / CORE_COUNT) * 76));
    appEl.innerHTML = `
    <section class="sql-hero">${artOf('waves')}${sqlRainHtml()}
      <div class="sql-hero-left">
        <div class="sql-hero-kicker"><i></i><span>SQL LAB · ИНТЕРАКТИВНЫЙ КУРС С ИИ</span></div>
        <h2 class="sql-hero-title">Управляй данными<span>на языке SQL.</span></h2>
        <p class="sql-hero-sub">Связанные таблицы, визуальный пайплайн запроса, экзамены на время и бесконечные задачи от ИИ-учителя.</p>
        <div class="hero-actions">
          <button type="button" class="btn primary glow" id="startNextBtn">${ic('play', 14)}<span>${saved.solved.length ? 'Продолжить: Урок ' + next.id : 'Начать с Урока 1'}</span></button>
          <button type="button" class="btn soft" id="openIntroHeroBtn">${ic('book', 15)}<span>Введение в SQL</span></button>
          <button type="button" class="btn soft" id="openAiTeacherBtn">${ic('sparkle', 15)}<span>Урок с ИИ</span></button>
          <button type="button" class="btn" id="openExamQuickBtn">${ic('timer', 15)}<span>Спринт-экзамен</span></button>
        </div>
      </div>
      <div class="graph-stage" aria-hidden="true">${sqlStageFxHtml()}<svg viewBox="0 0 460 220">
        <defs><linearGradient id="slGsGrad" gradientUnits="userSpaceOnUse" x1="136" y1="110" x2="376" y2="110"><stop offset="0" stop-color="#38bdf8"/><stop offset=".55" stop-color="#3b82f6"/><stop offset="1" stop-color="#818cf8"/></linearGradient></defs>
        <path class="gs-line" d="M 136 52 C 185 52, 180 110, 224 110"/><path class="gs-line" d="M 136 168 C 185 168, 180 110, 224 110"/><path class="gs-line" d="M 332 110 C 354 110, 358 110, 376 110"/>
        <circle r="3.6" fill="#38bdf8" class="gs-pulse"><animateMotion dur="2.3s" repeatCount="indefinite" path="M 136 52 C 185 52, 180 110, 224 110"/></circle>
        <circle r="3.6" fill="#818cf8" class="gs-pulse"><animateMotion dur="2.7s" repeatCount="indefinite" path="M 136 168 C 185 168, 180 110, 224 110"/></circle>
        <circle r="3.8" fill="#34d399" class="gs-pulse"><animateMotion dur="1.7s" repeatCount="indefinite" path="M 332 110 C 354 110, 358 110, 376 110"/></circle>
        <g transform="translate(18,22)"><rect class="gs-node" width="118" height="60" rx="13"/><circle cx="16" cy="22" r="4" fill="#38bdf8"/><text class="gs-title" x="28" y="26">students</text><text class="gs-sub" x="16" y="46">PK id · score · city</text></g>
        <g transform="translate(18,138)"><rect class="gs-node" width="118" height="60" rx="13"/><circle cx="16" cy="22" r="4" fill="#818cf8"/><text class="gs-title" x="28" y="26">products</text><text class="gs-sub" x="16" y="46">PK id · price · stock</text></g>
        <ellipse cx="278" cy="110" rx="68" ry="48" fill="rgba(14,165,233,.13)"/>
        <g transform="translate(224,72)"><rect class="gs-node-core" width="108" height="76" rx="16"/><text class="gs-title" x="54" y="33" text-anchor="middle" fill="#38bdf8">JOIN · SQL</text><text class="gs-sub" x="54" y="51" text-anchor="middle">orders + GROUP</text><text class="gs-sub" x="54" y="65" text-anchor="middle" fill="#34d399">WHERE · ORDER</text></g>
        <g transform="translate(376,78)"><rect class="gs-node" width="68" height="64" rx="14" stroke="#34d399"/><text class="gs-title" x="34" y="30" text-anchor="middle" fill="#34d399">${pct}%</text><text class="gs-sub" x="34" y="48" text-anchor="middle">КУРС</text></g>
      </svg><div class="graph-ticker"><span class="graph-ticker-txt" id="heroSqlTicker">${esc(HERO_QUERIES[0])}</span><span class="graph-ticker-live"><i></i>LIVE</span></div></div>
    </section>
    ${!saved.introDone ? `<section class="intro-banner"><div class="intro-banner-left"><div class="intro-ic">${ic('bulb', 22)}</div><div><strong style="font-size:15px;display:block">Новичок в SQL? Пройди короткое введение!</strong><span class="card-sub">За 3 минуты простыми словами: таблицы, строки, столбцы, ключи PK/FK и первый SQL-запрос.</span></div></div><button type="button" class="btn primary sm" id="openIntroBannerBtn">${ic('play', 13)}<span>Открыть введение (+10 XP)</span></button></section>` : ''}
    <section class="kpi-grid">
      <div class="kpi-card"><div class="kpi-ic violet">${ic('book', 20)}</div><div class="kpi-meta"><span class="kpi-label">Пройдено уроков</span><strong class="kpi-val">${cs} / ${CORE_COUNT}</strong></div></div>
      <div class="kpi-card"><div class="kpi-ic emerald">${ic('check', 20)}</div><div class="kpi-meta"><span class="kpi-label">Прогресс курса</span><strong class="kpi-val" data-count="${pct}" data-suffix="%">${pct}%</strong></div></div>
      <div class="kpi-card"><div class="kpi-ic amber">${ic('sparkle', 20)}</div><div class="kpi-meta"><span class="kpi-label">Набрано опыта</span><strong class="kpi-val" data-count="${saved.xp}" data-suffix=" XP">${saved.xp} XP</strong></div></div>
      <div class="kpi-card"><div class="kpi-ic indigo">${ic('timer', 20)}</div><div class="kpi-meta"><span class="kpi-label">Лучший экзамен</span><strong class="kpi-val" data-count="${saved.bestExam || 0}" data-suffix="%">${saved.bestExam || 0}%</strong></div></div>
    </section>
    <section class="course-toolbar">
      <div class="rank-track"><div class="rank-info"><div class="rank-badge-ic">${ic('award', 16)}</div><div><div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--muted)">Ранг SQL</div><div style="font-size:13px;font-weight:800">${rankName(cs)}</div></div></div>
        <div class="rank-steps"><div class="rank-line-bg"></div><div class="rank-line-fill" style="width:${lineW}%"></div>
          <div class="rank-node reached"><div class="rank-dot">0</div><span>Новичок</span></div>
          <div class="rank-node ${cs >= 6 ? 'reached' : ''}"><div class="rank-dot">6</div><span>Практик</span></div>
          <div class="rank-node ${cs >= 14 ? 'reached' : ''}"><div class="rank-dot">14</div><span>Аналитик</span></div>
          <div class="rank-node ${cs >= CORE_COUNT ? 'reached' : ''}"><div class="rank-dot">${CORE_COUNT}</div><span>Архитектор</span></div></div></div>
      <div class="filter-row" id="courseFilters" role="group" aria-label="Фильтр уроков">
        ${[['all', 'Все', counts.all], ['easy', 'База', counts.easy], ['mid', 'Средний', counts.mid], ['hard', 'Профи', counts.hard], ['todo', 'Осталось', counts.todo]].map(f => `<button type="button" class="filter-pill ${courseFilter === f[0] ? 'active' : ''}" data-f="${f[0]}" aria-pressed="${courseFilter === f[0]}">${f[1]} (${f[2]})</button>`).join('')}
        ${saved.solved.length ? `<button type="button" class="btn sm" id="openResetBtn">${ic('refresh', 13)}<span>Сброс</span></button>` : ''}
      </div></section>
    <section class="modules-grid" id="modulesGrid"></section>`;

    $('startNextBtn').onclick = () => openLesson(next.id);
    const ih = $('openIntroHeroBtn'); if (ih) ih.onclick = () => go('intro');
    const ib = $('openIntroBannerBtn'); if (ib) ib.onclick = () => go('intro');
    $('openAiTeacherBtn').onclick = () => go('ai'); $('openExamQuickBtn').onclick = () => go('exam');
    appEl.querySelectorAll('#courseFilters .filter-pill').forEach(btn => { btn.onclick = () => { courseFilter = btn.dataset.f; renderCourse(); }; });
    const rb = $('openResetBtn'); if (rb) rb.onclick = () => { $('sqlResetModal').classList.add('open'); const c = $('sqlCancelReset'); if (c) c.focus(); };
    const passes = l => courseFilter === 'all' || (courseFilter === 'todo' ? !saved.solved.includes(l.id) : l.cls === courseFilter);
    const grid = $('modulesGrid'), arts = ['orbits', 'streams', 'waves', 'orbits', 'streams'];
    MODULES.forEach((mod, mi) => {
      const all = LESSONS.filter(l => l.mod === mod.id), list = all.filter(passes); if (!list.length) return;
      const done = all.filter(l => saved.solved.includes(l.id)).length, card = document.createElement('article'); card.className = 'mod-card';
      card.innerHTML = artOf(arts[mi % arts.length]) + '<div class="mod-head"><div><h3>' + esc(mod.title) + '</h3><small>' + esc(mod.desc) + '</small></div><span class="badge ' + (done === all.length ? 'easy' : 'cyan') + '">' + done + ' / ' + all.length + '</span></div><div class="mod-bar"><i style="width:' + Math.round(done / all.length * 100) + '%"></i></div><div class="lesson-grid"></div>';
      const lg = card.querySelector('.lesson-grid'); list.forEach(l => lg.appendChild(lessonRow(l, 'Таблица: ' + esc(l.table)))); grid.appendChild(card);
    });
    const custom = (saved.customLessons || []).filter(passes), doneAi = (saved.customLessons || []).filter(l => saved.solved.includes(l.id)).length, totalAi = (saved.customLessons || []).length;
    const aiCard = document.createElement('article'); aiCard.className = 'mod-card';
    aiCard.innerHTML = artOf('aurora') + '<div class="mod-head"><div><h3>Модуль 6. ИИ-учитель (∞)</h3><small>Бесконечная генерация персональных SQL-задач с живой автопроверкой.</small></div><span class="badge hard">' + doneAi + ' / ' + (totalAi || '∞') + '</span></div><div class="mod-bar"><i style="width:' + (totalAi ? Math.round(doneAi / totalAi * 100) : 18) + '%"></i></div><div class="lesson-grid' + (custom.length ? '' : ' no-line') + '" id="aiCourseList"></div>';
    grid.appendChild(aiCard); if (grid.children.length % 2 === 1) aiCard.classList.add('ai-mod-span');
    const aiList = $('aiCourseList');
    const gen = async (btn, topic, diff, busyEl) => {
      btn.disabled = true; if (busyEl) busyEl.textContent = 'ИИ создаёт задачу…';
      const created = await createAiLesson(topic, diff, ''); if (!disposed) openLesson(created.id);
    };
    if (custom.length) {
      custom.forEach(l => aiList.appendChild(lessonRow(l, 'ИИ-урок · ' + esc(l.table))));
      const more = document.createElement('button'); more.type = 'button'; more.className = 'btn primary sm'; more.id = 'quickGenAiBtn'; more.style.marginTop = '4px';
      more.innerHTML = ic('sparkle', 14) + '<span>Сгенерировать ещё урок</span>'; more.onclick = () => gen(more, 'auto', 'mid', more.querySelector('span')); aiList.appendChild(more);
    } else {
      [['where', 'easy', 'Сгенерировать: SELECT и WHERE', 'ИИ создаст свежую задачу · +20 XP', 'База', 'easy'], ['group', 'mid', 'Сгенерировать: GROUP BY и отчёты', 'Аналитический запрос · +30 XP', 'Средний', 'mid'], ['join', 'hard', 'Сгенерировать: Связи JOIN', 'ИИ объединит 2–3 таблицы · +45 XP', 'Профи', 'hard'], ['auto', 'mid', 'Адаптивный урок от ИИ-учителя', 'Подбор темы под твой прогресс · ∞', 'ИИ · ∞', 'cyan']].forEach(q => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'lesson-btn ai-quick-row';
        b.innerHTML = '<span class="lesson-num">' + ic('sparkle', 14) + '</span><span class="l-info"><strong>' + q[2] + '</strong><small>' + q[3] + '</small></span><span class="badge ' + q[5] + '">' + q[4] + '</span>';
        b.onclick = () => gen(b, q[0], q[1], b.querySelector('strong')); aiList.appendChild(b);
      });
    }
  }

  /* ---------- УРОК ---------- */
  function buildShuffledBlocks(l) {
    const base = Array.isArray(l.blocks) && l.blocks.length ? l.blocks.slice() : tokenizeForBlocks(l.solution);
    const solU = l.solution.toUpperCase(), have = new Set(base.map(x => String(x).trim().toUpperCase()));
    const solTokens = new Set(tokenizeForBlocks(l.solution).map(t => t.replace(/,$/, '').toUpperCase()));
    let decoys = base.filter(t => !solTokens.has(String(t).replace(/,$/, '').trim().toUpperCase()) && !solU.includes(String(t).trim().toUpperCase())).length;
    const pool = Object.keys(DB_SEED).filter(t => t !== l.table).concat(DB_SEED[l.table] ? DB_SEED[l.table].cols.map(c => c.name) : [], ['DISTINCT', 'HAVING', 'ORDER BY', 'GROUP BY', 'DESC', 'ASC', 'LIMIT 5', 'WHERE', 'COUNT(*)', 'OR']);
    for (const d of pool) { if (decoys >= 2) break; const u = d.toUpperCase(); if (!have.has(u) && !solU.includes(u)) { base.push(d); have.add(u); decoys++; } }
    const arr = base.slice();
    for (let a = 0; a < 12; a++) {
      for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
      if (!arr.every((v, i) => v === base[i]) && String(arr[0]).trim().toUpperCase() !== 'SELECT') break;
    }
    return arr;
  }
  function openLesson(id) {
    const l = allLessons().find(x => x.id === id) || LESSONS[0];
    curLessonId = l.id; view = 'lesson'; pickedBlocks = []; peekedSolution = false; hintsUsed = 0; lastResult = null; lastVerdict = null; lastDml = null; resultTab = 'mine';
    activeBlocks = buildShuffledBlocks(l); currentSql = starterSql(l);
    render(true); scrollTop();
  }
  function curLesson() { return allLessons().find(x => x.id === curLessonId) || LESSONS[0]; }

  function renderLesson() {
    const allL = allLessons(), l = curLesson(), idx = allL.findIndex(x => x.id === l.id), tbl = DB_SEED[l.table], solved = saved.solved.includes(l.id), att = saved.attempts[l.id] || 0;
    appEl.innerHTML = `
    <div class="ws-top">
      <div class="ws-crumb"><button type="button" class="btn sm" id="backCourseBtn">${ic('back', 14)}<span>К карте курса</span></button>
        <span class="badge ${l.cls}">${esc(l.level)} · +${l.xp} XP</span>
        ${solved ? '<span class="badge easy">' + ic('check', 12) + '<span>Пройдено</span></span>' : ''}
        ${att ? '<span class="badge cyan" title="Количество запусков">Попыток: ' + att + '</span>' : ''}</div>
      <div class="ws-lesson-nav" aria-label="Навигация по урокам">
        <button type="button" class="ws-step-btn" id="prevLBtn" ${idx <= 0 ? 'disabled' : ''} title="Предыдущий урок">${ic('back', 14)}<span>Назад</span></button>
        <div class="ws-step-mid">
          <b>${idx + 1} <span>/ ${allL.length}${l.isAI ? ' · ИИ' : ''}</span></b>
          <span class="ws-step-bar"><i style="width:${Math.round(((idx + 1) / Math.max(1, allL.length)) * 100)}%"></i></span>
        </div>
        <button type="button" class="ws-step-btn next" id="nextLBtn" ${idx >= allL.length - 1 ? 'disabled' : ''} title="Следующий урок"><span>Далее</span>${ic('next', 14)}</button>
      </div>
    </div>
    <div class="ws-grid">
      <div class="ws-col">
        <article class="card top-bar">${artOf('streams')}
          <div class="card-head"><span class="card-title">${ic('book', 16)}<span>Урок ${l.id}: ${esc(l.title)}</span></span></div>
          <div class="theory-box"><h4>${ic('bulb', 14)}<span>Как это работает</span></h4><p>${esc(l.theory)}</p><div class="slfx-ex-card"><div class="slfx-ex-top"><span class="slfx-ex-dots"><i></i><i></i><i></i></span><span>example.sql</span><button type="button" class="slfx-ex-copy" id="copyExBtn">Копировать</button></div><div class="slfx-ex-code">${highlightSQL(l.example)}</div><div class="slfx-ex-note">${esc(l.exampleNote)}</div></div></div>
          <div class="task-goal" style="margin-top:14px"><span class="task-goal-label">Твоя задача</span><div class="task-goal-text">${safeHtml(l.desc)}</div></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">
            <button type="button" class="btn sm warn" id="hint1Btn">${ic('bulb', 14)}<span>Подсказка</span></button>
            <button type="button" class="btn sm" id="hint2Btn">${ic('code', 14)}<span>Шаблон</span></button>
            <button type="button" class="btn sm soft" id="aiHelpBtn">${ic('sparkle', 14)}<span>ИИ-разбор</span></button>
            <button type="button" class="btn sm" id="solBtn" title="Покажет эталон, но XP за урок будет вдвое меньше">${ic('key', 14)}<span>Эталон</span></button></div>
          <div class="help-panel" id="helpPanel" style="margin-top:10px" aria-live="polite"></div><div class="ai-panel" id="aiPanel" style="margin-top:10px" aria-live="polite"></div>
        </article>
        <article class="card"><div class="card-head"><span class="card-title">${ic('table', 16)}<span>Таблица: ${esc(l.table)}</span></span><span class="card-sub">${tbl.rows.length} строк · клик по полю вставит его в код</span></div>
          <div class="kw-bar" id="lessonColBar"></div><div class="tbl-wrap" style="max-height:240px">${tableHtml({ columns: tbl.cols.map(c => c.name), rows: tbl.rows })}</div></article>
      </div>
      <div class="ws-col">
        <article class="card"><div class="card-head"><span class="card-title">${ic('code', 16)}<span>Напиши или собери SQL</span></span>
          <div class="seg-tabs"><button type="button" class="seg-tab ${inputMode === 'code' ? 'active' : ''}" id="modeCodeBtn">Код</button><button type="button" class="seg-tab ${inputMode === 'blocks' ? 'active' : ''}" id="modeBlocksBtn">Из блоков</button></div></div>
          <div id="editorHost"></div></article>
        <article class="card" id="resPanel"></article><section class="slfx-quest" id="lessonQuest"></section>
      </div>
    </div>`;
    $('backCourseBtn').onclick = () => go('course');
    $('prevLBtn').onclick = () => { if (idx > 0) openLesson(allL[idx - 1].id); };
    $('nextLBtn').onclick = () => { if (idx < allL.length - 1) openLesson(allL[idx + 1].id); };
    const bar = $('lessonColBar'); tbl.cols.forEach(c => { const b = document.createElement('button'); b.type = 'button'; b.className = 'kw-btn col'; b.textContent = c.name + ' (' + c.type + ')'; b.onclick = () => { if (inputMode !== 'code') { inputMode = 'code'; renderLesson(); } insertIntoTa($('lessonEdTa'), c.name); }; bar.appendChild(b); });
    const hp = $('helpPanel');
    $('hint1Btn').onclick = () => { hintsUsed++; hp.innerHTML = '<strong>Подсказка:</strong> ' + esc(l.hint1); hp.classList.add('open'); };
    $('hint2Btn').onclick = () => { hintsUsed++; hp.innerHTML = '<strong>Шаблон запроса:</strong> ' + safeHtml(l.hint2); hp.classList.add('open'); };
    $('solBtn').onclick = () => { peekedSolution = true; inputMode = 'code'; currentSql = l.solution; renderLesson(); };
    $('aiHelpBtn').onclick = async e => {
      const btn = e.currentTarget, panel = $('aiPanel'); hintsUsed++; panel.classList.add('open'); panel.textContent = 'ИИ-наставник анализирует твой запрос…'; btn.disabled = true;
      const q = inputMode === 'blocks' ? pickedBlocks.map(i => activeBlocks[i]).join(' ') : currentSql;
      const prompt = 'Ты SQL-наставник Ultimate LMS. Ученик решает задачу: "' + l.desc.replace(/<[^>]+>/g, '') + '". Текущий запрос ученика: "' + q + '". Ошибка/статус: "' + ((lastVerdict && lastVerdict.text) || 'ещё не запускал') + '". Дай короткую дружелюбную подсказку (2–3 предложения, без эмодзи), НЕ выдавая готовый ответ целиком.';
      try { const txt = await askAI(prompt); if (!disposed) panel.innerHTML = '<strong>ИИ-наставник:</strong> ' + esc(txt); }
      catch (_) { if (!disposed) panel.innerHTML = '<strong>Разбор наставника:</strong> ' + esc((lastVerdict && lastVerdict.text) || l.hint1) + ' Проверь порядок частей: SELECT → FROM → WHERE → GROUP BY → ORDER BY → LIMIT.'; }
      finally { btn.disabled = false; }
    };
    $('modeCodeBtn').onclick = () => { if (inputMode === 'blocks' && pickedBlocks.length) currentSql = pickedBlocks.map(i => activeBlocks[i]).join(' ') + ';'; inputMode = 'code'; renderLesson(); };
    $('modeBlocksBtn').onclick = () => { inputMode = 'blocks'; renderLesson(); };
    const cex = $('copyExBtn'); if (cex) cex.onclick = () => copyText(l.example); paintEditor(l); paintResult(l);
  }

  function paintEditor(l) {
    const host = $('editorHost');
    if (inputMode === 'blocks') {
      const assembled = () => pickedBlocks.map(i => activeBlocks[i]).join(' ');
      host.innerHTML = `<div class="builder-box"><div id="blockPipe">${renderPipelineHtml(assembled())}</div>
        <div class="builder-meta"><span>Блоки перемешаны и содержат лишние — собери верный SQL в правильном порядке.</span><strong>Выбрано: ${pickedBlocks.length}</strong></div>
        <div class="builder-bay" id="bBay">${!pickedBlocks.length ? '<span class="card-sub" style="align-self:center">Нажимай на блоки ниже — запрос соберётся здесь…</span>' : ''}</div>
        <div class="builder-pool" id="bPool"></div>
        <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn sm" id="bReset">${ic('trash', 13)}<span>Очистить</span></button><button type="button" class="btn sm" id="bShuffle">${ic('refresh', 13)}<span>Перемешать</span></button></div>
        <button type="button" class="btn primary" id="bRun" ${!pickedBlocks.length ? 'disabled' : ''}>${ic('play', 14)}<span>Выполнить и проверить</span></button></div></div>`;
      const bay = $('bBay');
      pickedBlocks.forEach((bi, pos) => { const ch = document.createElement('button'); ch.type = 'button'; ch.className = 'sql-chip picked'; ch.title = 'Нажми, чтобы убрать блок'; ch.innerHTML = '<span class="chip-ord">' + (pos + 1) + '</span><span>' + esc(activeBlocks[bi]) + '</span>'; ch.onclick = () => { pickedBlocks.splice(pos, 1); paintEditor(l); }; bay.appendChild(ch); });
      const pool = $('bPool');
      activeBlocks.forEach((txt, i) => { const ch = document.createElement('button'); ch.type = 'button'; ch.className = 'sql-chip' + (/^(SELECT|FROM|WHERE|AND|OR|ORDER BY|GROUP BY|HAVING|JOIN|LEFT JOIN|ON|LIMIT|DISTINCT|AS|DESC|ASC|LIKE|INSERT|UPDATE|DELETE)/.test(txt) ? ' kw' : ''); ch.textContent = txt; ch.disabled = pickedBlocks.includes(i); ch.onclick = () => { pickedBlocks.push(i); paintEditor(l); }; pool.appendChild(ch); });
      $('bReset').onclick = () => { pickedBlocks = []; paintEditor(l); };
      $('bShuffle').onclick = () => { pickedBlocks = []; activeBlocks = buildShuffledBlocks(l); paintEditor(l); };
      $('bRun').onclick = () => runAndCheck(l, assembled());
      return;
    }
    host.innerHTML = editorHtml('lessonEd', currentSql, 'SELECT ... FROM ' + l.table + ';', 'Выполнить и проверить');
    fillKeywords('lessonEd', kw => insertIntoTa($('lessonEdTa'), kw));
    wireEditor('lessonEd', q => runAndCheck(l, q), v => { currentSql = v; paintQuest(l); });
  }

  function paintResult(l) {
    const panel = $('resPanel'); if (!panel) return;
    const allL = allLessons(), idx = allL.findIndex(x => x.id === l.id), exp = runSQL(l.solution);
    const nextBtn = lastVerdict && lastVerdict.kind === 'ok' ? (idx < allL.length - 1 ? '<button type="button" class="btn good sm" id="goNextOkBtn"><span>Следующий урок</span>' + ic('next', 14) + '</button>' : '<button type="button" class="btn primary sm" id="genNextAiBtn">' + ic('sparkle', 14) + '<span>Новый урок от ИИ</span></button>') : '';
    let body;
    if (resultTab === 'expected') body = tableHtml(exp);
    else if (lastResult) body = lastVerdict && lastVerdict.kind === 'warn' ? tableDiffHtml(lastResult, exp) : tableHtml(lastResult);
    else body = '<div class="empty-box">Нажми «Выполнить и проверить» — здесь появится твоя таблица.</div>';
    panel.innerHTML = `<div class="card-head"><span class="card-title">${ic('db', 16)}<span>Проверка результата</span></span>
      <div class="seg-tabs"><button type="button" class="seg-tab ${resultTab === 'mine' ? 'active' : ''}" id="resMineBtn">Твой результат</button><button type="button" class="seg-tab ${resultTab === 'expected' ? 'active' : ''}" id="resExpBtn">Ожидаемый (${exp.rows.length})</button></div></div>
      <div class="verdict ${lastVerdict ? 'show ' + lastVerdict.kind : ''}" id="verdictBox" role="status" aria-live="polite"><div class="verdict-msg">${lastVerdict ? ic(lastVerdict.kind === 'ok' ? 'check' : 'alert', 17) + '<span>' + esc(lastVerdict.text) + '</span>' : ''}</div>${nextBtn}</div>
      ${lastDml ? '<div class="dml-note">' + esc(lastDml) + '</div>' : ''}
      <div class="tbl-wrap" id="resTableWrap">${body}</div>`;
    $('resMineBtn').onclick = () => { resultTab = 'mine'; paintResult(l); };
    $('resExpBtn').onclick = () => { resultTab = 'expected'; paintResult(l); };
    const nx = $('goNextOkBtn'); if (nx) nx.onclick = () => openLesson(allL[idx + 1].id);
    const gn = $('genNextAiBtn'); if (gn) gn.onclick = async () => { gn.disabled = true; gn.innerHTML = ic('sparkle', 14) + '<span>ИИ создаёт…</span>'; const c = await createAiLesson('auto', l.cls || 'mid', ''); if (!disposed) openLesson(c.id); };
    paintQuest(l);
  }
  
  function paintQuest(l) {
    const host = $('lessonQuest'); if (!host) return;
    const ok = Boolean((lastVerdict && lastVerdict.kind === 'ok') || saved.solved.includes(l.id));
    const bad = Boolean(lastVerdict && (lastVerdict.kind === 'err' || lastVerdict.kind === 'warn'));
    const normS = s => String(s || '').replace(/\s+/g, '').toUpperCase();
    const edited = inputMode === 'blocks' ? pickedBlocks.length > 0 : normS(currentSql) !== normS(starterSql(l));
    const flags = [true, ok || edited, ok];
    const cur = flags.findIndex(x => !x);
    const pct = Math.round((flags.filter(Boolean).length / 3) * 100);
    const steps = [
      'Изучи теорию и таблицу «' + l.table + '» слева',
      'Напиши SQL-запрос или собери его из блоков',
      bad ? 'Есть замечания — поправь запрос и проверь снова' : 'Нажми «Выполнить и проверить»'
    ];
    const lastLog = ok ? ['запрос принят — результат совпал с эталоном', 'ok']
      : bad ? ['найдена ошибка или расхождение — смотри разбор выше', 'bad']
      : edited ? ['запрос изменён — готов к запуску (Ctrl+Enter)', '']
      : ['движок SQL готов — жду твой запрос', ''];
    host.className = 'slfx-quest' + (ok ? ' complete' : '');
    host.innerHTML =
      '<div class="slfx-q-head"><span class="slfx-q-title">' + ic(ok ? 'check' : 'sparkle', 15) + '<span>' + (ok ? 'Квест урока выполнен!' : 'Квест урока') + '</span></span>' +
      '<span class="slfx-q-xp">' + ic(ok ? 'check' : 'award', 13) + '<span>' + (ok ? '+' + l.xp + ' XP получено' : '+' + l.xp + ' XP') + '</span></span></div>' +
      '<div class="slfx-qbar"><i style="width:' + pct + '%"></i></div>' +
      '<div class="slfx-steps">' + steps.map((txt, n) => {
        const d = flags[n], cls = (d ? ' done' : '') + (n === cur ? ' current' : '') + (n === 2 && bad ? ' bad' : '');
        const tag = d ? 'готово' : (n === 2 && bad) ? 'ещё раз' : (n === cur ? 'сейчас' : '');
        return '<button type="button" class="slfx-step' + cls + '" data-qstep="' + n + '"><span class="slfx-sdot">' + (d ? ic('check', 12) : (n + 1)) + '</span><span>' + esc(txt) + '</span><span class="slfx-stag">' + tag + '</span></button>';
      }).join('') + '</div>' +
      (ok ? '<div class="slfx-win"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3 6-6.5"/></svg><div><strong style="display:block;font-size:13px">Урок #' + l.id + ' освоен</strong><span class="card-sub">Переходи к следующему уроку или сгенерируй новую задачу от ИИ.</span></div></div>' : '') +
      '<div class="slfx-keys"><span><kbd>Ctrl</kbd>+<kbd>Enter</kbd> запуск</span><span><kbd>Tab</kbd> отступ</span><span><kbd>Клик по полю</kbd> вставка</span></div>' +
      '<div class="slfx-term">' +
      '<div class="slfx-tl"><b>sql&gt;</b> таблица подключена: ' + esc(l.table) + ' (' + DB_SEED[l.table].rows.length + ' строк)</div>' +
      '<div class="slfx-tl"><b>sql&gt;</b> режим: ' + (inputMode === 'blocks' ? 'конструктор блоков' : 'редактор кода DataGrip') + '</div>' +
      '<div class="slfx-tl last ' + lastLog[1] + '"><b>sql&gt;</b> ' + esc(lastLog[0]) + '</div>' +
      '<div class="slfx-wave" aria-hidden="true">' + Array.from({ length: 28 }, (_, i) => '<i style="--i:' + i + '"></i>').join('') + '</div></div>';
    host.querySelectorAll('[data-qstep]').forEach(btn => {
      btn.onclick = () => {
        const n = Number(btn.dataset.qstep);
        if (n === 0) { const tb = rootEl.querySelector('.theory-box'); if (tb) tb.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
        else if (n === 1) { const ta = $('lessonEdTa'); if (ta) { ta.focus(); ta.scrollIntoView({ behavior: 'smooth', block: 'center' }); } }
        else { const rb = $('lessonEdRun') || $('bRun'); if (rb) { rb.scrollIntoView({ behavior: 'smooth', block: 'center' }); rb.classList.add('slfx-attn'); later(() => rb.classList.remove('slfx-attn'), 1600); } }
      };
    });
  }

  function fxVerdict() {
    const box = $('verdictBox'); if (!box || REDUCE || !lastVerdict) return;
    box.classList.remove('fx-ok', 'fx-err', 'fx-warn'); void box.offsetWidth; box.classList.add('fx-' + lastVerdict.kind);
  }

  function runAndCheck(l, query) {
    currentSql = query; resultTab = 'mine'; lastDml = null;
    saved.attempts[l.id] = (saved.attempts[l.id] || 0) + 1;
    let justSolved = false;
    try {
      const res = runSQL(query); lastResult = res; lastDml = res.dml || null;
      const solType = stmtType(l.solution);
      if (solType !== 'SELECT' && stmtType(query) !== solType) {
        lastVerdict = { kind: 'warn', text: 'В этом уроке нужна команда ' + solType + ', а ты выполнил ' + stmtType(query) + '.' };
      } else {
        const check = diagnoseDiff(res, runSQL(l.solution), /ORDER\s+BY/i.test(l.solution));
        if (check.ok) {
          if (!saved.solved.includes(l.id)) {
            justSolved = true; saved.solved.push(l.id);
            const base = peekedSolution ? Math.round(l.xp / 2) : l.xp;
            const bonus = (!peekedSolution && hintsUsed === 0 && saved.attempts[l.id] === 1) ? 5 : 0;
            saved.xp += base + bonus; bumpStreak(); persist(); updateTopStats();
            toast('+' + (base + bonus) + ' XP · Урок пройден!' + (bonus ? ' (бонус за первую попытку)' : '')); celebrate();
            lastVerdict = { kind: 'ok', text: 'Верно! Результат полностью совпадает.' + (peekedSolution ? ' Начислена половина XP — ты открывал эталон.' : ' Начислено +' + base + ' XP' + (bonus ? ' и +5 бонус: решено с первой попытки без подсказок.' : '.')) };
          } else lastVerdict = { kind: 'ok', text: 'Верно! Отличный запрос.' };
        } else lastVerdict = { kind: 'warn', text: check.msg };
      }
    } catch (err) { lastResult = null; lastVerdict = { kind: 'err', text: err.message }; }
    persist();
    if (justSolved) renderLesson(); else { paintResult(l); }
    fxVerdict();
  }


  /* ---------- СХЕМА БД ---------- */
  function renderSchema() {
    appEl.innerHTML = `
    <div class="er-svg-card">
      <div class="card-head" style="margin-bottom:10px"><div><span class="card-title">${ic('db', 16)}<span>Визуальная ER-схема связей</span></span><div class="card-sub" style="margin-top:2px">Линии показывают, по каким ключам PK / FK таблицы объединяются через JOIN ... ON.</div></div>
        <div class="er-links"><span class="er-link">orders.student_id → students.id</span><span class="er-link">orders.product_id → products.id</span></div></div>
      <div class="er-svg-wrap"><svg class="er-svg" viewBox="0 0 920 210" role="img" aria-label="Схема связей таблиц students, orders и products">
        <defs><linearGradient id="slErGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0ea5e9"/><stop offset="1" stop-color="#38bdf8"/></linearGradient><linearGradient id="slErGrad2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#38bdf8"/><stop offset="1" stop-color="#10b981"/></linearGradient></defs>
        <path class="er-flow-under" d="M 248 92 C 295 54, 305 130, 352 92"/><path class="er-flow-path" d="M 248 92 C 295 54, 305 130, 352 92"/>
        <circle r="4" fill="#38bdf8"><animateMotion dur="2.4s" repeatCount="indefinite" path="M 248 92 C 295 54, 305 130, 352 92"/></circle>
        <path class="er-flow-under" d="M 568 124 C 618 124, 622 92, 672 92"/><path class="er-flow-path-alt" d="M 568 124 C 618 124, 622 92, 672 92"/>
        <circle r="4" fill="#34d399"><animateMotion dur="2.1s" repeatCount="indefinite" path="M 568 124 C 618 124, 622 92, 672 92"/></circle>
        <rect class="er-rel-pill" x="275" y="76" width="50" height="24" rx="12"/><text class="er-rel-txt" x="300" y="92" text-anchor="middle">1 : N</text>
        <rect class="er-rel-pill" x="595" y="96" width="50" height="24" rx="12"/><text class="er-rel-txt" x="620" y="112" text-anchor="middle">N : 1</text>
        ${[[20, 'students', ['PK  id (INT)', '    name (TEXT)', '    group_name (TEXT)', '    score, typing_cpm, city'], 228], [352, 'orders', ['PK  id (INT)', 'FK  student_id → students', 'FK  product_id → products', '    qty, total, status'], 216], [672, 'products', ['PK  id (INT)', '    title (TEXT)', '    category (TEXT)', '    price, stock (INT)'], 228]].map(n => `<g transform="translate(${n[0]}, 22)"><rect class="er-node-box" width="${n[3]}" height="164"/><path class="er-node-head" d="M14,0 h${n[3] - 28} a14,14 0 0 1 14,14 v24 h-${n[3]} v-24 a14,14 0 0 1 14,-14 z"/><text class="er-node-title" x="16" y="24">${n[1]}</text>${n[2].map((t, i) => `<text class="er-node-sub" x="16" y="${64 + i * 24}" xml:space="preserve">${t}</text>`).join('')}</g>`).join('')}
      </svg></div></div>
    <section class="schema-grid" id="schemaGrid"></section>`;
    const grid = $('schemaGrid');
    Object.keys(DB_SEED).forEach(k => {
      const t = DB_SEED[k], card = document.createElement('article'); card.className = 'schema-card';
      card.innerHTML = '<div class="card-head" style="margin-bottom:0"><div><span class="card-title">' + ic('table', 16) + '<span>' + esc(t.label) + '</span></span><div class="card-sub" style="margin-top:3px">' + esc(t.desc) + '</div></div><span class="badge cyan">' + t.rows.length + ' строк</span></div>' +
        '<div class="schema-col-list">' + t.cols.map(c => '<div class="schema-col-row"><div><code>' + esc(c.name) + '</code> ' + (c.key === 'PK' ? '<span class="pk-tag">PK</span>' : c.key === 'FK' ? '<span class="fk-tag">FK</span>' : '') + '<div style="font-size:10.5px;color:var(--muted);margin-top:2px">' + esc(c.desc) + '</div></div><small>' + esc(c.type) + '</small></div>').join('') + '</div>' +
        '<div class="tbl-wrap" style="max-height:220px">' + tableHtml({ columns: t.cols.map(c => c.name), rows: t.rows }) + '</div>';
      grid.appendChild(card);
    });
  }

  /* ---------- ШПАРГАЛКА ---------- */
  function renderCheat() {
    appEl.innerHTML = `<div><h2 style="margin:0;font-size:20px;font-weight:800">Шпаргалка SQL</h2><div class="card-sub" style="margin-top:4px">Нажми «Попробовать» на любой карточке — запрос сразу выполнится в песочнице.</div></div><section class="cheat-grid" id="cheatGrid"></section>`;
    const arts = ['waves', 'orbits', 'streams'];
    CHEATSHEET.forEach((it, i) => {
      const c = document.createElement('article'); c.className = 'cheat-card';
      c.innerHTML = artOf(arts[i % 3]) + '<h3>' + esc(it.cmd) + '</h3><p>' + esc(it.desc) + '</p><div class="cheat-code">' + esc(it.code) + '</div><div style="margin-top:auto;display:flex;justify-content:flex-end"><button type="button" class="btn sm soft">' + ic('play', 12) + '<span>Попробовать</span></button></div>';
      c.querySelector('button').onclick = () => { sandboxSql = it.code; runSandbox(); go('sandbox'); };
      $('cheatGrid').appendChild(c);
    });
  }

  /* ---------- ПЕСОЧНИЦА ---------- */
  function runSandbox() {
    sandboxErr = ''; sandboxRes = null;
    try {
      sandboxRes = runSQL(sandboxSql, { db: sandboxDb });
      const sql = sandboxSql.trim();
      sessionHistory = [{ sql, rows: sandboxRes.rows.length, at: Date.now() }].concat((sessionHistory || []).filter(h => h.sql !== sql)).slice(0, 12);
      persist();
    } catch (e) { sandboxErr = e.message; }
  }
  function exportCsv(res) {
    if (!res || !res.rows.length) return;
    const lines = [res.columns.join(',')].concat(res.rows.map(r => res.columns.map(c => '"' + String(r[c] == null ? '' : r[c]).replace(/"/g, '""') + '"').join(',')));
    const blob = new Blob(['\ufeff' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' }), url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = 'sql-result.csv'; document.body.appendChild(a); a.click(); document.body.removeChild(a); later(() => URL.revokeObjectURL(url), 1000);
  }
  function renderSandbox() {
    const tb = sandboxDb[sbRefTable];
    appEl.innerHTML = `
    <div class="sb-grid"><div class="ws-col">
      <article class="card top-bar">${artOf('orbits')}
        <div class="card-head"><span class="card-title">${ic('code', 16)}<span>Свободная SQL-песочница</span></span><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span class="card-sub">students · products · orders</span><button type="button" class="btn sm" id="sbResetDbBtn" title="Вернуть исходные данные после INSERT / UPDATE / DELETE">${ic('refresh', 13)}<span>Сбросить БД</span></button></div></div>
        <div class="kw-bar" id="sbPresets"></div>
        <div id="sbEditorHost"></div>
      </article>
      <article class="card"><div class="card-head"><span class="card-title">${ic('table', 16)}<span>Результат</span></span><div style="display:flex;align-items:center;gap:8px"><span class="card-sub">${sandboxRes ? 'Строк: ' + sandboxRes.rows.length : '—'}</span>${sandboxRes && sandboxRes.rows.length ? '<button type="button" class="btn sm" id="sbCsv">' + ic('download', 13) + '<span>CSV</span></button>' : ''}</div></div>
        ${sandboxErr ? '<div class="verdict show err fx-err" role="alert"><div class="verdict-msg">' + ic('alert', 16) + '<span>' + esc(sandboxErr) + '</span></div></div>' : ''}
        ${sandboxRes && sandboxRes.dml ? '<div class="dml-note">' + esc(sandboxRes.dml) + '</div>' : ''}
        <div class="tbl-wrap">${sandboxRes ? tableHtml(sandboxRes) : '<div class="empty-box">Нажми «Выполнить», чтобы увидеть результат запроса.</div>'}</div></article>
    </div>
    <aside class="ws-col">
      <article class="card top-bar"><div class="card-head" style="margin-bottom:10px"><span class="card-title">${ic('table', 15)}<span>Таблицы и столбцы</span></span><span class="card-sub">клик вставит в код</span></div>
        <div class="seg-tabs" style="margin-bottom:10px;width:100%;display:grid;grid-template-columns:repeat(3,1fr)" id="sbTblTabs">${Object.keys(sandboxDb).map(k => '<button type="button" class="seg-tab ' + (sbRefTable === k ? 'active' : '') + '" data-sbt="' + k + '">' + k + '</button>').join('')}</div>
        <div class="schema-col-list" id="sbRefCols">${tb.cols.map(c => '<button type="button" class="schema-col-row" data-ins="' + esc(c.name) + '"><div><code>' + esc(c.name) + '</code> ' + (c.key === 'PK' ? '<span class="pk-tag">PK</span>' : c.key === 'FK' ? '<span class="fk-tag">FK</span>' : '') + '<div style="font-size:10px;color:var(--muted);margin-top:1px">' + esc(c.desc) + '</div></div><small>' + esc(c.type) + '</small></button>').join('')}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;gap:8px"><span class="card-sub">Строк сейчас: <b>${tb.rows.length}</b></span><button type="button" class="btn sm soft" id="sbQuickSelectBtn">${ic('play', 12)}<span>Показать всю таблицу</span></button></div></article>
      <article class="card"><div class="card-head"><span class="card-title">${ic('refresh', 15)}<span>История запросов</span></span>${(sessionHistory || []).length ? '<button type="button" class="btn sm" id="sbClearHist">Очистить</button>' : ''}</div>
        <div class="hist-list" id="sbHistList">${!(sessionHistory || []).length ? '<div class="card-sub">Выполненные запросы появятся здесь.</div>' : ''}</div></article>
    </aside></div>`;
    $('sbEditorHost').innerHTML = editorHtml('sb', sandboxSql, 'SELECT * FROM students;', 'Выполнить');
    fillKeywords('sb', kw => insertIntoTa($('sbTa'), kw));
    const exec = q => { sandboxSql = q; runSandbox(); renderSandbox(); };
    wireEditor('sb', exec, v => { sandboxSql = v; });
    const pre = $('sbPresets'); SANDBOX_PRESETS.forEach(p => { const b = document.createElement('button'); b.type = 'button'; b.className = 'kw-btn col'; b.textContent = p.label; b.onclick = () => exec(p.sql); pre.appendChild(b); });
    $('sbResetDbBtn').onclick = () => { sandboxDb = cloneDb(); sandboxRes = null; sandboxErr = ''; toast('База данных восстановлена'); renderSandbox(); };
    const csv = $('sbCsv'); if (csv) csv.onclick = () => exportCsv(sandboxRes);
    const ch = $('sbClearHist'); if (ch) ch.onclick = () => { sessionHistory = []; persist(); renderSandbox(); };
    appEl.querySelectorAll('#sbTblTabs [data-sbt]').forEach(b => { b.onclick = () => { sbRefTable = b.dataset.sbt; renderSandbox(); }; });
    appEl.querySelectorAll('#sbRefCols [data-ins]').forEach(b => { b.onclick = () => insertIntoTa($('sbTa'), b.dataset.ins, v => { sandboxSql = v; }); });
    $('sbQuickSelectBtn').onclick = () => exec('SELECT * FROM ' + sbRefTable + ';');
    const hl = $('sbHistList'); (sessionHistory || []).forEach(h => { const b = document.createElement('button'); b.type = 'button'; b.className = 'hist-item'; b.innerHTML = '<span class="hist-sql">' + esc(h.sql) + '</span><small>' + h.rows + ' строк · ' + new Date(h.at).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }) + '</small>'; b.onclick = () => exec(h.sql); hl.appendChild(b); });
  }

  /* ---------- ИИ-УЧИТЕЛЬ ---------- */
  function generateProceduralLesson(topic, diff) {
    const id = nextCustomId(), used = new Set(allLessons().map(l => l.solution.trim().toUpperCase()));
    const lv = { easy: ['База', 'easy', 20], mid: ['Средний', 'mid', 30], hard: ['Профи', 'hard', 45] }[diff] || ['Средний', 'mid', 30];
    const pick = a => a[Math.floor(Math.random() * a.length)], cities = ['Ургенч', 'Хива', 'Ташкент'], cats = ['Техника', 'Курсы', 'Аксессуары'];
    const C = [];
    const mk = (title, table, theory, example, desc, hint1, hint2, solution) => ({ title, table, theory, example, exampleNote: '-- Пример синтаксиса', desc, hint1, hint2: '<code>' + solution + '</code>', solution });
    if (topic === 'auto' || topic === 'select') {
      C.push(() => { const n = pick([2, 3, 4, 5]); return mk('Топ-' + n + ' учеников по баллам', 'students', 'Связка ORDER BY ... DESC и LIMIT быстро находит лидеров рейтинга.', 'SELECT name, score FROM students ORDER BY score DESC LIMIT 3;', 'Выведи <code>name</code> и <code>score</code> из <code>students</code> — топ-<b>' + n + '</b> учеников с самым высоким баллом.', 'ORDER BY score DESC и LIMIT ' + n + '.', '', 'SELECT name, score FROM students ORDER BY score DESC LIMIT ' + n + ';'); });
      C.push(() => mk('Уникальные города учеников', 'students', 'DISTINCT убирает повторы и оставляет только уникальные значения.', 'SELECT DISTINCT category FROM products;', 'Выведи уникальные города (<code>city</code>) из <code>students</code> по алфавиту.', 'DISTINCT перед city и ORDER BY city ASC.', '', 'SELECT DISTINCT city FROM students ORDER BY city ASC;'));
    }
    if (topic === 'auto' || topic === 'where') {
      C.push(() => { const s = pick([70, 75, 80, 85, 88, 90]); return mk('Ученики с баллом от ' + s, 'students', 'WHERE отбирает строки, которые удовлетворяют условию (>, >=, <, =).', 'SELECT name, score FROM students WHERE score > 80;', 'Выведи <code>name</code>, <code>group_name</code> и <code>score</code> учеников, у которых <code>score >= ' + s + '</code>.', 'WHERE score >= ' + s + '.', '', 'SELECT name, group_name, score FROM students WHERE score >= ' + s + ';'); });
      C.push(() => { const p = pick([100, 150, 200, 300, 400]), c = pick(cats); return mk('«' + c + '» или дешевле ' + p, 'products', 'OR пропускает строку, если верно хотя бы одно из условий.', "SELECT title FROM products WHERE category = 'Курсы' OR price < 100;", "Выведи <code>title</code> и <code>price</code> товаров, где <code>category = '" + c + "'</code> или цена ниже <b>" + p + '</b> (по возрастанию цены).', "WHERE category = '" + c + "' OR price < " + p + ' и ORDER BY price ASC.', '', "SELECT title, price FROM products WHERE category = '" + c + "' OR price < " + p + ' ORDER BY price ASC;'); });
      C.push(() => { const c = pick(cities); return mk('Ученики из города ' + c, 'students', 'Текстовые значения в SQL всегда берутся в одинарные кавычки.', "SELECT name FROM students WHERE city = 'Ургенч';", "Найди учеников из города <code>'" + c + "'</code>: выведи <code>name</code>, <code>score</code> и <code>typing_cpm</code>.", "WHERE city = '" + c + "'.", '', "SELECT name, score, typing_cpm FROM students WHERE city = '" + c + "';"); });
    }
    if (topic === 'auto' || topic === 'group') {
      C.push(() => mk('Средний балл по городам', 'students', 'GROUP BY объединяет строки в группы, а AVG() считает среднее по каждой.', 'SELECT group_name, AVG(score) AS avg_score FROM students GROUP BY group_name;', 'Посчитай <code>AVG(score) AS avg_score</code> для каждого города (<code>city</code>) и отсортируй по убыванию.', 'GROUP BY city и ORDER BY avg_score DESC.', '', 'SELECT city, AVG(score) AS avg_score FROM students GROUP BY city ORDER BY avg_score DESC;'));
      C.push(() => mk('Остаток товаров по категориям', 'products', 'SUM() складывает значения внутри каждой группы.', 'SELECT category, SUM(stock) AS total_stock FROM products GROUP BY category;', 'Выведи <code>category</code> и <code>SUM(stock) AS total_stock</code> из <code>products</code>, сортировка по <code>total_stock DESC</code>.', 'SUM(stock) AS total_stock, GROUP BY category.', '', 'SELECT category, SUM(stock) AS total_stock FROM products GROUP BY category ORDER BY total_stock DESC;'));
      C.push(() => mk('Заказы по статусам', 'orders', 'COUNT(*) считает количество записей в каждой группе.', 'SELECT status, COUNT(*) AS cnt FROM orders GROUP BY status;', 'Посчитай заказы для каждого <code>status</code> (<code>COUNT(*) AS cnt</code>) в <code>orders</code>.', 'GROUP BY status и COUNT(*) AS cnt.', '', 'SELECT status, COUNT(*) AS cnt FROM orders GROUP BY status;'));
    }
    if (topic === 'auto' || topic === 'join') {
      C.push(() => mk('Оплаченные заказы и имена', 'orders', 'JOIN объединяет orders и students по ключу orders.student_id = students.id.', 'SELECT students.name, orders.qty FROM orders JOIN students ON orders.student_id = students.id;', "Выведи <code>students.name</code>, <code>orders.qty</code> и <code>orders.total</code> для оплаченных заказов (<code>orders.status = 'paid'</code>).", "JOIN students ON orders.student_id = students.id и WHERE orders.status = 'paid'.", '', "SELECT students.name, orders.qty, orders.total FROM orders JOIN students ON orders.student_id = students.id WHERE orders.status = 'paid';"));
      C.push(() => mk('Самые заказываемые товары', 'orders', 'JOIN можно комбинировать с GROUP BY и SUM() для отчётов по продажам.', 'SELECT products.title, SUM(orders.qty) AS total_qty FROM orders JOIN products ON orders.product_id = products.id GROUP BY products.title;', 'Выведи <code>products.title</code> и <code>SUM(orders.qty) AS total_qty</code>, соединив <code>orders</code> и <code>products</code>, по убыванию <code>total_qty</code>.', 'JOIN products ON orders.product_id = products.id, GROUP BY products.title.', '', 'SELECT products.title, SUM(orders.qty) AS total_qty FROM orders JOIN products ON orders.product_id = products.id GROUP BY products.title ORDER BY total_qty DESC;'));
      C.push(() => mk('Двойной JOIN: кто что купил', 'orders', 'В одном запросе можно соединить 3 таблицы двумя JOIN подряд.', 'SELECT students.name, products.title FROM orders JOIN students ON orders.student_id = students.id JOIN products ON orders.product_id = products.id;', "Выведи <code>students.name</code>, <code>products.title</code> и <code>orders.total</code> для оплаченных заказов (<code>orders.status = 'paid'</code>), по убыванию <code>orders.total</code>.", "Два JOIN подряд, затем WHERE orders.status = 'paid'.", '', "SELECT students.name, products.title, orders.total FROM orders JOIN students ON orders.student_id = students.id JOIN products ON orders.product_id = products.id WHERE orders.status = 'paid' ORDER BY orders.total DESC;"));
    }
    let chosen = null;
    for (let t = 0; t < 20 && C.length; t++) {
      const g = pick(C)();
      try { const r = runSQL(g.solution); if (r.rows.length && !used.has(g.solution.trim().toUpperCase())) { chosen = g; break; } } catch (_) {}
    }
    if (!chosen) { const s = 60 + (id % 30); chosen = mk('Персональный отбор #' + id, 'students', 'WHERE и ORDER BY вместе отбирают и сортируют записи.', 'SELECT name, score FROM students WHERE score >= 75 ORDER BY score DESC;', 'Выведи <code>name</code> и <code>score</code> с <code>score >= ' + s + '</code> по убыванию <code>score</code>.', 'WHERE score >= ' + s + ' и ORDER BY score DESC.', '', 'SELECT name, score FROM students WHERE score >= ' + s + ' ORDER BY score DESC;'); }
    return Object.assign({ id, mod: 99, isAI: true, level: lv[0], cls: lv[1], xp: lv[2], blocks: tokenizeForBlocks(chosen.solution) }, chosen);
  }
  async function createAiLesson(topic, diff, note) {
    const id = nextCustomId(), lv = { easy: ['База', 'easy', 20], mid: ['Средний', 'mid', 30], hard: ['Профи', 'hard', 45] }[diff] || ['Средний', 'mid', 30];
    const solvedTitles = allLessons().filter(l => saved.solved.includes(l.id)).map(l => l.title).slice(-8).join(', ');
    const prompt = 'Ты ИИ-учитель SQL в Ultimate LMS. Создай ОДИН новый уникальный практический урок SQL (без эмодзи) для учебной БД.\nТаблицы:\n1) students (id, name, group_name [\'A1\',\'B2\'], score [64..96], typing_cpm [145..260], city [\'Ургенч\',\'Хива\',\'Ташкент\'])\n2) products (id, title, category [\'Техника\',\'Курсы\',\'Аксессуары\'], price [45..1450], stock [4..99])\n3) orders (id, student_id, product_id, qty [1..3], total [135..1450], status [\'paid\',\'pending\',\'cancelled\'])\nПоддерживается: SELECT, DISTINCT, AS, FROM, JOIN/LEFT JOIN ... ON, WHERE (=,!=,>,>=,<,<=,AND,OR,LIKE,BETWEEN,IN,IS NULL), GROUP BY, HAVING, COUNT/SUM/AVG/MIN/MAX, ORDER BY, LIMIT. БЕЗ подзапросов. Только SELECT.\nТема: ' + topic + '. Уровень: ' + lv[0] + '. Пожелание ученика: "' + (note || 'подбери интересную свежую задачу') + '". Уже пройдено: ' + (solvedTitles || 'пока ничего') + '.\nВерни СТРОГО валидный JSON без markdown: {"title":"...","table":"students|products|orders","theory":"2 предложения","example":"SQL","exampleNote":"-- комментарий","desc":"задача с <code>столбцами</code>","hint1":"подсказка без ответа","hint2":"шаблон в <code>","solution":"рабочий SELECT, возвращающий >=1 строку"}';
    let lesson = null;
    try {
      const raw = await askAI(prompt, 16000), m = raw.match(/\{[\s\S]*\}/); if (!m) throw new Error('no json');
      const p = JSON.parse(m[0]);
      if (!p.solution || !DB_SEED[p.table] || !/^\s*SELECT\b/i.test(p.solution) || !p.desc) throw new Error('bad');
      const r = runSQL(p.solution); if (!r.rows.length) throw new Error('empty');
      if (allLessons().some(x => x.solution.trim().toUpperCase() === String(p.solution).trim().toUpperCase())) throw new Error('dup');
      lesson = { id, mod: 99, isAI: true, title: String(p.title || 'ИИ-урок #' + id).slice(0, 64), level: lv[0], cls: lv[1], xp: lv[2], table: p.table,
        theory: String(p.theory || 'Используй базовые операторы SQL для выборки данных.'), example: String(p.example || 'SELECT * FROM ' + p.table + ';'), exampleNote: String(p.exampleNote || '-- Пример'),
        desc: String(p.desc), hint1: String(p.hint1 || 'Проверь названия столбцов и порядок операторов.'), hint2: String(p.hint2 || '<code>SELECT ... FROM ' + p.table + ';</code>'),
        solution: String(p.solution).trim(), blocks: tokenizeForBlocks(String(p.solution).trim()) };
    } catch (_) { lesson = generateProceduralLesson(topic, diff); }
    if (disposed) return lesson;
    saved.customLessons = (saved.customLessons || []).concat([lesson]); persist(); updateTopStats(); toast('ИИ создал Урок #' + lesson.id + '!');
    return lesson;
  }
  const GREETING = 'Привет! Я твой ИИ-учитель SQL. Могу объяснить тему простыми словами, разобрать ошибку или создать бесконечное число новых уроков под твой уровень. О чём спросим?';
  function chatHtml() {
    const chat = sessionAiChat && sessionAiChat.length ? sessionAiChat : [{ role: 'bot', text: GREETING }];
    return chat.map(m => '<div class="ai-msg ' + (m.role === 'bot' ? 'bot' : 'user') + '">' + (m.role === 'bot' ? safeHtml(m.text) : esc(m.text)) + '</div>').join('');
  }
  function renderAi() {
    const custom = saved.customLessons || [];
    appEl.innerHTML = `
    <div class="ai-studio-grid"><div class="ws-col">
      <article class="card top-bar">${artOf('aurora')}
        <div class="card-head"><div><span class="card-title">${ic('sparkle', 16)}<span>Генератор бесконечных уроков</span></span><div class="card-sub" style="margin-top:3px">ИИ создаёт новые задачи с автопроверкой — их количество не ограничено.</div></div><span class="badge hard">∞ уроков</span></div>
        <div class="ai-form-grid">
          <div class="ai-field"><label for="aiTopicSel">Тема урока</label><select class="ai-select" id="aiTopicSel"><option value="auto">Адаптивная (под мой прогресс)</option><option value="select">SELECT, DISTINCT, AS, LIMIT</option><option value="where">Фильтрация WHERE, AND, OR, LIKE</option><option value="group">Агрегация GROUP BY, COUNT, SUM, AVG</option><option value="join">Связи таблиц JOIN ... ON</option></select></div>
          <div class="ai-field"><label for="aiDiffSel">Сложность</label><select class="ai-select" id="aiDiffSel"><option value="easy">База (+20 XP)</option><option value="mid" selected>Средний (+30 XP)</option><option value="hard">Профи (+45 XP)</option></select></div></div>
        <div class="ai-field" style="margin-bottom:14px"><label for="aiCustomPrompt">Пожелание для ИИ-учителя (необязательно)</label><input type="text" class="ai-input" id="aiCustomPrompt" maxlength="160" placeholder="Например: задача на JOIN заказов и дорогих товаров"></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn primary" id="genLessonNowBtn">${ic('sparkle', 15)}<span>Создать урок и открыть</span></button><button type="button" class="btn soft" id="genPackBtn">${ic('play', 14)}<span>+3 урока сразу</span></button></div>
        <div class="ai-loading-bar" id="aiGenBar"><i></i></div></article>
      <article class="card"><div class="card-head"><span class="card-title">${ic('book', 16)}<span>Твои ИИ-уроки (${custom.length})</span></span>${custom.length ? '<button type="button" class="btn sm" id="clearAiLessonsBtn">' + ic('trash', 13) + '<span>Очистить список</span></button>' : ''}</div>
        <div class="lesson-grid no-line" id="aiSavedList">${!custom.length ? '<div class="empty-box" style="padding:18px">Нажми «Создать урок и открыть» — здесь сохранятся все сгенерированные уроки.</div>' : ''}</div></article>
    </div><div class="ws-col">
      <article class="card top-bar">${artOf('waves')}
        <div class="card-head"><div><span class="card-title">${ic('award', 16)}<span>Чат с ИИ-учителем SQL</span></span><div class="card-sub" style="margin-top:3px">История очищается автоматически после сессии.</div></div>${sessionAiChat.length ? '<button type="button" class="btn sm" id="clearAiChatBtn">' + ic('trash', 13) + '<span>Очистить</span></button>' : ''}</div>
        <div class="kw-bar" id="aiQuickPrompts"></div>
        <div class="ai-chat-log" id="aiChatLog" aria-live="polite">${chatHtml()}</div>
        <div class="ai-chat-bar"><input type="text" class="ai-input" id="aiChatInput" maxlength="400" placeholder="Спроси ИИ-учителя о SQL…" aria-label="Вопрос ИИ-учителю"><button type="button" class="btn primary" id="aiChatSendBtn" aria-label="Отправить">${ic('next', 15)}</button></div></article>
    </div></div>`;
    const list = $('aiSavedList');
    custom.slice().reverse().forEach(l => {
      const ok = saved.solved.includes(l.id), row = document.createElement('div'); row.className = 'ai-lesson-card-row';
      row.innerHTML = '<span class="lesson-num" style="' + (ok ? 'background:var(--green-soft);color:var(--green-bright);border-color:rgba(16,185,129,.32)' : '') + '">' + (ok ? ic('check', 14) : l.id) + '</span><div class="l-info"><strong>' + esc(l.title) + '</strong><small>' + esc(l.table) + ' · ' + esc(l.level) + ' · +' + l.xp + ' XP</small></div><div style="display:flex;gap:6px"><button type="button" class="btn sm soft" data-open="' + l.id + '">Решить</button><button type="button" class="btn sm" data-del="' + l.id + '" aria-label="Удалить урок">' + ic('trash', 13) + '</button></div>';
      list.appendChild(row);
    });
    list.querySelectorAll('[data-open]').forEach(b => { b.onclick = () => openLesson(Number(b.dataset.open)); });
    list.querySelectorAll('[data-del]').forEach(b => { b.onclick = () => { const d = Number(b.dataset.del); saved.customLessons = saved.customLessons.filter(x => x.id !== d); saved.solved = saved.solved.filter(x => x !== d); persist(); updateTopStats(); renderAi(); }; });
    const clr = $('clearAiLessonsBtn'); if (clr) clr.onclick = () => { const ids = new Set(saved.customLessons.map(x => x.id)); saved.customLessons = []; saved.solved = saved.solved.filter(x => !ids.has(x)); persist(); updateTopStats(); renderAi(); };
    const readForm = () => [$('aiTopicSel').value, $('aiDiffSel').value, $('aiCustomPrompt').value.trim()];
    $('genLessonNowBtn').onclick = async e => { const btn = e.currentTarget, f = readForm(); btn.disabled = true; $('aiGenBar').classList.add('active'); const c = await createAiLesson(f[0], f[1], f[2]); if (!disposed) openLesson(c.id); };
    $('genPackBtn').onclick = async e => { const btn = e.currentTarget, f = readForm(); btn.disabled = true; $('aiGenBar').classList.add('active'); for (let k = 0; k < 3; k++) await createAiLesson(f[0], f[1], f[2]); if (!disposed) renderAi(); };
    const qw = $('aiQuickPrompts'); ['Объясни разницу WHERE и HAVING', 'Как работает JOIN на примере orders?', 'Что мне учить следующим?', 'Примеры GROUP BY и COUNT'].forEach(q => { const b = document.createElement('button'); b.type = 'button'; b.className = 'kw-btn col'; b.textContent = q; b.onclick = () => sendChat(q); qw.appendChild(b); });
    const log = $('aiChatLog'); log.scrollTop = log.scrollHeight;
    let sending = false;
    async function sendChat(text) {
      const inp = $('aiChatInput'), q = String(text == null ? inp.value : text).trim(); if (!q || sending) return;
      sending = true; inp.value = '';
      sessionAiChat = (sessionAiChat && sessionAiChat.length ? sessionAiChat : [{ role: 'bot', text: GREETING }]).concat([{ role: 'user', text: q }]).slice(-20); persist();
      log.innerHTML = chatHtml() + '<div class="ai-dots" id="aiDots"><i></i><i></i><i></i></div>'; log.scrollTop = log.scrollHeight;
      let reply;
      try { reply = await askAI('Ты дружелюбный ИИ-учитель SQL в Ultimate LMS (без эмодзи). Ученик прошёл ' + saved.solved.length + ' из ' + allLessons().length + ' уроков (' + saved.xp + ' XP). В базе 3 таблицы: students, products, orders. Вопрос ученика: "' + q + '". Ответь понятно, кратко (3-5 предложений) с коротким SQL-примером.'); }
      catch (_) { reply = 'Не получилось связаться с ИИ — вот короткая справка. Порядок выполнения SQL: FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT. WHERE фильтрует строки ДО группировки, а HAVING — готовые группы после GROUP BY. Попробуй закрепить это в уроке!'; }
      if (disposed) return;
      const fmtReply = esc(reply)
        .replace(/```(?:sql)?\s*\n?([\s\S]*?)```/gi, (_, blk) => '<pre>' + blk.trim() + '</pre>')
        .replace(/`([^`]+)`/g, '<code>$1</code>')
        .replace(/\n/g, '<br>');
      sessionAiChat = sessionAiChat.concat([{ role: 'bot', text: fmtReply }]).slice(-20);
      sending = false;
      const lg = $('aiChatLog'); if (lg) { lg.innerHTML = chatHtml(); lg.scrollTop = lg.scrollHeight; }
    }
    const clrChat = $('clearAiChatBtn');
    if (clrChat) clrChat.onclick = () => { sessionAiChat = []; renderAi(); };
    $('aiChatSendBtn').onclick = () => sendChat();
    $('aiChatInput').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); sendChat(); } };
  }

  /* ---------- ЭКЗАМЕН ---------- */
  const fmtTime = s => String(Math.floor(Math.max(0, s) / 60)).padStart(2, '0') + ':' + String(Math.max(0, s) % 60).padStart(2, '0');
  function stopExamTimer() { if (examState && examState.timerId) { clearInterval(examState.timerId); examState.timerId = null; } }
  function ensureExamTimer() {
    if (!examState || examState.phase !== 'active' || examState.timerId) return;
    examState.timerId = setInterval(() => {
      if (disposed || !examState || examState.phase !== 'active') { stopExamTimer(); return; }
      examState.secLeft--;
      const t = $('examTimerEl'); if (t) { t.textContent = fmtTime(examState.secLeft); t.classList.toggle('low', examState.secLeft <= 45); }
      if (examState.secLeft <= 0) finishExam();
    }, 1000);
  }
  function startExam() {
    stopExamTimer();
    const pool = allLessons().filter(l => examSetup.diff === 'easy' ? (l.cls === 'easy' || l.cls === 'mid') : examSetup.diff === 'hard' ? (l.cls === 'mid' || l.cls === 'hard') : true);
    const tasks = pool.slice().sort(() => Math.random() - 0.5).slice(0, Math.min(examSetup.count, pool.length)), total = examSetup.count * 60;
    examState = { phase: 'active', tasks, idx: 0, answers: tasks.map(() => null), sql: starterSql(tasks[0]), secLeft: total, totalSec: total, timerId: null };
    renderNav(); renderExam();
  }
  function finishExam() {
    if (!examState || examState.phase !== 'active') return;
    stopExamTimer(); examState.phase = 'done';
    const correct = examState.answers.filter(a => a && a.ok).length, pct = Math.round(correct / Math.max(1, examState.tasks.length) * 100);
    const gain = Math.max(0, pct - (saved.bestExam || 0));
    examState.gain = gain; examState.pct = pct; examState.correct = correct;
    if (gain > 0) { saved.xp += gain; saved.bestExam = pct; }
    if (correct > 0) bumpStreak();
    persist(); updateTopStats();
    if (pct >= 70) { toast('Экзамен сдан: ' + pct + '%' + (gain ? ' (+' + gain + ' XP)' : '')); celebrate(); } else if (view !== 'exam') toast('Экзамен завершён: ' + pct + '%');
    renderNav(); if (view === 'exam') renderExam();
  }
  function renderExam() {
    if (!examState) {
      appEl.innerHTML = `<article class="card top-bar">${artOf('waves')}
        <div class="card-head"><div><span class="card-title">${ic('timer', 16)}<span>SQL-Экзамен · Спринт на время</span></span><div class="card-sub" style="margin-top:3px">Без подсказок и эталона. Лучший результат: <b>${saved.bestExam || 0}%</b>. XP начисляется за улучшение лучшего результата.</div></div><span class="badge hard">Без подсказок</span></div>
        <div class="exam-setup-grid" style="margin-bottom:14px">
          ${[[5, 'easy', 'easy', 'Старт · 5 мин', 'Мини-спринт (5 задач)', 'SELECT, WHERE, ORDER BY, агрегаты. Отлично для разогрева.', 'orbits'], [5, 'mix', 'mid', 'Стандарт · 5 мин', 'Боевой спринт (5 задач)', 'Смешанный уровень от базовой выборки до GROUP BY и JOIN.', 'streams'], [10, 'hard', 'hard', 'Профи · 10 мин', 'Полный экзамен (10 задач)', 'Сложная фильтрация, HAVING, аналитика и объединение таблиц.', 'orbits']].map(m => `<button type="button" class="exam-mode-card ${examSetup.count === m[0] && examSetup.diff === m[1] ? 'selected' : ''}" data-ec="${m[0]}" data-ed="${m[1]}" aria-pressed="${examSetup.count === m[0] && examSetup.diff === m[1]}">${artOf(m[6])}<span class="badge ${m[2]}">${m[3]}</span><strong style="font-size:15px">${m[4]}</strong><span class="card-sub">${m[5]}</span></button>`).join('')}
        </div><button type="button" class="btn primary" id="startExamBtn">${ic('play', 14)}<span>Начать экзамен (${examSetup.count} задач)</span></button></article>`;
      appEl.querySelectorAll('.exam-mode-card').forEach(b => { b.onclick = () => { examSetup = { count: Number(b.dataset.ec), diff: b.dataset.ed }; renderExam(); }; });
      $('startExamBtn').onclick = startExam; return;
    }
    if (examState.phase === 'done') {
      const { correct, pct, gain } = examState, total = examState.tasks.length, spent = examState.totalSec - Math.max(0, examState.secLeft);
      const grade = pct >= 90 ? 'Отлично (Профи)' : pct >= 70 ? 'Хорошо (Зачёт)' : pct >= 50 ? 'Удовлетворительно' : 'Нужна практика';
      appEl.innerHTML = `<article class="card top-bar">${artOf('aurora')}<div class="exam-report-top"><div><span class="badge ${pct >= 70 ? 'easy' : 'med'}">${grade}</span><h2 style="margin:8px 0 4px;font-size:22px;font-weight:800">Экзамен завершён</h2>
        <div class="card-sub">Верно: <b>${correct} из ${total}</b> · Время: <b>${Math.floor(spent / 60)}м ${spent % 60}с</b> · Награда: <b>+${gain} XP</b>${gain ? '' : ' (результат не лучше прежнего)'}</div></div><div class="exam-score-big">${pct}%</div></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px"><button type="button" class="btn primary" id="retryExamBtn">${ic('refresh', 14)}<span>Пройти ещё раз</span></button><button type="button" class="btn" id="backExamSetupBtn">${ic('back', 14)}<span>Выбрать другой режим</span></button></div></article>
        <article class="card"><div class="card-head"><span class="card-title">${ic('book', 16)}<span>Разбор ответов</span></span></div><div style="display:flex;flex-direction:column;gap:10px">
        ${examState.tasks.map((t, i) => { const a = examState.answers[i], ok = a && a.ok; return `<div class="exam-review-row ${ok ? 'ok' : 'bad'}"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center"><strong style="font-size:13.5px">${i + 1}. ${esc(t.title)}</strong><span class="badge ${ok ? 'easy' : 'med'}">${ok ? 'Верно' : 'Ошибка / Пропуск'}</span></div><div class="card-sub">Твой запрос:</div><div class="exam-review-sql">${esc((a && a.sql) || '— не отправлено —')}</div>${!ok ? '<div class="card-sub">Эталон:</div><div class="exam-review-sql" style="color:var(--green-bright)">' + esc(t.solution) + '</div>' + (a && a.err ? '<div class="card-sub">Ошибка: ' + esc(a.err) + '</div>' : '') : ''}</div>`; }).join('')}</div></article>`;
      $('retryExamBtn').onclick = startExam; $('backExamSetupBtn').onclick = () => { examState = null; renderNav(); renderExam(); }; return;
    }
    ensureExamTimer();
    const t = examState.tasks[examState.idx], tbl = DB_SEED[t.table], cur = examState.answers[examState.idx];
    appEl.innerHTML = `
    <div class="exam-hud"><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span class="badge hard">Экзамен · Задача ${examState.idx + 1} / ${examState.tasks.length}</span>
      <div class="exam-dots">${examState.tasks.map((_, i) => { const a = examState.answers[i]; return '<span class="exam-dot ' + (i === examState.idx ? 'cur' : (a ? (a.ok ? 'ok' : 'bad') : '')) + '">' + (i + 1) + '</span>'; }).join('')}</div></div>
      <div style="display:flex;align-items:center;gap:10px"><span class="exam-timer ${examState.secLeft <= 45 ? 'low' : ''}" id="examTimerEl" role="timer">${fmtTime(examState.secLeft)}</span><button type="button" class="btn sm" id="finishExamEarlyBtn">Завершить</button></div></div>
    <div class="ws-grid"><div class="ws-col">
      <article class="card top-bar">${artOf('streams')}<div class="card-head"><span class="card-title">${ic('timer', 16)}<span>${esc(t.title)}</span></span><span class="badge ${t.cls}">${esc(t.level)}</span></div>
        <div class="task-goal"><span class="task-goal-label">Задание экзамена (без подсказок)</span><div class="task-goal-text">${safeHtml(t.desc)}</div></div></article>
      <article class="card"><div class="card-head"><span class="card-title">${ic('table', 16)}<span>Таблица: ${esc(t.table)}</span></span><span class="card-sub">${tbl.rows.length} строк</span></div><div class="tbl-wrap" style="max-height:240px">${tableHtml({ columns: tbl.cols.map(c => c.name), rows: tbl.rows })}</div></article>
    </div><div class="ws-col"><article class="card"><div class="card-head"><span class="card-title">${ic('code', 16)}<span>Твой SQL-ответ</span></span></div>
      <div id="examEdHost"></div>
      ${cur && cur.err ? '<div class="verdict show err" style="margin-top:12px"><div class="verdict-msg">' + ic('alert', 16) + '<span>' + esc(cur.err) + '</span></div></div>' : ''}</article></div></div>`;
    $('examEdHost').innerHTML = editorHtml('ex', examState.sql, 'SELECT ... FROM ' + t.table + ';', examState.idx < examState.tasks.length - 1 ? 'Ответить и далее' : 'Ответить и завершить', '<button type="button" class="btn sm" id="exSkip">Пропустить</button>');
    const submit = (skip, q) => {
      let ok = false, err = '';
      if (!skip) {
        try { const res = runSQL(q), st = stmtType(t.solution); ok = (st === 'SELECT' || stmtType(q) === st) && diagnoseDiff(res, runSQL(t.solution), /ORDER\s+BY/i.test(t.solution)).ok; if (!ok) err = 'Ответ не совпал с ожидаемым результатом.'; } catch (e) { err = e.message; }
      }
      examState.answers[examState.idx] = { sql: skip ? '' : q.trim(), ok, err };
      if (examState.idx < examState.tasks.length - 1) { examState.idx++; examState.sql = starterSql(examState.tasks[examState.idx]); renderExam(); } else finishExam();
    };
    fillKeywords('ex', kw => insertIntoTa($('exTa'), kw));
    wireEditor('ex', q => submit(false, q), v => { examState.sql = v; });
    $('exSkip').onclick = () => submit(true, '');
    $('finishExamEarlyBtn').onclick = () => finishExam();
  }

  /* ---------- «С НУЛЯ» ---------- */
  function renderIntro() {
    const steps = [['Шаг 1', 'Что такое БД?'], ['Шаг 2', 'Что такое SQL?'], ['Шаг 3', 'Из чего запрос?'], ['Шаг 4', 'Ключи PK и FK'], ['Шаг 5', 'Как учиться здесь']];
    const anatomy = [['SELECT name, score', 'SELECT — ЧТО показать', 'Говорит базе, какие именно столбцы вывести. Звёздочка * означает «все столбцы таблицы».'], ['FROM students', 'FROM — ОТКУДА взять', 'Указывает таблицу, из которой берём данные. В тренажёре их три: students, products и orders.'], ['WHERE score >= 90', 'WHERE — КАКИЕ строки оставить', 'Фильтр: база проверяет каждую строку и оставляет только те, где условие верно.'], ['ORDER BY score DESC', 'ORDER BY — КАК отсортировать', 'ASC — от меньшего к большему, DESC — от большего к меньшему (топ лидеров).']];
    const term = (t, p) => '<div class="intro-term"><strong>' + t + '</strong><p>' + p + '</p></div>';
    let body;
    if (introStep === 0) body = `<div class="intro-grid"><article class="card top-bar">${artOf('waves')}<div class="card-head"><span class="card-title">${ic('db', 16)}<span>Что такое база данных (БД)?</span></span></div>
      <p class="card-sub" style="font-size:13.5px;color:var(--text);line-height:1.65">Представь школьный журнал или каталог магазина. Если записывать всё вперемешку на одном листе, ничего не найти. <b>База данных</b> — это электронное хранилище, где информация разложена по <b>таблицам</b>.</p>
      <div class="intro-term-list">${term('Таблица (Table)', 'Список для одного типа объектов: <code>students</code> — ученики, <code>products</code> — товары.')}${term('Столбец / Поле (Column)', 'Характеристика объекта: имя (<code>name</code>), балл (<code>score</code>). У столбца есть тип: текст (<code>TEXT</code>) или число (<code>INT</code>).')}${term('Строка / Запись (Row)', 'Один конкретный объект — например, всё об одном ученике: Жахонгир, группа A1, балл 96, Ургенч.')}</div></article>
      <article class="card"><div class="card-head"><span class="card-title">${ic('table', 16)}<span>Как выглядит таблица students</span></span></div><div class="card-sub">Верхняя строка — <b>столбцы</b>. Каждая строка ниже — один <b>ученик</b>.</div>
      <table class="mini-demo-tbl"><thead><tr><th>id</th><th>name</th><th>score</th><th>city</th></tr></thead><tbody><tr class="hl"><td>1</td><td>Жахонгир</td><td>96</td><td>Ургенч</td></tr><tr><td>2</td><td>Суннатилло</td><td>84</td><td>Хива</td></tr><tr><td>3</td><td>Умар</td><td>72</td><td>Ургенч</td></tr></tbody></table>
      <div class="task-goal" style="margin-top:14px"><span class="task-goal-label">Запомни просто</span><div class="task-goal-text">База данных = папка с таблицами. Таблица = столбцы (свойства) + строки (записи).</div></div></article></div>`;
    else if (introStep === 1) body = `<div class="intro-grid"><article class="card top-bar">${artOf('orbits')}<div class="card-head"><span class="card-title">${ic('code', 16)}<span>Что такое SQL и зачем он нужен?</span></span></div>
      <p class="card-sub" style="font-size:13.5px;color:var(--text);line-height:1.65"><b>SQL</b> (Structured Query Language) — язык, на котором люди общаются с базами данных. Пять строк можно просмотреть глазами, а миллионы — только запросом: ответ приходит за доли секунды.</p>
      <div class="intro-term-list">${term('1. Искать и фильтровать (SELECT / WHERE)', 'Например: «Покажи учеников из Ургенча с баллом выше 90».')}${term('2. Считать отчёты (COUNT / SUM / AVG / GROUP BY)', 'Например: «Посчитай выручку по каждой категории товаров».')}${term('3. Менять данные (INSERT / UPDATE / DELETE)', 'Добавить ученика, обновить цену товара или удалить отменённый заказ.')}</div></article>
      <article class="card"><div class="card-head"><span class="card-title">${ic('sparkle', 16)}<span>Человеческий язык → SQL</span></span></div><div class="intro-term-list" style="margin-top:0">${term('По-русски:', '«Покажи имена и баллы всех учеников»')}<div class="theory-example">SELECT name, score FROM students;<span class="cm">-- SQL читается почти как обычное английское предложение</span></div>
      ${term('Правила новичка:', '• Команды (<code>SELECT</code>, <code>FROM</code>) принято писать ЗАГЛАВНЫМИ.<br>• Текст в условиях — в одинарных кавычках: <code>\'Ургенч\'</code>.<br>• Числа — без кавычек: <code>90</code>.<br>• В конце запроса ставят <code>;</code>.')}</div></article></div>`;
    else if (introStep === 2) { const a = anatomy[introAnatomyIdx] || anatomy[0]; body = `<article class="card top-bar">${artOf('streams')}<div class="card-head"><div><span class="card-title">${ic('book', 16)}<span>Анатомия SQL-запроса (нажми на часть)</span></span><div class="card-sub" style="margin-top:3px">Любой запрос собирается из понятных кирпичиков в строгом порядке.</div></div></div>
      <div class="anatomy-row" id="anatomyRow">${anatomy.map((x, i) => '<button type="button" class="anatomy-chip ' + (i === introAnatomyIdx ? 'active' : '') + '" data-ai="' + i + '">' + esc(x[0]) + '</button>').join('')}</div>
      <div class="anatomy-explain"><strong style="display:block;font-size:14px;color:var(--accent-2);margin-bottom:4px">${esc(a[1])}</strong><div>${esc(a[2])}</div></div>
      <div class="task-goal" style="margin-top:14px"><span class="task-goal-label">Порядок, который нельзя путать</span><div class="task-goal-text"><code>SELECT</code> (что) → <code>FROM</code> (откуда) → <code>WHERE</code> (фильтр) → <code>GROUP BY</code> (группы) → <code>ORDER BY</code> (сортировка) → <code>LIMIT</code> (сколько)</div></div></article>`; }
    else if (introStep === 3) body = `<div class="intro-grid"><article class="card top-bar">${artOf('orbits')}<div class="card-head"><span class="card-title">${ic('key', 16)}<span>Зачем 3 таблицы и что такое PK / FK?</span></span></div>
      <p class="card-sub" style="font-size:13.5px;color:var(--text);line-height:1.65">Если ученик сделал 50 покупок, неудобно каждый раз писать его имя и город. Поэтому данные делят на связанные таблицы и соединяют по номерам — <b>ключам</b>.</p>
      <div class="intro-term-list">${term('PK — Primary Key (первичный ключ)', 'Уникальный номер строки, как номер паспорта. У Жахонгира <code>students.id = 1</code>, второго такого нет.')}${term('FK — Foreign Key (внешний ключ)', 'Ссылка на PK другой таблицы. В <code>orders</code> записано <code>student_id = 1</code> — значит заказ сделал Жахонгир.')}${term('JOIN — объединение по ключам', '<code>JOIN</code> склеивает <code>orders</code> и <code>students</code> по правилу <code>orders.student_id = students.id</code>.')}</div></article>
      <article class="card"><div class="card-head"><span class="card-title">${ic('db', 16)}<span>Наши 3 таблицы</span></span></div><div class="intro-term-list" style="margin-top:0">${term('1. students', '<code>id (PK)</code>, <code>name</code>, <code>group_name</code>, <code>score</code>, <code>typing_cpm</code>, <code>city</code>')}${term('2. products', '<code>id (PK)</code>, <code>title</code>, <code>category</code>, <code>price</code>, <code>stock</code>')}${term('3. orders', '<code>id (PK)</code>, <code>student_id (FK)</code>, <code>product_id (FK)</code>, <code>qty</code>, <code>total</code>, <code>status</code>')}</div></article></div>`;
    else { const demo = introDemoRan ? runSQL('SELECT name, score, city FROM students WHERE score >= 90 ORDER BY score DESC;') : null; body = `<div class="intro-grid"><article class="card top-bar">${artOf('aurora')}<div class="card-head"><span class="card-title">${ic('award', 16)}<span>Как учиться здесь</span></span></div><div class="intro-term-list" style="margin-top:0">
      ${term('1. Новичок? Начни с режима «Из блоков»', 'В каждом уроке есть переключатель «Код / Из блоков». Собирай команды из карточек, чтобы привыкнуть к порядку слов.')}${term('2. Не бойся ошибок', 'Если таблица не совпала, расхождения подсветятся красным, а «Подсказка», «Шаблон» и «ИИ-разбор» объяснят, что исправить.')}${term('3. Закончились уроки?', '«ИИ-учитель» создаёт бесконечные задачи и отвечает на вопросы, а «Экзамен» проверит тебя на время.')}</div></article>
      <article class="card"><div class="card-head"><span class="card-title">${ic('play', 16)}<span>Первый запуск прямо сейчас</span></span></div><div class="theory-example">SELECT name, score, city FROM students WHERE score >= 90 ORDER BY score DESC;<span class="cm">-- найдёт отличников (балл ≥ 90) по убыванию</span></div>
      <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn primary sm" id="runIntroDemoBtn">${ic('play', 13)}<span>Запустить пример</span></button><button type="button" class="btn good sm" id="finishIntroBtn">${ic('check', 14)}<span>Всё понятно — начать Урок 1!</span></button></div>
      <div class="tbl-wrap" style="margin-top:12px">${demo ? tableHtml(demo) : '<div class="empty-box" style="padding:18px">Нажми «Запустить пример», чтобы увидеть, как SQL мгновенно фильтрует таблицу.</div>'}</div></article></div>`; }
    appEl.innerHTML = `<div class="ws-top"><div class="ws-crumb"><button type="button" class="btn sm" id="introBackCourse">${ic('back', 14)}<span>К карте курса</span></button><span class="badge easy">Введение в SQL</span></div>
      <div class="ws-lesson-nav" aria-label="Шаги вводного курса">
        <button type="button" class="ws-step-btn" id="introPrevBtn" ${introStep <= 0 ? 'disabled' : ''}>${ic('back', 14)}<span>Назад</span></button>
        <div class="ws-step-mid">
          <b>${introStep + 1} <span>/ ${steps.length}</span></b>
          <span class="ws-step-bar"><i style="width:${Math.round(((introStep + 1) / steps.length) * 100)}%"></i></span>
        </div>
        ${introStep < steps.length - 1 ? '<button type="button" class="ws-step-btn next" id="introNextBtn"><span>Далее</span>' + ic('next', 14) + '</button>' : '<button type="button" class="ws-step-btn done" id="introDoneTopBtn"><span>К Уроку 1</span>' + ic('next', 14) + '</button>'}
      </div></div>
      <div class="intro-steps-bar" id="introStepsBar">${steps.map((s, i) => '<button type="button" class="intro-step-pill ' + (i === introStep ? 'active' : '') + '" data-is="' + i + '"><small>' + s[0] + '</small><strong>' + s[1] + '</strong></button>').join('')}</div>${body}`;
    const finish = () => { if (!saved.introDone) { saved.introDone = true; saved.xp += 10; bumpStreak(); persist(); updateTopStats(); toast('+10 XP · База изучена!'); celebrate(); } openLesson(1); };
    $('introBackCourse').onclick = () => go('course');
    $('introPrevBtn').onclick = () => { if (introStep > 0) { introStep--; renderIntro(); } };
    const nb = $('introNextBtn'); if (nb) nb.onclick = () => { introStep++; renderIntro(); };
    const db = $('introDoneTopBtn'); if (db) db.onclick = finish;
    appEl.querySelectorAll('#introStepsBar [data-is]').forEach(b => { b.onclick = () => { introStep = Number(b.dataset.is); renderIntro(); }; });
    appEl.querySelectorAll('#anatomyRow [data-ai]').forEach(b => { b.onclick = () => { introAnatomyIdx = Number(b.dataset.ai); renderIntro(); }; });
    const dm = $('runIntroDemoBtn'); if (dm) dm.onclick = () => { introDemoRan = true; renderIntro(); };
    const fb = $('finishIntroBtn'); if (fb) fb.onclick = finish;
  }

  /* ---------- модальное окно сброса, клавиатура, запуск ---------- */
  const closeModal = () => $('sqlResetModal').classList.remove('open');
  $('sqlCancelReset').onclick = closeModal;
  $('sqlConfirmReset').onclick = () => {
    saved.solved = []; saved.xp = 0; saved.bestExam = 0; saved.attempts = {}; saved.streak = { count: 0, last: '' }; saved.resetAt = Date.now();
    clearTimeout(cloudTimer); cloudPush();
    closeModal(); prevPill = { xp: 0, done: 0 }; render(); toast('Прогресс сброшен');
  };
  $('sqlResetModal').onclick = e => { if (e.target === $('sqlResetModal')) closeModal(); };
  const onKey = e => { if (e.key === 'Escape') { const m = $('sqlResetModal'); if (m && m.classList.contains('open')) closeModal(); } };
  document.addEventListener('keydown', onKey);

  render(); initCloud();

  return function unmount() {
    disposed = true;
    timers.forEach(clearTimeout); timers.clear();
    stopExamTimer(); if (tickerId) clearInterval(tickerId);
    window.removeEventListener('resize', onResize); document.removeEventListener('keydown', onKey); rootEl.removeEventListener('pointerdown', onRipple, true); rootEl.removeEventListener('pointermove', onFxMove, true); rootEl.removeEventListener('pointerout', onFxOut, true); rootEl.removeEventListener('keyup', onFxKey, true); rootEl.removeEventListener('click', onFxKey, true); rootEl.removeEventListener('focusin', onFxKey, true); rootEl.removeEventListener('input', onFxInput, true); rootEl.removeEventListener('scroll', onFxKey, true);
    if (cloudTimer) { clearTimeout(cloudTimer); cloudPush(); }
    if (unsubDoc) { try { unsubDoc(); } catch (_) {} }
    if (unsubAuth) { try { unsubAuth(); } catch (_) {} }
    const th = document.getElementById('slCenterToastHost'); if (th) th.remove();
    cleanups.forEach(fn => { try { fn(); } catch (_) {} });
  };
}

/* ================= REACT-КОМПОНЕНТ ================= */
function ensureSqlStyles() {
  if (!document.getElementById('sqllab-fonts')) {
    const link = document.createElement('link'); link.id = 'sqllab-fonts'; link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600;700&family=Montserrat:wght@500;600;700;800&display=swap';
    document.head.appendChild(link);
  }
  if (!document.getElementById('sqllab-styles')) {
    const st = document.createElement('style'); st.id = 'sqllab-styles'; st.textContent = scopeCss(SQL_LAB_CSS, '.sqllab-root'); document.head.appendChild(st);
  }
}
function SqlTrainerLMS(props) {
  const hostRef = React.useRef(null);
  const theme = props && props.theme === 'light' ? 'light' : 'dark';
  React.useEffect(() => {
    ensureSqlStyles();
    if (!hostRef.current) return undefined;
    return mountSqlLab(hostRef.current);
  }, []);
  return React.createElement('div', { ref: hostRef, className: 'sqllab-root', 'data-theme': theme });
}
SqlTrainerLMS.engine = { runSQL, diagnoseDiff, precheckSql, tokenizeForBlocks, LESSONS, DB_SEED, cloneDb, scopeCss, SQL_LAB_CSS };
window.SqlTrainerLMS = SqlTrainerLMS;

})();
