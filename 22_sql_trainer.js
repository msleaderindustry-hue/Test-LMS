// 22_sql_trainer.js — SQL LAB для Ultimate LMS (без внешнего фона, синхронизация с темой LMS и Firestore)
(function () {
  'use strict';
  if (window.SqlTrainerLMS) return;

  const SQL_LAB_CSS = "\n.sqllab-root{\n  --bg:#060b16;\n  --grid-line:rgba(56,189,248,.05);\n  --dot-color:rgba(56,189,248,.10);\n  --shell-bg:rgba(11,18,34,.82);\n  --surface:#0f192e;\n  --surface-2:#091122;\n  --surface-hover:#152340;\n  --border:rgba(148,163,184,.14);\n  --border-2:rgba(56,189,248,.24);\n  --text:#f0f6ff;\n  --muted:#8fa6c9;\n  --faint:#586e91;\n  --accent:#0ea5e9;\n  --accent-deep:#2563eb;\n  --accent-2:#38bdf8;\n  --accent-soft:rgba(14,165,233,.16);\n  --accent-ring:rgba(56,189,248,.48);\n  --green:#10b981;\n  --green-bright:#34d399;\n  --green-soft:rgba(16,185,129,.14);\n  --amber:#f59e0b;\n  --amber-bright:#fbbf24;\n  --amber-soft:rgba(245,158,11,.15);\n  --red:#ef4444;\n  --red-soft:rgba(239,68,68,.15);\n  --cyan:#3b82f6;\n  --cyan-bright:#60a5fa;\n  --cyan-soft:rgba(59,130,246,.16);\n  --shadow:0 24px 60px rgba(0,0,0,.48);\n  --card-shadow:0 8px 26px rgba(0,0,0,.26);\n  --ease:cubic-bezier(.22,1,.36,1);\n  color-scheme:dark;\n}\n.sqllab-root[data-theme=\"light\"]{\n  --bg:#eef4fb;\n  --grid-line:rgba(14,165,233,.06);\n  --dot-color:rgba(14,165,233,.09);\n  --shell-bg:rgba(255,255,255,.90);\n  --surface:#ffffff;\n  --surface-2:#f3f7fd;\n  --surface-hover:#e8f1fb;\n  --border:rgba(15,23,42,.09);\n  --border-2:rgba(14,165,233,.22);\n  --text:#0c172a;\n  --muted:#475c7a;\n  --faint:#8da0ba;\n  --accent:#0284c7;\n  --accent-deep:#1d4ed8;\n  --accent-2:#0284c7;\n  --accent-soft:rgba(2,132,199,.10);\n  --accent-ring:rgba(2,132,199,.36);\n  --green:#059669;\n  --green-bright:#059669;\n  --green-soft:rgba(5,150,105,.10);\n  --amber:#d97706;\n  --amber-bright:#b45309;\n  --amber-soft:rgba(217,119,6,.11);\n  --red:#dc2626;\n  --red-soft:rgba(220,38,38,.10);\n  --cyan:#2563eb;\n  --cyan-bright:#2563eb;\n  --cyan-soft:rgba(37,99,235,.10);\n  --shadow:0 16px 40px rgba(12,23,42,.08);\n  --card-shadow:0 4px 16px rgba(12,23,42,.05);\n  color-scheme:light;\n}\n\n.sqllab-root,.sqllab-root *,.sqllab-root *::before,.sqllab-root *::after{box-sizing:border-box;}\n\n.sqllab-root{color:var(--text);font-family:'Montserrat',system-ui,-apple-system,sans-serif;-webkit-font-smoothing:antialiased;width:100%;}\n.sqllab-root button,.sqllab-root input,.sqllab-root textarea,.sqllab-root select{font-family:inherit;-webkit-tap-highlight-color:transparent;}\n.sqllab-root button{cursor:pointer;touch-action:manipulation;}\n.sqllab-root button:focus-visible,.sqllab-root textarea:focus-visible,.sqllab-root input:focus-visible{outline:2px solid var(--accent);outline-offset:2px;}\n.sqllab-root svg{display:block;flex-shrink:0;}\n.sqllab-root ::-webkit-scrollbar{width:6px;height:6px;}\n.sqllab-root ::-webkit-scrollbar-thumb{background:var(--border-2);border-radius:99px;}\n.sqllab-root ::-webkit-scrollbar-track{background:transparent;}\n\n@keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}\n@keyframes popBurst{0%{opacity:0;transform:translate(-50%,8px) scale(.85)}18%{opacity:1;transform:translate(-50%,-8px) scale(1.04)}82%{opacity:1;transform:translate(-50%,-28px) scale(1)}100%{opacity:0;transform:translate(-50%,-42px) scale(.94)}}\n\n/* ===== Ultimate LMS Outer Glass Shell ===== */\n.lms-shell{\n  max-width:1240px;\n  margin:0 auto;\n  background:var(--shell-bg);\n  backdrop-filter:blur(22px);\n  -webkit-backdrop-filter:blur(22px);\n  border:1px solid var(--border);\n  border-radius:26px;\n  padding:22px;\n  box-shadow:var(--shadow);\n  display:flex;\n  flex-direction:column;\n  gap:16px;\n}\n\n/* ===== Top Status Row ===== */\n.lms-topbar{\n  display:flex;\n  align-items:center;\n  justify-content:space-between;\n  gap:12px;\n  flex-wrap:wrap;\n}\n.status-pill{\n  display:inline-flex;\n  align-items:center;\n  gap:10px;\n  padding:8px 16px;\n  border-radius:999px;\n  background:var(--surface-2);\n  border:1px solid var(--border);\n  font-size:13px;\n  font-weight:700;\n  color:var(--text);\n  letter-spacing:-.01em;\n}\n.status-dot{\n  width:9px;height:9px;border-radius:50%;\n  background:#22c55e;\n  box-shadow:0 0 10px rgba(34,197,94,.75);\n  flex-shrink:0;\n}\n.status-sub{\n  color:var(--muted);\n  font-weight:500;\n  font-size:12px;\n  padding-left:8px;\n  border-left:1px solid var(--border);\n}\n.top-right{\n  display:flex;\n  align-items:center;\n  gap:8px;\n}\n.stat-pill{\n  height:36px;\n  padding:0 13px;\n  border-radius:999px;\n  font-size:12px;\n  font-weight:700;\n  display:inline-flex;\n  align-items:center;\n  gap:6px;\n  border:1px solid var(--border);\n  background:var(--surface-2);\n  font-variant-numeric:tabular-nums;\n}\n.stat-pill.done{color:var(--green-bright);background:var(--green-soft);border-color:rgba(16,185,129,.28);}\n.stat-pill.xp{color:var(--amber-bright);background:var(--amber-soft);border-color:rgba(245,158,11,.28);}\n.icon-btn{\n  width:38px;height:38px;border-radius:12px;\n  border:1px solid var(--border);\n  background:var(--surface-2);\n  color:var(--text);\n  display:grid;place-items:center;\n  transition:border-color .18s, background .18s, transform .15s;\n}\n.icon-btn:hover{border-color:var(--accent-ring);background:var(--surface-hover);}\n.icon-btn:active{transform:scale(.95);}\n\n/* ===== Main Segmented Navigation (Ultimate LMS exact style) ===== */\n.main-nav{\n  display:grid;\n  grid-template-columns:repeat(6, minmax(0, 1fr));\n  gap:6px;\n  padding:6px;\n  background:var(--surface-2);\n  border:1px solid var(--border);\n  border-radius:18px;\n}\n.nav-tab{\n  height:44px;\n  border:1px solid transparent;\n  background:transparent;\n  color:var(--muted);\n  border-radius:13px;\n  font-size:13px;\n  font-weight:700;\n  display:inline-flex;\n  align-items:center;\n  justify-content:center;\n  gap:8px;\n  transition:all .2s var(--ease);\n  white-space:nowrap;\n}\n.nav-tab:hover{color:var(--text);background:rgba(148,163,184,.07);}\n.nav-tab.active{\n  background:rgba(14,165,233,.22);\n  border-color:rgba(14,165,233,.52);\n  color:#e9d5ff;\n  box-shadow:0 0 20px rgba(37,99,235,.22);\n}\n.sqllab-root[data-theme=\"light\"] .nav-tab.active{\n  background:rgba(37,99,235,.12);\n  border-color:rgba(37,99,235,.35);\n  color:var(--accent-deep);\n  box-shadow:0 4px 12px rgba(37,99,235,.12);\n}\n\n/* ===== Main Content Container ===== */\n.page{\n  display:flex;\n  flex-direction:column;\n  gap:16px;\n  animation:fadeUp .28s var(--ease);\n}\n\n/* ===== KPI Cards Grid (4 equal columns, 2x2 mobile) ===== */\n.kpi-grid{\n  display:grid;\n  grid-template-columns:repeat(4, minmax(0, 1fr));\n  gap:14px;\n}\n.kpi-card{\n  background:var(--surface);\n  border:1px solid var(--border);\n  border-radius:18px;\n  padding:16px 18px;\n  display:flex;\n  align-items:center;\n  gap:14px;\n  box-shadow:var(--card-shadow);\n  transition:border-color .2s, transform .2s var(--ease);\n}\n.kpi-card:hover{border-color:var(--border-2);transform:translateY(-2px);}\n.kpi-ic{\n  width:44px;height:44px;border-radius:13px;\n  display:grid;place-items:center;\n  flex-shrink:0;\n}\n.kpi-ic.violet{background:rgba(14,165,233,.16);color:#38bdf8;}\n.kpi-ic.emerald{background:rgba(16,185,129,.16);color:#34d399;}\n.kpi-ic.amber{background:rgba(245,158,11,.16);color:#fbbf24;}\n.kpi-ic.indigo{background:rgba(99,102,241,.16);color:#818cf8;}\n.sqllab-root[data-theme=\"light\"] .kpi-ic.violet{color:#2563eb;}\n.sqllab-root[data-theme=\"light\"] .kpi-ic.emerald{color:#059669;}\n.sqllab-root[data-theme=\"light\"] .kpi-ic.amber{color:#d97706;}\n.sqllab-root[data-theme=\"light\"] .kpi-ic.indigo{color:#4f46e5;}\n.kpi-meta{min-width:0;display:flex;flex-direction:column;gap:3px;}\n.kpi-label{\n  font-size:10.5px;\n  font-weight:700;\n  text-transform:uppercase;\n  letter-spacing:.06em;\n  color:var(--muted);\n  white-space:nowrap;\n  overflow:hidden;\n  text-overflow:ellipsis;\n}\n.kpi-val{\n  font-size:23px;\n  font-weight:800;\n  line-height:1.15;\n  letter-spacing:-.02em;\n  font-variant-numeric:tabular-nums;\n  color:var(--text);\n}\n\n/* ===== Shared Buttons ===== */\n.btn{\n  height:40px;\n  border:1px solid var(--border-2);\n  background:var(--surface-2);\n  color:var(--text);\n  padding:0 16px;\n  border-radius:13px;\n  font-size:13px;\n  font-weight:700;\n  display:inline-flex;\n  align-items:center;\n  justify-content:center;\n  gap:8px;\n  white-space:nowrap;\n  transition:all .18s var(--ease);\n}\n.btn:hover:not(:disabled){\n  background:var(--surface-hover);\n  border-color:var(--accent-ring);\n  transform:translateY(-1px);\n}\n.btn:active:not(:disabled){transform:scale(.97);}\n.btn:disabled{opacity:.42;cursor:not-allowed;}\n.btn.sm{height:35px;padding:0 12px;font-size:12px;border-radius:11px;gap:6px;}\n.btn.primary{\n  background:linear-gradient(135deg, var(--accent), var(--accent-deep));\n  border-color:rgba(167,139,250,.35);\n  color:#ffffff;\n  box-shadow:0 6px 20px rgba(37,99,235,.30);\n}\n.btn.primary:hover:not(:disabled){\n  filter:brightness(1.07);\n  box-shadow:0 8px 24px rgba(37,99,235,.42);\n}\n.btn.soft{\n  background:var(--accent-soft);\n  border-color:rgba(14,165,233,.32);\n  color:var(--accent-2);\n}\n.sqllab-root[data-theme=\"light\"] .btn.soft{color:var(--accent-deep);}\n.btn.soft:hover:not(:disabled){background:rgba(14,165,233,.24);}\n.btn.good{\n  background:linear-gradient(135deg, #10b981, #059669);\n  border-color:transparent;\n  color:#ffffff;\n  box-shadow:0 6px 18px rgba(16,185,129,.28);\n}\n.btn.warn{\n  background:var(--amber-soft);\n  border-color:rgba(245,158,11,.32);\n  color:var(--amber-bright);\n}\n\n/* ===== Filter Pills (matching Ultimate LMS Все / Требуют внимания) ===== */\n.filter-row{\n  display:flex;\n  align-items:center;\n  gap:8px;\n  flex-wrap:wrap;\n  padding-top:14px;\n  border-top:1px solid var(--border);\n}\n.filter-pill{\n  height:34px;\n  padding:0 14px;\n  border-radius:999px;\n  border:1px solid var(--border);\n  background:var(--surface-2);\n  color:var(--muted);\n  font-size:12px;\n  font-weight:700;\n  display:inline-flex;\n  align-items:center;\n  gap:6px;\n  transition:all .18s var(--ease);\n}\n.filter-pill:hover{color:var(--text);border-color:var(--border-2);}\n.filter-pill.active{\n  background:linear-gradient(135deg, var(--accent), var(--accent-deep));\n  border-color:transparent;\n  color:#ffffff;\n  box-shadow:0 4px 14px rgba(37,99,235,.30);\n}\n\n/* ===== Shared Badges ===== */\n.badge{\n  height:24px;\n  padding:0 10px;\n  border-radius:999px;\n  font-size:10.5px;\n  font-weight:800;\n  text-transform:uppercase;\n  letter-spacing:.04em;\n  display:inline-flex;\n  align-items:center;\n  justify-content:center;\n  gap:4px;\n  white-space:nowrap;\n}\n.badge.easy{background:var(--green-soft);color:var(--green-bright);border:1px solid rgba(16,185,129,.22);}\n.badge.med,.badge.mid{background:var(--amber-soft);color:var(--amber-bright);border:1px solid rgba(245,158,11,.22);}\n.badge.hard{background:var(--accent-soft);color:var(--accent-2);border:1px solid rgba(14,165,233,.28);}\n.badge.cyan{background:var(--cyan-soft);color:var(--cyan-bright);border:1px solid rgba(99,102,241,.25);}\n\n/* ===== Signature Ultimate LMS Card ===== */\n.card{\n  background:var(--surface);\n  border:1px solid var(--border);\n  border-radius:20px;\n  padding:20px;\n  box-shadow:var(--card-shadow);\n  position:relative;\n  overflow:hidden;\n}\n.card.top-bar{\n  background:var(--surface);\n}\n.card.top-bar::before{\n  content:\"\";\n  position:absolute;\n  top:0;left:0;right:0;\n  height:3px;\n  background:linear-gradient(90deg, #0ea5e9, #10b981);\n}\n.card-head{\n  display:flex;\n  align-items:center;\n  justify-content:space-between;\n  gap:12px;\n  flex-wrap:wrap;\n  margin-bottom:14px;\n}\n.card-title{\n  display:inline-flex;\n  align-items:center;\n  gap:9px;\n  font-size:15px;\n  font-weight:800;\n  letter-spacing:-.01em;\n  color:var(--text);\n}\n.card-title svg{color:var(--accent-2);}\n.card-sub{font-size:12px;color:var(--muted);line-height:1.45;}\n\n/* ===== Action Banner inside Course Map ===== */\n.course-banner{\n  display:flex;\n  flex-direction:column;\n  gap:14px;\n}\n.course-banner-top{\n  display:flex;\n  align-items:center;\n  justify-content:space-between;\n  gap:16px;\n  flex-wrap:wrap;\n}\n.course-banner-text h2{\n  margin:0;\n  font-size:20px;\n  font-weight:800;\n  letter-spacing:-.02em;\n  line-height:1.25;\n}\n.course-banner-text p{\n  margin:5px 0 0;\n  font-size:13px;\n  color:var(--muted);\n  line-height:1.5;\n}\n.hero-actions{\n  display:flex;\n  align-items:center;\n  gap:8px;\n  flex-wrap:wrap;\n}\n\n/* ===== Modules Grid (strict 2 columns, aligned rows) ===== */\n.modules-grid{\n  display:grid;\n  grid-template-columns:repeat(2, minmax(0, 1fr));\n  gap:16px;\n  align-items:stretch;\n}\n.mod-card{\n  background:var(--surface);\n  border:1px solid var(--border);\n  border-radius:20px;\n  padding:20px;\n  display:flex;\n  flex-direction:column;\n  gap:14px;\n  position:relative;\n  overflow:hidden;\n  box-shadow:var(--card-shadow);\n}\n.mod-card::before{\n  content:\"\";\n  position:absolute;\n  top:0;left:0;right:0;\n  height:2.5px;\n  background:linear-gradient(90deg, #0ea5e9, #10b981);\n  opacity:.85;\n}\n.mod-head{\n  display:flex;\n  align-items:flex-start;\n  justify-content:space-between;\n  gap:12px;\n}\n.mod-head h3{\n  margin:0;\n  font-size:15.5px;\n  font-weight:800;\n  letter-spacing:-.01em;\n}\n.mod-head small{\n  display:block;\n  margin-top:4px;\n  font-size:12px;\n  color:var(--muted);\n  line-height:1.45;\n}\n.mod-bar{\n  height:6px;\n  border-radius:99px;\n  background:var(--surface-2);\n  border:1px solid var(--border);\n  overflow:hidden;\n}\n.mod-bar i{\n  display:block;\n  height:100%;\n  background:linear-gradient(90deg, #0ea5e9, #10b981);\n  border-radius:99px;\n  transition:width .5s var(--ease);\n}\n.lesson-grid{\n  display:flex;\n  flex-direction:column;\n  gap:8px;\n}\n.lesson-btn{\n  width:100%;\n  text-align:left;\n  display:grid;\n  grid-template-columns:32px minmax(0, 1fr) 82px;\n  align-items:center;\n  gap:12px;\n  padding:11px 13px;\n  border-radius:14px;\n  border:1px solid var(--border);\n  background:var(--surface-2);\n  color:var(--text);\n  transition:all .18s var(--ease);\n}\n.lesson-btn:hover{\n  border-color:var(--accent-ring);\n  background:var(--surface-hover);\n  transform:translateX(2px);\n}\n.lesson-btn.solved{\n  border-color:rgba(16,185,129,.30);\n}\n.lesson-num{\n  width:32px;height:32px;border-radius:10px;\n  background:var(--surface);\n  border:1px solid var(--border);\n  display:grid;place-items:center;\n  font-size:12px;font-weight:800;\n  color:var(--muted);\n  font-variant-numeric:tabular-nums;\n}\n.lesson-btn.solved .lesson-num{\n  background:var(--green-soft);\n  border-color:rgba(16,185,129,.32);\n  color:var(--green-bright);\n}\n.l-info{min-width:0;display:flex;flex-direction:column;gap:2px;}\n.l-info strong{\n  font-size:13px;font-weight:700;\n  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;\n}\n.l-info small{\n  font-size:11px;color:var(--muted);\n  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;\n}\n.lesson-btn .badge{width:82px;}\n\n/* ===== Lesson Workspace ===== */\n.ws-top{\n  display:flex;\n  align-items:center;\n  justify-content:space-between;\n  gap:12px;\n  flex-wrap:wrap;\n  padding:12px 16px;\n  background:var(--surface);\n  border:1px solid var(--border);\n  border-radius:16px;\n}\n.ws-crumb{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}\n.ws-lesson-nav{display:flex;align-items:center;gap:8px;}\n.ws-grid{\n  display:grid;\n  grid-template-columns:minmax(0, 1.06fr) minmax(0, .94fr);\n  gap:16px;\n  align-items:start;\n}\n.ws-col{display:flex;flex-direction:column;gap:16px;min-width:0;}\n\n/* Theory & Task Goal */\n.theory-box{\n  background:var(--surface-2);\n  border:1px solid var(--border);\n  border-radius:14px;\n  padding:14px 16px;\n}\n.theory-box h4{\n  margin:0 0 6px;\n  font-size:11.5px;\n  font-weight:800;\n  text-transform:uppercase;\n  letter-spacing:.06em;\n  color:var(--accent-2);\n  display:flex;align-items:center;gap:6px;\n}\n.theory-box p{margin:0;font-size:13px;line-height:1.58;color:var(--text);}\n.theory-example{\n  margin-top:10px;\n  padding:10px 12px;\n  border-radius:11px;\n  background:rgba(14,165,233,.08);\n  border:1px solid rgba(14,165,233,.22);\n  font-family:'JetBrains Mono',monospace;\n  font-size:12px;\n  line-height:1.55;\n  color:var(--text);\n  overflow-x:auto;\n}\n.theory-example .cm{color:var(--muted);display:block;font-size:11px;margin-top:3px;}\n\n.task-goal{\n  padding:14px 16px;\n  border-radius:14px;\n  background:rgba(16,185,129,.07);\n  border:1px solid rgba(16,185,129,.25);\n}\n.task-goal-label{\n  display:inline-block;\n  font-size:10.5px;\n  font-weight:800;\n  text-transform:uppercase;\n  letter-spacing:.07em;\n  color:var(--green-bright);\n  margin-bottom:6px;\n}\n.task-goal-text{font-size:13.5px;line-height:1.6;color:var(--text);}\n.task-goal-text code{\n  font-family:'JetBrains Mono',monospace;\n  font-size:12px;\n  padding:2px 6px;\n  border-radius:6px;\n  background:var(--surface-2);\n  border:1px solid var(--border);\n  color:var(--accent-2);\n}\n\n/* Help & AI Panels */\n.help-panel,.ai-panel{\n  display:none;\n  padding:12px 14px;\n  border-radius:13px;\n  font-size:12.5px;\n  line-height:1.55;\n}\n.help-panel.open,.ai-panel.open{display:block;animation:fadeUp .2s var(--ease);}\n.help-panel{\n  background:var(--amber-soft);\n  border:1px solid rgba(245,158,11,.28);\n  color:var(--text);\n}\n.help-panel code{\n  font-family:'JetBrains Mono',monospace;\n  font-size:11.5px;\n  padding:2px 6px;\n  border-radius:6px;\n  background:var(--surface-2);\n}\n.ai-panel{\n  background:var(--accent-soft);\n  border:1px solid rgba(14,165,233,.32);\n  color:var(--text);\n}\n\n/* Segmented Tabs (Ultimate LMS Столбцы/Полосы/Кольца exact style) */\n.seg-tabs{\n  display:inline-flex;\n  gap:4px;\n  padding:4px;\n  background:var(--surface-2);\n  border:1px solid var(--border);\n  border-radius:12px;\n}\n.seg-tab{\n  height:30px;\n  border:0;\n  background:transparent;\n  color:var(--muted);\n  padding:0 12px;\n  border-radius:9px;\n  font-size:11.5px;\n  font-weight:700;\n  transition:all .18s var(--ease);\n  white-space:nowrap;\n}\n.seg-tab:hover{color:var(--text);}\n.seg-tab.active{\n  background:linear-gradient(135deg, var(--accent), var(--accent-deep));\n  color:#ffffff;\n  box-shadow:0 3px 10px rgba(37,99,235,.30);\n}\n\n/* Keyword & Column Chips */\n.kw-bar{\n  display:flex;\n  flex-wrap:wrap;\n  gap:6px;\n  margin-bottom:12px;\n}\n.kw-btn{\n  height:28px;\n  padding:0 10px;\n  border-radius:8px;\n  border:1px solid var(--border);\n  background:var(--surface-2);\n  color:var(--accent-2);\n  font-family:'JetBrains Mono',monospace;\n  font-size:11px;\n  font-weight:700;\n  transition:all .15s;\n}\n.sqllab-root[data-theme=\"light\"] .kw-btn{color:var(--accent-deep);}\n.kw-btn:hover{border-color:var(--accent-ring);background:var(--accent-soft);}\n.kw-btn.col{color:var(--green-bright);border-color:rgba(16,185,129,.22);}\n.kw-btn.col:hover{background:var(--green-soft);border-color:rgba(16,185,129,.42);}\n\n/* Code Editor Frame */\n.code-frame{\n  border-radius:14px;\n  border:1px solid var(--border-2);\n  background:var(--surface-2);\n  overflow:hidden;\n  transition:border-color .18s, box-shadow .18s;\n}\n.code-frame:focus-within{\n  border-color:var(--accent);\n  box-shadow:0 0 0 3px var(--accent-soft);\n}\n.sql-textarea{\n  width:100%;\n  min-height:132px;\n  resize:vertical;\n  border:0;\n  outline:0;\n  background:transparent;\n  color:var(--text);\n  padding:14px 16px;\n  font-family:'JetBrains Mono',monospace;\n  font-size:13.5px;\n  line-height:1.65;\n  display:block;\n}\n.code-foot{\n  display:flex;\n  align-items:center;\n  justify-content:space-between;\n  gap:10px;\n  flex-wrap:wrap;\n  padding:10px 14px;\n  border-top:1px solid var(--border);\n  background:rgba(15,23,42,.35);\n}\n.sqllab-root[data-theme=\"light\"] .code-foot{background:rgba(241,245,249,.75);}\n\n/* Visual Block Builder */\n.builder-box{display:flex;flex-direction:column;gap:12px;}\n.builder-bay{\n  min-height:76px;\n  padding:12px;\n  border-radius:14px;\n  border:1.5px dashed var(--border-2);\n  background:var(--surface-2);\n  display:flex;\n  flex-wrap:wrap;\n  gap:8px;\n  align-items:flex-start;\n}\n.builder-pool{\n  display:flex;\n  flex-wrap:wrap;\n  gap:8px;\n}\n.sql-chip{\n  height:34px;\n  padding:0 12px;\n  border-radius:10px;\n  border:1px solid var(--border-2);\n  background:var(--surface-2);\n  color:var(--text);\n  font-family:'JetBrains Mono',monospace;\n  font-size:12px;\n  font-weight:700;\n  transition:all .15s var(--ease);\n}\n.sql-chip.kw{color:var(--accent-2);border-color:rgba(14,165,233,.30);}\n.sqllab-root[data-theme=\"light\"] .sql-chip.kw{color:var(--accent-deep);}\n.sql-chip:hover:not(:disabled){border-color:var(--accent);transform:translateY(-1px);}\n.sql-chip:disabled{opacity:.32;cursor:default;}\n.sql-chip.picked{\n  background:linear-gradient(135deg, var(--accent), var(--accent-deep));\n  border-color:transparent;\n  color:#ffffff;\n}\n\n/* Verdict Banner */\n.verdict{\n  display:none;\n  align-items:center;\n  justify-content:space-between;\n  gap:12px;\n  flex-wrap:wrap;\n  padding:12px 14px;\n  border-radius:13px;\n  margin-bottom:12px;\n  font-size:12.5px;\n  font-weight:600;\n  line-height:1.45;\n}\n.verdict.show{display:flex;animation:fadeUp .2s var(--ease);}\n.verdict.ok{background:var(--green-soft);border:1px solid rgba(16,185,129,.35);color:var(--green-bright);}\n.verdict.warn{background:var(--amber-soft);border:1px solid rgba(245,158,11,.35);color:var(--amber-bright);}\n.verdict.err{background:var(--red-soft);border:1px solid rgba(239,68,68,.35);color:#f87171;}\n.sqllab-root[data-theme=\"light\"] .verdict.err{color:#dc2626;}\n.verdict-msg{display:flex;align-items:center;gap:9px;min-width:0;flex:1;}\n\n/* Live SQL Data Tables */\n.tbl-wrap{\n  width:100%;\n  overflow:auto;\n  border-radius:14px;\n  border:1px solid var(--border);\n  background:var(--surface-2);\n}\n.sql-table{\n  width:100%;\n  border-collapse:collapse;\n  font-size:12.5px;\n  font-variant-numeric:tabular-nums;\n}\n.sql-table thead th{\n  position:sticky;\n  top:0;\n  z-index:2;\n  text-align:left;\n  padding:10px 13px;\n  background:var(--surface);\n  border-bottom:1px solid var(--border-2);\n  font-family:'JetBrains Mono',monospace;\n  font-size:11px;\n  font-weight:700;\n  color:var(--accent-2);\n  white-space:nowrap;\n}\n.sqllab-root[data-theme=\"light\"] .sql-table thead th{color:var(--accent-deep);}\n.sql-table tbody td{\n  padding:9px 13px;\n  border-bottom:1px solid var(--border);\n  color:var(--text);\n  white-space:nowrap;\n}\n.sql-table tbody tr:last-child td{border-bottom:0;}\n.sql-table tbody tr:nth-child(even){background:rgba(148,163,184,.03);}\n.sql-table tbody tr:hover{background:var(--accent-soft);}\n.empty-box{\n  padding:28px 18px;\n  text-align:center;\n  font-size:12.5px;\n  color:var(--muted);\n}\n\n/* ===== Schema View ===== */\n.er-banner{\n  display:flex;\n  align-items:center;\n  justify-content:space-between;\n  gap:14px;\n  flex-wrap:wrap;\n  padding:18px 20px;\n  border-radius:18px;\n  background:var(--surface);\n  border:1px solid var(--border);\n  position:relative;\n  overflow:hidden;\n}\n.er-banner::before{\n  content:\"\";\n  position:absolute;top:0;left:0;right:0;height:3px;\n  background:linear-gradient(90deg, #0ea5e9, #10b981);\n}\n.er-links{display:flex;flex-wrap:wrap;gap:8px;}\n.er-link{\n  padding:7px 12px;\n  border-radius:10px;\n  background:var(--accent-soft);\n  border:1px solid rgba(14,165,233,.30);\n  font-family:'JetBrains Mono',monospace;\n  font-size:11.5px;\n  font-weight:700;\n  color:var(--accent-2);\n}\n.sqllab-root[data-theme=\"light\"] .er-link{color:var(--accent-deep);}\n.schema-grid{\n  display:grid;\n  grid-template-columns:repeat(3, minmax(0, 1fr));\n  gap:16px;\n}\n.schema-card{\n  background:var(--surface);\n  border:1px solid var(--border);\n  border-radius:20px;\n  padding:18px;\n  display:flex;\n  flex-direction:column;\n  gap:14px;\n  box-shadow:var(--card-shadow);\n}\n.schema-col-list{display:flex;flex-direction:column;gap:6px;}\n.schema-col-row{\n  display:flex;\n  align-items:center;\n  justify-content:space-between;\n  gap:10px;\n  padding:8px 11px;\n  border-radius:11px;\n  background:var(--surface-2);\n  border:1px solid var(--border);\n}\n.schema-col-row code{\n  font-family:'JetBrains Mono',monospace;\n  font-size:12px;\n  font-weight:700;\n  color:var(--text);\n}\n.schema-col-row small{\n  font-family:'JetBrains Mono',monospace;\n  font-size:10.5px;\n  color:var(--muted);\n  font-weight:700;\n}\n.pk-tag,.fk-tag{\n  display:inline-block;\n  padding:1px 6px;\n  border-radius:5px;\n  font-family:'JetBrains Mono',monospace;\n  font-size:9.5px;\n  font-weight:800;\n  margin-left:4px;\n}\n.pk-tag{background:var(--amber-soft);color:var(--amber-bright);}\n.fk-tag{background:var(--cyan-soft);color:var(--cyan-bright);}\n\n/* ===== Cheatsheet View ===== */\n.cheat-grid{\n  display:grid;\n  grid-template-columns:repeat(2, minmax(0, 1fr));\n  gap:14px;\n}\n.cheat-card{\n  background:var(--surface);\n  border:1px solid var(--border);\n  border-radius:18px;\n  padding:18px;\n  display:flex;\n  flex-direction:column;\n  gap:10px;\n  box-shadow:var(--card-shadow);\n  transition:border-color .18s, transform .18s var(--ease);\n}\n.cheat-card:hover{border-color:var(--accent-ring);transform:translateY(-2px);}\n.cheat-card h3{\n  margin:0;\n  font-family:'JetBrains Mono',monospace;\n  font-size:14.5px;\n  font-weight:800;\n  color:var(--accent-2);\n}\n.sqllab-root[data-theme=\"light\"] .cheat-card h3{color:var(--accent-deep);}\n.cheat-card p{margin:0;font-size:12.5px;color:var(--muted);line-height:1.5;}\n.cheat-code{\n  padding:11px 13px;\n  border-radius:12px;\n  background:var(--surface-2);\n  border:1px solid var(--border);\n  font-family:'JetBrains Mono',monospace;\n  font-size:12px;\n  line-height:1.55;\n  color:var(--text);\n  white-space:pre-wrap;\n  word-break:break-word;\n}\n\n/* ===== Sandbox View ===== */\n.sb-grid{\n  display:grid;\n  grid-template-columns:minmax(0, 1.35fr) minmax(0, .65fr);\n  gap:16px;\n  align-items:start;\n}\n.hist-list{display:flex;flex-direction:column;gap:8px;max-height:460px;overflow:auto;}\n.hist-item{\n  width:100%;\n  text-align:left;\n  padding:10px 12px;\n  border-radius:12px;\n  border:1px solid var(--border);\n  background:var(--surface-2);\n  color:var(--text);\n  font-family:'JetBrains Mono',monospace;\n  font-size:11.5px;\n  line-height:1.45;\n  word-break:break-word;\n  transition:border-color .15s, background .15s;\n}\n.hist-item:hover{border-color:var(--accent-ring);background:var(--surface-hover);}\n.hist-item small{\n  display:block;\n  margin-top:5px;\n  font-family:'Montserrat',sans-serif;\n  font-size:10.5px;\n  color:var(--muted);\n}\n\n/* ===== XP Floating Toast ===== */\n.xp-burst{\n  position:fixed;\n  top:78px;left:50%;\n  z-index:100;\n  padding:10px 18px;\n  border-radius:999px;\n  background:linear-gradient(135deg, #10b981, #059669);\n  color:#fff;\n  font-size:13px;\n  font-weight:800;\n  box-shadow:0 10px 30px rgba(16,185,129,.45);\n  pointer-events:none;\n  animation:popBurst 2.1s var(--ease) forwards;\n}\n\n/* ===== Responsive Tablet & Mobile ===== */\n@media (max-width:1040px){\n  .schema-grid{grid-template-columns:1fr;}\n  .ws-grid,.sb-grid{grid-template-columns:1fr;}\n  .kpi-grid{grid-template-columns:repeat(2, minmax(0, 1fr));}\n}\n@media (max-width:820px){\n  .modules-grid,.cheat-grid{grid-template-columns:1fr;}\n}\n@media (max-width:640px){\n  .lms-shell{padding:14px;border-radius:20px;gap:12px;}\n  .status-sub{display:none;}\n  .main-nav{grid-template-columns:repeat(2, minmax(0, 1fr));}\n  .nav-tab{height:40px;font-size:12.5px;}\n  .kpi-grid{gap:10px;}\n  .kpi-card{padding:13px 14px;gap:11px;border-radius:16px;}\n  .kpi-ic{width:38px;height:38px;border-radius:11px;}\n  .kpi-val{font-size:19px;}\n  .course-banner-text h2{font-size:17px;}\n  .hero-actions{width:100%;display:grid;grid-template-columns:1fr 1fr;gap:8px;}\n  .hero-actions .btn.primary{grid-column:1 / -1;}\n  .lesson-btn{grid-template-columns:30px minmax(0, 1fr) 74px;gap:10px;padding:10px 11px;}\n  .lesson-btn .badge{width:74px;font-size:10px;}\n  .ws-top{padding:10px 12px;}\n  .card,.mod-card,.schema-card,.cheat-card{padding:15px;border-radius:17px;}\n}\n\n/* ===== v3 Premium Lines, Animations, Spotlight, Pipeline & ER SVG ===== */\n@keyframes beamFlow{\n  0%{background-position:0% 50%}\n  50%{background-position:100% 50%}\n  100%{background-position:0% 50%}\n}\n@keyframes radarPing{\n  0%{transform:scale(1);opacity:.75}\n  75%,100%{transform:scale(2.5);opacity:0}\n}\n@keyframes dashFlow{\n  to{stroke-dashoffset:-28}\n}\n@keyframes rowReveal{\n  from{opacity:0;transform:translateY(5px)}\n  to{opacity:1;transform:none}\n}\n@keyframes orbFloat{\n  0%,100%{transform:translate3d(0,0,0) scale(1)}\n  50%{transform:translate3d(24px,-18px,0) scale(1.06)}\n}\n\n/* Ambient subtle orbs & particle canvas */\n.bg-orbs{\n  position:fixed;inset:0;pointer-events:none;z-index:-1;overflow:hidden;\n}\n.bg-orb{\n  position:absolute;border-radius:50%;filter:blur(90px);opacity:.26;\n  animation:orbFloat 16s ease-in-out infinite;\n}\n.bg-orb.o1{width:420px;height:420px;top:-110px;left:-90px;background:#2563eb;}\n.bg-orb.o2{width:380px;height:380px;bottom:-120px;right:-80px;background:#10b981;animation-delay:-7s;}\n.sqllab-root[data-theme=\"light\"] .bg-orb{opacity:.12;}\n\n#fxCanvas{\n  position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:200;\n}\n\n/* Pulsing radar beacon on status dot */\n.status-dot{position:relative;}\n.status-dot::after{\n  content:\"\";position:absolute;inset:-2px;border-radius:50%;\n  background:#22c55e;animation:radarPing 2.2s cubic-bezier(0,0,.2,1) infinite;\n}\n\n/* Animated living gradient beams on primary cards */\n.card.top-bar::before,\n.mod-card::before,\n.er-banner::before{\n  background:linear-gradient(90deg, #0ea5e9, #38bdf8, #10b981, #0ea5e9);\n  background-size:240% 100%;\n  animation:beamFlow 6s ease infinite;\n}\n\n/* Corner precision hairline accents on outer shell */\n.lms-shell{position:relative;}\n.lms-shell::after{\n  content:\"\";position:absolute;top:0;left:48px;right:48px;height:1px;\n  background:linear-gradient(90deg, transparent, rgba(14,165,233,.55), rgba(16,185,129,.45), transparent);\n  pointer-events:none;\n}\n\n/* Interactive cursor spotlight on cards */\n.kpi-card,.mod-card,.cheat-card{\n  position:relative;\n  --mx:50%;--my:50%;\n}\n.kpi-card::after,.mod-card::after,.cheat-card::after{\n  content:\"\";position:absolute;inset:0;border-radius:inherit;pointer-events:none;\n  background:radial-gradient(260px circle at var(--mx) var(--my), rgba(14,165,233,.13), transparent 70%);\n  opacity:0;transition:opacity .28s var(--ease);\n}\n.kpi-card:hover::after,.mod-card:hover::after,.cheat-card:hover::after{opacity:1;}\n\n/* Staggered entrance */\n.kpi-card,.mod-card,.cheat-card,.schema-card{\n  animation:fadeUp .38s var(--ease) both;\n  animation-delay:calc(var(--i, 0) * 55ms);\n}\n.sql-table tbody tr{\n  animation:rowReveal .26s var(--ease) both;\n  animation-delay:calc(min(var(--r, 0), 12) * 24ms);\n}\n\n/* Rank Milestone Timeline inside Course Banner */\n.rank-track{\n  display:flex;align-items:center;justify-content:space-between;gap:12px;\n  padding:12px 14px;border-radius:14px;\n  background:var(--surface-2);border:1px solid var(--border);\n  flex-wrap:wrap;\n}\n.rank-info{display:flex;align-items:center;gap:10px;min-width:160px;}\n.rank-badge-ic{\n  width:34px;height:34px;border-radius:10px;\n  background:linear-gradient(135deg, rgba(14,165,233,.22), rgba(16,185,129,.20));\n  border:1px solid rgba(14,165,233,.35);\n  color:var(--accent-2);display:grid;place-items:center;flex-shrink:0;\n}\n.rank-steps{\n  flex:1;min-width:240px;display:grid;grid-template-columns:repeat(4,1fr);\n  position:relative;gap:6px;align-items:center;\n}\n.rank-line-bg{\n  position:absolute;left:12%;right:12%;top:11px;height:2px;\n  background:var(--border);border-radius:99px;z-index:0;\n}\n.rank-line-fill{\n  position:absolute;left:12%;top:11px;height:2px;\n  background:linear-gradient(90deg, #0ea5e9, #10b981);\n  box-shadow:0 0 10px rgba(14,165,233,.55);\n  border-radius:99px;z-index:1;transition:width .6s var(--ease);\n}\n.rank-node{\n  position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:5px;\n  text-align:center;\n}\n.rank-dot{\n  width:22px;height:22px;border-radius:50%;\n  background:var(--surface);border:2px solid var(--border-2);\n  display:grid;place-items:center;font-size:10px;font-weight:800;color:var(--muted);\n  transition:all .3s var(--ease);\n}\n.rank-node.reached .rank-dot{\n  background:linear-gradient(135deg, #0ea5e9, #10b981);\n  border-color:transparent;color:#fff;\n  box-shadow:0 0 12px rgba(14,165,233,.45);\n}\n.rank-node span{font-size:10.5px;font-weight:700;color:var(--muted);}\n.rank-node.reached span{color:var(--text);}\n\n/* Vertical Lesson Timeline Connector Line inside each Module */\n.lesson-grid{position:relative;}\n.lesson-grid::before{\n  content:\"\";position:absolute;left:28px;top:24px;bottom:24px;width:2px;\n  background:linear-gradient(180deg, rgba(14,165,233,.32), rgba(16,185,129,.22), rgba(148,163,184,.12));\n  border-radius:99px;pointer-events:none;z-index:0;\n}\n.lesson-btn{position:relative;z-index:1;}\n.lesson-num{position:relative;z-index:2;transition:transform .2s var(--ease), box-shadow .2s;}\n.lesson-btn:hover .lesson-num{transform:scale(1.08);border-color:var(--accent-ring);color:var(--accent-2);}\n.lesson-btn.solved .lesson-num{box-shadow:0 0 12px rgba(16,185,129,.30);}\n\n/* Live SQL Execution Pipeline Visualizer (connected node-and-line bar) */\n.sql-pipeline{\n  display:flex;align-items:center;gap:0;overflow-x:auto;\n  padding:10px 12px;border-radius:13px;\n  background:var(--surface-2);border:1px solid var(--border);\n  margin-bottom:12px;\n}\n.pipe-step{\n  display:inline-flex;align-items:center;gap:6px;\n  padding:5px 10px;border-radius:9px;\n  border:1px solid var(--border);background:var(--surface);\n  font-family:'JetBrains Mono',monospace;font-size:10.5px;font-weight:700;\n  color:var(--faint);white-space:nowrap;flex-shrink:0;\n  transition:all .24s var(--ease);\n}\n.pipe-step .p-dot{\n  width:6px;height:6px;border-radius:50%;background:var(--faint);transition:all .24s;\n}\n.pipe-step.active{\n  color:var(--text);border-color:rgba(14,165,233,.45);\n  background:var(--accent-soft);\n  box-shadow:0 0 14px rgba(14,165,233,.18);\n}\n.pipe-step.active .p-dot{\n  background:#34d399;box-shadow:0 0 8px rgba(52,211,153,.8);\n}\n.pipe-line{\n  width:18px;height:2px;flex-shrink:0;\n  background:var(--border);position:relative;overflow:hidden;\n  transition:background .25s;\n}\n.pipe-line.active{\n  background:linear-gradient(90deg, #0ea5e9, #10b981);\n}\n\n/* Syntax-Highlighted Editor with Line Numbers */\n.code-editor-wrap{\n  display:grid;grid-template-columns:36px minmax(0,1fr);\n  position:relative;min-height:136px;\n}\n.code-gutter{\n  padding:14px 6px;text-align:right;user-select:none;\n  font-family:'JetBrains Mono',monospace;font-size:12px;line-height:1.65;\n  color:var(--faint);border-right:1px solid var(--border);\n  background:rgba(15,23,42,.25);\n}\n.sqllab-root[data-theme=\"light\"] .code-gutter{background:rgba(241,245,249,.6);}\n.code-layer{position:relative;min-height:136px;overflow:hidden;}\n.code-hl{\n  position:absolute;inset:0;margin:0;padding:14px 16px;\n  font-family:'JetBrains Mono',monospace;font-size:13.5px;line-height:1.65;\n  white-space:pre-wrap;word-wrap:break-word;pointer-events:none;\n  color:var(--text);overflow:hidden;\n}\n.code-layer .sql-textarea{\n  position:relative;z-index:2;\n  color:transparent;caret-color:var(--accent-2);\n  background:transparent;min-height:136px;\n}\n.sqllab-root[data-theme=\"light\"] .code-layer .sql-textarea{caret-color:var(--accent-deep);}\n.hl-kw{color:#38bdf8;font-weight:700;}\n.hl-fn{color:#38bdf8;font-weight:700;}\n.hl-tbl{color:#34d399;font-weight:700;}\n.hl-str{color:#fbbf24;}\n.hl-num{color:#f472b6;}\n.sqllab-root[data-theme=\"light\"] .hl-kw{color:#1d4ed8;}\n.sqllab-root[data-theme=\"light\"] .hl-fn{color:#0284c7;}\n.sqllab-root[data-theme=\"light\"] .hl-tbl{color:#059669;}\n.sqllab-root[data-theme=\"light\"] .hl-str{color:#b45309;}\n.sqllab-root[data-theme=\"light\"] .hl-num{color:#db2777;}\n\n/* Interactive Visual ER SVG Diagram */\n.er-svg-card{\n  background:var(--surface);\n  border:1px solid var(--border);border-radius:20px;padding:18px;\n  position:relative;overflow:hidden;box-shadow:var(--card-shadow);\n}\n.er-svg-card::before{\n  content:\"\";position:absolute;top:0;left:0;right:0;height:3px;\n  background:linear-gradient(90deg, #0ea5e9, #38bdf8, #10b981, #0ea5e9);\n  background-size:240% 100%;animation:beamFlow 6s ease infinite;\n}\n.er-svg-wrap{width:100%;overflow-x:auto;}\n.er-svg{width:100%;min-width:680px;height:210px;display:block;}\n.er-flow-path{\n  fill:none;stroke:url(#erGrad);stroke-width:2.4;\n  stroke-dasharray:8 6;animation:dashFlow 1.4s linear infinite;\n}\n.er-node-box{\n  fill:var(--surface-2);stroke:var(--border-2);stroke-width:1.4;rx:14;\n  transition:stroke .2s;\n}\n.er-node-head{fill:rgba(14,165,233,.16);}\n.er-node-title{fill:var(--text);font-family:'Montserrat',sans-serif;font-size:13px;font-weight:800;}\n.er-node-sub{fill:var(--muted);font-family:'JetBrains Mono',monospace;font-size:11px;}\n.er-rel-pill{fill:var(--surface);stroke:rgba(14,165,233,.45);stroke-width:1.2;}\n.er-rel-txt{fill:var(--accent-2);font-family:'JetBrains Mono',monospace;font-size:10.5px;font-weight:800;}\n\n/* In-page Modal (Reset Progress) */\n.lms-modal-backdrop{\n  position:fixed;inset:0;z-index:300;\n  background:rgba(4,8,18,.68);backdrop-filter:blur(8px);\n  display:none;align-items:center;justify-content:center;padding:16px;\n}\n.lms-modal-backdrop.open{display:flex;animation:fadeUp .2s var(--ease);}\n.lms-modal{\n  width:100%;max-width:410px;background:var(--surface);\n  border:1px solid var(--border-2);border-radius:20px;padding:22px;\n  box-shadow:var(--shadow);position:relative;overflow:hidden;\n}\n.lms-modal::before{\n  content:\"\";position:absolute;top:0;left:0;right:0;height:3px;\n  background:linear-gradient(90deg, #0ea5e9, #ef4444);\n}\n.lms-modal h3{margin:0 0 8px;font-size:17px;font-weight:800;}\n.lms-modal p{margin:0 0 18px;font-size:13px;color:var(--muted);line-height:1.55;}\n.lms-modal-actions{display:flex;justify-content:flex-end;gap:8px;}\n\n@media (max-width:640px){\n  .rank-steps{min-width:100%;}\n  .lesson-grid::before{left:25px;}\n}\n\n\n/* ===== v4 Dynamic Mesh Canvas, Energy Lines & AI Teacher Studio ===== */\n#meshBgCanvas{\n  position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:-1;opacity:.85;\n}\n@keyframes pipePulse{\n  0%{transform:translateX(-100%)}\n  100%{transform:translateX(220%)}\n}\n@keyframes aiScan{\n  0%{background-position:-200% 0}\n  100%{background-position:200% 0}\n}\n@keyframes floatSlow{\n  0%,100%{transform:translateY(0)}\n  50%{transform:translateY(-3px)}\n}\n@keyframes glowBreath{\n  0%,100%{box-shadow:0 0 0 0 rgba(14,165,233,.28), 0 6px 20px rgba(37,99,235,.30)}\n  50%{box-shadow:0 0 0 6px rgba(14,165,233,.0), 0 10px 28px rgba(37,99,235,.48)}\n}\n.btn.primary{animation:glowBreath 3.4s ease-in-out infinite;}\n.btn.primary:hover{animation:none;}\n\n.pipe-line.active::after{\n  content:\"\";position:absolute;top:0;left:0;width:48%;height:100%;\n  background:linear-gradient(90deg, transparent, #ffffff, transparent);\n  animation:pipePulse 1.5s linear infinite;\n}\n\n.ai-nav-tab{position:relative;}\n.ai-nav-tab .ai-badge-dot{\n  width:7px;height:7px;border-radius:50%;background:#34d399;\n  box-shadow:0 0 8px rgba(52,211,153,.85);\n}\n\n/* AI Teacher View Layout */\n.ai-studio-grid{\n  display:grid;\n  grid-template-columns:minmax(0, 1.12fr) minmax(0, .88fr);\n  gap:16px;\n  align-items:start;\n}\n.ai-form-grid{\n  display:grid;\n  grid-template-columns:1fr 1fr;\n  gap:12px;\n  margin-bottom:12px;\n}\n.ai-field{display:flex;flex-direction:column;gap:6px;}\n.ai-field label{\n  font-size:11px;font-weight:700;text-transform:uppercase;\n  letter-spacing:.06em;color:var(--muted);\n}\n.ai-select,.ai-input{\n  height:40px;\n  padding:0 13px;\n  border-radius:12px;\n  border:1px solid var(--border-2);\n  background:var(--surface-2);\n  color:var(--text);\n  font-size:13px;font-weight:600;\n  outline:0;\n  transition:border-color .18s, box-shadow .18s;\n}\n.ai-select:focus,.ai-input:focus{\n  border-color:var(--accent);\n  box-shadow:0 0 0 3px var(--accent-soft);\n}\n.ai-loading-bar{\n  display:none;\n  height:4px;border-radius:99px;overflow:hidden;\n  background:var(--surface-2);margin-top:12px;\n}\n.ai-loading-bar.active{display:block;}\n.ai-loading-bar i{\n  display:block;height:100%;width:100%;\n  background:linear-gradient(90deg, transparent, #0ea5e9, #38bdf8, #10b981, transparent);\n  background-size:200% 100%;\n  animation:aiScan 1.1s linear infinite;\n}\n\n/* AI Teacher Chat */\n.ai-chat-log{\n  display:flex;flex-direction:column;gap:10px;\n  max-height:360px;overflow:auto;\n  padding:12px;border-radius:14px;\n  background:var(--surface-2);border:1px solid var(--border);\n  margin-bottom:12px;\n}\n.ai-msg{\n  padding:11px 14px;border-radius:14px;font-size:13px;line-height:1.55;\n  max-width:92%;animation:fadeUp .22s var(--ease);\n}\n.ai-msg.bot{\n  align-self:flex-start;\n  background:var(--surface);border:1px solid var(--border);\n  border-left:3px solid var(--accent);\n}\n.ai-msg.user{\n  align-self:flex-end;\n  background:linear-gradient(135deg, rgba(14,165,233,.24), rgba(37,99,235,.18));\n  border:1px solid rgba(14,165,233,.38);\n}\n.ai-msg code{\n  font-family:'JetBrains Mono',monospace;font-size:11.5px;\n  padding:2px 6px;border-radius:6px;background:var(--surface-2);color:var(--accent-2);\n}\n.ai-chat-bar{display:flex;gap:8px;}\n.ai-chat-bar .ai-input{flex:1;}\n\n.ai-lesson-card-row{\n  display:grid;grid-template-columns:34px minmax(0,1fr) auto;\n  align-items:center;gap:10px;\n  padding:11px 13px;border-radius:14px;\n  background:var(--surface-2);border:1px solid var(--border);\n  transition:border-color .18s, transform .18s var(--ease);\n}\n.ai-lesson-card-row:hover{border-color:var(--accent-ring);transform:translateX(2px);}\n.ai-mod-span{grid-column:1 / -1;}\n\n@media (max-width:960px){\n  .ai-studio-grid{grid-template-columns:1fr;}\n}\n@media (max-width:720px){\n  .main-nav{grid-template-columns:repeat(3, minmax(0, 1fr));}\n}\n@media (max-width:540px){\n  .main-nav{grid-template-columns:repeat(2, minmax(0, 1fr));}\n  .ai-form-grid{grid-template-columns:1fr;}\n}\n\n\n/* ===== v5 Varied Architectural Lines & Shuffled Block Builder ===== */\n/* Stepped circuit branch lines inside Module lesson lists */\n.lesson-grid::before{\n  left:10px;\n  top:20px;\n  bottom:20px;\n  width:2px;\n  background:linear-gradient(180deg, #0ea5e9 0%, #38bdf8 50%, #10b981 100%);\n  opacity:.42;\n}\n.lesson-grid{padding-left:22px;}\n.lesson-grid.no-line{padding-left:0;}\n.lesson-grid.no-line::before{display:none;}\n.lesson-grid.no-line .lesson-btn::before{display:none;}\n.ai-quick-row .lesson-num{background:var(--accent-soft);border-color:rgba(56,189,248,.35);color:var(--accent-2);}\n.lesson-btn::before{\n  content:\"\";\n  position:absolute;\n  left:-12px;\n  top:50%;\n  width:12px;\n  height:2px;\n  background:linear-gradient(90deg, rgba(14,165,233,.55), var(--border-2));\n  transform:translateY(-50%);\n  transition:background .2s, width .2s;\n}\n.lesson-btn.solved::before{\n  background:linear-gradient(90deg, #10b981, rgba(16,185,129,.75));\n}\n.lesson-btn:hover::before{\n  background:linear-gradient(90deg, #0ea5e9, #38bdf8);\n}\n\n/* Fading center-glow divider lines */\n.filter-row{\n  border-top:0;\n  position:relative;\n}\n.filter-row::before{\n  content:\"\";\n  position:absolute;top:0;left:0;right:0;height:1px;\n  background:linear-gradient(90deg, transparent, rgba(14,165,233,.42), rgba(16,185,129,.38), transparent);\n}\n\n/* Distinct dashed vs solid laser-pulse lines in SQL Pipeline */\n.pipe-line{\n  width:22px;height:0;\n  border-top:2px dashed var(--border-2);\n  background:transparent;\n  overflow:visible;\n}\n.pipe-line.active{\n  height:2px;\n  border-top:0;\n  background:linear-gradient(90deg, #0ea5e9, #38bdf8, #10b981);\n  box-shadow:0 0 8px rgba(14,165,233,.45);\n  overflow:hidden;\n}\n\n/* Second distinct ER SVG line style (dotted emerald-cyan track) */\n.er-flow-path-alt{\n  fill:none;stroke:url(#erGrad2);stroke-width:2.4;\n  stroke-dasharray:3 6;stroke-linecap:round;\n  animation:dashFlow 1.1s linear infinite;\n}\n.er-flow-under{\n  fill:none;stroke:rgba(148,163,184,.16);stroke-width:5;\n}\n\n/* Shuffled Block Builder polish */\n.builder-bay{\n  position:relative;\n  background:\n    repeating-linear-gradient(90deg, transparent, transparent 22px, rgba(148,163,184,.04) 22px, rgba(148,163,184,.04) 23px),\n    var(--surface-2);\n}\n.sql-chip.picked{\n  display:inline-flex;align-items:center;gap:6px;\n}\n.chip-ord{\n  width:18px;height:18px;border-radius:6px;\n  background:rgba(255,255,255,.22);\n  font-size:10px;font-weight:800;\n  display:inline-grid;place-items:center;\n}\n.builder-meta{\n  display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;\n  font-size:11.5px;color:var(--muted);\n}\n\n@media (max-width:640px){\n  .lesson-grid{padding-left:16px;}\n  .lesson-grid::before{left:6px;}\n  .lesson-btn::before{left:-10px;width:10px;}\n}\n\n\n/* ===== v6 Smooth Continuous Flowing Curves & Silk Waves (Zero Broken Lines) ===== */\n@keyframes silkFloatA{\n  0%,100%{transform:translate3d(0,0,0) scaleY(1)}\n  50%{transform:translate3d(-18px,6px,0) scaleY(1.06)}\n}\n@keyframes silkFloatB{\n  0%,100%{transform:translate3d(0,0,0) scaleY(1)}\n  50%{transform:translate3d(18px,-7px,0) scaleY(.94)}\n}\n@keyframes haloPulse{\n  0%,100%{transform:scale(1);opacity:.72}\n  50%{transform:scale(1.06);opacity:1}\n}\n@keyframes curtainGlide{\n  0%,100%{transform:translate3d(-6%,0,0)}\n  50%{transform:translate3d(6%,0,0)}\n}\n@keyframes topoBreathe{\n  0%,100%{transform:scale(1) rotate(0deg)}\n  50%{transform:scale(1.04) rotate(1.5deg)}\n}\n\n.card-bg-art{\n  position:absolute;\n  inset:0;\n  width:100%;\n  height:100%;\n  pointer-events:none;\n  z-index:0;\n  overflow:hidden;\n  opacity:.92;\n}\n.sqllab-root[data-theme=\"light\"] .card-bg-art{opacity:.58;}\n.card-bg-art svg{\n  width:100%;\n  height:100%;\n  display:block;\n}\n.card > *:not(.card-bg-art),\n.mod-card > *:not(.card-bg-art),\n.er-svg-card > *:not(.card-bg-art){\n  position:relative;\n  z-index:1;\n}\n.silk-a{transform-origin:center;animation:silkFloatA 12s ease-in-out infinite;}\n.silk-b{transform-origin:center;animation:silkFloatB 15s ease-in-out infinite;}\n.halo-g{transform-origin:88% 20%;animation:haloPulse 9s ease-in-out infinite;}\n.curtain-g{animation:curtainGlide 14s ease-in-out infinite;}\n.topo-g{transform-origin:80% 50%;animation:topoBreathe 13s ease-in-out infinite;}\n\n\n/* ===== v7 Visual Cell Diff & Exam Sprint Mode ===== */\n.sql-table th.col-bad{color:#f87171;background:rgba(239,68,68,.12);}\n.sql-table td.cell-ok{background:rgba(16,185,129,.10);}\n.sql-table td.cell-diff{\n  background:rgba(239,68,68,.16);\n  color:#fca5a5;\n  font-weight:700;\n  box-shadow:inset 0 0 0 1px rgba(239,68,68,.38);\n}\n.sqllab-root[data-theme=\"light\"] .sql-table td.cell-diff{color:#b91c1c;background:rgba(220,38,38,.12);}\n.diff-legend{\n  display:flex;align-items:center;gap:12px;flex-wrap:wrap;\n  font-size:11.5px;color:var(--muted);margin-bottom:8px;\n}\n.diff-legend span{display:inline-flex;align-items:center;gap:5px;}\n.diff-dot{width:9px;height:9px;border-radius:3px;display:inline-block;}\n.diff-dot.ok{background:rgba(16,185,129,.55);}\n.diff-dot.bad{background:rgba(239,68,68,.65);}\n\n/* Exam / Sprint UI */\n.exam-setup-grid{\n  display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;\n}\n.exam-mode-card{\n  background:var(--surface);border:1px solid var(--border);border-radius:18px;\n  padding:18px;display:flex;flex-direction:column;gap:10px;\n  box-shadow:var(--card-shadow);cursor:pointer;text-align:left;color:var(--text);\n  transition:border-color .2s, transform .2s var(--ease), box-shadow .2s;\n}\n.exam-mode-card:hover{border-color:var(--accent-ring);transform:translateY(-2px);}\n.exam-mode-card.selected{\n  border-color:var(--accent);\n  background:linear-gradient(155deg, rgba(14,165,233,.16), var(--surface));\n  box-shadow:0 0 0 1px var(--accent-ring), var(--card-shadow);\n}\n.exam-hud{\n  display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;\n  padding:14px 18px;border-radius:18px;background:var(--surface);border:1px solid var(--border);\n}\n.exam-timer{\n  font-family:'JetBrains Mono',monospace;font-size:18px;font-weight:800;\n  padding:6px 14px;border-radius:12px;\n  background:var(--surface-2);border:1px solid var(--border-2);\n  color:var(--green-bright);font-variant-numeric:tabular-nums;\n}\n.exam-timer.low{color:#f87171;border-color:rgba(239,68,68,.45);background:var(--red-soft);}\n.exam-dots{display:flex;align-items:center;gap:6px;flex-wrap:wrap;}\n.exam-dot{\n  width:28px;height:28px;border-radius:9px;\n  border:1px solid var(--border-2);background:var(--surface-2);\n  font-size:11.5px;font-weight:800;color:var(--muted);\n  display:grid;place-items:center;\n}\n.exam-dot.cur{border-color:var(--accent);color:var(--text);background:var(--accent-soft);}\n.exam-dot.ok{border-color:rgba(16,185,129,.45);background:var(--green-soft);color:var(--green-bright);}\n.exam-dot.bad{border-color:rgba(239,68,68,.45);background:var(--red-soft);color:#f87171;}\n\n.exam-report-top{\n  display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap;\n}\n.exam-score-big{\n  font-size:44px;font-weight:800;letter-spacing:-.03em;line-height:1;\n  background:linear-gradient(135deg,#38bdf8,#34d399);\n  -webkit-background-clip:text;background-clip:text;color:transparent;\n}\n.exam-review-row{\n  padding:13px 15px;border-radius:14px;background:var(--surface-2);\n  border:1px solid var(--border);display:flex;flex-direction:column;gap:6px;\n}\n.exam-review-row.ok{border-left:3px solid #10b981;}\n.exam-review-row.bad{border-left:3px solid #ef4444;}\n.exam-review-sql{\n  font-family:'JetBrains Mono',monospace;font-size:11.5px;\n  padding:8px 10px;border-radius:9px;background:var(--surface);border:1px solid var(--border);\n  overflow-x:auto;color:var(--text);\n}\n@media (max-width:860px){\n  .exam-setup-grid{grid-template-columns:1fr;}\n}\n\n\n/* ===== v8 Signature Ultimate LMS Header & Floating SQL LAB Hero ===== */\n.lms-topbar{\n  padding-bottom:14px;\n  border-bottom:1px solid var(--border);\n}\n.lab-brand{\n  display:inline-flex;\n  align-items:center;\n  gap:12px;\n}\n.lab-logo{\n  width:28px;height:28px;\n  display:grid;place-items:center;\n  color:#27dfa0;\n  filter:drop-shadow(0 0 10px rgba(39,223,160,.38));\n}\n.lab-wordmark{\n  display:inline-flex;\n  align-items:baseline;\n  gap:7px;\n  font-size:15.5px;\n  font-weight:800;\n  letter-spacing:.10em;\n  text-transform:uppercase;\n  color:var(--text);\n}\n.lab-wordmark b{\n  color:#27dfa0;\n  font-weight:800;\n}\n.sqllab-root[data-theme=\"light\"] .lab-wordmark b{color:#059669;}\n.lab-sep{\n  width:1px;height:18px;\n  background:var(--border-2);\n}\n.lab-tag{\n  font-size:13px;\n  font-weight:600;\n  color:var(--muted);\n}\n\n/* Signature Editorial Hero (matching EXCEL LAB / ТЕСТИРОВАНИЕ) */\n.sql-hero{\n  position:relative;\n  display:grid;\n  grid-template-columns:minmax(0, 1.05fr) minmax(0, .95fr);\n  align-items:center;\n  gap:24px;\n  padding:32px 34px;\n  border-radius:22px;\n  background:linear-gradient(135deg, rgba(16,24,43,.94) 0%, rgba(19,28,49,.86) 60%, rgba(22,33,58,.92) 100%);\n  border:1px solid var(--border);\n  box-shadow:var(--card-shadow);\n  overflow:hidden;\n}\n.sqllab-root[data-theme=\"light\"] .sql-hero{\n  background:linear-gradient(135deg, #ffffff 0%, #f4f7fc 65%, #eef4ff 100%);\n}\n.sql-hero-left{\n  position:relative;z-index:2;\n  display:flex;flex-direction:column;gap:14px;\n}\n.sql-hero-kicker{\n  display:inline-flex;align-items:center;gap:9px;\n  font-size:11.5px;font-weight:800;letter-spacing:.10em;text-transform:uppercase;\n  color:var(--muted);\n}\n.sql-hero-kicker i{\n  width:7px;height:7px;border-radius:50%;\n  background:#27dfa0;box-shadow:0 0 10px rgba(39,223,160,.85);\n}\n.sql-hero-title{\n  margin:0;\n  font-size:clamp(30px, 4.1vw, 46px);\n  font-weight:800;\n  line-height:1.08;\n  letter-spacing:-.03em;\n  color:var(--text);\n}\n.sql-hero-title span{\n  display:block;\n  color:#27dfa0;\n  text-shadow:0 0 32px rgba(39,223,160,.25);\n}\n.sqllab-root[data-theme=\"light\"] .sql-hero-title span{\n  color:#059669;\n  text-shadow:none;\n}\n.sql-hero .hero-actions .btn{height:38px;padding:0 13px;font-size:12.5px;}\n.sql-hero-sub{\n  margin:0;\n  font-size:14.5px;\n  line-height:1.55;\n  color:var(--muted);\n  max-width:440px;\n}\n\n/* Right Floating 3D-Tilted SQL Illustration */\n.sql-hero-stage{\n  position:relative;\n  z-index:2;\n  height:255px;\n  display:flex;\n  align-items:center;\n  justify-content:center;\n  user-select:none;\n}\n.stage-glow{\n  position:absolute;\n  width:280px;height:220px;border-radius:50%;\n  background:radial-gradient(circle, rgba(14,165,233,.24) 0%, rgba(39,223,160,.14) 55%, transparent 72%);\n  filter:blur(26px);\n  pointer-events:none;\n}\n.stage-orb{\n  position:absolute;border-radius:50%;pointer-events:none;\n  animation:stageFloatA 5.5s ease-in-out infinite;\n}\n.stage-orb.s1{width:10px;height:10px;left:10%;bottom:36%;background:#38bdf8;box-shadow:0 0 14px #38bdf8;}\n.stage-orb.s2{width:9px;height:9px;right:8%;top:28%;background:#38bdf8;box-shadow:0 0 14px #38bdf8;animation-delay:-2s;}\n.stage-orb.s3{width:7px;height:7px;left:28%;bottom:12%;background:#27dfa0;box-shadow:0 0 12px #27dfa0;animation-delay:-3.5s;}\n\n@keyframes stageFloatA{\n  0%,100%{transform:translateY(0) rotate(-1.6deg)}\n  50%{transform:translateY(-7px) rotate(-1.6deg)}\n}\n@keyframes stageFloatB{\n  0%,100%{transform:translateY(0) rotate(2.2deg)}\n  50%{transform:translateY(-6px) rotate(2.2deg)}\n}\n@keyframes stageFloatC{\n  0%,100%{transform:translateY(0) rotate(-3deg)}\n  50%{transform:translateY(-5px) rotate(-3deg)}\n}\n@keyframes caretBlink{\n  0%,49%{opacity:1}\n  50%,100%{opacity:0}\n}\n\n/* Floating SQL Query Pill (like fx =СУММ(C1:C3)) */\n.stage-query{\n  position:absolute;\n  top:10px;left:12%;right:8%;\n  z-index:4;\n  display:flex;align-items:center;gap:10px;\n  padding:11px 16px;\n  border-radius:14px;\n  background:rgba(12,19,36,.94);\n  border:1px solid rgba(14,165,233,.42);\n  box-shadow:0 14px 32px rgba(0,0,0,.45), 0 0 24px rgba(14,165,233,.16);\n  font-family:'JetBrains Mono',monospace;\n  font-size:12.5px;\n  color:#e2e8f0;\n  animation:stageFloatA 6.2s ease-in-out infinite;\n  white-space:nowrap;overflow:hidden;\n}\n.sqllab-root[data-theme=\"light\"] .stage-query{\n  background:rgba(255,255,255,.96);\n  color:#0f172a;\n  box-shadow:0 12px 26px rgba(15,23,42,.12);\n}\n.stage-query .sq-tag{\n  font-weight:800;font-style:italic;\n  color:#38bdf8;font-size:14px;\n}\n.stage-query .sq-kw{color:#38bdf8;font-weight:700;}\n.stage-query .sq-tbl{color:#27dfa0;font-weight:700;}\n.stage-query .sq-caret{\n  display:inline-block;width:2px;height:15px;\n  background:#38bdf8;vertical-align:middle;margin-left:2px;\n  animation:caretBlink 1.1s steps(1) infinite;\n}\n\n/* Tilted Mini Live DB Table */\n.stage-table{\n  position:relative;\n  z-index:2;\n  width:270px;\n  margin-top:26px;\n  border-radius:14px;\n  background:rgba(15,23,42,.92);\n  border:1px solid rgba(148,163,184,.18);\n  box-shadow:0 18px 40px rgba(0,0,0,.42);\n  transform:rotate(-2.2deg);\n  overflow:hidden;\n  font-family:'JetBrains Mono',monospace;\n  font-size:11px;\n}\n.sqllab-root[data-theme=\"light\"] .stage-table{\n  background:#ffffff;\n  border-color:rgba(15,23,42,.12);\n  box-shadow:0 14px 30px rgba(15,23,42,.10);\n}\n.stage-tbl-head{\n  display:grid;grid-template-columns:1.2fr .9fr .9fr;\n  padding:8px 12px;\n  background:rgba(148,163,184,.07);\n  border-bottom:1px solid var(--border);\n  color:var(--muted);font-weight:700;font-size:10px;text-transform:uppercase;\n}\n.stage-tbl-row{\n  display:grid;grid-template-columns:1.2fr .9fr .9fr;\n  padding:8px 12px;\n  border-bottom:1px solid var(--border);\n  color:var(--muted);\n}\n.stage-tbl-row:last-child{border-bottom:0;}\n.stage-tbl-row.hi{\n  color:#27dfa0;\n  background:rgba(39,223,160,.10);\n  box-shadow:inset 0 0 0 1px rgba(39,223,160,.45);\n  font-weight:700;\n}\n.sqllab-root[data-theme=\"light\"] .stage-tbl-row.hi{color:#059669;}\n\n/* Floating Result Card (bottom-right, like РЕЗУЛЬТАТ 130) */\n.stage-result{\n  position:absolute;\n  right:4%;bottom:8px;\n  z-index:5;\n  display:flex;align-items:center;gap:12px;\n  padding:12px 16px;\n  border-radius:16px;\n  background:rgba(12,19,36,.95);\n  border:1px solid rgba(39,223,160,.48);\n  box-shadow:0 14px 32px rgba(0,0,0,.45), 0 0 22px rgba(39,223,160,.16);\n  animation:stageFloatB 5.6s ease-in-out infinite;\n}\n.sqllab-root[data-theme=\"light\"] .stage-result{\n  background:rgba(255,255,255,.97);\n  box-shadow:0 12px 28px rgba(15,23,42,.12);\n}\n.stage-res-ic{\n  width:34px;height:34px;border-radius:10px;\n  background:rgba(39,223,160,.15);\n  border:1px solid rgba(39,223,160,.35);\n  color:#27dfa0;display:grid;place-items:center;\n}\n.stage-res-lbl{\n  font-size:9.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);\n}\n.stage-res-val{\n  font-size:19px;font-weight:800;color:var(--text);line-height:1.15;margin-top:1px;\n}\n\n/* Floating PK/FK Mini Chip (bottom-left, like A1:C3) */\n.stage-chip{\n  position:absolute;\n  left:8%;bottom:24px;\n  z-index:4;\n  display:inline-flex;align-items:center;gap:6px;\n  padding:7px 12px;border-radius:11px;\n  background:rgba(15,23,42,.92);\n  border:1px solid rgba(56,189,248,.35);\n  box-shadow:0 10px 22px rgba(0,0,0,.35);\n  font-family:'JetBrains Mono',monospace;font-size:11px;font-weight:700;color:#38bdf8;\n  animation:stageFloatC 6.8s ease-in-out infinite;\n}\n.sqllab-root[data-theme=\"light\"] .stage-chip{background:#ffffff;color:#0284c7;}\n\n@media (max-width:920px){\n  .sql-hero{grid-template-columns:1fr;padding:24px 20px;gap:18px;}\n  .sql-hero-stage{height:230px;}\n}\n@media (max-width:540px){\n  .lab-sep,.lab-tag{display:none;}\n  .sql-hero{padding:20px 16px;}\n  .stage-query{left:4%;right:4%;font-size:11px;padding:9px 12px;}\n  .stage-table{width:230px;}\n  .stage-chip{left:2%;}\n}\n\n\n/* ===== v9 Original SQL LAB Identity (Electric Cyan + Sapphire) & Unified Layout ===== */\n.bg-orb.o1{background:#0ea5e9;opacity:.22;}\n.bg-orb.o2{background:#2563eb;opacity:.20;}\n.card.top-bar::before,.mod-card::before,.er-banner::before,.er-svg-card::before{\n  background:linear-gradient(90deg, #0ea5e9, #38bdf8, #3b82f6, #0ea5e9);\n  background-size:240% 100%;\n}\n.mod-bar i,.rank-line-fill,.nav-ind{\n  background:linear-gradient(90deg, #0ea5e9, #38bdf8, #6366f1);\n}\n#fxProgress{background:linear-gradient(90deg, #0ea5e9, #38bdf8, #6366f1);}\n.nav-tab.active{\n  background:rgba(14,165,233,.18);\n  border-color:rgba(56,189,248,.48);\n  color:#e0f2fe;\n  box-shadow:0 0 18px rgba(14,165,233,.20);\n}\n.sqllab-root[data-theme=\"light\"] .nav-tab.active{\n  background:rgba(2,132,199,.12);\n  border-color:rgba(2,132,199,.32);\n  color:#0369a1;\n}\n.btn.primary{\n  background:linear-gradient(135deg, #0ea5e9, #2563eb);\n  border-color:rgba(125,211,252,.35);\n  box-shadow:0 6px 20px rgba(14,165,233,.30);\n}\n.btn.primary:hover:not(:disabled){\n  box-shadow:0 8px 26px rgba(14,165,233,.44);\n}\n.filter-pill.active,.seg-tab.active{\n  background:linear-gradient(135deg, #0ea5e9, #2563eb);\n  box-shadow:0 4px 14px rgba(14,165,233,.28);\n}\n\n/* Unified Single-Row Top Header (Brand + Compact Nav + Right Pills) */\n.lms-header-unified{\n  display:grid;\n  grid-template-columns:auto minmax(0, 1fr) auto;\n  align-items:center;\n  gap:16px;\n  padding-bottom:16px;\n  border-bottom:1px solid var(--border);\n}\n.lab-brand{gap:11px;flex-shrink:0;}\n.lab-prism{\n  width:38px;height:38px;border-radius:12px;\n  background:linear-gradient(145deg, rgba(14,165,233,.22), rgba(37,99,235,.26));\n  border:1px solid rgba(56,189,248,.40);\n  display:grid;place-items:center;\n  box-shadow:0 6px 18px rgba(14,165,233,.22);\n}\n.lab-brand-txt{display:flex;flex-direction:column;gap:1px;}\n.lab-wordmark{\n  font-size:15px;letter-spacing:.08em;gap:5px;line-height:1.1;\n}\n.lab-wordmark b{\n  background:linear-gradient(90deg, #38bdf8, #60a5fa);\n  -webkit-background-clip:text;background-clip:text;color:transparent;\n}\n.sqllab-root[data-theme=\"light\"] .lab-wordmark b{\n  background:linear-gradient(90deg, #0284c7, #2563eb);\n  -webkit-background-clip:text;background-clip:text;color:transparent;\n}\n.lab-mini-sub{font-size:10.5px;font-weight:600;color:var(--muted);letter-spacing:.02em;}\n\n.lms-header-unified .main-nav{\n  padding:4px;\n  border-radius:15px;\n  gap:4px;\n  grid-template-columns:repeat(6, minmax(0, 1fr));\n}\n.lms-header-unified .nav-tab{\n  height:36px;\n  font-size:12px;\n  border-radius:11px;\n  gap:6px;\n  padding:0 8px;\n}\n\n/* Original SQL LAB Editorial Hero + Relational Data-Graph Stage */\n.sql-hero{\n  grid-template-columns:minmax(0, 1.04fr) minmax(0, .96fr);\n  padding:28px 30px;\n  gap:22px;\n  background:linear-gradient(135deg, rgba(12,21,40,.96) 0%, rgba(14,25,46,.88) 55%, rgba(16,32,60,.94) 100%);\n}\n.sqllab-root[data-theme=\"light\"] .sql-hero{\n  background:linear-gradient(135deg, #ffffff 0%, #f1f7fe 60%, #e7f1fd 100%);\n}\n.sql-hero-kicker i{\n  background:#38bdf8;box-shadow:0 0 10px rgba(56,189,248,.9);\n}\n.sql-hero-title span{\n  background:linear-gradient(95deg, #38bdf8 0%, #60a5fa 55%, #818cf8 100%);\n  -webkit-background-clip:text;background-clip:text;color:transparent;\n  text-shadow:none;\n}\n.sqllab-root[data-theme=\"light\"] .sql-hero-title span{\n  background:linear-gradient(95deg, #0284c7 0%, #2563eb 60%, #4f46e5 100%);\n  -webkit-background-clip:text;background-clip:text;color:transparent;\n}\n\n/* Original Relational Graph Stage (NOT Excel!) */\n.graph-stage{\n  position:relative;z-index:2;\n  height:252px;\n  padding-bottom:42px;\n  border-radius:18px;\n  background:rgba(7,13,26,.65);\n  border:1px solid rgba(56,189,248,.20);\n  overflow:hidden;\n  display:flex;align-items:center;justify-content:center;\n}\n.sqllab-root[data-theme=\"light\"] .graph-stage{\n  background:rgba(241,247,254,.85);\n  border-color:rgba(2,132,199,.18);\n}\n.graph-stage svg{width:100%;height:100%;display:block;}\n.gs-node{fill:var(--surface);stroke:rgba(56,189,248,.34);stroke-width:1.3;}\n.gs-node-core{fill:rgba(14,165,233,.16);stroke:rgba(56,189,248,.65);stroke-width:1.6;}\n.gs-title{fill:var(--text);font-family:'JetBrains Mono',monospace;font-size:11.5px;font-weight:700;}\n.gs-sub{fill:var(--muted);font-family:'Montserrat',sans-serif;font-size:9.5px;font-weight:600;}\n.gs-line{fill:none;stroke:url(#gsGrad);stroke-width:2;opacity:.85;}\n.gs-pulse{filter:drop-shadow(0 0 6px #38bdf8);}\n\n/* Compact Integrated Filter + Rank Header Bar (saves vertical space!) */\n.course-toolbar{\n  display:flex;\n  align-items:center;\n  justify-content:space-between;\n  gap:14px;\n  flex-wrap:wrap;\n  padding:14px 18px;\n  border-radius:18px;\n  background:var(--surface);\n  border:1px solid var(--border);\n}\n.course-toolbar .filter-row{\n  padding-top:0;\n}\n.course-toolbar .filter-row::before{display:none;}\n\n.kpi-ic.violet{background:rgba(14,165,233,.15);color:#38bdf8;}\n.kpi-ic.indigo{background:rgba(99,102,241,.16);color:#818cf8;}\n\n@media (max-width:1120px){\n  .lms-header-unified{\n    grid-template-columns:1fr auto;\n    grid-template-areas:\"brand right\" \"nav nav\";\n    gap:12px;\n  }\n  .lms-header-unified .lab-brand{grid-area:brand;}\n  .lms-header-unified .top-right{grid-area:right;}\n  .lms-header-unified .main-nav{grid-area:nav;}\n}\n@media (max-width:920px){\n  .sql-hero{grid-template-columns:1fr;padding:22px 18px;}\n  .graph-stage{height:200px;}\n}\n@media (max-width:640px){\n  .lms-header-unified .main-nav{grid-template-columns:repeat(3, minmax(0, 1fr));}\n  .lab-mini-sub{display:none;}\n}\n@media (max-width:440px){\n  .lms-header-unified .main-nav{grid-template-columns:repeat(2, minmax(0, 1fr));}\n}\n\n\n/* ===== v10 High-Craft Living Animations (SQL LAB Motion Pack) ===== */\n@keyframes prismFloatTop{\n  0%,100%{transform:translateY(0)}\n  50%{transform:translateY(-1.8px)}\n}\n@keyframes prismFloatBot{\n  0%,100%{transform:translateY(0)}\n  50%{transform:translateY(1.5px)}\n}\n@keyframes heroGradFlow{\n  0%{background-position:0% 50%}\n  50%{background-position:100% 50%}\n  100%{background-position:0% 50%}\n}\n@keyframes coreBreathe{\n  0%,100%{opacity:.55;transform:scale(1)}\n  50%{opacity:1;transform:scale(1.06)}\n}\n@keyframes nodeDriftA{\n  0%,100%{transform:translate(18px,22px)}\n  50%{transform:translate(18px,17px)}\n}\n@keyframes nodeDriftB{\n  0%,100%{transform:translate(18px,138px)}\n  50%{transform:translate(18px,143px)}\n}\n@keyframes nodeDriftOut{\n  0%,100%{transform:translate(376px,78px)}\n  50%{transform:translate(376px,73px)}\n}\n@keyframes rankBeacon{\n  0%{box-shadow:0 0 0 0 rgba(56,189,248,.65), 0 0 12px rgba(14,165,233,.45)}\n  70%{box-shadow:0 0 0 10px rgba(56,189,248,0), 0 0 16px rgba(14,165,233,.55)}\n  100%{box-shadow:0 0 0 0 rgba(56,189,248,0), 0 0 12px rgba(14,165,233,.45)}\n}\n@keyframes chipSpring{\n  0%{opacity:0;transform:scale(.72) translateY(6px)}\n  65%{opacity:1;transform:scale(1.06) translateY(-1px)}\n  100%{opacity:1;transform:none}\n}\n@keyframes rowSheen{\n  0%{transform:translateX(-110%) skewX(-20deg)}\n  100%{transform:translateX(260%) skewX(-20deg)}\n}\n@keyframes tickerFade{\n  0%{opacity:0;transform:translateY(5px)}\n  12%,88%{opacity:1;transform:none}\n  100%{opacity:0;transform:translateY(-5px)}\n}\n\n/* 1. Animated 3D Prism Logo */\n.lab-prism{transition:transform .35s var(--ease), box-shadow .35s var(--ease);}\n.lab-brand:hover .lab-prism{\n  transform:translateY(-2px) scale(1.06);\n  box-shadow:0 10px 26px rgba(14,165,233,.40);\n}\n.lab-prism polygon{animation:prismFloatTop 3.6s ease-in-out infinite;}\n.lab-prism path:last-of-type{animation:prismFloatBot 3.6s ease-in-out infinite;}\n\n/* 2. Flowing Gradient Hero Headline */\n.sql-hero-title span{\n  background-size:220% auto;\n  animation:heroGradFlow 5.5s ease infinite;\n}\n\n/* 3. Living Relational Graph Stage */\n.gs-node-a{animation:nodeDriftA 5.2s ease-in-out infinite;}\n.gs-node-b{animation:nodeDriftB 5.8s ease-in-out infinite;}\n.gs-node-out{animation:nodeDriftOut 4.8s ease-in-out infinite;}\n.gs-core-halo{transform-box:fill-box;transform-origin:center;animation:coreBreathe 3.4s ease-in-out infinite;}\n\n.graph-ticker{\n  position:absolute;\n  left:14px;right:14px;bottom:10px;\n  display:flex;align-items:center;justify-content:space-between;gap:8px;\n  padding:6px 11px;border-radius:10px;\n  background:rgba(10,18,34,.82);\n  border:1px solid rgba(56,189,248,.22);\n  backdrop-filter:blur(8px);\n  font-family:'JetBrains Mono',monospace;font-size:10.5px;color:#bae6fd;\n}\n.sqllab-root[data-theme=\"light\"] .graph-ticker{\n  background:rgba(255,255,255,.88);color:#0369a1;\n}\n.graph-ticker-txt{\n  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;\n  animation:tickerFade 3.4s ease-in-out infinite;\n}\n.graph-ticker-live{\n  display:inline-flex;align-items:center;gap:5px;flex-shrink:0;\n  font-family:'Montserrat',sans-serif;font-size:9.5px;font-weight:800;\n  text-transform:uppercase;letter-spacing:.06em;color:#34d399;\n}\n.graph-ticker-live i{\n  width:6px;height:6px;border-radius:50%;background:#34d399;\n  box-shadow:0 0 8px #34d399;animation:radarPing 2s ease-out infinite;\n}\n\n/* 4. KPI Icon Micro-Animation & Rank Beacon */\n.kpi-ic{transition:transform .32s var(--ease), box-shadow .32s var(--ease);}\n.kpi-card:hover .kpi-ic{\n  transform:scale(1.1) rotate(-4deg);\n  box-shadow:0 0 18px rgba(56,189,248,.28);\n}\n.rank-node.reached .rank-dot{\n  animation:rankBeacon 2.8s ease-in-out infinite;\n}\n\n/* 5. Lesson Row Light Sheen + Number Glow */\n.lesson-btn{overflow:hidden;}\n.lesson-btn::after{\n  content:\"\";position:absolute;top:0;left:0;width:36%;height:100%;pointer-events:none;\n  background:linear-gradient(100deg, transparent, rgba(56,189,248,.12), transparent);\n  transform:translateX(-120%) skewX(-20deg);\n}\n.lesson-btn:hover::after{animation:rowSheen .85s var(--ease);}\n.lesson-btn:hover .lesson-num{\n  transform:scale(1.1) rotate(-4deg);\n  box-shadow:0 0 14px rgba(56,189,248,.32);\n}\n\n/* 6. Springy Block Builder Chips */\n.sql-chip.picked{animation:chipSpring .34s var(--ease) both;}\n.sql-chip:not(:disabled):hover{\n  box-shadow:0 4px 14px rgba(14,165,233,.22);\n}\n\n@media (prefers-reduced-motion:reduce){\n  .lab-prism polygon,.lab-prism path,.sql-hero-title span,.gs-node-a,.gs-node-b,.gs-node-out,.gs-core-halo,.rank-node.reached .rank-dot,.graph-ticker-txt{animation:none!important;}\n}\n\n\n\n/* ====== FX PRO LAYER: extra animations ====== */\n@keyframes fxViewIn{from{opacity:0;transform:translateY(16px) scale(.992);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}\n@keyframes fxGrow{from{transform:scaleX(0)}to{transform:scaleX(1)}}\n@keyframes fxShake{0%,100%{transform:translateX(0)}18%{transform:translateX(-9px)}36%{transform:translateX(8px)}54%{transform:translateX(-6px)}72%{transform:translateX(4px)}}\n@keyframes fxPop{0%{transform:scale(.94)}45%{transform:scale(1.025)}100%{transform:scale(1)}}\n@keyframes fxGlowOk{0%{box-shadow:0 0 0 0 rgba(52,211,153,.55)}100%{box-shadow:0 0 0 22px rgba(52,211,153,0)}}\n@keyframes fxGlowErr{0%{box-shadow:0 0 0 0 rgba(239,68,68,.5)}100%{box-shadow:0 0 0 18px rgba(239,68,68,0)}}\n@keyframes fxRipple{to{transform:scale(1);opacity:0}}\n@keyframes fxFlash{0%{opacity:0}25%{opacity:1}100%{opacity:0}}\n@keyframes fxBump{0%{transform:scale(1)}40%{transform:scale(1.18)}100%{transform:scale(1)}}\n@keyframes fxMsgL{from{opacity:0;transform:translateX(-18px) scale(.96)}to{opacity:1;transform:none}}\n@keyframes fxMsgR{from{opacity:0;transform:translateX(18px) scale(.96)}to{opacity:1;transform:none}}\n@keyframes fxTitle{0%{background-position:0% 50%}100%{background-position:200% 50%}}\n@keyframes fxSweep{0%{transform:translateX(-120%) skewX(-18deg)}60%,100%{transform:translateX(260%) skewX(-18deg)}}\n@keyframes fxDots{0%,80%,100%{transform:translateY(0);opacity:.4}40%{transform:translateY(-5px);opacity:1}}\n@keyframes fxFloatY{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}\n\n/* top scroll progress */\n#fxProgress{position:fixed;top:0;left:0;right:0;height:3px;z-index:300;transform-origin:left;transform:scaleX(0);\n  background:linear-gradient(90deg,#0ea5e9,#38bdf8,#34d399);box-shadow:0 0 12px rgba(14,165,233,.7);pointer-events:none}\n\n/* cursor glow */\n#fxCursor{position:fixed;left:0;top:0;width:420px;height:420px;margin:-210px 0 0 -210px;border-radius:50%;pointer-events:none;z-index:-1;\n  background:radial-gradient(circle,rgba(14,165,233,.20),rgba(56,189,248,.06) 45%,transparent 70%);opacity:0;transition:opacity .4s;will-change:transform}\n#fxCursor.on{opacity:1}\n.sqllab-root[data-theme=\"light\"] #fxCursor{background:radial-gradient(circle,rgba(37,99,235,.12),transparent 68%)}\n\n/* animated nav indicator */\n.main-nav{position:relative}\n.nav-tab{position:relative;z-index:1}\n.nav-ind{position:absolute;bottom:3px;height:3px;border-radius:3px;z-index:2;pointer-events:none;\n  background:linear-gradient(90deg,#0ea5e9,#34d399);box-shadow:0 0 12px rgba(14,165,233,.8);\n  transition:left .5s var(--ease),width .5s var(--ease)}\n.nav-tab svg{transition:transform .35s var(--ease)}\n.nav-tab:hover svg{transform:translateY(-2px) rotate(-6deg) scale(1.12)}\n.nav-tab.active svg{animation:fxFloatY 2.6s ease-in-out infinite}\n\n/* view transition */\n#app.fx-enter>*{animation:fxViewIn .55s var(--ease) both}\n\n/* shimmering brand title */\n.status-pill>span:nth-child(2){background:linear-gradient(90deg,var(--text) 0%,#38bdf8 30%,#34d399 55%,var(--text) 80%);\n  background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;\n  animation:fxTitle 6s linear infinite}\n\n/* buttons: ripple + hover lift + shine */\n.btn,.nav-tab,.icon-btn,.kw-btn,.seg-tab{position:relative;overflow:hidden}\n.fx-ripple{position:absolute;border-radius:50%;pointer-events:none;background:rgba(255,255,255,.38);transform:scale(0);animation:fxRipple .65s var(--ease) forwards}\n.btn.soft .fx-ripple,.nav-tab .fx-ripple,.kw-btn .fx-ripple,.seg-tab .fx-ripple,.icon-btn .fx-ripple{background:rgba(14,165,233,.30)}\n.btn.primary::after,.btn.good::after{content:\"\";position:absolute;top:0;left:0;width:40%;height:100%;pointer-events:none;\n  background:linear-gradient(100deg,transparent,rgba(255,255,255,.28),transparent);transform:translateX(-120%) skewX(-18deg)}\n.btn.primary:hover::after,.btn.good:hover::after{animation:fxSweep .9s var(--ease)}\n.btn:hover:not(:disabled){transform:translateY(-2px)}\n.btn:active:not(:disabled){transform:scale(.96)}\n.icon-btn:hover svg{animation:fxBump .5s var(--ease)}\n\n/* scroll reveal */\n.fx-reveal{opacity:0;transform:translateY(26px) scale(.985);transition:opacity .65s var(--ease),transform .65s var(--ease);transition-delay:var(--d,0ms)}\n.fx-reveal.fx-in{opacity:1;transform:none}\n\n/* tilt cards */\n.fx-tilt{transition:transform .25s var(--ease),box-shadow .25s;will-change:transform}\n.fx-tilt.fx-tilting{transition:transform .08s linear,box-shadow .25s;box-shadow:0 18px 40px rgba(0,0,0,.35),0 0 0 1px var(--accent-ring)}\n\n/* progress line grows */\n.rank-line-fill{transform-origin:left;animation:fxGrow 1.2s var(--ease) .25s both}\n\n/* lesson list polish */\n.lesson-btn{transition:transform .25s var(--ease),border-color .2s,background .2s,box-shadow .25s}\n.lesson-btn:hover{transform:translateX(5px)}\n.lesson-btn.solved .lesson-num{animation:fxBump .7s var(--ease) both}\n\n/* verdict */\n.verdict.fx-ok{animation:fxPop .55s var(--ease),fxGlowOk 1s ease-out}\n.verdict.fx-err{animation:fxShake .5s ease,fxGlowErr .9s ease-out}\n.verdict.fx-warn{animation:fxPop .45s var(--ease)}\n.verdict.show svg{animation:fxBump .6s var(--ease) .1s both}\n#fxFlash{position:fixed;inset:0;z-index:150;pointer-events:none;opacity:0;\n  background:radial-gradient(ellipse at 50% 40%,transparent 35%,rgba(52,211,153,.30) 100%)}\n#fxFlash.go{animation:fxFlash 1.1s ease-out}\n#fxFlash.err{background:radial-gradient(ellipse at 50% 40%,transparent 40%,rgba(239,68,68,.22) 100%)}\n\n/* table rows */\n.sql-table tbody tr{transition:background .2s,box-shadow .2s}\n.sql-table tbody tr:hover{box-shadow:inset 3px 0 0 var(--accent)}\n.sql-table tbody td{transition:color .2s}\n\n/* chat */\n.ai-msg:last-child.bot{animation:fxMsgL .5s var(--ease) both}\n.ai-msg:last-child.user{animation:fxMsgR .45s var(--ease) both}\n.ai-loading-bar.active~.x,.ai-chat-log.fx-typing::after{content:\"\";display:inline-block}\n.fx-dots{display:inline-flex;gap:5px;padding:12px 15px;border-radius:14px;background:var(--surface-2);border:1px solid var(--border);align-self:flex-start;width:fit-content}\n.fx-dots i{width:7px;height:7px;border-radius:50%;background:var(--accent-2);animation:fxDots 1.1s ease-in-out infinite}\n.fx-dots i:nth-child(2){animation-delay:.15s}.fx-dots i:nth-child(3){animation-delay:.3s}\n\n/* top-bar pills */\n.stat-pill.fx-bump{animation:fxBump .55s var(--ease)}\n.stat-pill.xp{position:relative;overflow:hidden}\n.stat-pill.xp::after{content:\"\";position:absolute;top:0;left:0;width:40%;height:100%;pointer-events:none;\n  background:linear-gradient(100deg,transparent,rgba(255,255,255,.35),transparent);animation:fxSweep 4.5s ease-in-out infinite}\n\n/* editor focus glow */\n.code-frame{transition:box-shadow .35s var(--ease),border-color .3s}\n.code-frame:focus-within{box-shadow:0 0 0 1px var(--accent-ring),0 0 32px rgba(14,165,233,.22)}\n\n/* back to top ring */\n#fxTop{position:fixed;right:18px;bottom:18px;width:46px;height:46px;border-radius:50%;z-index:120;border:1px solid var(--border-2);\n  background:var(--surface);color:var(--text);display:grid;place-items:center;box-shadow:var(--card-shadow);\n  opacity:0;transform:translateY(16px) scale(.8);pointer-events:none;transition:opacity .35s var(--ease),transform .35s var(--ease)}\n#fxTop.show{opacity:1;transform:none;pointer-events:auto}\n#fxTop:hover{transform:translateY(-3px)}\n#fxTop svg.ring{position:absolute;inset:-1px;width:46px;height:46px;transform:rotate(-90deg)}\n#fxTop svg.ring circle{fill:none;stroke-width:2.4;stroke-linecap:round}\n\n@media (prefers-reduced-motion:reduce){\n  #app.fx-enter>*,.fx-reveal,.rank-line-fill,.nav-tab.active svg,.status-pill>span:nth-child(2),.stat-pill.xp::after{animation:none!important;transition:none!important}\n  .fx-reveal{opacity:1;transform:none}\n  #fxCursor{display:none}\n}\n@media (pointer:coarse){#fxCursor{display:none}}\n\n\n.sqllab-root .lms-shell{margin:0 auto;width:100%;max-width:1240px;}\n\n/* Fix Exam cards against global LMS styles.css button overrides */\n.sqllab-root .exam-mode-card{\n  appearance:none !important;\n  height:auto !important;\n  min-height:142px !important;\n  width:100% !important;\n  display:flex !important;\n  flex-direction:column !important;\n  align-items:flex-start !important;\n  justify-content:flex-start !important;\n  gap:10px !important;\n  padding:20px !important;\n  text-align:left !important;\n  white-space:normal !important;\n  position:relative !important;\n  overflow:hidden !important;\n  box-shadow:var(--card-shadow) !important;\n}\n.sqllab-root .exam-mode-card > *:not(.card-bg-art){position:relative;z-index:1;}\n.sqllab-root .exam-mode-card::before{\n  content:\"\";position:absolute;top:0;left:0;right:0;height:2.5px;\n  background:linear-gradient(90deg, #0ea5e9, #38bdf8, #3b82f6, #0ea5e9);\n  background-size:240% 100%;animation:beamFlow 6s ease infinite;opacity:.75;\n}\n.sqllab-root .exam-mode-card.selected::before{opacity:1;height:3px;}\n\n/* Add unique top beam + smooth curved backgrounds on Cheatsheet cards */\n.sqllab-root .cheat-card{\n  position:relative !important;\n  overflow:hidden !important;\n}\n.sqllab-root .cheat-card > *:not(.card-bg-art){position:relative;z-index:1;}\n.sqllab-root .cheat-card::before{\n  content:\"\";position:absolute;top:0;left:0;right:0;height:2.5px;\n  background:linear-gradient(90deg, #0ea5e9, #38bdf8, #6366f1, #0ea5e9);\n  background-size:240% 100%;animation:beamFlow 7s ease infinite;opacity:.85;\n}\n\n/* ===== v11 Beginner Onboarding (\"С нуля: Базы данных и SQL\") ===== */\n.sqllab-root .intro-banner{\n  display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;\n  padding:16px 20px;border-radius:18px;\n  background:linear-gradient(135deg, rgba(14,165,233,.14), rgba(16,185,129,.10));\n  border:1px solid rgba(56,189,248,.34);\n  position:relative;overflow:hidden;\n}\n.sqllab-root .intro-banner-left{display:flex;align-items:center;gap:14px;min-width:0;flex:1;}\n.sqllab-root .intro-ic{\n  width:46px;height:46px;border-radius:14px;flex-shrink:0;\n  background:linear-gradient(135deg, #0ea5e9, #2563eb);\n  color:#fff;display:grid;place-items:center;\n  box-shadow:0 8px 22px rgba(14,165,233,.32);\n}\n.sqllab-root .intro-steps-bar{\n  display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;margin-bottom:16px;\n}\n.sqllab-root .intro-step-pill{\n  padding:10px 12px;border-radius:13px;border:1px solid var(--border);\n  background:var(--surface-2);color:var(--muted);text-align:left;\n  display:flex;flex-direction:column;gap:3px;transition:all .2s var(--ease);\n}\n.sqllab-root .intro-step-pill:hover{border-color:var(--accent-ring);color:var(--text);}\n.sqllab-root .intro-step-pill.active{\n  background:var(--accent-soft);border-color:var(--accent);color:var(--text);\n  box-shadow:0 4px 16px rgba(14,165,233,.22);\n}\n.sqllab-root .intro-step-pill small{font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:var(--accent-2);}\n.sqllab-root .intro-step-pill strong{font-size:12px;font-weight:700;line-height:1.25;}\n\n.sqllab-root .intro-grid{\n  display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:16px;align-items:start;\n}\n.sqllab-root .intro-term-list{display:flex;flex-direction:column;gap:10px;margin-top:12px;}\n.sqllab-root .intro-term{\n  padding:12px 14px;border-radius:13px;background:var(--surface-2);border:1px solid var(--border);\n}\n.sqllab-root .intro-term strong{display:block;font-size:13.5px;color:var(--accent-2);margin-bottom:3px;}\n.sqllab-root .intro-term p{margin:0;font-size:12.5px;line-height:1.55;color:var(--text);}\n\n.sqllab-root .anatomy-row{\n  display:flex;flex-wrap:wrap;gap:8px;margin:12px 0;\n}\n.sqllab-root .anatomy-chip{\n  padding:9px 13px;border-radius:11px;border:1px solid var(--border-2);\n  background:var(--surface-2);color:var(--text);font-family:'JetBrains Mono',monospace;\n  font-size:12.5px;font-weight:700;transition:all .18s var(--ease);\n}\n.sqllab-root .anatomy-chip.active{\n  background:linear-gradient(135deg,#0ea5e9,#2563eb);border-color:transparent;color:#fff;\n  box-shadow:0 6px 18px rgba(14,165,233,.32);\n}\n.sqllab-root .anatomy-explain{\n  padding:13px 15px;border-radius:13px;background:rgba(14,165,233,.10);\n  border:1px solid rgba(56,189,248,.32);font-size:13px;line-height:1.55;\n}\n.sqllab-root .mini-demo-tbl{\n  width:100%;border-collapse:collapse;font-size:12px;margin-top:10px;\n  border-radius:12px;overflow:hidden;border:1px solid var(--border);\n}\n.sqllab-root .mini-demo-tbl th{\n  background:rgba(14,165,233,.14);color:var(--accent-2);padding:8px 10px;text-align:left;\n  font-family:'JetBrains Mono',monospace;font-size:11px;\n}\n.sqllab-root .mini-demo-tbl td{\n  padding:8px 10px;border-top:1px solid var(--border);background:var(--surface-2);\n}\n.sqllab-root .mini-demo-tbl tr.hl td{background:rgba(16,185,129,.12);color:var(--green-bright);font-weight:700;}\n@media (max-width:860px){\n  .sqllab-root .intro-steps-bar{grid-template-columns:repeat(2,minmax(0,1fr));}\n  .sqllab-root .intro-grid{grid-template-columns:1fr;}\n}\n\n/* ===== v12 Bulletproof Button Hover Contrast Lock (Light + Dark, zero white-on-white!) ===== */\n.sqllab-root .btn.primary,\n.sqllab-root .btn.primary:hover:not(:disabled),\n.sqllab-root .btn.primary:focus-visible{\n  background:linear-gradient(135deg, #0ea5e9, #2563eb) !important;\n  color:#ffffff !important;\n  border-color:rgba(125,211,252,.45) !important;\n}\n.sqllab-root .btn.primary:hover:not(:disabled){\n  background:linear-gradient(135deg, #0284c7, #1d4ed8) !important;\n  box-shadow:0 8px 24px rgba(14,165,233,.42) !important;\n}\n.sqllab-root .btn.good,\n.sqllab-root .btn.good:hover:not(:disabled),\n.sqllab-root .btn.good:focus-visible{\n  background:linear-gradient(135deg, #10b981, #059669) !important;\n  color:#ffffff !important;\n  border-color:transparent !important;\n}\n.sqllab-root .btn.good:hover:not(:disabled){\n  background:linear-gradient(135deg, #059669, #047857) !important;\n  box-shadow:0 8px 22px rgba(16,185,129,.38) !important;\n}\n.sqllab-root .btn.soft:hover:not(:disabled){\n  background:rgba(14,165,233,.24) !important;\n  color:var(--accent-2) !important;\n}\n.sqllab-root[data-theme=\"light\"] .btn.soft:hover:not(:disabled){\n  background:rgba(2,132,199,.18) !important;\n  color:#0369a1 !important;\n}\n.sqllab-root .btn.warn:hover:not(:disabled){\n  background:rgba(245,158,11,.24) !important;\n  color:var(--amber-bright) !important;\n}\n.sqllab-root .filter-pill.active,\n.sqllab-root .filter-pill.active:hover,\n.sqllab-root .seg-tab.active,\n.sqllab-root .seg-tab.active:hover,\n.sqllab-root .anatomy-chip.active,\n.sqllab-root .anatomy-chip.active:hover,\n.sqllab-root .sql-chip.picked,\n.sqllab-root .sql-chip.picked:hover{\n  background:linear-gradient(135deg, #0ea5e9, #2563eb) !important;\n  color:#ffffff !important;\n  border-color:transparent !important;\n}\n";

  function ensureSqlStyles() {
    if (!document.getElementById('sqllab-fonts')) {
      const link = document.createElement('link');
      link.id = 'sqllab-fonts';
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600;700&display=swap';
      document.head.appendChild(link);
    }
    if (!document.getElementById('sqllab-styles')) {
      const st = document.createElement('style');
      st.id = 'sqllab-styles';
      st.textContent = SQL_LAB_CSS;
      document.head.appendChild(st);
    }
  }

  function mountSqlLab(rootEl) {
    rootEl.innerHTML = `
      <div class="lms-shell">
        <header class="lms-header-unified">
          <div class="lab-brand">
            <span class="lab-prism" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <defs>
                  <linearGradient id="sqlPrismG" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#38bdf8"/>
                    <stop offset="100%" stop-color="#6366f1"/>
                  </linearGradient>
                </defs>
                <polygon points="12,2.5 21,7.5 12,12.5 3,7.5" stroke="url(#sqlPrismG)" stroke-width="1.9" fill="rgba(56,189,248,.16)" stroke-linejoin="round"/>
                <path d="M3 12.2L12 17.2L21 12.2" stroke="#38bdf8" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M3 16.6L12 21.6L21 16.6" stroke="#60a5fa" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </span>
            <div class="lab-brand-txt">
              <span class="lab-wordmark">SQL <b>LAB</b></span>
              <span class="lab-mini-sub">Лаборатория данных</span>
            </div>
          </div>

          <nav class="main-nav" id="sqlLabNav" aria-label="Разделы SQL Lab"></nav>

          <div class="top-right">
            <span class="stat-pill done" id="sqlDonePill">0 / 20 · ∞</span>
            <span class="stat-pill xp" id="sqlXpPill">0 XP</span>
          </div>
        </header>

        <main class="page" id="sqlLabApp"></main>
      </div>
      <div class="lms-modal-backdrop" id="sqlResetModal" role="dialog" aria-modal="true" aria-labelledby="resetModalTitle">
        <div class="lms-modal">
          <h3 id="resetModalTitle">Сбросить прогресс курса?</h3>
          <p>Все пройденные уроки (XP и отметки выполнения) будут обнулены, чтобы пройти курс заново.</p>
          <div class="lms-modal-actions">
            <button type="button" class="btn sm" id="sqlCancelReset">Отмена</button>
            <button type="button" class="btn sm primary" id="sqlConfirmReset">Сбросить</button>
          </div>
        </div>
      </div>
    `;

    // Scoped FX PRO micro-interactions (sliding nav indicator, ripples, 3D tilt, verdict glow)
    const navEl = rootEl.querySelector('#sqlLabNav');
    const appNode = rootEl.querySelector('#sqlLabApp');
    let prevInd = null;
    function placeInd() {
      if (!navEl) return;
      const act = navEl.querySelector('.nav-tab.active');
      if (!act) return;
      let ind = navEl.querySelector('.nav-ind');
      const l = act.offsetLeft + act.offsetWidth * 0.28;
      const w = act.offsetWidth * 0.44;
      if (!ind) {
        ind = document.createElement('i');
        ind.className = 'nav-ind';
        ind.style.left = (prevInd ? prevInd.l : l) + 'px';
        ind.style.width = (prevInd ? prevInd.w : w) + 'px';
        navEl.appendChild(ind);
        void ind.offsetWidth;
      }
      ind.style.left = l + 'px';
      ind.style.width = w + 'px';
      prevInd = { l, w };
    }
    const navObs = new MutationObserver((muts) => {
      const hasRealTab = muts.some(m => Array.from(m.addedNodes).some(n => n.nodeType === 1 && !n.classList.contains('nav-ind')));
      if (hasRealTab) requestAnimationFrame(placeInd);
    });
    navObs.observe(navEl, { childList: true });
    const onResize = () => { prevInd = null; placeInd(); };
    window.addEventListener('resize', onResize);

    const onRipple = e => {
      const b = e.target.closest && e.target.closest('.btn,.nav-tab,.icon-btn,.kw-btn,.seg-tab');
      if (!b || b.disabled || !rootEl.contains(b)) return;
      const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2;
      const s = document.createElement('span');
      s.className = 'fx-ripple';
      s.style.width = s.style.height = d + 'px';
      s.style.left = (e.clientX - r.left - d / 2) + 'px';
      s.style.top = (e.clientY - r.top - d / 2) + 'px';
      b.appendChild(s);
      setTimeout(() => s.remove(), 680);
    };
    rootEl.addEventListener('pointerdown', onRipple, true);

    const appCleanup = (function () {
const AI_PROXY_URL = 'https://gemini-proxy-lms.msleaderindustry.workers.dev';

/* ---------------- Clean Linear SVG Icons ---------------- */
function ic(name, s = 16) {
  const p = {
    db: '<ellipse cx="12" cy="5" rx="8" ry="3" stroke="currentColor" stroke-width="1.8"/><path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" stroke="currentColor" stroke-width="1.8"/>',
    map: '<path d="M3 6l6-2.5 6 2.5 6-2.5v14.5l-6 2.5-6-2.5-6 2.5V6zM9 3.5v14.5M15 6v14.5" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    table: '<rect x="3" y="4" width="18" height="16" rx="2.5" stroke="currentColor" stroke-width="1.8"/><path d="M3 9h18M9 9v11M15 9v11" stroke="currentColor" stroke-width="1.8"/>',
    book: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11a2 2 0 0 1 2 2v14a2 2 0 0 0-2-1.5H4V5.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13a2 2 0 0 0-2 2v14a2 2 0 0 1 2-1.5h7V5.5z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    play: '<polygon points="6,4 20,12 6,20" fill="currentColor"/>',
    bulb: '<path d="M9 18h6m-5 3h4M8 15a7 7 0 1 1 8 0v2H8z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    sparkle: '<path d="M12 3l2 5.4L19.4 10.4 14 12.4 12 17.8l-2-5.4-5.4-2 5.4-2L12 3z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    check: '<path d="M5 12.5l4.2 4.2L19 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
    alert: '<path d="M12 9v4m0 4h.01M10.3 3.9L2 18a1.5 1.5 0 0 0 1.3 2.2h17.4A1.5 1.5 0 0 0 22 18L13.7 3.9a1.5 1.5 0 0 0-3.4 0z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    back: '<path d="M19 12H5m6-6-6 6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    next: '<path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    trash: '<path d="M4 7h16M9 7V5h6v2m2 0v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V7h10z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    download: '<path d="M12 3v12m0 0l-4-4m4 4l4-4M4.5 16.5v2.5a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    sun: '<circle cx="12" cy="12" r="4.2" stroke="currentColor" stroke-width="1.8"/><path d="M12 2.5v2.5M12 19v2.5M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2.5 12H5M19 12h2.5M4.2 19.8L6 18M18 6l1.8-1.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    moon: '<path d="M20.2 14.4A8.4 8.4 0 1 1 9.6 3.8a6.9 6.9 0 0 0 10.6 10.6z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    key: '<circle cx="8" cy="15" r="4" stroke="currentColor" stroke-width="1.8"/><path d="M11 12l8-8m-3 0h3v3m-5 2l2 2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    refresh: '<path d="M4 12a8 8 0 0 1 13.7-5.6M20 12a8 8 0 0 1-13.7 5.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M16.8 3.6v3.6h-3.6M7.2 20.4v-3.6h3.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    award: '<circle cx="12" cy="8" r="5" stroke="currentColor" stroke-width="1.8"/><path d="M8.5 12.5L7 21l5-2.5L17 21l-1.5-8.5" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    timer: '<circle cx="12" cy="13" r="8" stroke="currentColor" stroke-width="1.8"/><path d="M12 9v4l2.5 2M9 2h6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'
  };
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" aria-hidden="true">${p[name] || ''}</svg>`;
}

function esc(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/* ---------------- Rich Sample Database (3 related tables) ---------------- */
const DB = {
  students: {
    label: 'Ученики (students)',
    desc: 'Профили учеников LMS, их группа, средний балл, скорость печати и город.',
    cols: [
      { name:'id', type:'INT', key:'PK', desc:'Уникальный номер ученика' },
      { name:'name', type:'TEXT', desc:'Имя ученика' },
      { name:'group_name', type:'TEXT', desc:'Учебная группа (A1 / B2)' },
      { name:'score', type:'INT', desc:'Средний балл по тестам (0–100)' },
      { name:'typing_cpm', type:'INT', desc:'Скорость печати (знаков/мин)' },
      { name:'city', type:'TEXT', desc:'Город проживания' }
    ],
    rows: [
      { id:1, name:'Жахонгир', group_name:'A1', score:96, typing_cpm:240, city:'Ургенч' },
      { id:2, name:'Суннатилло', group_name:'A1', score:84, typing_cpm:195, city:'Хива' },
      { id:3, name:'Умар', group_name:'B2', score:72, typing_cpm:168, city:'Ургенч' },
      { id:4, name:'Юлдуз', group_name:'B2', score:91, typing_cpm:215, city:'Ташкент' },
      { id:5, name:'Азиз', group_name:'A1', score:64, typing_cpm:145, city:'Ургенч' },
      { id:6, name:'Малика', group_name:'B2', score:88, typing_cpm:260, city:'Хива' },
      { id:7, name:'Тимур', group_name:'A1', score:93, typing_cpm:230, city:'Ташкент' },
      { id:8, name:'Дилноза', group_name:'B2', score:79, typing_cpm:185, city:'Ургенч' }
    ]
  },
  products: {
    label: 'Товары и курсы (products)',
    desc: 'Каталог учебных курсов, техники и аксессуаров с ценой и остатком.',
    cols: [
      { name:'id', type:'INT', key:'PK', desc:'Уникальный номер товара' },
      { name:'title', type:'TEXT', desc:'Название позиции' },
      { name:'category', type:'TEXT', desc:'Категория (Техника, Курсы, Аксессуары)' },
      { name:'price', type:'INT', desc:'Цена (в у.е.)' },
      { name:'stock', type:'INT', desc:'Остаток на складе' }
    ],
    rows: [
      { id:1, title:'Клавиатура Pro', category:'Техника', price:420, stock:12 },
      { id:2, title:'Мышь Wireless', category:'Техника', price:180, stock:25 },
      { id:3, title:'Монитор 27', category:'Техника', price:1450, stock:4 },
      { id:4, title:'Курс Excel', category:'Курсы', price:250, stock:99 },
      { id:5, title:'Курс Python', category:'Курсы', price:350, stock:99 },
      { id:6, title:'Коврик XL', category:'Аксессуары', price:90, stock:40 },
      { id:7, title:'Наушники Studio', category:'Техника', price:510, stock:7 },
      { id:8, title:'Блокнот LMS', category:'Аксессуары', price:45, stock:60 }
    ]
  },
  orders: {
    label: 'Заказы (orders)',
    desc: 'Покупки учеников — связывает students.id и products.id.',
    cols: [
      { name:'id', type:'INT', key:'PK', desc:'Номер заказа' },
      { name:'student_id', type:'INT', key:'FK', desc:'Ссылка на students.id' },
      { name:'product_id', type:'INT', key:'FK', desc:'Ссылка на products.id' },
      { name:'qty', type:'INT', desc:'Количество штук' },
      { name:'total', type:'INT', desc:'Итоговая сумма заказа' },
      { name:'status', type:'TEXT', desc:'Статус (paid / pending / cancelled)' }
    ],
    rows: [
      { id:101, student_id:1, product_id:1, qty:1, total:420, status:'paid' },
      { id:102, student_id:2, product_id:4, qty:1, total:250, status:'paid' },
      { id:103, student_id:4, product_id:5, qty:2, total:700, status:'paid' },
      { id:104, student_id:3, product_id:2, qty:1, total:180, status:'pending' },
      { id:105, student_id:6, product_id:3, qty:1, total:1450, status:'paid' },
      { id:106, student_id:1, product_id:6, qty:2, total:180, status:'paid' },
      { id:107, student_id:5, product_id:8, qty:3, total:135, status:'cancelled' },
      { id:108, student_id:7, product_id:7, qty:1, total:510, status:'paid' }
    ]
  }
};

/* ---------------- Structured 4-Module Course (16 Lessons) ---------------- */
const MODULES = [
  { id:1, title:'Модуль 1. Основы выборки', desc:'SELECT, FROM, уникальные значения DISTINCT и понятные псевдонимы AS.' },
  { id:2, title:'Модуль 2. Фильтрация и сортировка', desc:'WHERE, AND / OR, поиск LIKE, сортировка ORDER BY и ограничение LIMIT.' },
  { id:3, title:'Модуль 3. Агрегация и отчёты', desc:'COUNT, SUM, AVG, MAX, группировка GROUP BY и фильтр групп HAVING.' },
  { id:4, title:'Модуль 4. Связи таблиц (JOIN)', desc:'Объединение orders, students и products для реальных бизнес-отчётов.' },
  { id:5, title:'Модуль 5. Условия и изменение данных (DML)', desc:'CASE WHEN, IS NULL, добавление INSERT, обновление UPDATE и удаление DELETE.' }
];

const LESSONS = [
  // Module 1
  {
    id:1, mod:1, title:'Выбрать всю таблицу', level:'База', cls:'easy', xp:15, table:'students',
    theory:'Команда SELECT запрашивает данные из таблицы, а звёздочка * означает «показать все столбцы». После FROM указывается имя нужной таблицы.',
    example:'SELECT * FROM products;', exampleNote:'Покажет все товары и все их столбцы.',
    desc:'Выведи все столбцы и все строки из таблицы <code>students</code>.',
    hint1:'Напиши SELECT *, затем FROM и имя таблицы учеников.',
    hint2:'<code>SELECT * FROM ___ ;</code>',
    solution:'SELECT * FROM students;',
    blocks:['SELECT','*','FROM','students','products','WHERE']
  },
  {
    id:2, mod:1, title:'Выбрать нужные столбцы', level:'База', cls:'easy', xp:15, table:'students',
    theory:'Чтобы не перегружать таблицу лишними данными, после SELECT перечисляют только нужные имена столбцов через запятую.',
    example:'SELECT title, price FROM products;', exampleNote:'Вернёт только названия и цены товаров.',
    desc:'Выведи только <code>name</code> и <code>score</code> из таблицы <code>students</code>.',
    hint1:'Замени звёздочку * на два имени столбца через запятую.',
    hint2:'<code>SELECT name, ___ FROM students;</code>',
    solution:'SELECT name, score FROM students;',
    blocks:['SELECT','name,','score','city','FROM','students','*']
  },
  {
    id:3, mod:1, title:'Уникальные значения (DISTINCT)', level:'База', cls:'easy', xp:20, table:'students',
    theory:'Ключевое слово DISTINCT сразу после SELECT убирает повторяющиеся строки и оставляет только уникальные значения.',
    example:'SELECT DISTINCT category FROM products;', exampleNote:'Покажет список уникальных категорий без дублей.',
    desc:'Выведи список всех уникальных городов (<code>city</code>) из таблицы <code>students</code>.',
    hint1:'Поставь DISTINCT между SELECT и city.',
    hint2:'<code>SELECT DISTINCT ___ FROM students;</code>',
    solution:'SELECT DISTINCT city FROM students;',
    blocks:['SELECT','DISTINCT','city','group_name','FROM','students']
  },
  {
    id:4, mod:1, title:'Красивые названия (AS)', level:'База', cls:'easy', xp:20, table:'products',
    theory:'Оператор AS позволяет задать столбцу в результате короткое или более понятное имя (псевдоним).',
    example:'SELECT name AS student_name FROM students;', exampleNote:'В итоговой таблице столбец будет называться student_name.',
    desc:'Выведи <code>title</code> как <code>item</code> и <code>price</code> из таблицы <code>products</code>.',
    hint1:'Используй title AS item, затем запятую и price.',
    hint2:'<code>SELECT title AS ___, price FROM products;</code>',
    solution:'SELECT title AS item, price FROM products;',
    blocks:['SELECT','title','AS','item,','price','FROM','products']
  },
  // Module 2
  {
    id:5, mod:2, title:'Простое условие (WHERE)', level:'База', cls:'easy', xp:20, table:'students',
    theory:'WHERE отбирает только те строки, которые соответствуют условию. Можно использовать операторы =, !=, >, <, >=, <=.',
    example:'SELECT title, price FROM products WHERE price > 300;', exampleNote:'Оставит только товары дороже 300.',
    desc:'Выведи <code>name</code> и <code>score</code> учеников из <code>students</code>, у которых <code>score >= 90</code>.',
    hint1:'После FROM students допиши WHERE и условие для score.',
    hint2:'<code>SELECT name, score FROM students WHERE score >= ___;</code>',
    solution:'SELECT name, score FROM students WHERE score >= 90;',
    blocks:['SELECT','name,','score','FROM','students','WHERE','score >= 90','score < 90']
  },
  {
    id:6, mod:2, title:'Двойное условие (AND)', level:'Средний', cls:'mid', xp:25, table:'products',
    theory:'Чтобы потребовать выполнения сразу двух условий, их соединяют оператором AND. Текстовые значения всегда берутся в одинарные кавычки.',
    example:"SELECT name FROM students WHERE city = 'Хива' AND score > 80;", exampleNote:'Найдёт учеников из Хивы с баллом выше 80.',
    desc:'Из <code>products</code> выведи <code>title</code> и <code>price</code> товаров категории <code>Техника</code> дешевле <code>500</code>.',
    hint1:'Первое условие: category = \'Техника\', второе: price < 500.',
    hint2:"<code>SELECT title, price FROM products WHERE category = 'Техника' AND ___;</code>",
    solution:"SELECT title, price FROM products WHERE category = 'Техника' AND price < 500;",
    blocks:['SELECT','title,','price','FROM','products','WHERE',"category = 'Техника'",'AND','price < 500','OR']
  },
  {
    id:7, mod:2, title:'Топ-3 по скорости (ORDER BY + LIMIT)', level:'Средний', cls:'mid', xp:25, table:'students',
    theory:'ORDER BY сортирует строки (ASC — по возрастанию, DESC — по убыванию), а LIMIT ограничивает количество выводимых строк.',
    example:'SELECT title, price FROM products ORDER BY price DESC LIMIT 2;', exampleNote:'Покажет 2 самых дорогих товара.',
    desc:'Выведи <code>name</code> и <code>typing_cpm</code> трёх самых быстрых учеников из <code>students</code> (по убыванию).',
    hint1:'Отсортируй по typing_cpm DESC и добавь LIMIT 3.',
    hint2:'<code>SELECT name, typing_cpm FROM students ORDER BY ___ DESC LIMIT 3;</code>',
    solution:'SELECT name, typing_cpm FROM students ORDER BY typing_cpm DESC LIMIT 3;',
    blocks:['SELECT','name,','typing_cpm','FROM','students','ORDER BY','typing_cpm','DESC','ASC','LIMIT 3']
  },
  {
    id:8, mod:2, title:'Поиск по шаблону (LIKE)', level:'Средний', cls:'mid', xp:25, table:'products',
    theory:'Оператор LIKE ищет текст по шаблону. Символ % заменяет любое количество символов.',
    example:"SELECT name FROM students WHERE name LIKE 'А%';", exampleNote:'Найдёт все имена, начинающиеся на букву А.',
    desc:'Найди в <code>products</code> все товары, название (<code>title</code>) которых начинается со слова <code>Курс</code>. Выведи <code>title</code> и <code>price</code>.',
    hint1:"Используй WHERE title LIKE 'Курс%'.",
    hint2:"<code>SELECT title, price FROM products WHERE title LIKE '___%';</code>",
    solution:"SELECT title, price FROM products WHERE title LIKE 'Курс%';",
    blocks:['SELECT','title,','price','FROM','products','WHERE','title','LIKE',"'Курс%'","'Техника%'"]
  },
  // Module 3
  {
    id:9, mod:3, title:'Подсчёт строк (COUNT)', level:'Средний', cls:'mid', xp:25, table:'orders',
    theory:'Функция COUNT(*) считает количество строк, попавших в выборку. Часто используется вместе с WHERE.',
    example:"SELECT COUNT(*) FROM students WHERE city = 'Ургенч';", exampleNote:'Вернёт число учеников из Ургенча.',
    desc:'Посчитай количество оплаченных заказов (<code>status = \'paid\'</code>) в таблице <code>orders</code> через <code>COUNT(*)</code>.',
    hint1:"Считаем строки через COUNT(*) с фильтром status = 'paid'.",
    hint2:"<code>SELECT COUNT(*) FROM orders WHERE status = '___';</code>",
    solution:"SELECT COUNT(*) FROM orders WHERE status = 'paid';",
    blocks:['SELECT','COUNT(*)','FROM','orders','WHERE',"status = 'paid'","status = 'pending'"]
  },
  {
    id:10, mod:3, title:'Сумма и среднее (SUM / AVG)', level:'Средний', cls:'mid', xp:30, table:'orders',
    theory:'SUM(столбец) складывает все числовые значения, а AVG(столбец) вычисляет среднее арифметическое.',
    example:'SELECT AVG(price) FROM products;', exampleNote:'Покажет среднюю цену по всему каталогу.',
    desc:'Посчитай общую выручку <code>SUM(total)</code> по оплаченным (<code>status = \'paid\'</code>) заказам в таблице <code>orders</code>.',
    hint1:"Используй SUM(total) и условие WHERE status = 'paid'.",
    hint2:"<code>SELECT SUM(total) FROM orders WHERE ___;</code>",
    solution:"SELECT SUM(total) FROM orders WHERE status = 'paid';",
    blocks:['SELECT','SUM(total)','AVG(total)','FROM','orders','WHERE',"status = 'paid'"]
  },
  {
    id:11, mod:3, title:'Группировка (GROUP BY)', level:'Профи', cls:'hard', xp:35, table:'products',
    theory:'GROUP BY объединяет строки с одинаковым значением столбца в группы, чтобы посчитать итог (COUNT, SUM, AVG) отдельно для каждой группы.',
    example:'SELECT city, COUNT(*) FROM students GROUP BY city;', exampleNote:'Покажет, сколько учеников в каждом городе.',
    desc:'Для каждой категории (<code>category</code>) в <code>products</code> выведи <code>category</code> и количество товаров <code>COUNT(*)</code>.',
    hint1:'Укажи GROUP BY category в конце запроса.',
    hint2:'<code>SELECT category, COUNT(*) FROM products GROUP BY ___;</code>',
    solution:'SELECT category, COUNT(*) FROM products GROUP BY category;',
    blocks:['SELECT','category,','COUNT(*)','FROM','products','GROUP BY','category','ORDER BY']
  },
  {
    id:12, mod:3, title:'Фильтр групп (GROUP BY + HAVING)', level:'Профи', cls:'hard', xp:40, table:'students',
    theory:'WHERE фильтрует отдельные строки ДО группировки, а HAVING фильтрует уже готовые группы ПОСЛЕ GROUP BY.',
    example:'SELECT category, COUNT(*) FROM products GROUP BY category HAVING COUNT(*) > 2;', exampleNote:'Оставит только категории, где больше 2 товаров.',
    desc:'Выведи <code>city</code> и количество учеников <code>COUNT(*)</code> из <code>students</code> только для тех городов, где учеников больше <code>2</code>.',
    hint1:'Сгруппируй по city и добавь HAVING COUNT(*) > 2.',
    hint2:'<code>SELECT city, COUNT(*) FROM students GROUP BY city HAVING ___;</code>',
    solution:'SELECT city, COUNT(*) FROM students GROUP BY city HAVING COUNT(*) > 2;',
    blocks:['SELECT','city,','COUNT(*)','FROM','students','GROUP BY','city','HAVING','COUNT(*) > 2','WHERE']
  },
  // Module 4
  {
    id:13, mod:4, title:'Первое объединение (JOIN)', level:'Профи', cls:'hard', xp:40, table:'orders',
    theory:'JOIN соединяет строки из двух таблиц по общему ключу (например, orders.student_id = students.id), чтобы рядом с суммой заказа показать имя ученика.',
    example:'SELECT students.name, orders.id FROM orders JOIN students ON orders.student_id = students.id;', exampleNote:'Показывает имя ученика напротив номера его заказа.',
    desc:'Объедини <code>orders</code> и <code>students</code> по <code>orders.student_id = students.id</code>. Выведи <code>students.name</code> и <code>orders.total</code>.',
    hint1:'После FROM orders напиши JOIN students ON orders.student_id = students.id.',
    hint2:'<code>SELECT students.name, orders.total FROM orders JOIN students ON ___;</code>',
    solution:'SELECT students.name, orders.total FROM orders JOIN students ON orders.student_id = students.id;',
    blocks:['SELECT','students.name,','orders.total','FROM','orders','JOIN','students','ON','orders.student_id = students.id']
  },
  {
    id:14, mod:4, title:'JOIN + фильтр и сортировка', level:'Профи', cls:'hard', xp:45, table:'orders',
    theory:'После JOIN можно спокойно добавлять WHERE и ORDER BY. Чтобы избежать путаницы, уточняйте таблицу перед столбцом: orders.status.',
    example:"SELECT students.name, orders.total FROM orders JOIN students ON orders.student_id = students.id WHERE orders.total >= 500;", exampleNote:'Крупные заказы с именами покупателей.',
    desc:'Выведи <code>students.name</code> и <code>orders.total</code> для оплаченных заказов (<code>orders.status = \'paid\'</code>), отсортировав по <code>orders.total DESC</code>.',
    hint1:"Соедини orders и students, отфильтруй orders.status = 'paid' и отсортируй по orders.total DESC.",
    hint2:"<code>SELECT students.name, orders.total FROM orders JOIN students ON orders.student_id = students.id WHERE ___ ORDER BY orders.total DESC;</code>",
    solution:"SELECT students.name, orders.total FROM orders JOIN students ON orders.student_id = students.id WHERE orders.status = 'paid' ORDER BY orders.total DESC;",
    blocks:['SELECT','students.name,','orders.total','FROM','orders','JOIN','students','ON','orders.student_id = students.id','WHERE',"orders.status = 'paid'",'ORDER BY','orders.total DESC']
  },
  {
    id:15, mod:4, title:'Какие товары купили (orders + products)', level:'Профи', cls:'hard', xp:45, table:'orders',
    theory:'Таблица orders также связана с каталогом products через поле orders.product_id = products.id.',
    example:'SELECT products.title, orders.qty FROM orders JOIN products ON orders.product_id = products.id;', exampleNote:'Показывает название товара и количество в заказе.',
    desc:'Объедини <code>orders</code> и <code>products</code>. Выведи <code>products.title</code> и <code>orders.total</code> для оплаченных заказов (<code>orders.status = \'paid\'</code>) с суммой <code>orders.total >= 400</code>.',
    hint1:'Соедини по orders.product_id = products.id и добавь два условия через AND.',
    hint2:"<code>SELECT products.title, orders.total FROM orders JOIN products ON orders.product_id = products.id WHERE orders.status = 'paid' AND ___;</code>",
    solution:"SELECT products.title, orders.total FROM orders JOIN products ON orders.product_id = products.id WHERE orders.status = 'paid' AND orders.total >= 400;",
    blocks:['SELECT','products.title,','orders.total','FROM','orders','JOIN','products','ON','orders.product_id = products.id','WHERE',"orders.status = 'paid'",'AND','orders.total >= 400']
  },
  {
    id:16, mod:4, title:'Финальный отчёт: выручка по ученикам', level:'Профи', cls:'hard', xp:55, table:'orders',
    theory:'Комбинируя JOIN, WHERE, GROUP BY и ORDER BY, можно строить настоящие аналитические отчёты прямо из базы данных.',
    example:'SELECT products.category, SUM(orders.total) FROM orders JOIN products ON orders.product_id = products.id GROUP BY products.category;', exampleNote:'Выручка по категориям товаров.',
    desc:'Посчитай сумму оплаченных покупок <code>SUM(orders.total)</code> для каждого ученика (<code>students.name</code>) через <code>JOIN</code> и <code>GROUP BY students.name</code>, отсортировав по убыванию суммы.',
    hint1:"JOIN students, WHERE orders.status = 'paid', GROUP BY students.name, ORDER BY SUM(orders.total) DESC.",
    hint2:"<code>SELECT students.name, SUM(orders.total) FROM orders JOIN students ON orders.student_id = students.id WHERE orders.status = 'paid' GROUP BY ___ ORDER BY SUM(orders.total) DESC;</code>",
    solution:"SELECT students.name, SUM(orders.total) FROM orders JOIN students ON orders.student_id = students.id WHERE orders.status = 'paid' GROUP BY students.name ORDER BY SUM(orders.total) DESC;",
    blocks:['SELECT','students.name,','SUM(orders.total)','FROM','orders','JOIN','students','ON','orders.student_id = students.id','WHERE',"orders.status = 'paid'",'GROUP BY','students.name','ORDER BY','SUM(orders.total) DESC']
  },
  // Module 5: CASE WHEN, IS NULL, INSERT, UPDATE, DELETE
  {
    id:17, mod:5, title:'Условный столбец (CASE WHEN)', level:'Профи', cls:'hard', xp:45, table:'students',
    theory:'Конструкция CASE WHEN условие THEN значение ELSE другое END позволяет создавать вычисляемые категории прямо в SELECT.',
    example:"SELECT name, CASE WHEN score >= 85 THEN 'Отлично' ELSE 'Норма' END AS grade FROM students;",
    exampleNote:'Присвоит каждому ученику текстовую оценку.',
    desc:"Выведи <code>name</code> и новый столбец <code>level</code> через <code>CASE WHEN score >= 90 THEN 'Профи' ELSE 'База' END AS level</code> из <code>students</code>.",
    hint1:"Используй CASE WHEN score >= 90 THEN 'Профи' ELSE 'База' END AS level.",
    hint2:"<code>SELECT name, CASE WHEN score >= 90 THEN 'Профи' ELSE 'База' END AS level FROM students;</code>",
    solution:"SELECT name, CASE WHEN score >= 90 THEN 'Профи' ELSE 'База' END AS level FROM students;",
    blocks:['SELECT','name,',"CASE WHEN score >= 90 THEN 'Профи' ELSE 'База' END",'AS','level','FROM','students','WHERE','ORDER BY']
  },
  {
    id:18, mod:5, title:'Добавить строку (INSERT INTO)', level:'Средний', cls:'mid', xp:35, table:'students',
    theory:'Команда INSERT INTO таблица (столбцы) VALUES (значения) добавляет новую запись в таблицу.',
    example:"INSERT INTO products (id, title, category, price, stock) VALUES (9, 'Вебкамера', 'Техника', 320, 10);",
    exampleNote:'Добавит 9-й товар в каталог products.',
    desc:"Добавь нового ученика в <code>students</code>: <code>id = 9</code>, <code>name = 'Сардор'</code>, <code>group_name = 'A1'</code>, <code>score = 95</code>, <code>typing_cpm = 250</code>, <code>city = 'Ургенч'</code>.",
    hint1:"Укажи INSERT INTO students (id, name, group_name, score, typing_cpm, city) VALUES (...).",
    hint2:"<code>INSERT INTO students (id, name, group_name, score, typing_cpm, city) VALUES (9, 'Сардор', 'A1', 95, 250, 'Ургенч');</code>",
    solution:"INSERT INTO students (id, name, group_name, score, typing_cpm, city) VALUES (9, 'Сардор', 'A1', 95, 250, 'Ургенч');",
    blocks:['INSERT INTO','students','(id, name, group_name, score, typing_cpm, city)','VALUES',"(9, 'Сардор', 'A1', 95, 250, 'Ургенч')",'DELETE FROM','products']
  },
  {
    id:19, mod:5, title:'Обновить записи (UPDATE ... SET)', level:'Средний', cls:'mid', xp:35, table:'products',
    theory:'Команда UPDATE таблица SET столбец = значение WHERE условие меняет данные в подходящих строках. Всегда пиши WHERE, чтобы не обновить всю таблицу!',
    example:"UPDATE students SET score = 100 WHERE name = 'Жахонгир';",
    exampleNote:'Обновит балл только одному ученику.',
    desc:"Обнови цену (<code>price = 199</code>) у товара с названием <code>title = 'Мышь Wireless'</code> в таблице <code>products</code>.",
    hint1:"Напиши UPDATE products SET price = 199 WHERE title = 'Мышь Wireless'.",
    hint2:"<code>UPDATE products SET price = 199 WHERE title = 'Мышь Wireless';</code>",
    solution:"UPDATE products SET price = 199 WHERE title = 'Мышь Wireless';",
    blocks:['UPDATE','products','SET','price = 199','WHERE',"title = 'Мышь Wireless'",'DELETE FROM','students']
  },
  {
    id:20, mod:5, title:'Удалить строки (DELETE FROM)', level:'Профи', cls:'hard', xp:40, table:'orders',
    theory:'Команда DELETE FROM таблица WHERE условие удаляет строки, подходящие под условие. Без WHERE удалятся все строки таблицы.',
    example:"DELETE FROM students WHERE score < 65;",
    exampleNote:'Удалит учеников с баллом ниже 65.',
    desc:"Удали все отменённые заказы (<code>status = 'cancelled'</code>) из таблицы <code>orders</code>.",
    hint1:"Используй DELETE FROM orders WHERE status = 'cancelled'.",
    hint2:"<code>DELETE FROM orders WHERE status = 'cancelled';</code>",
    solution:"DELETE FROM orders WHERE status = 'cancelled';",
    blocks:['DELETE FROM','orders','WHERE',"status = 'cancelled'","status = 'paid'",'UPDATE','students']
  }
];

const CHEATSHEET = [
  { cmd:'SELECT / FROM', desc:'Выбирает указанные столбцы (или * для всех) из таблицы.', code:'SELECT name, score FROM students;' },
  { cmd:'DISTINCT', desc:'Убирает повторяющиеся строки из результата.', code:'SELECT DISTINCT city FROM students;' },
  { cmd:'WHERE + AND / OR', desc:'Фильтрует строки по одному или нескольким условиям.', code:"SELECT title, price FROM products WHERE category = 'Техника' AND price < 500;" },
  { cmd:'LIKE', desc:'Ищет строки по текстовому шаблону (% — любые символы).', code:"SELECT title FROM products WHERE title LIKE 'Курс%';" },
  { cmd:'ORDER BY + LIMIT', desc:'Сортирует результат (ASC/DESC) и ограничивает число строк.', code:'SELECT name, typing_cpm FROM students ORDER BY typing_cpm DESC LIMIT 3;' },
  { cmd:'COUNT / SUM / AVG', desc:'Агрегатные функции для подсчёта количества, суммы и среднего.', code:"SELECT COUNT(*), SUM(total) FROM orders WHERE status = 'paid';" },
  { cmd:'GROUP BY + HAVING', desc:'Группирует строки и фильтрует готовые группы.', code:'SELECT city, COUNT(*) FROM students GROUP BY city HAVING COUNT(*) > 1;' },
  { cmd:'JOIN ... ON (2 и 3 таблицы)', desc:'Объединяет две или три связанные таблицы по ключам PK = FK.', code:'SELECT students.name, products.title, orders.total FROM orders JOIN students ON orders.student_id = students.id JOIN products ON orders.product_id = products.id;' },
  { cmd:'CASE WHEN ... END', desc:'Создаёт вычисляемый столбец по условию прямо в SELECT.', code:"SELECT name, CASE WHEN score >= 90 THEN 'Профи' ELSE 'База' END AS level FROM students;" },
  { cmd:'INSERT INTO ... VALUES', desc:'Добавляет новую строку с указанными значениями в таблицу.', code:"INSERT INTO students (id, name, group_name, score, typing_cpm, city) VALUES (9, 'Сардор', 'A1', 95, 250, 'Ургенч');" },
  { cmd:'UPDATE ... SET ... WHERE', desc:'Изменяет значения выбранных столбцов у строк по условию.', code:"UPDATE products SET price = 199 WHERE title = 'Мышь Wireless';" },
  { cmd:'DELETE FROM ... WHERE', desc:'Удаляет строки из таблицы, соответствующие условию WHERE.', code:"DELETE FROM orders WHERE status = 'cancelled';" },
  { cmd:'IS NULL / IS NOT NULL', desc:'Проверяет, пустое ли значение в ячейке (полезно с LEFT JOIN).', code:'SELECT name, city FROM students WHERE city IS NOT NULL;' }
];

const SANDBOX_PRESETS = [
  { label:'Топ учеников по баллам', sql:'SELECT name, group_name, score, typing_cpm FROM students ORDER BY score DESC;' },
  { label:'Выручка по категориям', sql:"SELECT products.category, SUM(orders.total) AS revenue FROM orders JOIN products ON orders.product_id = products.id WHERE orders.status = 'paid' GROUP BY products.category ORDER BY revenue DESC;" },
  { label:'Средний балл по городам', sql:'SELECT city, COUNT(*) AS cnt, AVG(score) AS avg_score FROM students GROUP BY city ORDER BY avg_score DESC;' },
  { label:'Все оплаченные заказы', sql:"SELECT orders.id, students.name, orders.total FROM orders JOIN students ON orders.student_id = students.id WHERE orders.status = 'paid' ORDER BY orders.total DESC;" },
  { label:'Кто что купил (3 таблицы · 2 JOIN)', sql:"SELECT students.name, products.title, orders.qty, orders.total FROM orders JOIN students ON orders.student_id = students.id JOIN products ON orders.product_id = products.id WHERE orders.status = 'paid' ORDER BY orders.total DESC;" }
];

/* ---------------- Full Pure-JS SQL Engine ---------------- */
function splitTopLevel(str, sepChar) {
  const out = []; let cur = '', inQ = false, qChar = '', depth = 0;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (inQ) { cur += ch; if (ch === qChar && str[i - 1] !== '\\') inQ = false; }
    else {
      if (ch === "'" || ch === '"') { inQ = true; qChar = ch; cur += ch; }
      else if (ch === '(') { depth++; cur += ch; }
      else if (ch === ')') { depth = Math.max(0, depth - 1); cur += ch; }
      else if (depth === 0 && ch === sepChar) { out.push(cur.trim()); cur = ''; }
      else cur += ch;
    }
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

function splitByKeyword(str, kw) {
  const res = []; let cur = '', inQ = false, qChar = '', depth = 0;
  const re = new RegExp(`^\\s+${kw}\\s+`, 'i');
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (inQ) { cur += ch; if (ch === qChar && str[i - 1] !== '\\') inQ = false; continue; }
    if (ch === "'" || ch === '"') { inQ = true; qChar = ch; cur += ch; continue; }
    if (ch === '(') { depth++; cur += ch; continue; }
    if (ch === ')') { depth = Math.max(0, depth - 1); cur += ch; continue; }
    if (depth === 0) {
      const m = str.slice(i).match(re);
      if (m) { res.push(cur.trim()); cur = ''; i += m[0].length - 1; continue; }
    }
    cur += ch;
  }
  if (cur.trim()) res.push(cur.trim());
  return res;
}

function getField(row, expr) {
  const key = expr.trim();
  if (Object.prototype.hasOwnProperty.call(row, key)) return row[key];
  const low = key.toLowerCase();
  for (const k of Object.keys(row)) if (k.toLowerCase() === low) return row[k];
  const short = low.includes('.') ? low.split('.').pop() : low;
  for (const k of Object.keys(row)) if (k.toLowerCase() === short || k.toLowerCase().endsWith('.' + short)) return row[k];
  throw new Error(`Неизвестный столбец «${key}». Проверь схему таблицы.`);
}

function parseLiteral(tok) {
  const t = tok.trim();
  if ((t.startsWith("'") && t.endsWith("'")) || (t.startsWith('"') && t.endsWith('"'))) return t.slice(1, -1);
  if (/^-?\d+(\.\d+)?$/.test(t)) return Number(t);
  if (/^true$/i.test(t)) return true;
  if (/^false$/i.test(t)) return false;
  if (/^null$/i.test(t)) return null;
  return undefined;
}

function evalCond(row, condStr) {
  const c = condStr.trim().replace(/^\((.*)\)$/, '$1').trim();
  const orParts = splitByKeyword(c, 'OR');
  if (orParts.length > 1) return orParts.some(p => evalCond(row, p));
  const andParts = splitByKeyword(c, 'AND');
  if (andParts.length > 1) return andParts.every(p => evalCond(row, p));

  const nullM = c.match(/^([\w.]+)\s+IS\s+(NOT\s+)?NULL$/i);
  if (nullM) {
    const val = getField(row, nullM[1]);
    return nullM[2] ? (val !== null && val !== undefined) : (val === null || val === undefined);
  }
  const betM = c.match(/^([\w.]+)\s+BETWEEN\s+(.+?)\s+AND\s+(.+)$/i);
  if (betM) {
    const v = Number(getField(row, betM[1]));
    return v >= Number(parseLiteral(betM[2])) && v <= Number(parseLiteral(betM[3]));
  }
  const likeM = c.match(/^([\w.]+)\s+LIKE\s+['"](.+)['"]$/i);
  if (likeM) {
    const val = String(getField(row, likeM[1]) ?? '');
    const pat = '^' + likeM[2].replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*').replace(/_/g, '.') + '$';
    return new RegExp(pat, 'i').test(val);
  }
  const inM = c.match(/^([\w.]+)\s+IN\s*\((.+)\)$/i);
  if (inM) {
    const val = getField(row, inM[1]);
    return splitTopLevel(inM[2], ',').map(parseLiteral).some(x => x == val);
  }
  const cmpM = c.match(/^(.+?)\s*(=|!=|<>|>=|<=|>|<)\s*(.+)$/);
  if (!cmpM) throw new Error(`Не удалось разобрать условие «${c}». Проверь операторы (=, >, <, >=, <=) и кавычки.`);
  const left = getField(row, cmpM[1]);
  const op = cmpM[2];
  let right = parseLiteral(cmpM[3]);
  if (right === undefined) right = getField(row, cmpM[3]);
  if (op === '=') return left == right;
  if (op === '!=' || op === '<>') return left != right;
  if (op === '>') return Number(left) > Number(right);
  if (op === '<') return Number(left) < Number(right);
  if (op === '>=') return Number(left) >= Number(right);
  if (op === '<=') return Number(left) <= Number(right);
  return false;
}

function evalAggOnRows(aggSpec, gRows) {
  const { fn, arg } = aggSpec;
  if (fn === 'COUNT') return arg === '*' ? gRows.length : gRows.filter(r => getField(r, arg) != null).length;
  const vals = gRows.map(r => Number(getField(r, arg))).filter(Number.isFinite);
  if (!vals.length) return 0;
  if (fn === 'SUM') return Math.round(vals.reduce((a, b) => a + b, 0) * 10) / 10;
  if (fn === 'AVG') return Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 10) / 10;
  if (fn === 'MIN') return Math.min(...vals);
  if (fn === 'MAX') return Math.max(...vals);
  return 0;
}

const BASE_DB_SNAPSHOT = JSON.stringify(DB);
function resetSandboxDB() {
  const fresh = JSON.parse(BASE_DB_SNAPSHOT);
  Object.keys(DB).forEach(k => { DB[k].rows = fresh[k].rows; });
}

function evalCaseExpr(row, expr) {
  const m = expr.match(/^CASE\s+(.+?)\s+END$/i);
  if (!m) return undefined;
  let body = m[1].trim();
  let elseVal = null;
  const elseM = body.match(/\s+ELSE\s+(.+)$/i);
  if (elseM) {
    const lit = parseLiteral(elseM[1]);
    elseVal = lit !== undefined ? lit : getField(row, elseM[1]);
    body = body.slice(0, elseM.index).trim();
  }
  const whenRe = /WHEN\s+(.+?)\s+THEN\s+(.+?)(?=\s+WHEN\s+|$)/gi;
  let wm;
  while ((wm = whenRe.exec(body)) !== null) {
    if (evalCond(row, wm[1])) {
      const lit = parseLiteral(wm[2]);
      return lit !== undefined ? lit : getField(row, wm[2]);
    }
  }
  return elseVal;
}

function runSQL(rawSql, opts = {}) {
  const mutateLive = Boolean(opts.mutate);
  const sql = String(rawSql || '').trim().replace(/;+\s*$/, '').replace(/\s+/g, ' ');
  if (!sql) throw new Error('Редактор пуст — напиши SQL-запрос или собери его из блоков.');

  // Support INSERT INTO
  const insM = sql.match(/^INSERT\s+INTO\s+([a-zA-Z_]\w*)\s*\(([^)]+)\)\s*VALUES\s*\(([^)]+)\)$/i);
  if (insM) {
    const tName = insM[1].toLowerCase();
    if (!DB[tName]) throw new Error(`Таблица «${insM[1]}» не найдена.`);
    const cols = splitTopLevel(insM[2], ',').map(c => c.trim());
    const vals = splitTopLevel(insM[3], ',').map(v => { const p = parseLiteral(v); return p !== undefined ? p : v; });
    if (cols.length !== vals.length) throw new Error(`Количество столбцов (${cols.length}) не совпадает с количеством значений (${vals.length}).`);
    const targetRows = mutateLive ? DB[tName].rows : DB[tName].rows.map(r => Object.assign({}, r));
    const newRow = {};
    DB[tName].cols.forEach(c => { newRow[c.name] = null; });
    cols.forEach((c, i) => { newRow[c] = vals[i]; });
    targetRows.push(newRow);
    return { columns: DB[tName].cols.map(c => c.name), rows: targetRows, dml: `Добавлена 1 строка в ${tName}` };
  }

  // Support UPDATE ... SET ... [WHERE ...]
  const updM = sql.match(/^UPDATE\s+([a-zA-Z_]\w*)\s+SET\s+(.+?)(?:\s+WHERE\s+(.+))?$/i);
  if (updM) {
    const tName = updM[1].toLowerCase();
    if (!DB[tName]) throw new Error(`Таблица «${updM[1]}» не найдена.`);
    const assigns = splitTopLevel(updM[2], ',').map(a => {
      const am = a.match(/^([\w]+)\s*=\s*(.+)$/);
      if (!am) throw new Error(`Проверь присваивание SET: «${a}».`);
      const lit = parseLiteral(am[2]);
      return { col: am[1].trim(), val: lit !== undefined ? lit : am[2].trim() };
    });
    const whereC = updM[3];
    const targetRows = mutateLive ? DB[tName].rows : DB[tName].rows.map(r => Object.assign({}, r));
    let changed = 0;
    targetRows.forEach(r => {
      if (!whereC || evalCond(r, whereC)) {
        assigns.forEach(a => { r[a.col] = a.val; });
        changed++;
      }
    });
    return { columns: DB[tName].cols.map(c => c.name), rows: targetRows, dml: `Обновлено строк в ${tName}: ${changed}` };
  }

  // Support DELETE FROM ... [WHERE ...]
  const delM = sql.match(/^DELETE\s+FROM\s+([a-zA-Z_]\w*)(?:\s+WHERE\s+(.+))?$/i);
  if (delM) {
    const tName = delM[1].toLowerCase();
    if (!DB[tName]) throw new Error(`Таблица «${delM[1]}» не найдена.`);
    const whereC = delM[2];
    const kept = DB[tName].rows.filter(r => whereC ? !evalCond(r, whereC) : false).map(r => Object.assign({}, r));
    const removed = DB[tName].rows.length - kept.length;
    if (mutateLive) DB[tName].rows = kept;
    return { columns: DB[tName].cols.map(c => c.name), rows: kept, dml: `Удалено строк из ${tName}: ${removed}` };
  }

  if (!/^SELECT\s+/i.test(sql)) throw new Error('Запрос должен начинаться с SELECT, INSERT INTO, UPDATE или DELETE FROM.');

  const re = /^SELECT\s+(DISTINCT\s+)?(.+?)\s+FROM\s+([a-zA-Z_]\w*)(?:\s+(?:AS\s+)?(?!INNER\b|LEFT\b|JOIN\b|WHERE\b|GROUP\b|HAVING\b|ORDER\b|LIMIT\b)([a-zA-Z_]\w*))?((?:\s+(?:(?:INNER|LEFT)\s+)?JOIN\s+[a-zA-Z_]\w*(?:\s+(?:AS\s+)?(?!ON\b)[a-zA-Z_]\w*)?\s+ON\s+[\w.]+\s*=\s*[\w.]+)*)(?:\s+WHERE\s+(.+?))?(?:\s+GROUP\s+BY\s+([\w.,\s]+?))?(?:\s+HAVING\s+(.+?))?(?:\s+ORDER\s+BY\s+(.+?))?(?:\s+LIMIT\s+(\d+))?$/i;
  const m = sql.match(re);
  if (!m) throw new Error('Проверь порядок блоков SQL: SELECT … FROM … [JOIN … ON …] [WHERE …] [GROUP BY …] [HAVING …] [ORDER BY …] [LIMIT …].');

  const isDistinct = Boolean(m[1]);
  const selectRaw = m[2].trim();
  const baseTbl = m[3].toLowerCase();
  const baseAlias = (m[4] || baseTbl).toLowerCase();
  const joinsRaw = (m[5] || '').trim();
  const whereClause = m[6];
  const groupClause = m[7];
  const havingClause = m[8];
  const orderClause = m[9];
  const limitNum = m[10] ? Number(m[10]) : null;

  if (!DB[baseTbl]) throw new Error(`Таблица «${m[3]}» не найдена. Доступны: students, products, orders.`);
  let rows = DB[baseTbl].rows.map(r => {
    const obj = {};
    for (const [k, v] of Object.entries(r)) { obj[k] = v; obj[`${baseAlias}.${k}`] = v; obj[`${baseTbl}.${k}`] = v; }
    return obj;
  });

  const joinedTables = [];
  if (joinsRaw) {
    const jRe = /(?:(INNER|LEFT)\s+)?JOIN\s+([a-zA-Z_]\w*)(?:\s+(?:AS\s+)?(?!ON\b)([a-zA-Z_]\w*))?\s+ON\s+([\w.]+)\s*=\s*([\w.]+)/gi;
    let jm;
    while ((jm = jRe.exec(joinsRaw)) !== null) {
      const joinType = (jm[1] || 'INNER').toUpperCase();
      const joinTbl = jm[2].toLowerCase();
      const joinAlias = (jm[3] || joinTbl).toLowerCase();
      const onL = jm[4], onR = jm[5];
      if (!DB[joinTbl]) throw new Error(`Таблица для JOIN «${jm[2]}» не найдена.`);
      joinedTables.push(joinTbl);
      const joined = [];
      for (const r1 of rows) {
        let matched = false;
        for (const r2 of DB[joinTbl].rows) {
          const merged = Object.assign({}, r1);
          for (const [k, v] of Object.entries(r2)) {
            if (!(k in merged)) merged[k] = v;
            merged[`${joinAlias}.${k}`] = v;
            merged[`${joinTbl}.${k}`] = v;
          }
          if (getField(merged, onL) == getField(merged, onR)) { joined.push(merged); matched = true; }
        }
        if (!matched && joinType === 'LEFT') {
          const merged = Object.assign({}, r1);
          DB[joinTbl].cols.forEach(c => {
            if (!(c.name in merged)) merged[c.name] = null;
            merged[`${joinAlias}.${c.name}`] = null;
            merged[`${joinTbl}.${c.name}`] = null;
          });
          joined.push(merged);
        }
      }
      rows = joined;
    }
  }

  if (whereClause) rows = rows.filter(r => evalCond(r, whereClause));

  const rawCols = selectRaw === '*' ? null : splitTopLevel(selectRaw, ',');
  const hasAgg = rawCols && rawCols.some(c => /^(COUNT|SUM|AVG|MIN|MAX)\s*\(/i.test(c));
  let columns = [], outRows = [];

  if (groupClause || hasAgg) {
    const groupCols = groupClause ? splitTopLevel(groupClause, ',') : [];
    const groups = new Map();
    for (const r of rows) {
      const gKey = groupCols.length ? JSON.stringify(groupCols.map(gc => getField(r, gc))) : '__ALL__';
      if (!groups.has(gKey)) groups.set(gKey, []);
      groups.get(gKey).push(r);
    }
    if (!rows.length && !groupCols.length) groups.set('__ALL__', []);

    const specs = (rawCols || []).map(c => {
      const asM = c.match(/^(.+?)\s+AS\s+([a-zA-Z_]\w*)$/i);
      const expr = (asM ? asM[1] : c).trim();
      const label = (asM ? asM[2] : (expr.includes('.') && !/\(/.test(expr) ? expr.split('.').pop() : expr)).trim();
      const aggM = expr.match(/^(COUNT|SUM|AVG|MIN|MAX)\s*\(\s*(\*|[\w.]+)\s*\)$/i);
      return { expr, label, agg: aggM ? { fn: aggM[1].toUpperCase(), arg: aggM[2] } : null };
    });
    columns = specs.map(s => s.label);

    for (const gRows of groups.values()) {
      const out = {}, evalEnv = {};
      specs.forEach(s => {
        const val = s.agg ? evalAggOnRows(s.agg, gRows) : (gRows.length ? getField(gRows[0], s.expr) : null);
        out[s.label] = val;
        evalEnv[s.label] = val;
        evalEnv[s.expr] = val;
        if (s.expr.includes('.')) evalEnv[s.expr.split('.').pop()] = val;
      });
      if (havingClause) {
        // Allow HAVING COUNT(*) > 2 even if not aliased
        const hv = havingClause.replace(/(COUNT|SUM|AVG|MIN|MAX)\s*\(\s*(\*|[\w.]+)\s*\)/gi, (full, fn, arg) => {
          return String(evalAggOnRows({ fn: fn.toUpperCase(), arg }, gRows));
        });
        const cmpH = hv.match(/^(-?\d+(?:\.\d+)?)\s*(=|!=|<>|>=|<=|>|<)\s*(-?\d+(?:\.\d+)?)$/);
        if (cmpH) {
          const a = Number(cmpH[1]), op = cmpH[2], b = Number(cmpH[3]);
          const ok = op === '=' ? a === b : (op === '!=' || op === '<>') ? a !== b : op === '>' ? a > b : op === '<' ? a < b : op === '>=' ? a >= b : a <= b;
          if (!ok) continue;
        } else if (!evalCond(evalEnv, hv)) continue;
      }
      outRows.push({ out, env: evalEnv });
    }
    if (orderClause) {
      const orders = splitTopLevel(orderClause, ',').map(part => {
        const om = part.match(/^(.+?)(?:\s+(ASC|DESC))?$/i);
        return { col: om[1].trim(), desc: om[2] && om[2].toUpperCase() === 'DESC' };
      });
      outRows.sort((a, b) => {
        for (const ord of orders) {
          const va = getField(a.env, ord.col), vb = getField(b.env, ord.col);
          const cmp = (typeof va === 'number' && typeof vb === 'number') ? va - vb : String(va ?? '').localeCompare(String(vb ?? ''), 'ru');
          if (cmp !== 0) return ord.desc ? -cmp : cmp;
        }
        return 0;
      });
    }
    outRows = outRows.map(x => x.out);
  } else {
    if (!rawCols) {
      columns = DB[baseTbl].cols.map(c => c.name);
      joinedTables.forEach(jt => DB[jt].cols.forEach(c => { if (!columns.includes(c.name)) columns.push(c.name); }));
      outRows = rows.map(r => { const o = {}; columns.forEach(c => { o[c] = r[c]; }); return o; });
    } else {
      const specs = rawCols.map(c => {
        const asM = c.match(/^(.+?)\s+AS\s+([a-zA-Z_]\w*)$/i);
        const expr = (asM ? asM[1] : c).trim();
        const label = (asM ? asM[2] : (expr.includes('.') ? expr.split('.').pop() : expr)).trim();
        return { expr, label };
      });
      columns = specs.map(s => s.label);
      outRows = rows.map(r => { const o = {}; specs.forEach(s => { o[s.label] = /^CASE\s+/i.test(s.expr) ? evalCaseExpr(r, s.expr) : getField(r, s.expr); }); return o; });
    }
    if (isDistinct) {
      const seen = new Set();
      outRows = outRows.filter(r => {
        const sig = JSON.stringify(columns.map(c => r[c]));
        if (seen.has(sig)) return false;
        seen.add(sig); return true;
      });
    }
    if (orderClause) {
      const orders = splitTopLevel(orderClause, ',').map(part => {
        const om = part.match(/^(.+?)(?:\s+(ASC|DESC))?$/i);
        return { col: om[1].trim(), desc: om[2] && om[2].toUpperCase() === 'DESC' };
      });
      outRows.sort((a, b) => {
        for (const ord of orders) {
          const shortCol = ord.col.includes('.') ? ord.col.split('.').pop() : ord.col;
          const va = getField(a, shortCol), vb = getField(b, shortCol);
          const cmp = (typeof va === 'number' && typeof vb === 'number') ? va - vb : String(va ?? '').localeCompare(String(vb ?? ''), 'ru');
          if (cmp !== 0) return ord.desc ? -cmp : cmp;
        }
        return 0;
      });
    }
  }

  if (limitNum !== null) outRows = outRows.slice(0, limitNum);
  return { columns, rows: outRows };
}

function diagnoseDiff(actual, expected) {
  if (actual.columns.length !== expected.columns.length) {
    return { ok: false, msg: `Ожидалось столбцов: ${expected.columns.length} (${expected.columns.join(', ')}), а в твоём запросе: ${actual.columns.length} (${actual.columns.join(', ')}).` };
  }
  if (actual.rows.length !== expected.rows.length) {
    return { ok: false, msg: `Ожидалось строк: ${expected.rows.length}, а получилось: ${actual.rows.length}. Проверь условие WHERE / LIMIT / GROUP BY.` };
  }
  const norm = (res, r) => JSON.stringify(res.columns.map(c => r[c]));
  const aList = actual.rows.map(r => norm(actual, r));
  const eList = expected.rows.map(r => norm(expected, r));
  if (aList.every((v, i) => v === eList[i])) return { ok: true };
  const aSorted = aList.slice().sort(), eSorted = eList.slice().sort();
  if (aSorted.every((v, i) => v === eSorted[i])) {
    return { ok: false, msg: 'Набор строк верный, но отличается порядок сортировки. Проверь ORDER BY (ASC / DESC).' };
  }
  return { ok: false, msg: 'Данные в строках отличаются от ожидаемых. Открой вкладку «Ожидаемый результат» ниже для сравнения.' };
}

/* ---------------- Persistent State ---------------- */
const STORE_KEY = 'lms_sql_studio_v2';
let saved = { solved: [], xp: 0, theme: 'dark', history: [], customLessons: [], aiChat: [], bestExam: 0, introDone: false };
try { const raw = localStorage.getItem(STORE_KEY); if (raw) saved = Object.assign(saved, JSON.parse(raw)); } catch (_) {}
function persist() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(saved)); } catch (_) {}
  try {
    const u = window.auth && window.auth.currentUser;
    if (u && window.db) {
      window.db.collection('users').doc(u.uid).set({
        sqlProgress: {
          solved: saved.solved || [],
          xp: saved.xp || 0,
          bestExam: saved.bestExam || 0,
          customLessons: (saved.customLessons || []).slice(-30),
          updatedAt: Date.now()
        }
      }, { merge: true }).catch(() => {});
    }
  } catch (_) {}
}
function loadCloudProgress() {
  try {
    const u = window.auth && window.auth.currentUser;
    if (!u || !window.db) return;
    window.db.collection('users').doc(u.uid).get().then(doc => {
      const sp = doc.exists && doc.data() && doc.data().sqlProgress;
      if (!sp) return;
      const mergedSolved = Array.from(new Set([...(saved.solved || []), ...(sp.solved || [])]));
      const mergedXp = Math.max(saved.xp || 0, sp.xp || 0);
      const mergedExam = Math.max(saved.bestExam || 0, sp.bestExam || 0);
      if (mergedSolved.length !== (saved.solved || []).length || mergedXp !== saved.xp || mergedExam !== (saved.bestExam || 0)) {
        saved.solved = mergedSolved;
        saved.xp = mergedXp;
        saved.bestExam = mergedExam;
        if (Array.isArray(sp.customLessons) && sp.customLessons.length > (saved.customLessons || []).length) {
          saved.customLessons = sp.customLessons;
        }
        try { localStorage.setItem(STORE_KEY, JSON.stringify(saved)); } catch (_) {}
        render();
      }
    }).catch(() => {});
  } catch (_) {}
}

let view = 'course';     // 'course' | 'lesson' | 'schema' | 'cheat' | 'sandbox'
let curLessonId = 1;
let inputMode = 'code';  // 'code' | 'blocks'
let resultTab = 'mine';  // 'mine' | 'expected'
let pickedBlocks = [];
let peekedSolution = false;
let currentSql = '';
let lastResult = null;
let lastVerdict = null;
let sandboxSql = SANDBOX_PRESETS[0].sql;
let sandboxRes = null;
let sandboxErr = '';
let sbRefTable = 'students';

const appEl = rootEl.querySelector('#sqlLabApp');

function applyTheme() {}

function allLessons() {
  return [...LESSONS, ...(Array.isArray(saved.customLessons) ? saved.customLessons : [])];
}
function nextCustomId() {
  const all = allLessons();
  return all.reduce((m, l) => Math.max(m, Number(l.id) || 0), LESSONS.length) + 1;
}
function updateTopStats() {
  const total = allLessons().length;
  rootEl.querySelector('#sqlDonePill').textContent = `${saved.solved.length} / ${total} · ∞`;
  rootEl.querySelector('#sqlXpPill').textContent = `${saved.xp} XP`;
}

function showXpBurst(txt) {
  const el = document.createElement('div');
  el.className = 'xp-burst';
  el.textContent = txt;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 980);
}


/* ---------------- v3 Audio, Particle FX, Syntax Highlight & Pipeline ---------------- */
function launchCelebration() {
  try {
    if (typeof window.confetti === 'function') {
      window.confetti({ particleCount: 55, spread: 72, origin: { y: 0.35 }, colors: ['#0ea5e9', '#34d399', '#38bdf8', '#fbbf24'] });
      setTimeout(() => window.confetti({ particleCount: 35, spread: 95, origin: { y: 0.32 }, colors: ['#38bdf8', '#10b981', '#38bdf8'] }), 180);
    }
  } catch (_) {}
}

function copySqlText(text) {
  const done = () => { showXpBurst('SQL скопирован в буфер'); };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  } else fallbackCopy(text, done);
}
function fallbackCopy(text, cb) {
  try {
    const t = document.createElement('textarea');
    t.value = text; t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select(); document.execCommand('copy');
    document.body.removeChild(t); cb();
  } catch (_) {}
}

function highlightSQL(sql) {
  let out = esc(sql);
  // Strings
  out = out.replace(/(&#39;[^']*&#39;|'[^']*')/g, '<span class="hl-str">$1</span>');
  // Numbers
  out = out.replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="hl-num">$1</span>');
  // Functions
  out = out.replace(/\b(COUNT|SUM|AVG|MIN|MAX)\b(?=\s*\()/gi, '<span class="hl-fn">$1</span>');
  // Tables
  out = out.replace(/\b(students|products|orders)\b/gi, '<span class="hl-tbl">$1</span>');
  // Keywords
  out = out.replace(/\b(SELECT|DISTINCT|FROM|WHERE|AND|OR|NOT|ORDER|BY|GROUP|HAVING|INNER|LEFT|JOIN|ON|AS|LIMIT|DESC|ASC|LIKE|IN|IS|NULL|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CASE|WHEN|THEN|ELSE|END)\b/gi, '<span class="hl-kw">$1</span>');
  return out + '\n';
}

function renderPipelineHtml(sql) {
  const s = (sql || '').toUpperCase();
  const steps = [
    ['FROM', /\bFROM\b/.test(s)],
    ['JOIN', /\bJOIN\b/.test(s)],
    ['WHERE', /\bWHERE\b/.test(s)],
    ['GROUP BY', /\bGROUP\s+BY\b/.test(s)],
    ['HAVING', /\bHAVING\b/.test(s)],
    ['SELECT', /\bSELECT\b/.test(s)],
    ['ORDER BY', /\bORDER\s+BY\b/.test(s)],
    ['LIMIT', /\bLIMIT\b/.test(s)]
  ];
  return '<div class="sql-pipeline" title="Порядок выполнения SQL-запроса">' +
    steps.map(([name, on], idx) => {
      const nextOn = idx < steps.length - 1 && on && steps.slice(idx + 1).some(x => x[1]);
      return `<span class="pipe-step${on ? ' active' : ''}"><i class="p-dot"></i>${name}</span>` +
        (idx < steps.length - 1 ? `<span class="pipe-line${nextOn ? ' active' : ''}"></span>` : '');
    }).join('') +
  '</div>';
}

function bindEditorSyntax(taId, hlId, gutId, pipeHostId) {
  const ta = document.getElementById(taId);
  const hl = document.getElementById(hlId);
  const gut = document.getElementById(gutId);
  if (!ta || !hl || !gut) return;
  const sync = () => {
    hl.innerHTML = highlightSQL(ta.value);
    const lines = Math.max(4, ta.value.split('\n').length);
    gut.innerHTML = Array.from({ length: lines }, (_, i) => i + 1).join('<br>');
    hl.scrollTop = ta.scrollTop;
    hl.scrollLeft = ta.scrollLeft;
    if (pipeHostId) {
      const ph = document.getElementById(pipeHostId);
      if (ph) ph.innerHTML = renderPipelineHtml(ta.value);
    }
  };
  ta.addEventListener('input', sync);
  ta.addEventListener('scroll', () => { hl.scrollTop = ta.scrollTop; hl.scrollLeft = ta.scrollLeft; });
  sync();
}

function bindSpotlights() {
  document.querySelectorAll('.kpi-card,.mod-card,.cheat-card').forEach((el, idx) => {
    el.style.setProperty('--i', idx);
    el.onmousemove = e => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    };
  });
}



function renderNav() {
  const items = [
    ['course', 'map', 'Курс'],
    ['exam', 'timer', 'Экзамен'],
    ['ai', 'sparkle', 'ИИ-учитель'],
    ['schema', 'table', 'Схема БД'],
    ['cheat', 'book', 'Шпаргалка'],
    ['sandbox', 'code', 'Песочница']
  ];
  const nav = rootEl.querySelector('#sqlLabNav');
  nav.innerHTML = '';
  items.forEach(([id, icon, lbl]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'nav-tab' + ((view === id || ((view === 'lesson' || view === 'intro') && id === 'course')) ? ' active' : '');
    b.innerHTML = `${ic(icon, 15)}<span>${lbl}</span>`;
    b.onclick = () => { if (id !== 'exam') stopExamTimer(); view = id; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    nav.appendChild(b);
  });
}


let activeBlocks = [];

function buildShuffledBlocks(l) {
  const base = Array.isArray(l.blocks) && l.blocks.length ? [...l.blocks] : tokenizeForBlocks(l.solution);
  const solUpper = (l.solution || '').toUpperCase();
  const baseNorm = new Set(base.map(x => String(x).trim().toUpperCase()));

  // Count how many existing blocks are already distractors (not present in solution)
  let distractorCount = base.filter(tok => {
    const clean = String(tok).replace(/,$/, '').trim().toUpperCase();
    return clean && !solUpper.includes(clean);
  }).length;

  // Smart SQL distractor pool tailored to the lesson's table & clauses
  const otherTables = Object.keys(DB).filter(t => t !== l.table);
  const extraCols = (DB[l.table]?.cols || []).map(c => c.name);
  const decoyPool = [
    ...otherTables,
    ...extraCols,
    'DISTINCT', 'HAVING', 'ORDER BY', 'GROUP BY', 'DESC', 'ASC', 'LIMIT 5', 'WHERE', 'COUNT(*)', 'OR'
  ];
  for (const d of decoyPool) {
    if (distractorCount >= 2) break;
    const u = d.toUpperCase();
    if (!baseNorm.has(u) && !solUpper.includes(u)) {
      base.push(d);
      baseNorm.add(u);
      distractorCount++;
    }
  }

  // Fisher-Yates shuffle, guaranteed NOT equal to original sequential order and NOT starting with SELECT in slot 0
  const arr = [...base];
  for (let attempt = 0; attempt < 12; attempt++) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    const sameOrder = arr.every((v, idx) => v === base[idx]);
    const startsSelect = String(arr[0]).trim().toUpperCase() === 'SELECT';
    if (!sameOrder && !startsSelect) break;
  }
  return arr;
}

function openLesson(id) {
  curLessonId = id;
  view = 'lesson';
  pickedBlocks = [];
  peekedSolution = false;
  lastResult = null;
  lastVerdict = null;
  resultTab = 'mine';
  const l = allLessons().find(x => x.id === id) || LESSONS[0];
  activeBlocks = buildShuffledBlocks(l);
  currentSql = /^INSERT/i.test(l.solution) ? `INSERT INTO ${l.table} () VALUES ();` : /^UPDATE/i.test(l.solution) ? `UPDATE ${l.table} SET  WHERE ;` : /^DELETE/i.test(l.solution) ? `DELETE FROM ${l.table} WHERE ;` : `SELECT  FROM ${l.table};`;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function tableHtml(res) {
  if (!res || !res.rows.length) return '<div class="empty-box">Подходящих строк не найдено (0 строк).</div>';
  return '<table class="sql-table"><thead><tr>' +
    res.columns.map(c => `<th>${esc(c)}</th>`).join('') +
    '</tr></thead><tbody>' +
    res.rows.map((r, ri) => `<tr style="--r:${ri}">` + res.columns.map(c => `<td>${esc(r[c] ?? 'NULL')}</td>`).join('') + '</tr>').join('') +
    '</tbody></table>';
}

function tableDiffHtml(actual, expected) {
  if (!actual || !actual.rows.length) return '<div class="empty-box">Подходящих строк не найдено (0 строк).</div>';
  if (!expected) return tableHtml(actual);
  const legend = '<div class="diff-legend"><span><i class="diff-dot ok"></i>Совпадает с эталоном</span><span><i class="diff-dot bad"></i>Расхождение (наведи на ячейку)</span></div>';
  const ths = actual.columns.map((c, ci) => {
    const expCol = expected.columns[ci];
    const bad = expCol !== undefined && expCol.toLowerCase() !== c.toLowerCase();
    return `<th class="${bad ? 'col-bad' : ''}" title="${bad ? 'Ожидался столбец: ' + esc(expCol) : ''}">${esc(c)}</th>`;
  }).join('');
  const trs = actual.rows.map((r, ri) => {
    const expRow = expected.rows[ri];
    const tds = actual.columns.map((c, ci) => {
      const val = r[c] ?? 'NULL';
      if (!expRow) return `<td class="cell-diff" title="Лишняя строка">${esc(val)}</td>`;
      const expKey = expected.columns[ci];
      const expVal = expKey !== undefined ? (expRow[expKey] ?? 'NULL') : undefined;
      const same = expVal !== undefined && String(val) === String(expVal);
      return `<td class="${same ? 'cell-ok' : 'cell-diff'}" title="${same ? 'Совпадает' : 'Ожидалось: ' + esc(expVal ?? '—')}">${esc(val)}</td>`;
    }).join('');
    return `<tr style="--r:${ri}">${tds}</tr>`;
  }).join('');
  return legend + `<table class="sql-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`;
}


function cardBgArt(variant) {
  if (variant === 'waves') {
    return `<div class="card-bg-art" aria-hidden="true"><svg viewBox="0 0 1000 260" preserveAspectRatio="none">
      <defs>
        <linearGradient id="swFill1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#0ea5e9" stop-opacity="0"/>
          <stop offset="35%" stop-color="#0ea5e9" stop-opacity=".14"/>
          <stop offset="70%" stop-color="#38bdf8" stop-opacity=".12"/>
          <stop offset="100%" stop-color="#10b981" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="swStroke1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#0ea5e9" stop-opacity="0"/>
          <stop offset="30%" stop-color="#38bdf8" stop-opacity=".42"/>
          <stop offset="68%" stop-color="#38bdf8" stop-opacity=".34"/>
          <stop offset="100%" stop-color="#34d399" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="swStroke2" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#10b981" stop-opacity="0"/>
          <stop offset="45%" stop-color="#34d399" stop-opacity=".30"/>
          <stop offset="80%" stop-color="#0ea5e9" stop-opacity=".28"/>
          <stop offset="100%" stop-color="#0ea5e9" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <g class="silk-a">
        <path d="M-40 185 C 180 95, 360 235, 580 140 C 760 62, 880 180, 1040 120 L 1040 260 L -40 260 Z" fill="url(#swFill1)"/>
        <path d="M-40 185 C 180 95, 360 235, 580 140 C 760 62, 880 180, 1040 120" fill="none" stroke="url(#swStroke1)" stroke-width="1.8"/>
        <path d="M-40 202 C 190 115, 370 248, 590 156 C 770 80, 890 196, 1040 138" fill="none" stroke="url(#swStroke1)" stroke-width="1.1"/>
      </g>
      <g class="silk-b">
        <path d="M-40 135 C 210 215, 420 55, 650 150 C 810 215, 920 105, 1040 145" fill="none" stroke="url(#swStroke2)" stroke-width="1.5"/>
        <path d="M-40 152 C 220 228, 430 72, 660 166 C 820 230, 930 122, 1040 162" fill="none" stroke="url(#swStroke2)" stroke-width=".95"/>
      </g>
    </svg></div>`;
  }
  if (variant === 'orbits') {
    return `<div class="card-bg-art" aria-hidden="true"><svg viewBox="0 0 560 360" preserveAspectRatio="xMaxYMin slice">
      <defs>
        <radialGradient id="orbGlow" cx="88%" cy="18%" r="55%">
          <stop offset="0%" stop-color="#0ea5e9" stop-opacity=".22"/>
          <stop offset="55%" stop-color="#38bdf8" stop-opacity=".07"/>
          <stop offset="100%" stop-color="#0ea5e9" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="orbRing" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity=".36"/>
          <stop offset="55%" stop-color="#38bdf8" stop-opacity=".18"/>
          <stop offset="100%" stop-color="#10b981" stop-opacity=".05"/>
        </linearGradient>
      </defs>
      <rect width="560" height="360" fill="url(#orbGlow)"/>
      <g class="halo-g">
        <circle cx="490" cy="68" r="76" fill="none" stroke="url(#orbRing)" stroke-width="1.3"/>
        <circle cx="490" cy="68" r="126" fill="none" stroke="url(#orbRing)" stroke-width="1.1"/>
        <circle cx="490" cy="68" r="182" fill="none" stroke="url(#orbRing)" stroke-width=".95"/>
        <circle cx="490" cy="68" r="244" fill="none" stroke="rgba(14,165,233,.11)" stroke-width=".85"/>
      </g>
    </svg></div>`;
  }
  if (variant === 'streams') {
    return `<div class="card-bg-art" aria-hidden="true"><svg viewBox="0 0 560 360" preserveAspectRatio="none">
      <defs>
        <linearGradient id="br1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0"/>
          <stop offset="35%" stop-color="#38bdf8" stop-opacity=".34"/>
          <stop offset="72%" stop-color="#10b981" stop-opacity=".30"/>
          <stop offset="100%" stop-color="#10b981" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="brFill" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity=".10"/>
          <stop offset="100%" stop-color="#10b981" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <g class="silk-a">
        <path d="M-30 95 C 120 25, 240 180, 410 95 C 485 58, 530 110, 590 85 L 590 145 C 510 175, 455 120, 390 150 C 225 225, 110 85, -30 145 Z" fill="url(#brFill)"/>
        <path d="M-30 95 C 120 25, 240 180, 410 95 C 485 58, 530 110, 590 85" fill="none" stroke="url(#br1)" stroke-width="1.6"/>
        <path d="M-30 115 C 120 45, 240 200, 410 115 C 485 78, 530 130, 590 105" fill="none" stroke="url(#br1)" stroke-width="1.15"/>
        <path d="M-30 135 C 120 65, 240 220, 410 135 C 485 98, 530 150, 590 125" fill="none" stroke="url(#br1)" stroke-width=".85"/>
      </g>
      <g class="silk-b">
        <path d="M-30 280 C 160 210, 310 330, 590 245" fill="none" stroke="url(#br1)" stroke-width="1.3"/>
        <path d="M-30 298 C 160 228, 310 348, 590 263" fill="none" stroke="url(#br1)" stroke-width=".9"/>
      </g>
    </svg></div>`;
  }
  if (variant === 'diagonals') {
    return `<div class="card-bg-art" aria-hidden="true"><svg viewBox="0 0 560 360" preserveAspectRatio="none">
      <defs>
        <linearGradient id="dgCurtain" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0ea5e9" stop-opacity="0"/>
          <stop offset="48%" stop-color="#0ea5e9" stop-opacity=".14"/>
          <stop offset="56%" stop-color="#38bdf8" stop-opacity=".10"/>
          <stop offset="100%" stop-color="#10b981" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="dgLine" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#0ea5e9" stop-opacity="0"/>
          <stop offset="50%" stop-color="#38bdf8" stop-opacity=".34"/>
          <stop offset="100%" stop-color="#34d399" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <g class="curtain-g">
        <polygon points="90,360 280,0 410,0 220,360" fill="url(#dgCurtain)"/>
        <polygon points="270,360 460,0 540,0 350,360" fill="url(#dgCurtain)"/>
        <path d="M 90 360 Q 195 180, 280 0" fill="none" stroke="url(#dgLine)" stroke-width="1.4"/>
        <path d="M 220 360 Q 325 180, 410 0" fill="none" stroke="url(#dgLine)" stroke-width="1.1"/>
        <path d="M 340 360 Q 445 180, 530 0" fill="none" stroke="url(#dgLine)" stroke-width="1.2"/>
      </g>
    </svg></div>`;
  }
  if (variant === 'circuit') {
    return `<div class="card-bg-art" aria-hidden="true"><svg viewBox="0 0 560 360" preserveAspectRatio="xMaxYMid slice">
      <defs>
        <linearGradient id="tpStroke" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#10b981" stop-opacity=".36"/>
          <stop offset="55%" stop-color="#38bdf8" stop-opacity=".22"/>
          <stop offset="100%" stop-color="#0ea5e9" stop-opacity=".26"/>
        </linearGradient>
      </defs>
      <g class="topo-g">
        <path d="M 455 30 C 520 55, 545 135, 510 215 C 475 295, 390 330, 320 285 C 250 240, 255 135, 315 72 C 365 20, 415 15, 455 30 Z" fill="none" stroke="url(#tpStroke)" stroke-width="1.3"/>
        <path d="M 442 62 C 492 82, 512 142, 486 202 C 458 265, 392 292, 340 256 C 288 220, 292 140, 338 92 C 378 50, 412 50, 442 62 Z" fill="none" stroke="url(#tpStroke)" stroke-width="1.1"/>
        <path d="M 430 98 C 464 112, 478 152, 460 192 C 440 232, 398 250, 362 226 C 328 202, 330 148, 360 116 C 386 88, 410 90, 430 98 Z" fill="none" stroke="url(#tpStroke)" stroke-width=".95"/>
      </g>
    </svg></div>`;
  }
  // 'aurora' — multi-layer smooth continuous silk aurora ribbons
  return `<div class="card-bg-art" aria-hidden="true"><svg viewBox="0 0 1000 260" preserveAspectRatio="none">
    <defs>
      <linearGradient id="aurFill" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#0ea5e9" stop-opacity="0"/>
        <stop offset="30%" stop-color="#0ea5e9" stop-opacity=".15"/>
        <stop offset="65%" stop-color="#38bdf8" stop-opacity=".13"/>
        <stop offset="100%" stop-color="#10b981" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="aurLine" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#0ea5e9" stop-opacity="0"/>
        <stop offset="32%" stop-color="#60a5fa" stop-opacity=".42"/>
        <stop offset="68%" stop-color="#38bdf8" stop-opacity=".35"/>
        <stop offset="100%" stop-color="#34d399" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <g class="silk-a">
      <path d="M-40 205 C 180 90, 360 235, 580 120 C 760 28, 880 165, 1040 85 L 1040 260 L -40 260 Z" fill="url(#aurFill)"/>
      <path d="M-40 205 C 180 90, 360 235, 580 120 C 760 28, 880 165, 1040 85" fill="none" stroke="url(#aurLine)" stroke-width="1.8"/>
      <path d="M-40 185 C 180 70, 360 215, 580 100 C 760 10, 880 145, 1040 65" fill="none" stroke="url(#aurLine)" stroke-width="1.2"/>
      <path d="M-40 165 C 180 50, 360 195, 580 80 C 760 -8, 880 125, 1040 45" fill="none" stroke="url(#aurLine)" stroke-width=".9"/>
    </g>
  </svg></div>`;
}

/* ---------------- VIEW 1: COURSE MAP ---------------- */
let courseFilter = 'all';

function renderCourse() {
  const allL = allLessons();
  const aiCount = (saved.customLessons || []).length;
  const pct = Math.round((saved.solved.length / Math.max(1, allL.length)) * 100);
  const nextUnsolved = allL.find(l => !saved.solved.includes(l.id)) || allL[0];
  const counts = {
    all: allL.length,
    easy: allL.filter(l => l.cls === 'easy').length,
    mid: allL.filter(l => l.cls === 'mid').length,
    hard: allL.filter(l => l.cls === 'hard').length,
    todo: allL.filter(l => !saved.solved.includes(l.id)).length
  };

  appEl.innerHTML = `
    <section class="sql-hero">${cardBgArt("waves")}
      <div class="sql-hero-left">
        <div class="sql-hero-kicker"><i></i><span>SQL LAB · ИНТЕРАКТИВНЫЙ КУРС С ИИ</span></div>
        <h2 class="sql-hero-title">Управляй данными<span>на языке SQL.</span></h2>
        <p class="sql-hero-sub">Реальные связанные таблицы, визуальный пайплайн, экзамены на время и бесконечные задачи от ИИ-учителя.</p>
        <div class="hero-actions" style="margin-top:4px;">
          <button type="button" class="btn primary" id="startNextBtn">${ic('play', 14)}<span>${saved.solved.length ? `Продолжить: Урок ${nextUnsolved.id}` : 'Начать с Урока 1'}</span></button>
          <button type="button" class="btn good" id="openIntroHeroBtn">${ic('bulb', 15)}<span>С нуля: азы БД</span></button>
          <button type="button" class="btn soft" id="openAiTeacherBtn">${ic('sparkle', 15)}<span>Урок с ИИ</span></button>
          <button type="button" class="btn" id="openExamQuickBtn">${ic('timer', 15)}<span>Спринт-экзамен</span></button>
        </div>
      </div>

      <div class="graph-stage" aria-hidden="true">
        <svg viewBox="0 0 460 220">
          <defs>
            <linearGradient id="gsGrad" gradientUnits="userSpaceOnUse" x1="136" y1="110" x2="376" y2="110">
              <stop offset="0%" stop-color="#38bdf8"/>
              <stop offset="55%" stop-color="#3b82f6"/>
              <stop offset="100%" stop-color="#818cf8"/>
            </linearGradient>
          </defs>
          <!-- Smooth continuous data-flow curves connecting 3 tables into the central SQL Query Core -->
          <path class="gs-line" d="M 136 52 C 185 52, 180 110, 224 110"/>
          <path class="gs-line" d="M 136 168 C 185 168, 180 110, 224 110"/>
          <path class="gs-line" d="M 332 110 C 354 110, 358 110, 376 110"/>
          <!-- Flowing luminous data packets -->
          <circle r="3.6" fill="#38bdf8" class="gs-pulse">
            <animateMotion dur="2.3s" repeatCount="indefinite" path="M 136 52 C 185 52, 180 110, 224 110"/>
          </circle>
          <circle r="3.6" fill="#818cf8" class="gs-pulse">
            <animateMotion dur="2.7s" repeatCount="indefinite" path="M 136 168 C 185 168, 180 110, 224 110"/>
          </circle>
          <circle r="3.8" fill="#34d399" class="gs-pulse">
            <animateMotion dur="1.7s" repeatCount="indefinite" path="M 332 110 C 354 110, 358 110, 376 110"/>
          </circle>
          <!-- Left Node 1: students -->
          <g class="gs-node-a" transform="translate(18, 22)">
            <rect class="gs-node" width="118" height="60" rx="13"/>
            <circle cx="16" cy="22" r="4" fill="#38bdf8"/>
            <text class="gs-title" x="28" y="26">students</text>
            <text class="gs-sub" x="16" y="46">PK id · score · city</text>
          </g>
          <!-- Left Node 2: products -->
          <g class="gs-node-b" transform="translate(18, 138)">
            <rect class="gs-node" width="118" height="60" rx="13"/>
            <circle cx="16" cy="22" r="4" fill="#818cf8"/>
            <text class="gs-title" x="28" y="26">products</text>
            <text class="gs-sub" x="16" y="46">PK id · price · stock</text>
          </g>
          <!-- Center Core: JOIN & Query Engine -->
          <ellipse class="gs-core-halo" cx="278" cy="110" rx="68" ry="48" fill="rgba(14,165,233,.13)"/>
          <g transform="translate(224, 72)">
            <rect class="gs-node-core" width="108" height="76" rx="16"/>
            <text class="gs-title" x="54" y="33" text-anchor="middle" fill="#38bdf8">JOIN · SQL</text>
            <text class="gs-sub" x="54" y="51" text-anchor="middle">orders + GROUP</text>
            <text class="gs-sub" x="54" y="65" text-anchor="middle" fill="#34d399">WHERE · ORDER</text>
          </g>
          <!-- Right Output Pill -->
          <g class="gs-node-out" transform="translate(376, 78)">
            <rect class="gs-node" width="68" height="64" rx="14" stroke="#34d399"/>
            <text class="gs-title" x="34" y="30" text-anchor="middle" fill="#34d399">100%</text>
            <text class="gs-sub" x="34" y="48" text-anchor="middle">ОТЧЁТ</text>
          </g>
        </svg>
        <div class="graph-ticker"><span class="graph-ticker-txt" id="heroSqlTicker">SELECT students.name, orders.total FROM orders JOIN students ...</span><span class="graph-ticker-live"><i></i>LIVE</span></div>
      </div>
    </section>

    ${!saved.introDone ? `
    <section class="intro-banner">
      <div class="intro-banner-left">
        <div class="intro-ic">${ic('bulb', 22)}</div>
        <div>
          <strong style="font-size:15px;display:block;">Впервые видишь базы данных и SQL? Начни с вводного гида!</strong>
          <span class="card-sub">За 3 минуты простыми словами разберём: что такое база данных, таблицы, строки, столбцы, ключи PK/FK и как написать свой первый SQL-запрос.</span>
        </div>
      </div>
      <button type="button" class="btn primary sm" id="openIntroBannerBtn">${ic('play', 13)}<span>Пройти «С нуля» (+10 XP)</span></button>
    </section>` : ''}

    <section class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-ic violet">${ic('book', 20)}</div>
        <div class="kpi-meta">
          <span class="kpi-label">Пройдено уроков</span>
          <strong class="kpi-val">${saved.solved.length} / ${allL.length}</strong>
        </div>
      </div>
      <div class="kpi-card">
        <div class="kpi-ic emerald">${ic('check', 20)}</div>
        <div class="kpi-meta">
          <span class="kpi-label">Прогресс курса</span>
          <strong class="kpi-val">${pct}%</strong>
        </div>
      </div>
      <div class="kpi-card">
        <div class="kpi-ic amber">${ic('sparkle', 20)}</div>
        <div class="kpi-meta">
          <span class="kpi-label">Набрано опыта</span>
          <strong class="kpi-val">${saved.xp} XP</strong>
        </div>
      </div>
      <div class="kpi-card">
        <div class="kpi-ic indigo">${ic('timer', 20)}</div>
        <div class="kpi-meta">
          <span class="kpi-label">Лучший экзамен</span>
          <strong class="kpi-val">${saved.bestExam || 0}%</strong>
        </div>
      </div>
    </section>

    <section class="course-toolbar">
      <div class="rank-track" style="flex:1;min-width:280px;padding:8px 12px;">
        <div class="rank-info" style="min-width:138px;">
          <div class="rank-badge-ic">${ic('award', 16)}</div>
          <div>
            <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--muted);">Ранг SQL</div>
            <div style="font-size:13px;font-weight:800;">${saved.solved.length >= 20 ? 'Архитектор БД' : saved.solved.length >= 12 ? 'Аналитик' : saved.solved.length >= 5 ? 'Практик' : 'Новичок'}</div>
          </div>
        </div>
        <div class="rank-steps">
          <div class="rank-line-bg"></div>
          <div class="rank-line-fill" style="width:${Math.min(76, Math.round((saved.solved.length / 20) * 76))}%"></div>
          <div class="rank-node reached"><div class="rank-dot">1</div><span>Новичок</span></div>
          <div class="rank-node ${saved.solved.length >= 5 ? 'reached' : ''}"><div class="rank-dot">5</div><span>Практик</span></div>
          <div class="rank-node ${saved.solved.length >= 12 ? 'reached' : ''}"><div class="rank-dot">12</div><span>Аналитик</span></div>
          <div class="rank-node ${saved.solved.length >= 20 ? 'reached' : ''}"><div class="rank-dot">20</div><span>Архитектор</span></div>
        </div>
      </div>

      <div class="filter-row" id="courseFilters">
        <button type="button" class="filter-pill ${courseFilter === 'all' ? 'active' : ''}" data-f="all">Все (${counts.all})</button>
        <button type="button" class="filter-pill ${courseFilter === 'easy' ? 'active' : ''}" data-f="easy">База (${counts.easy})</button>
        <button type="button" class="filter-pill ${courseFilter === 'mid' ? 'active' : ''}" data-f="mid">Средний (${counts.mid})</button>
        <button type="button" class="filter-pill ${courseFilter === 'hard' ? 'active' : ''}" data-f="hard">Профи (${counts.hard})</button>
        <button type="button" class="filter-pill ${courseFilter === 'todo' ? 'active' : ''}" data-f="todo">Осталось (${counts.todo})</button>
        ${saved.solved.length ? `<button type="button" class="btn sm" id="openResetBtn">${ic('refresh', 13)}<span>Сброс</span></button>` : ''}
      </div>
    </section>

    <section class="modules-grid" id="modulesGrid"></section>
  `;

  document.getElementById('startNextBtn').onclick = () => openLesson(nextUnsolved.id);
  const ihBtn = document.getElementById('openIntroHeroBtn');
  if (ihBtn) ihBtn.onclick = () => { view = 'intro'; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const ibBtn = document.getElementById('openIntroBannerBtn');
  if (ibBtn) ibBtn.onclick = () => { view = 'intro'; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  document.getElementById('openAiTeacherBtn').onclick = () => { view = 'ai'; render(); };
  document.getElementById('openExamQuickBtn').onclick = () => { view = 'exam'; render(); };
  document.querySelectorAll('#courseFilters .filter-pill').forEach(btn => {
    btn.onclick = () => { courseFilter = btn.dataset.f; renderCourse(); };
  });
  const rBtn = document.getElementById('openResetBtn');
  if (rBtn) rBtn.onclick = () => rootEl.querySelector('#sqlResetModal').classList.add('open');

  const grid = document.getElementById('modulesGrid');
  MODULES.forEach(mod => {
    const allModLessons = LESSONS.filter(l => l.mod === mod.id);
    const modLessons = allModLessons.filter(l => {
      if (courseFilter === 'all') return true;
      if (courseFilter === 'todo') return !saved.solved.includes(l.id);
      return l.cls === courseFilter;
    });
    if (!modLessons.length) return;
    const doneInMod = allModLessons.filter(l => saved.solved.includes(l.id)).length;
    const card = document.createElement('article');
    card.className = 'mod-card';
    const modArt = ['orbits', 'streams', 'diagonals', 'circuit'][(mod.id - 1) % 4];
    card.innerHTML = `
      ${cardBgArt(modArt)}
      <div class="mod-head">
        <div><h3>${esc(mod.title)}</h3><small>${esc(mod.desc)}</small></div>
        <span class="badge ${doneInMod === allModLessons.length ? 'easy' : 'cyan'}">${doneInMod} / ${allModLessons.length}</span>
      </div>
      <div class="mod-bar"><i style="width:${Math.round((doneInMod / allModLessons.length) * 100)}%"></i></div>
      <div class="lesson-grid"></div>
    `;
    const list = card.querySelector('.lesson-grid');
    modLessons.forEach(l => {
      const ok = saved.solved.includes(l.id);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'lesson-btn' + (ok ? ' solved' : '');
      b.innerHTML = `
        <span class="lesson-num">${ok ? ic('check', 14) : l.id}</span>
        <span class="l-info">
          <strong>${esc(l.title)}</strong>
          <small>Таблица: ${esc(l.table)} · +${l.xp} XP</small>
        </span>
        <span class="badge ${l.cls}">${esc(l.level)}</span>`;
      b.onclick = () => openLesson(l.id);
      list.appendChild(b);
    });
    grid.appendChild(card);
  });

  // Infinite AI Module Card
  const customList = (saved.customLessons || []).filter(l => {
    if (courseFilter === 'all') return true;
    if (courseFilter === 'todo') return !saved.solved.includes(l.id);
    return l.cls === courseFilter;
  });
  const aiCard = document.createElement('article');
  aiCard.className = 'mod-card';
  const doneAi = (saved.customLessons || []).filter(l => saved.solved.includes(l.id)).length;
  const totalAi = (saved.customLessons || []).length;
  aiCard.innerHTML = `
    ${cardBgArt("aurora")}
    <div class="mod-head">
      <div>
        <h3>Модуль 6. ИИ-учитель (∞)</h3>
        <small>Бесконечная генерация персональных SQL-задач под твой уровень с живой автопроверкой.</small>
      </div>
      <span class="badge hard">${doneAi} / ${totalAi || '∞'}</span>
    </div>
    <div class="mod-bar"><i style="width:${totalAi ? Math.round((doneAi / totalAi) * 100) : 18}%"></i></div>
    <div class="lesson-grid ${customList.length ? '' : 'no-line'}" id="aiCourseList"></div>
  `;
  grid.appendChild(aiCard);
  if (grid.children.length % 2 === 1 && grid.lastElementChild) {
    grid.lastElementChild.classList.add('ai-mod-span');
  }
  const aiList = document.getElementById('aiCourseList');
  if (customList.length) {
    customList.forEach(l => {
      const ok = saved.solved.includes(l.id);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'lesson-btn' + (ok ? ' solved' : '');
      b.innerHTML = `
        <span class="lesson-num">${ok ? ic('check', 14) : l.id}</span>
        <span class="l-info">
          <strong>${esc(l.title)}</strong>
          <small>ИИ-урок · Таблица: ${esc(l.table)} · +${l.xp} XP</small>
        </span>
        <span class="badge ${l.cls}">${esc(l.level)}</span>`;
      b.onclick = () => openLesson(l.id);
      aiList.appendChild(b);
    });
    const moreBtn = document.createElement('button');
    moreBtn.type = 'button';
    moreBtn.className = 'btn primary sm';
    moreBtn.style.marginTop = '4px';
    moreBtn.id = 'quickGenAiBtn';
    moreBtn.innerHTML = `${ic('sparkle', 14)}<span>Сгенерировать ещё урок</span>`;
    moreBtn.onclick = async () => {
      moreBtn.disabled = true;
      moreBtn.innerHTML = `${ic('sparkle', 14)}<span>ИИ создаёт…</span>`;
      const created = await createAiLesson('auto', 'mid', '');
      openLesson(created.id);
    };
    aiList.appendChild(moreBtn);
  } else {
    const quickPresets = [
      { topic: 'where', diff: 'easy', title: 'Сгенерировать: SELECT и WHERE', sub: 'ИИ создаст свежую задачу · +20 XP', lvl: 'База', cls: 'easy' },
      { topic: 'group', diff: 'mid',  title: 'Сгенерировать: GROUP BY и отчёты', sub: 'ИИ создаст аналитический запрос · +30 XP', lvl: 'Средний', cls: 'mid' },
      { topic: 'join',  diff: 'hard', title: 'Сгенерировать: Связи JOIN', sub: 'ИИ объединит 2–3 таблицы · +45 XP', lvl: 'Профи', cls: 'hard' },
      { topic: 'auto',  diff: 'mid',  title: 'Адаптивный урок от ИИ-учителя', sub: 'Подбор темы под твой прогресс · ∞', lvl: 'ИИ · ∞', cls: 'cyan' }
    ];
    quickPresets.forEach((qp, qi) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'lesson-btn ai-quick-row';
      if (qi === 3) b.id = 'quickGenAiBtn';
      b.innerHTML = `
        <span class="lesson-num">${ic('sparkle', 14)}</span>
        <span class="l-info">
          <strong>${qp.title}</strong>
          <small>${qp.sub}</small>
        </span>
        <span class="badge ${qp.cls}">${qp.lvl}</span>`;
      b.onclick = async () => {
        b.disabled = true;
        b.querySelector('strong').textContent = 'ИИ создаёт задачу…';
        const created = await createAiLesson(qp.topic, qp.diff, '');
        openLesson(created.id);
      };
      aiList.appendChild(b);
    });
  }
}

/* ---------------- VIEW 2: UNFOLDED LESSON WORKSPACE ---------------- */
function renderLesson() {
  const allL = allLessons();
  const l = allL.find(x => x.id === curLessonId) || LESSONS[0];
  const lIdx = allL.findIndex(x => x.id === l.id);
  const tbl = DB[l.table];
  const expectedRes = runSQL(l.solution);
  const isSolved = saved.solved.includes(l.id);

  appEl.innerHTML = `
    <div class="ws-top">
      <div class="ws-crumb">
        <button type="button" class="btn sm" id="backCourseBtn">${ic('back', 14)}<span>К карте курса</span></button>
        <span class="badge ${l.cls}">${esc(l.level)} · +${l.xp} XP</span>
        ${isSolved ? `<span class="badge easy">${ic('check', 12)}<span>Пройдено</span></span>` : ''}
      </div>
      <div class="ws-lesson-nav">
        <button type="button" class="btn sm" id="prevLBtn" ${lIdx <= 0 ? 'disabled' : ''}>${ic('back', 13)}<span>Пред.</span></button>
        <span class="card-sub">Урок ${l.id} из ${allL.length}${l.isAI ? ' · ИИ' : ''}</span>
        <button type="button" class="btn sm" id="nextLBtn" ${lIdx >= allL.length - 1 ? 'disabled' : ''}><span>След.</span>${ic('next', 13)}</button>
      </div>
    </div>

    <div class="ws-grid">
      <div class="ws-col">
        <article class="card top-bar">${cardBgArt("streams")}
          <div class="card-head">
            <span class="card-title">${ic('book', 16)}<span>Урок ${l.id}: ${esc(l.title)}</span></span>
          </div>
          <div class="theory-box">
            <h4>${ic('bulb', 14)}<span>Как это работает</span></h4>
            <p>${esc(l.theory)}</p>
            <div class="theory-example">${esc(l.example)}<span class="cm">${esc(l.exampleNote)}</span></div>
          </div>
          <div class="task-goal" style="margin-top:14px;">
            <span class="task-goal-label">Твоя задача</span>
            <div class="task-goal-text">${l.desc}</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;">
            <button type="button" class="btn sm warn" id="hint1Btn">${ic('bulb', 14)}<span>Подсказка</span></button>
            <button type="button" class="btn sm" id="hint2Btn">${ic('code', 14)}<span>Шаблон</span></button>
            <button type="button" class="btn sm soft" id="aiHelpBtn">${ic('sparkle', 14)}<span>ИИ-разбор</span></button>
            <button type="button" class="btn sm" id="solBtn">${ic('key', 14)}<span>Эталон</span></button>
          </div>
          <div class="help-panel" id="helpPanel" style="margin-top:10px;"></div>
          <div class="ai-panel" id="aiPanel" style="margin-top:10px;"></div>
        </article>

        <article class="card">
          <div class="card-head">
            <span class="card-title">${ic('table', 16)}<span>Таблица: ${esc(l.table)}</span></span>
            <span class="card-sub">${tbl.rows.length} строк · клик по полю вставит его в код</span>
          </div>
          <div class="kw-bar" id="lessonColBar"></div>
          <div class="tbl-wrap" style="max-height:240px;">${tableHtml({ columns: tbl.cols.map(c => c.name), rows: tbl.rows })}</div>
        </article>
      </div>

      <div class="ws-col">
        <article class="card">
          <div class="card-head">
            <span class="card-title">${ic('code', 16)}<span>Напиши или собери SQL</span></span>
            <div class="seg-tabs">
              <button type="button" class="seg-tab ${inputMode === 'code' ? 'active' : ''}" id="modeCodeBtn">Код</button>
              <button type="button" class="seg-tab ${inputMode === 'blocks' ? 'active' : ''}" id="modeBlocksBtn">Из блоков</button>
            </div>
          </div>
          <div id="editorHost"></div>
        </article>

        <article class="card">
          <div class="card-head">
            <span class="card-title">${ic('db', 16)}<span>Проверка результата</span></span>
            <div class="seg-tabs">
              <button type="button" class="seg-tab ${resultTab === 'mine' ? 'active' : ''}" id="resMineBtn">Твой результат</button>
              <button type="button" class="seg-tab ${resultTab === 'expected' ? 'active' : ''}" id="resExpBtn">Ожидаемый (${expectedRes.rows.length})</button>
            </div>
          </div>
          <div class="verdict ${lastVerdict ? 'show ' + lastVerdict.kind : ''}" id="verdictBox">
            <div class="verdict-msg" id="verdictMsg">${lastVerdict ? `${ic(lastVerdict.kind === 'ok' ? 'check' : 'alert', 17)}<span>${esc(lastVerdict.text)}</span>` : ''}</div>
            ${lastVerdict?.kind === 'ok' ? (lIdx < allL.length - 1 ? `<button type="button" class="btn good sm" id="goNextOkBtn"><span>Урок ${allL[lIdx + 1].id}</span>${ic('next', 14)}</button>` : `<button type="button" class="btn primary sm" id="genNextAiBtn">${ic('sparkle', 14)}<span>Новый урок от ИИ</span></button>`) : ''}
          </div>
          <div class="tbl-wrap" id="resTableWrap">
            ${resultTab === 'expected'
              ? tableHtml(expectedRes)
              : (lastResult ? (lastVerdict && lastVerdict.kind === 'warn' ? tableDiffHtml(lastResult, expectedRes) : tableHtml(lastResult)) : '<div class="empty-box">Нажми «Выполнить и проверить» — здесь появится твоя таблица.</div>')}
          </div>
        </article>
      </div>
    </div>
  `;

  document.getElementById('backCourseBtn').onclick = () => { view = 'course'; render(); };
  document.getElementById('prevLBtn').onclick = () => { if (lIdx > 0) openLesson(allL[lIdx - 1].id); };
  document.getElementById('nextLBtn').onclick = () => { if (lIdx < allL.length - 1) openLesson(allL[lIdx + 1].id); };
  const okNext = document.getElementById('goNextOkBtn');
  if (okNext) okNext.onclick = () => openLesson(allL[lIdx + 1].id);
  const genNextBtn = document.getElementById('genNextAiBtn');
  if (genNextBtn) genNextBtn.onclick = async () => {
    genNextBtn.disabled = true;
    genNextBtn.innerHTML = `${ic('sparkle', 14)}<span>ИИ создаёт…</span>`;
    const created = await createAiLesson('auto', l.cls || 'mid', '');
    openLesson(created.id);
  };

  const colBar = document.getElementById('lessonColBar');
  tbl.cols.forEach(c => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'kw-btn col';
    b.textContent = `${c.name} (${c.type})`;
    b.onclick = () => insertIntoEditor(c.name);
    colBar.appendChild(b);
  });

  const helpPanel = document.getElementById('helpPanel');
  document.getElementById('hint1Btn').onclick = () => {
    helpPanel.innerHTML = `<strong>Подсказка:</strong> ${esc(l.hint1)}`;
    helpPanel.classList.add('open');
  };
  document.getElementById('hint2Btn').onclick = () => {
    helpPanel.innerHTML = `<strong>Шаблон запроса:</strong> ${l.hint2}`;
    helpPanel.classList.add('open');
  };
  document.getElementById('solBtn').onclick = () => {
    peekedSolution = true;
    inputMode = 'code';
    currentSql = l.solution;
    renderLesson();
  };

  document.getElementById('aiHelpBtn').onclick = async e => {
    const btn = e.currentTarget;
    const aiPanel = document.getElementById('aiPanel');
    aiPanel.classList.add('open');
    aiPanel.innerHTML = 'ИИ-наставник анализирует твой запрос…';
    btn.disabled = true;
    const queryNow = inputMode === 'blocks' ? pickedBlocks.map(i => activeBlocks[i]).join(' ') : currentSql;
    const prompt = `Ты SQL-наставник Ultimate LMS. Ученик решает задачу: "${l.desc.replace(/<[^>]+>/g, '')}". Текущий запрос ученика: "${queryNow}". Ошибка/статус: "${lastVerdict?.text || 'ещё не запускал'}". Дай короткую дружелюбную подсказку (2–3 предложения, без эмодзи), НЕ выдавая готовый ответ целиком.`;
    try {
      const res = await fetch(AI_PROXY_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
      if (!res.ok) throw new Error('offline');
      const data = await res.json();
      const parts = data?.candidates?.[0]?.content?.parts || [];
      const txt = parts.filter(p => p.text && !p.thought).map(p => p.text).join(' ').trim();
      aiPanel.innerHTML = `<strong>ИИ-наставник:</strong> ${esc(txt || l.hint1)}`;
    } catch (_) {
      aiPanel.innerHTML = `<strong>Разбор наставника:</strong> ${esc(lastVerdict?.text || l.hint1)} Проверь порядок блоков: SELECT → FROM → WHERE → GROUP BY → ORDER BY → LIMIT.`;
    } finally {
      btn.disabled = false;
    }
  };

  document.getElementById('modeCodeBtn').onclick = () => {
    if (inputMode === 'blocks' && pickedBlocks.length) currentSql = pickedBlocks.map(i => activeBlocks[i]).join(' ') + ';';
    inputMode = 'code';
    renderLesson();
  };
  document.getElementById('modeBlocksBtn').onclick = () => { inputMode = 'blocks'; renderLesson(); };
  document.getElementById('resMineBtn').onclick = () => { resultTab = 'mine'; renderLesson(); };
  document.getElementById('resExpBtn').onclick = () => { resultTab = 'expected'; renderLesson(); };

  renderLessonEditor(l, expectedRes);
}

function insertIntoEditor(snippet) {
  if (inputMode !== 'code') { inputMode = 'code'; renderLesson(); }
  const ta = document.getElementById('lessonSqlInput');
  if (!ta) return;
  const s = ta.selectionStart ?? ta.value.length;
  const e = ta.selectionEnd ?? ta.value.length;
  const sp = s > 0 && !/\s$/.test(ta.value.slice(0, s)) ? ' ' : '';
  ta.value = ta.value.slice(0, s) + sp + snippet + ta.value.slice(e);
  currentSql = ta.value;
  ta.dispatchEvent(new Event('input'));
  ta.focus();
  ta.selectionStart = ta.selectionEnd = s + sp.length + snippet.length;
}

function renderLessonEditor(l, expectedRes) {
  const host = document.getElementById('editorHost');
  if (inputMode === 'blocks') {
    if (!activeBlocks.length) activeBlocks = buildShuffledBlocks(l);
    const assembled = pickedBlocks.map(i => activeBlocks[i]).join(' ');
    host.innerHTML = `
      <div class="builder-box">
        <div id="blockPipeHost">${renderPipelineHtml(assembled)}</div>
        <div class="builder-meta">
          <span>Блоки перемешаны и содержат лишние варианты — собери верный SQL в правильном порядке.</span>
          <strong>Выбрано: ${pickedBlocks.length}</strong>
        </div>
        <div class="builder-bay" id="bBay">${!pickedBlocks.length ? '<span class="card-sub" style="align-self:center;">Нажимай на нужные блоки ниже — запрос соберётся здесь…</span>' : ''}</div>
        <div class="builder-pool" id="bPool"></div>
        <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn sm" id="bReset">${ic('trash', 13)}<span>Очистить</span></button>
            <button type="button" class="btn sm" id="bShuffle">${ic('refresh', 13)}<span>Перемешать</span></button>
          </div>
          <button type="button" class="btn primary" id="bRun" ${!pickedBlocks.length ? 'disabled' : ''}>${ic('play', 14)}<span>Выполнить и проверить</span></button>
        </div>
      </div>`;
    const bay = document.getElementById('bBay');
    pickedBlocks.forEach((bIdx, pos) => {
      const ch = document.createElement('button');
      ch.type = 'button';
      ch.className = 'sql-chip picked';
      ch.innerHTML = `<span class="chip-ord">${pos + 1}</span><span>${esc(activeBlocks[bIdx])}</span>`;
      ch.title = 'Нажми, чтобы убрать блок';
      ch.onclick = () => { pickedBlocks.splice(pos, 1); renderLessonEditor(l, expectedRes); };
      bay.appendChild(ch);
    });
    const pool = document.getElementById('bPool');
    activeBlocks.forEach((txt, idx) => {
      const ch = document.createElement('button');
      ch.type = 'button';
      ch.className = 'sql-chip' + (/^(SELECT|FROM|WHERE|AND|OR|ORDER BY|GROUP BY|HAVING|JOIN|ON|LIMIT|DISTINCT|AS|DESC|ASC|LIKE)/.test(txt) ? ' kw' : '');
      ch.textContent = txt;
      ch.disabled = pickedBlocks.includes(idx);
      ch.onclick = () => { pickedBlocks.push(idx); renderLessonEditor(l, expectedRes); };
      pool.appendChild(ch);
    });
    document.getElementById('bReset').onclick = () => { pickedBlocks = []; renderLessonEditor(l, expectedRes); };
    document.getElementById('bShuffle').onclick = () => { pickedBlocks = []; activeBlocks = buildShuffledBlocks(l); renderLessonEditor(l, expectedRes); };
    document.getElementById('bRun').onclick = () => runAndCheckLesson(l, assembled, expectedRes);
    return;
  }

  host.innerHTML = `
    <div id="lessonPipeHost">${renderPipelineHtml(currentSql)}</div>
    <div class="kw-bar" id="lessonKwBar"></div>
    <div class="code-frame">
      <div class="code-editor-wrap">
        <div class="code-gutter" id="lessonGutter" aria-hidden="true">1<br>2<br>3<br>4</div>
        <div class="code-layer">
          <pre class="code-hl" id="lessonHl" aria-hidden="true"></pre>
          <textarea class="sql-textarea" id="lessonSqlInput" spellcheck="false" placeholder="SELECT ... FROM ${esc(l.table)};">${esc(currentSql)}</textarea>
        </div>
      </div>
      <div class="code-foot">
        <span class="card-sub">Ctrl + Enter — выполнить</span>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn sm" id="lCopyBtn">${ic('copy', 13)}<span>Копировать</span></button>
          <button type="button" class="btn sm" id="lClearBtn">${ic('trash', 13)}<span>Очистить</span></button>
          <button type="button" class="btn primary" id="lRunBtn">${ic('play', 14)}<span>Выполнить и проверить</span></button>
        </div>
      </div>
    </div>`;

  const kwBar = document.getElementById('lessonKwBar');
  ['SELECT', 'DISTINCT', 'FROM', 'WHERE', 'AND', 'ORDER BY', 'DESC', 'GROUP BY', 'HAVING', 'COUNT(*)', 'SUM()', 'AVG()', 'JOIN', 'ON', 'LIMIT', 'CASE WHEN', 'IS NULL', 'INSERT INTO', 'UPDATE', 'DELETE FROM'].forEach(kw => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'kw-btn';
    b.textContent = kw;
    b.onclick = () => insertIntoEditor(kw);
    kwBar.appendChild(b);
  });

  const ta = document.getElementById('lessonSqlInput');
  ta.oninput = () => { currentSql = ta.value; };
  ta.onkeydown = e => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); runAndCheckLesson(l, ta.value, expectedRes); } };
  bindEditorSyntax('lessonSqlInput', 'lessonHl', 'lessonGutter', 'lessonPipeHost');
  document.getElementById('lCopyBtn').onclick = () => copySqlText(ta.value);
  document.getElementById('lClearBtn').onclick = () => { currentSql = ''; ta.value = ''; ta.dispatchEvent(new Event('input')); ta.focus(); };
  document.getElementById('lRunBtn').onclick = () => runAndCheckLesson(l, ta.value, expectedRes);
}

function runAndCheckLesson(l, query, expectedRes) {
  currentSql = query;
  resultTab = 'mine';
  try {
    const res = runSQL(query);
    lastResult = res;
    const check = diagnoseDiff(res, expectedRes);
    if (check.ok) {
      const firstTime = !saved.solved.includes(l.id);
      if (firstTime) {
        saved.solved.push(l.id);
        const earned = peekedSolution ? Math.round(l.xp / 2) : l.xp;
        saved.xp += earned;
        persist();
        updateTopStats();
        showXpBurst(`+${earned} XP · Урок пройден!`);
        launchCelebration();
      }
      lastVerdict = { kind: 'ok', text: firstTime ? `Верно! Результат полностью совпадает.${peekedSolution ? ' (Начислена половина XP после просмотра эталона).' : ` Начислено +${l.xp} XP.`}` : 'Верно! Отличный запрос.' };
    } else {
      lastVerdict = { kind: 'warn', text: check.msg };
    }
  } catch (err) {
    lastResult = null;
    lastVerdict = { kind: 'err', text: err.message };
  }
  renderLesson();
}

/* ---------------- VIEW 3: VISUAL SCHEMA & ER MAP ---------------- */
function renderSchemaView() {
  appEl.innerHTML = `
    <div class="er-svg-card">
      <div class="card-head" style="margin-bottom:10px;">
        <div>
          <span class="card-title">${ic('db', 16)}<span>Визуальная ER-схема связей</span></span>
          <div class="card-sub" style="margin-top:2px;">Линии показывают, по каким ключам PK / FK таблицы объединяются через JOIN ... ON.</div>
        </div>
        <div class="er-links">
          <span class="er-link">orders.student_id → students.id</span>
          <span class="er-link">orders.product_id → products.id</span>
        </div>
      </div>
      <div class="er-svg-wrap">
        <svg class="er-svg" viewBox="0 0 920 210" role="img" aria-label="Схема связей таблиц students, orders и products">
          <defs>
            <linearGradient id="erGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#0ea5e9"/>
              <stop offset="100%" stop-color="#38bdf8"/>
            </linearGradient>
            <linearGradient id="erGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#38bdf8"/>
              <stop offset="100%" stop-color="#10b981"/>
            </linearGradient>
          </defs>
          <!-- Animated Bezier Connectors (2 distinct line styles + moving packets) -->
          <path class="er-flow-under" d="M 248 92 C 295 54, 305 130, 352 92"/>
          <path id="erPath1" class="er-flow-path" d="M 248 92 C 295 54, 305 130, 352 92"/>
          <circle r="4" fill="#38bdf8">
            <animateMotion dur="2.4s" repeatCount="indefinite" path="M 248 92 C 295 54, 305 130, 352 92"/>
          </circle>
          <path class="er-flow-under" d="M 568 124 C 618 124, 622 92, 672 92"/>
          <path id="erPath2" class="er-flow-path-alt" d="M 568 124 C 618 124, 622 92, 672 92"/>
          <circle r="4" fill="#34d399">
            <animateMotion dur="2.1s" repeatCount="indefinite" path="M 568 124 C 618 124, 622 92, 672 92"/>
          </circle>
          <!-- Cardinality Pills -->
          <rect class="er-rel-pill" x="275" y="76" width="50" height="24" rx="12"/>
          <text class="er-rel-txt" x="300" y="92" text-anchor="middle">1 : N</text>
          <rect class="er-rel-pill" x="595" y="96" width="50" height="24" rx="12"/>
          <text class="er-rel-txt" x="620" y="112" text-anchor="middle">N : 1</text>
          <!-- Node 1: students -->
          <g transform="translate(20, 22)">
            <rect class="er-node-box" width="228" height="164"/>
            <path class="er-node-head" d="M14,0 h200 a14,14 0 0 1 14,14 v24 h-228 v-24 a14,14 0 0 1 14,-14 z"/>
            <text class="er-node-title" x="16" y="24">students</text>
            <text class="er-node-sub" x="16" y="64">PK  id (INT)</text>
            <text class="er-node-sub" x="16" y="88">    name (TEXT)</text>
            <text class="er-node-sub" x="16" y="112">    group_name (TEXT)</text>
            <text class="er-node-sub" x="16" y="136">    score, typing_cpm, city</text>
            <circle cx="228" cy="70" r="5" fill="#0ea5e9"/>
          </g>
          <!-- Node 2: orders -->
          <g transform="translate(352, 22)">
            <rect class="er-node-box" width="216" height="164"/>
            <path class="er-node-head" d="M14,0 h188 a14,14 0 0 1 14,14 v24 h-216 v-24 a14,14 0 0 1 14,-14 z"/>
            <text class="er-node-title" x="16" y="24">orders</text>
            <text class="er-node-sub" x="16" y="64">PK  id (INT)</text>
            <text class="er-node-sub" x="16" y="88">FK  student_id → students</text>
            <text class="er-node-sub" x="16" y="112">FK  product_id → products</text>
            <text class="er-node-sub" x="16" y="136">    qty, total, status</text>
            <circle cx="0" cy="70" r="5" fill="#38bdf8"/>
            <circle cx="216" cy="102" r="5" fill="#38bdf8"/>
          </g>
          <!-- Node 3: products -->
          <g transform="translate(672, 22)">
            <rect class="er-node-box" width="228" height="164"/>
            <path class="er-node-head" d="M14,0 h200 a14,14 0 0 1 14,14 v24 h-228 v-24 a14,14 0 0 1 14,-14 z"/>
            <text class="er-node-title" x="16" y="24">products</text>
            <text class="er-node-sub" x="16" y="64">PK  id (INT)</text>
            <text class="er-node-sub" x="16" y="88">    title (TEXT)</text>
            <text class="er-node-sub" x="16" y="112">    category (TEXT)</text>
            <text class="er-node-sub" x="16" y="136">    price, stock (INT)</text>
            <circle cx="0" cy="70" r="5" fill="#10b981"/>
          </g>
        </svg>
      </div>
    </div>
    <section class="schema-grid" id="schemaGrid"></section>
  `;
  const grid = document.getElementById('schemaGrid');
  Object.entries(DB).forEach(([key, tbl]) => {
    const card = document.createElement('article');
    card.className = 'schema-card';
    card.innerHTML = `
      <div class="card-head" style="margin-bottom:0;">
        <div>
          <span class="card-title">${ic('table', 16)}<span>${esc(tbl.label)}</span></span>
          <div class="card-sub" style="margin-top:3px;">${esc(tbl.desc)}</div>
        </div>
        <span class="badge cyan">${tbl.rows.length} строк</span>
      </div>
      <div class="schema-col-list">
        ${tbl.cols.map(c => `
          <div class="schema-col-row">
            <div><code>${esc(c.name)}</code> ${c.key === 'PK' ? '<span class="pk-tag">PK</span>' : c.key === 'FK' ? '<span class="fk-tag">FK</span>' : ''}<div style="font-size:10.5px;color:var(--muted);margin-top:2px;">${esc(c.desc)}</div></div>
            <small>${esc(c.type)}</small>
          </div>`).join('')}
      </div>
      <div class="tbl-wrap" style="max-height:220px;">${tableHtml({ columns: tbl.cols.map(c => c.name), rows: tbl.rows })}</div>
    `;
    grid.appendChild(card);
  });
}

/* ---------------- VIEW 4: CHEATSHEET ---------------- */
function renderCheatView() {
  appEl.innerHTML = `
    <div class="card-head" style="margin-bottom:0;">
      <div>
        <h2 style="margin:0;font-size:20px;font-weight:800;">Шпаргалка SQL</h2>
        <div class="card-sub" style="margin-top:4px;">Нажми «Попробовать» на любой карточке, чтобы сразу запустить этот запрос в песочнице.</div>
      </div>
    </div>
    <section class="cheat-grid" id="cheatGrid"></section>
  `;
  const grid = document.getElementById('cheatGrid');
  const cheatArts = ['waves', 'orbits', 'streams', 'diagonals', 'circuit', 'aurora'];
  CHEATSHEET.forEach((item, idx) => {
    const card = document.createElement('article');
    card.className = 'cheat-card';
    card.innerHTML = `
      ${cardBgArt(cheatArts[idx % cheatArts.length])}
      <h3>${esc(item.cmd)}</h3>
      <p>${esc(item.desc)}</p>
      <div class="cheat-code">${esc(item.code)}</div>
      <div style="margin-top:auto;display:flex;justify-content:flex-end;">
        <button type="button" class="btn sm soft">${ic('play', 12)}<span>Попробовать</span></button>
      </div>
    `;
    card.querySelector('button').onclick = () => {
      sandboxSql = item.code;
      view = 'sandbox';
      runSandboxQuery();
      render();
    };
    grid.appendChild(card);
  });
}

/* ---------------- VIEW 5: SANDBOX + HISTORY + CSV EXPORT ---------------- */
function runSandboxQuery() {
  sandboxErr = '';
  try {
    sandboxRes = runSQL(sandboxSql, { mutate: true });
    const trimmed = sandboxSql.trim();
    saved.history = [{ sql: trimmed, rows: sandboxRes.rows.length, at: Date.now() }, ...saved.history.filter(h => h.sql !== trimmed)].slice(0, 12);
    persist();
  } catch (e) {
    sandboxRes = null;
    sandboxErr = e.message;
  }
}

function exportCsv(res) {
  if (!res || !res.rows.length) return;
  const lines = [res.columns.join(','), ...res.rows.map(r => res.columns.map(c => `"${String(r[c] ?? '').replace(/"/g, '""')}"`).join(','))];
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'sql-result.csv';
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function renderSandbox() {
  appEl.innerHTML = `
    <div class="sb-grid">
      <div class="ws-col">
        <article class="card top-bar">${cardBgArt("circuit")}
          <div class="card-head">
            <span class="card-title">${ic('code', 16)}<span>Свободная SQL-песочница</span></span>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;"><span class="card-sub">Таблицы: students · products · orders</span><button type="button" class="btn sm" id="sbResetDbBtn">${ic('refresh', 13)}<span>Сбросить БД</span></button></div>
          </div>
          <div id="sbPipeHost">${renderPipelineHtml(sandboxSql)}</div>
          <div class="kw-bar" id="sbPresets"></div>
          <div class="code-frame">
            <div class="code-editor-wrap">
              <div class="code-gutter" id="sbGutter" aria-hidden="true">1<br>2<br>3<br>4</div>
              <div class="code-layer">
                <pre class="code-hl" id="sbHl" aria-hidden="true"></pre>
                <textarea class="sql-textarea" id="sbInput" spellcheck="false">${esc(sandboxSql)}</textarea>
              </div>
            </div>
            <div class="code-foot">
              <span class="card-sub">Ctrl + Enter — выполнить</span>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn sm" id="sbCopy">${ic('copy', 13)}<span>Копировать</span></button>
                <button type="button" class="btn sm" id="sbClear">${ic('trash', 13)}<span>Очистить</span></button>
                <button type="button" class="btn primary" id="sbRun">${ic('play', 14)}<span>Выполнить</span></button>
              </div>
            </div>
          </div>
        </article>

        <article class="card">
          <div class="card-head">
            <span class="card-title">${ic('table', 16)}<span>Результат</span></span>
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="card-sub">${sandboxRes ? `Строк: ${sandboxRes.rows.length}` : '—'}</span>
              ${sandboxRes && sandboxRes.rows.length ? `<button type="button" class="btn sm" id="sbCsv">${ic('download', 13)}<span>CSV</span></button>` : ''}
            </div>
          </div>
          ${sandboxErr ? `<div class="verdict show err"><div class="verdict-msg">${ic('alert', 16)}<span>${esc(sandboxErr)}</span></div></div>` : ''}
          <div class="tbl-wrap">${sandboxRes ? tableHtml(sandboxRes) : '<div class="empty-box">Нажми «Выполнить», чтобы увидеть результат запроса.</div>'}</div>
        </article>
      </div>

      <aside class="ws-col">
        <article class="card top-bar">
          <div class="card-head" style="margin-bottom:10px;">
            <span class="card-title">${ic('table', 15)}<span>Таблицы и столбцы</span></span>
            <span class="card-sub">клик вставит в код</span>
          </div>
          <div class="seg-tabs" style="margin-bottom:10px;width:100%;display:grid;grid-template-columns:repeat(3,1fr);" id="sbTblTabs">
            ${Object.keys(DB).map(k => `<button type="button" class="seg-tab ${sbRefTable === k ? 'active' : ''}" data-sbt="${k}">${k}</button>`).join('')}
          </div>
          <div class="schema-col-list" id="sbRefCols">
            ${DB[sbRefTable].cols.map(c => `
              <button type="button" class="schema-col-row" style="width:100%;text-align:left;cursor:pointer;" data-ins="${esc(c.name)}">
                <div><code>${esc(c.name)}</code> ${c.key === 'PK' ? '<span class="pk-tag">PK</span>' : c.key === 'FK' ? '<span class="fk-tag">FK</span>' : ''}<div style="font-size:10px;color:var(--muted);margin-top:1px;">${esc(c.desc)}</div></div>
                <small>${esc(c.type)}</small>
              </button>`).join('')}
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;gap:8px;">
            <span class="card-sub">Строк сейчас: <b>${DB[sbRefTable].rows.length}</b></span>
            <button type="button" class="btn sm soft" id="sbQuickSelectBtn">${ic('play', 12)}<span>Показать всю таблицу</span></button>
          </div>
        </article>

        <article class="card">
          <div class="card-head">
            <span class="card-title">${ic('refresh', 15)}<span>История запросов</span></span>
            ${saved.history.length ? '<button type="button" class="btn sm" id="sbClearHist">Очистить</button>' : ''}
          </div>
          <div class="hist-list" id="sbHistList">
            ${!saved.history.length ? '<div class="card-sub">Выполненные запросы появятся здесь.</div>' : ''}
          </div>
        </article>
      </aside>
    </div>
  `;

  const pre = document.getElementById('sbPresets');
  SANDBOX_PRESETS.forEach(p => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'kw-btn col';
    b.textContent = p.label;
    b.onclick = () => { sandboxSql = p.sql; runSandboxQuery(); render(); };
    pre.appendChild(b);
  });

  const ta = document.getElementById('sbInput');
  ta.oninput = () => { sandboxSql = ta.value; };
  ta.onkeydown = e => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); runSandboxQuery(); render(); } };
  bindEditorSyntax('sbInput', 'sbHl', 'sbGutter', 'sbPipeHost');
  document.getElementById('sbCopy').onclick = () => copySqlText(ta.value);
  document.getElementById('sbResetDbBtn').onclick = () => { resetSandboxDB(); showXpBurst('База данных восстановлена'); render(); };
  document.getElementById('sbClear').onclick = () => { sandboxSql = ''; ta.value = ''; ta.dispatchEvent(new Event('input')); ta.focus(); };
  document.getElementById('sbRun').onclick = () => { runSandboxQuery(); render(); };
  const csvBtn = document.getElementById('sbCsv');
  if (csvBtn) csvBtn.onclick = () => exportCsv(sandboxRes);
  const chBtn = document.getElementById('sbClearHist');
  if (chBtn) chBtn.onclick = () => { saved.history = []; persist(); render(); };

  document.querySelectorAll('#sbTblTabs [data-sbt]').forEach(b => {
    b.onclick = () => { sbRefTable = b.dataset.sbt; renderSandbox(); };
  });
  document.querySelectorAll('#sbRefCols [data-ins]').forEach(b => {
    b.onclick = () => {
      const snip = b.dataset.ins;
      const s = ta.selectionStart ?? ta.value.length;
      const e = ta.selectionEnd ?? ta.value.length;
      const sp = s > 0 && !/\s$/.test(ta.value.slice(0, s)) ? ' ' : '';
      ta.value = ta.value.slice(0, s) + sp + snip + ta.value.slice(e);
      sandboxSql = ta.value;
      ta.dispatchEvent(new Event('input'));
      ta.focus();
    };
  });
  const qsBtn = document.getElementById('sbQuickSelectBtn');
  if (qsBtn) qsBtn.onclick = () => { sandboxSql = `SELECT * FROM ${sbRefTable};`; runSandboxQuery(); render(); };

  const hList = document.getElementById('sbHistList');
  saved.history.forEach(h => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'hist-item';
    b.innerHTML = `${esc(h.sql)}<small>${h.rows} строк · ${new Date(h.at).toLocaleTimeString('ru-RU', { hour:'2-digit', minute:'2-digit' })}</small>`;
    b.onclick = () => { sandboxSql = h.sql; runSandboxQuery(); render(); };
    hList.appendChild(b);
  });
}


/* ---------------- VIEW: AI TEACHER & UNLIMITED LESSON GENERATOR ---------------- */
function tokenizeForBlocks(sql) {
  const parts = sql.replace(/;\s*$/, '').match(/GROUP\s+BY|ORDER\s+BY|'[^']*'|[A-Za-z_][A-Za-z0-9_.*()]*|>=|<=|!=|[=<>(),]/gi) || [];
  const merged = [];
  for (let i = 0; i < parts.length; i++) {
    if (parts[i] === ',' && merged.length) merged[merged.length - 1] += ',';
    else merged.push(parts[i]);
  }
  return merged;
}

function generateProceduralLesson(topic, diff, customPrompt) {
  const id = nextCustomId();
  const usedSql = new Set(allLessons().map(l => l.solution.trim().toUpperCase()));
  const lvlMap = { easy: ['База', 'easy', 20], mid: ['Средний', 'mid', 30], hard: ['Профи', 'hard', 45] };
  const [level, cls, xp] = lvlMap[diff] || lvlMap.mid;

  const cities = ['Ургенч', 'Хива', 'Ташкент'];
  const cats = ['Техника', 'Курсы', 'Аксессуары'];
  const groups = ['A1', 'B2'];
  const thresholds = [70, 75, 80, 85, 88, 90];
  const prices = [100, 150, 200, 300, 400];
  const limits = [2, 3, 4, 5];

  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const candidates = [];

  if (topic === 'auto' || topic === 'select') {
    candidates.push(() => {
      const lim = pick(limits);
      return {
        title: `Топ-${lim} учеников по баллам`, table: 'students',
        theory: 'Связка ORDER BY ... DESC и LIMIT позволяет быстро находить лидеров рейтинга в таблице.',
        example: 'SELECT name, score FROM students ORDER BY score DESC LIMIT 3;',
        exampleNote: '-- Сортировка по убыванию и ограничение строк',
        desc: `Выведи <code>name</code> и <code>score</code> из <code>students</code> — топ-<b>${lim}</b> учеников с самым высоким баллом.`,
        hint1: 'Используй ORDER BY score DESC, а в конце добавь LIMIT ' + lim + '.',
        hint2: `<code>SELECT name, score FROM students ORDER BY score DESC LIMIT ${lim};</code>`,
        solution: `SELECT name, score FROM students ORDER BY score DESC LIMIT ${lim};`
      };
    });
    candidates.push(() => ({
      title: 'Уникальные города учеников', table: 'students',
      theory: 'Ключевое слово DISTINCT убирает повторяющиеся значения и оставляет только уникальные строки.',
      example: 'SELECT DISTINCT category FROM products;',
      exampleNote: '-- Только уникальные значения столбца',
      desc: 'Выведи список всех уникальных городов (<code>city</code>) из таблицы <code>students</code>, отсортированных по алфавиту.',
      hint1: 'Добавь DISTINCT перед city и отсортируй через ORDER BY city ASC.',
      hint2: '<code>SELECT DISTINCT city FROM students ORDER BY city ASC;</code>',
      solution: 'SELECT DISTINCT city FROM students ORDER BY city ASC;'
    }));
  }
  if (topic === 'auto' || topic === 'where') {
    candidates.push(() => {
      const sc = pick(thresholds);
      return {
        title: `Ученики с баллом выше ${sc}`, table: 'students',
        theory: 'Оператор WHERE отбирает строки, которые удовлетворяют условию сравнения (>, >=, <, =).',
        example: 'SELECT name, score FROM students WHERE score > 80;',
        exampleNote: '-- Фильтрация числовых значений',
        desc: `Выведи <code>name</code>, <code>group_name</code> и <code>score</code> учеников из <code>students</code>, у которых <code>score >= ${sc}</code>.`,
        hint1: `Напиши условие WHERE score >= ${sc}.`,
        hint2: `<code>SELECT name, group_name, score FROM students WHERE score >= ${sc};</code>`,
        solution: `SELECT name, group_name, score FROM students WHERE score >= ${sc};`
      };
    });
    candidates.push(() => {
      const pr = pick(prices);
      const cat = pick(cats);
      return {
        title: `Товары категории «${cat}» до ${pr}`, table: 'products',
        theory: 'Оператор AND объединяет два условия — в результат попадут только строки, где верны оба.',
        example: "SELECT title, price FROM products WHERE category = 'Книги' AND price < 250;",
        exampleNote: '-- Двойная фильтрация через AND',
        desc: `Выведи <code>title</code> и <code>price</code> из <code>products</code>, где <code>category = '${cat}'</code> или цена ниже <b>${pr}</b> (сортировка по <code>price ASC</code>).`,
        hint1: `Используй WHERE category = '${cat}' OR price < ${pr} и ORDER BY price ASC.`,
        hint2: `<code>SELECT title, price FROM products WHERE category = '${cat}' OR price < ${pr} ORDER BY price ASC;</code>`,
        solution: `SELECT title, price FROM products WHERE category = '${cat}' OR price < ${pr} ORDER BY price ASC;`
      };
    });
    candidates.push(() => {
      const ct = pick(cities);
      return {
        title: `Ученики из города ${ct}`, table: 'students',
        theory: 'Строковые значения в SQL всегда берутся в одинарные кавычки.',
        example: "SELECT name, city FROM students WHERE city = 'Ургенч';",
        exampleNote: '-- Точное совпадение текста',
        desc: `Найди всех учеников из города <code>'${ct}'</code>: выведи <code>name</code>, <code>score</code> и <code>typing_cpm</code> из <code>students</code>.`,
        hint1: `Укажи WHERE city = '${ct}'.`,
        hint2: `<code>SELECT name, score, typing_cpm FROM students WHERE city = '${ct}';</code>`,
        solution: `SELECT name, score, typing_cpm FROM students WHERE city = '${ct}';`
      };
    });
  }
  if (topic === 'auto' || topic === 'group') {
    candidates.push(() => ({
      title: 'Средний балл по городам', table: 'students',
      theory: 'GROUP BY объединяет строки с одинаковым значением поля, а AVG() считает среднее по каждой группе.',
      example: 'SELECT group_name, AVG(score) AS avg_score FROM students GROUP BY group_name;',
      exampleNote: '-- Группировка + агрегатная функция',
      desc: 'Посчитай средний балл (<code>AVG(score) AS avg_score</code>) для каждого города (<code>city</code>) в <code>students</code> и отсортируй по убыванию.',
      hint1: 'Сгруппируй через GROUP BY city и отсортируй ORDER BY avg_score DESC.',
      hint2: '<code>SELECT city, AVG(score) AS avg_score FROM students GROUP BY city ORDER BY avg_score DESC;</code>',
      solution: 'SELECT city, AVG(score) AS avg_score FROM students GROUP BY city ORDER BY avg_score DESC;'
    }));
    candidates.push(() => ({
      title: 'Суммарный остаток товаров по категориям', table: 'products',
      theory: 'Функция SUM() складывает числовые значения внутри каждой группы GROUP BY.',
      example: 'SELECT category, SUM(stock) AS total_stock FROM products GROUP BY category;',
      exampleNote: '-- Сумма по категориям',
      desc: 'Выведи <code>category</code> и общий остаток (<code>SUM(stock) AS total_stock</code>) из <code>products</code> с сортировкой по <code>total_stock DESC</code>.',
      hint1: 'Используй SUM(stock) AS total_stock и GROUP BY category.',
      hint2: '<code>SELECT category, SUM(stock) AS total_stock FROM products GROUP BY category ORDER BY total_stock DESC;</code>',
      solution: 'SELECT category, SUM(stock) AS total_stock FROM products GROUP BY category ORDER BY total_stock DESC;'
    }));
    candidates.push(() => ({
      title: 'Заказы по статусам (COUNT)', table: 'orders',
      theory: 'COUNT(*) подсчитывает количество записей в каждой группе.',
      example: 'SELECT status, COUNT(*) AS cnt FROM orders GROUP BY status;',
      exampleNote: '-- Подсчёт строк по статусу',
      desc: 'Посчитай количество заказов для каждого <code>status</code> (<code>COUNT(*) AS cnt</code>) в таблице <code>orders</code>.',
      hint1: 'Сгруппируй по status и выведи COUNT(*) AS cnt.',
      hint2: '<code>SELECT status, COUNT(*) AS cnt FROM orders GROUP BY status;</code>',
      solution: 'SELECT status, COUNT(*) AS cnt FROM orders GROUP BY status;'
    }));
  }
  if (topic === 'auto' || topic === 'join') {
    candidates.push(() => ({
      title: 'Оплаченные заказы и имена учеников', table: 'orders',
      theory: 'JOIN объединяет строки из orders и students по ключу orders.student_id = students.id.',
      example: "SELECT students.name, orders.qty FROM orders JOIN students ON orders.student_id = students.id;",
      exampleNote: '-- Объединение двух таблиц',
      desc: "Выведи <code>students.name</code>, <code>orders.qty</code> и <code>orders.total</code> для всех оплаченных заказов (<code>orders.status = 'paid'</code>).",
      hint1: "Соедини orders и students через ON orders.student_id = students.id и добавь WHERE orders.status = 'paid'.",
      hint2: "<code>SELECT students.name, orders.qty, orders.total FROM orders JOIN students ON orders.student_id = students.id WHERE orders.status = 'paid';</code>",
      solution: "SELECT students.name, orders.qty, orders.total FROM orders JOIN students ON orders.student_id = students.id WHERE orders.status = 'paid';"
    }));
    candidates.push(() => ({
      title: 'Какие товары заказывали чаще всего', table: 'orders',
      theory: 'JOIN можно комбинировать с GROUP BY и SUM(), чтобы строить аналитические отчёты по продажам.',
      example: 'SELECT products.title, SUM(orders.qty) AS total_qty FROM orders JOIN products ON orders.product_id = products.id GROUP BY products.title;',
      exampleNote: '-- JOIN + агрегация',
      desc: 'Выведи <code>products.title</code> и общее заказанное количество (<code>SUM(orders.qty) AS total_qty</code>), соединив <code>orders</code> и <code>products</code>, с сортировкой по <code>total_qty DESC</code>.',
      hint1: 'Используй JOIN products ON orders.product_id = products.id, GROUP BY products.title и ORDER BY total_qty DESC.',
      hint2: '<code>SELECT products.title, SUM(orders.qty) AS total_qty FROM orders JOIN products ON orders.product_id = products.id GROUP BY products.title ORDER BY total_qty DESC;</code>',
      solution: 'SELECT products.title, SUM(orders.qty) AS total_qty FROM orders JOIN products ON orders.product_id = products.id GROUP BY products.title ORDER BY total_qty DESC;'
    }));
    candidates.push(() => ({
      title: 'Двойной JOIN: кто какой товар купил', table: 'orders',
      theory: 'В одном запросе можно соединить сразу 3 таблицы двумя операторами JOIN подряд.',
      example: 'SELECT students.name, products.title FROM orders JOIN students ON orders.student_id = students.id JOIN products ON orders.product_id = products.id;',
      exampleNote: '-- Объединение 3 таблиц',
      desc: 'Выведи <code>students.name</code>, <code>products.title</code> и <code>orders.total</code> для оплаченных заказов (<code>orders.status = \'paid\'</code>), соединив <code>orders</code>, <code>students</code> и <code>products</code>, с сортировкой по <code>orders.total DESC</code>.',
      hint1: 'Напиши два JOIN подряд: JOIN students ON ... и JOIN products ON ..., затем WHERE orders.status = \'paid\'.',
      hint2: '<code>SELECT students.name, products.title, orders.total FROM orders JOIN students ON orders.student_id = students.id JOIN products ON orders.product_id = products.id WHERE orders.status = \'paid\' ORDER BY orders.total DESC;</code>',
      solution: "SELECT students.name, products.title, orders.total FROM orders JOIN students ON orders.student_id = students.id JOIN products ON orders.product_id = products.id WHERE orders.status = 'paid' ORDER BY orders.total DESC;"
    }));
  }

  // Pick a fresh verified candidate
  let chosen = null;
  for (let tries = 0; tries < 18; tries++) {
    const gen = pick(candidates)();
    try {
      const res = runSQL(gen.solution);
      if (res && res.rows && res.rows.length > 0 && !usedSql.has(gen.solution.trim().toUpperCase())) {
        chosen = gen; break;
      }
    } catch (_) {}
  }
  if (!chosen) {
    const sc = 65 + (id % 25);
    chosen = {
      title: `Персональный отбор учеников #${id}`, table: 'students',
      theory: 'Комбинация WHERE и ORDER BY позволяет отбирать и сразу сортировать нужные записи.',
      example: 'SELECT name, score FROM students WHERE score >= 75 ORDER BY score DESC;',
      exampleNote: '-- Фильтр + сортировка',
      desc: `Выведи <code>name</code> и <code>score</code> из <code>students</code> с <code>score >= ${sc}</code>, отсортировав по убыванию <code>score</code>.`,
      hint1: `Добавь WHERE score >= ${sc} и ORDER BY score DESC.`,
      hint2: `<code>SELECT name, score FROM students WHERE score >= ${sc} ORDER BY score DESC;</code>`,
      solution: `SELECT name, score FROM students WHERE score >= ${sc} ORDER BY score DESC;`
    };
  }
  const blocks = tokenizeForBlocks(chosen.solution);
  return Object.assign({ id, mod: 99, isAI: true, level, cls, xp, blocks }, chosen);
}

async function createAiLesson(topic, diff, customPrompt) {
  const id = nextCustomId();
  const lvlMap = { easy: ['База', 'easy', 20], mid: ['Средний', 'mid', 30], hard: ['Профи', 'hard', 45] };
  const [level, cls, xp] = lvlMap[diff] || lvlMap.mid;
  const solvedTitles = allLessons().filter(l => saved.solved.includes(l.id)).map(l => l.title).slice(-8).join(', ');
  const prompt = `Ты ИИ-учитель SQL в Ultimate LMS. Создай ОДИН новый уникальный практический урок SQL (без эмодзи) для нашей учебной БД.
Доступные таблицы и столбцы:
1) students (id, name, group_name ['A1','B2'], score [64..96], typing_cpm [145..260], city ['Ургенч','Хива','Ташкент'])
2) products (id, title, category ['Техника','Курсы','Аксессуары'], price [45..1450], stock [4..99])
3) orders (id, student_id, product_id, qty [1..3], total [135..1450], status ['paid','pending','cancelled'])
Поддерживаемый SQL: SELECT, DISTINCT, AS, FROM, JOIN ... ON, WHERE (=,!=,>,>=,<,<=,AND,OR,LIKE), GROUP BY, HAVING, COUNT(*), SUM(), AVG(), MIN(), MAX(), ORDER BY ASC/DESC, LIMIT. (БЕЗ подзапросов и БЕЗ CASE).
Тема: ${topic}. Уровень: ${level}. Пожелание ученика: "${customPrompt || 'подбери интересную свежую задачу'}".
Уже пройденные темы: ${solvedTitles || 'пока нет'}.
Верни СТРОГО валидный JSON объект (без markdown-обёртки) с полями:
{"title":"короткое название","table":"students|products|orders","theory":"2 предложения теории","example":"пример SQL","exampleNote":"-- комментарий","desc":"чёткая формулировка задачи с <code>именами_столбцов</code>","hint1":"подсказка без готового ответа","hint2":"шаблон с <code>...</code>","solution":"рабочий SQL-запрос, который точно вернёт >=1 строку"}`;

  let lesson = null;
  try {
    const res = await fetch(AI_PROXY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    });
    if (!res.ok) throw new Error('proxy');
    const data = await res.json();
    const parts = data?.candidates?.[0]?.content?.parts || [];
    const raw = parts.filter(p => p.text && !p.thought).map(p => p.text).join('').trim();
    const m = raw.match(/\{[\s\S]*\}/);
    if (!m) throw new Error('no json');
    const parsed = JSON.parse(m[0]);
    if (!parsed.solution || !DB[parsed.table]) throw new Error('bad fields');
    const testRes = runSQL(parsed.solution);
    if (!testRes || !testRes.rows || !testRes.rows.length) throw new Error('empty sql');
    lesson = {
      id, mod: 99, isAI: true,
      title: String(parsed.title || `ИИ-урок #${id}`).slice(0, 64),
      level, cls, xp,
      table: parsed.table,
      theory: String(parsed.theory || 'Используй базовые операторы SQL для выборки данных.'),
      example: String(parsed.example || `SELECT * FROM ${parsed.table};`),
      exampleNote: String(parsed.exampleNote || '-- Пример синтаксиса'),
      desc: String(parsed.desc || 'Напиши SQL-запрос по условию.'),
      hint1: String(parsed.hint1 || 'Проверь названия столбцов и порядок операторов.'),
      hint2: String(parsed.hint2 || `<code>SELECT ... FROM ${parsed.table};</code>`),
      solution: String(parsed.solution).trim(),
      blocks: tokenizeForBlocks(String(parsed.solution).trim())
    };
  } catch (_) {
    lesson = generateProceduralLesson(topic, diff, customPrompt);
  }
  saved.customLessons = [...(saved.customLessons || []), lesson];
  persist();
  updateTopStats();
  showXpBurst(`ИИ создал Урок #${lesson.id}!`);
  return lesson;
}

function renderAiTeacherView() {
  const custom = saved.customLessons || [];
  const chat = saved.aiChat && saved.aiChat.length ? saved.aiChat : [
    { role: 'bot', text: 'Привет! Я твой ИИ-учитель SQL. Могу объяснить любую тему простыми словами, разобрать ошибки или создать бесконечное число новых уроков под твой уровень. О чём спросим или какой урок создадим?' }
  ];

  appEl.innerHTML = `
    <div class="ai-studio-grid">
      <div class="ws-col">
        <article class="card top-bar">${cardBgArt("aurora")}
          <div class="card-head">
            <div>
              <span class="card-title">${ic('sparkle', 16)}<span>Генератор бесконечных уроков</span></span>
              <div class="card-sub" style="margin-top:3px;">ИИ-учитель создаёт новые задачи с автопроверкой без ограничений по количеству.</div>
            </div>
            <span class="badge hard">∞ уроков</span>
          </div>

          <div class="ai-form-grid">
            <div class="ai-field">
              <label for="aiTopicSel">Тема урока</label>
              <select class="ai-select" id="aiTopicSel">
                <option value="auto">Адаптивная (под мой прогресс)</option>
                <option value="select">SELECT, DISTINCT, AS, LIMIT</option>
                <option value="where">Фильтрация WHERE, AND, OR, LIKE</option>
                <option value="group">Агрегация GROUP BY, COUNT, SUM, AVG</option>
                <option value="join">Связи таблиц JOIN ... ON</option>
              </select>
            </div>
            <div class="ai-field">
              <label for="aiDiffSel">Сложность</label>
              <select class="ai-select" id="aiDiffSel">
                <option value="easy">База (+20 XP)</option>
                <option value="mid" selected>Средний (+30 XP)</option>
                <option value="hard">Профи (+45 XP)</option>
              </select>
            </div>
          </div>

          <div class="ai-field" style="margin-bottom:14px;">
            <label for="aiCustomPrompt">Пожелание для ИИ-учителя (необязательно)</label>
            <input type="text" class="ai-input" id="aiCustomPrompt" placeholder="Например: задача на JOIN заказов и дорогих товаров">
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn primary" id="genLessonNowBtn">${ic('sparkle', 15)}<span>Создать урок и открыть</span></button>
            <button type="button" class="btn soft" id="genPackBtn">${ic('play', 14)}<span>+3 урока сразу</span></button>
          </div>
          <div class="ai-loading-bar" id="aiGenBar"><i></i></div>
        </article>

        <article class="card">
          <div class="card-head">
            <span class="card-title">${ic('book', 16)}<span>Твои ИИ-уроки (${custom.length})</span></span>
            ${custom.length ? `<button type="button" class="btn sm" id="clearAiLessonsBtn">${ic('trash', 13)}<span>Очистить список</span></button>` : ''}
          </div>
          <div class="lesson-grid" id="aiSavedList">
            ${!custom.length ? '<div class="empty-box" style="padding:18px;">Нажми «Создать урок и открыть» — здесь сохранятся все твои сгенерированные уроки.</div>' : ''}
          </div>
        </article>
      </div>

      <div class="ws-col">
        <article class="card top-bar">${cardBgArt("waves")}
          <div class="card-head">
            <div>
              <span class="card-title">${ic('award', 16)}<span>Чат с ИИ-учителем SQL</span></span>
              <div class="card-sub" style="margin-top:3px;">Задай любой вопрос по SQL, попроси объяснить тему или разобрать запрос.</div>
            </div>
          </div>

          <div class="kw-bar" id="aiQuickPrompts"></div>

          <div class="ai-chat-log" id="aiChatLog">
            ${chat.map(m => `<div class="ai-msg ${m.role}">${m.role === 'bot' ? m.text : esc(m.text)}</div>`).join('')}
          </div>

          <div class="ai-chat-bar">
            <input type="text" class="ai-input" id="aiChatInput" placeholder="Спроси ИИ-учителя о SQL…">
            <button type="button" class="btn primary" id="aiChatSendBtn">${ic('next', 15)}</button>
          </div>
          <div class="ai-loading-bar" id="aiChatBar"><i></i></div>
        </article>
      </div>
    </div>
  `;

  // Populate saved AI lessons list
  const listEl = document.getElementById('aiSavedList');
  custom.slice().reverse().forEach(l => {
    const ok = saved.solved.includes(l.id);
    const row = document.createElement('div');
    row.className = 'ai-lesson-card-row';
    row.innerHTML = `
      <span class="lesson-num" style="${ok ? 'background:var(--green-soft);color:var(--green-bright);border-color:rgba(16,185,129,.32);' : ''}">${ok ? ic('check', 14) : l.id}</span>
      <div class="l-info">
        <strong>${esc(l.title)}</strong>
        <small>Таблица: ${esc(l.table)} · ${esc(l.level)} · +${l.xp} XP</small>
      </div>
      <div style="display:flex;gap:6px;">
        <button type="button" class="btn sm soft" data-open="${l.id}">Решить</button>
        <button type="button" class="btn sm" data-del="${l.id}" aria-label="Удалить урок">${ic('trash', 13)}</button>
      </div>
    `;
    listEl.appendChild(row);
  });
  listEl.querySelectorAll('[data-open]').forEach(b => b.onclick = () => openLesson(Number(b.dataset.open)));
  listEl.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
    const delId = Number(b.dataset.del);
    saved.customLessons = (saved.customLessons || []).filter(x => x.id !== delId);
    saved.solved = saved.solved.filter(x => x !== delId);
    persist(); updateTopStats(); renderAiTeacherView();
  });

  const clearBtn = document.getElementById('clearAiLessonsBtn');
  if (clearBtn) clearBtn.onclick = () => {
    const ids = new Set((saved.customLessons || []).map(x => x.id));
    saved.customLessons = [];
    saved.solved = saved.solved.filter(x => !ids.has(x));
    persist(); updateTopStats(); renderAiTeacherView();
  };

  // Generate 1 lesson & open
  document.getElementById('genLessonNowBtn').onclick = async e => {
    const btn = e.currentTarget;
    const bar = document.getElementById('aiGenBar');
    btn.disabled = true; bar.classList.add('active');
    const topic = document.getElementById('aiTopicSel').value;
    const diff = document.getElementById('aiDiffSel').value;
    const note = document.getElementById('aiCustomPrompt').value.trim();
    const created = await createAiLesson(topic, diff, note);
    bar.classList.remove('active');
    openLesson(created.id);
  };

  // Generate +3 lessons pack
  document.getElementById('genPackBtn').onclick = async e => {
    const btn = e.currentTarget;
    const bar = document.getElementById('aiGenBar');
    btn.disabled = true; bar.classList.add('active');
    const topic = document.getElementById('aiTopicSel').value;
    const diff = document.getElementById('aiDiffSel').value;
    const note = document.getElementById('aiCustomPrompt').value.trim();
    for (let k = 0; k < 3; k++) await createAiLesson(topic, diff, note);
    bar.classList.remove('active');
    renderAiTeacherView();
  };

  // Quick prompts for AI Teacher Chat
  const qWrap = document.getElementById('aiQuickPrompts');
  [
    'Объясни разницу WHERE и HAVING',
    'Как работает JOIN на примере orders?',
    'Что мне учить следующим?',
    'Примеры GROUP BY и COUNT'
  ].forEach(q => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'kw-btn col'; b.textContent = q;
    b.onclick = () => sendAiTeacherMsg(q);
    qWrap.appendChild(b);
  });

  const chatLog = document.getElementById('aiChatLog');
  chatLog.scrollTop = chatLog.scrollHeight;

  async function sendAiTeacherMsg(text) {
    const q = (text ?? document.getElementById('aiChatInput').value).trim();
    if (!q) return;
    document.getElementById('aiChatInput').value = '';
    saved.aiChat = [...(saved.aiChat || []), { role: 'user', text: q }].slice(-20);
    persist();
    renderAiTeacherView();
    const bar = document.getElementById('aiChatBar');
    if (bar) bar.classList.add('active');

    const prompt = `Ты дружелюбный ИИ-учитель SQL в Ultimate LMS (без эмодзи). Ученик прошёл ${saved.solved.length} из ${allLessons().length} уроков (${saved.xp} XP). В базе 3 таблицы: students, products, orders. Вопрос ученика: "${q}". Ответь понятно, кратко (3-5 предложений) с коротким SQL-примером.`;
    let reply = '';
    try {
      const res = await fetch(AI_PROXY_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
      if (!res.ok) throw new Error('offline');
      const data = await res.json();
      const parts = data?.candidates?.[0]?.content?.parts || [];
      reply = parts.filter(p => p.text && !p.thought).map(p => p.text).join(' ').trim();
    } catch (_) {
      reply = 'Хороший вопрос! В SQL порядок выполнения такой: FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT. WHERE фильтрует строки ДО группировки, а HAVING — уже готовые группы после GROUP BY. Нажми «Создать урок и открыть» слева, чтобы сразу закрепить это на практике!';
    }
    const safeReply = esc(reply).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\n/g, '<br>');
    saved.aiChat = [...(saved.aiChat || []), { role: 'bot', text: safeReply }].slice(-20);
    persist();
    renderAiTeacherView();
  }

  document.getElementById('aiChatSendBtn').onclick = () => sendAiTeacherMsg();
  document.getElementById('aiChatInput').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); sendAiTeacherMsg(); } };
}


/* ---------------- VIEW: TIMED EXAM / SPRINT MODE ---------------- */
let examState = null; // { phase:'active'|'done', tasks:[], idx:0, answers:[], sql:'', secLeft:300, totalSec:300, timerId:null, diff:'mix' }
let examSetup = { count: 5, diff: 'mix' };

function stopExamTimer() {
  if (examState && examState.timerId) {
    clearInterval(examState.timerId);
    examState.timerId = null;
  }
}

function startExamSprint() {
  stopExamTimer();
  const pool = allLessons().filter(l => {
    if (examSetup.diff === 'easy') return l.cls === 'easy' || l.cls === 'mid';
    if (examSetup.diff === 'hard') return l.cls === 'mid' || l.cls === 'hard';
    return true;
  });
  const shuffled = pool.slice().sort(() => Math.random() - 0.5);
  const tasks = shuffled.slice(0, Math.min(examSetup.count, shuffled.length));
  const totalSec = examSetup.count * 60;
  examState = {
    phase: 'active',
    tasks,
    idx: 0,
    answers: tasks.map(() => null),
    sql: `SELECT  FROM ${tasks[0].table};`,
    secLeft: totalSec,
    totalSec,
    timerId: null
  };
  examState.timerId = setInterval(() => {
    if (!examState || examState.phase !== 'active') { stopExamTimer(); return; }
    examState.secLeft--;
    const tEl = document.getElementById('examTimerEl');
    if (tEl) {
      const mm = String(Math.floor(Math.max(0, examState.secLeft) / 60)).padStart(2, '0');
      const ss = String(Math.max(0, examState.secLeft) % 60).padStart(2, '0');
      tEl.textContent = `${mm}:${ss}`;
      tEl.classList.toggle('low', examState.secLeft <= 45);
    }
    if (examState.secLeft <= 0) finishExamSprint();
  }, 1000);
  renderExamView();
}

function finishExamSprint() {
  if (!examState) return;
  stopExamTimer();
  examState.phase = 'done';
  const correct = examState.answers.filter(a => a && a.ok).length;
  const pct = Math.round((correct / Math.max(1, examState.tasks.length)) * 100);
  const xpEarned = correct * 25;
  if (xpEarned > 0) {
    saved.xp += xpEarned;
    if (pct > (saved.bestExam || 0)) saved.bestExam = pct;
    persist();
    updateTopStats();
  }
  if (pct >= 70) {
    showXpBurst(`Экзамен сдан: ${pct}% (+${xpEarned} XP)`);
    launchCelebration();
  }
  renderExamView();
}

function renderExamView() {
  if (!examState) {
    appEl.innerHTML = `
      <article class="card top-bar">${cardBgArt("waves")}
        <div class="card-head">
          <div>
            <span class="card-title">${ic('timer', 16)}<span>SQL-Экзамен · Спринт на время</span></span>
            <div class="card-sub" style="margin-top:3px;">Без подсказок и эталона: проверь реальные знания SQL в боевых условиях. Лучший результат: <b>${saved.bestExam || 0}%</b></div>
          </div>
          <span class="badge hard">Без подсказок</span>
        </div>

        <div class="exam-setup-grid" style="margin-bottom:14px;">
          <button type="button" class="exam-mode-card ${examSetup.count === 5 && examSetup.diff === 'easy' ? 'selected' : ''}" data-ec="5" data-ed="easy">
            ${cardBgArt("orbits")}<span class="badge easy">Старт · 5 мин</span>
            <strong style="font-size:15px;">Мини-спринт (5 задач)</strong>
            <span class="card-sub">SELECT, WHERE, ORDER BY, агрегаты. Отлично для разогрева.</span>
          </button>
          <button type="button" class="exam-mode-card ${examSetup.count === 5 && examSetup.diff === 'mix' ? 'selected' : ''}" data-ec="5" data-ed="mix">
            ${cardBgArt("streams")}<span class="badge mid">Стандарт · 5 мин</span>
            <strong style="font-size:15px;">Боевой спринт (5 задач)</strong>
            <span class="card-sub">Смешанный уровень от базовой выборки до GROUP BY и JOIN.</span>
          </button>
          <button type="button" class="exam-mode-card ${examSetup.count === 10 && examSetup.diff === 'hard' ? 'selected' : ''}" data-ec="10" data-ed="hard">
            ${cardBgArt("circuit")}<span class="badge hard">Профи · 10 мин</span>
            <strong style="font-size:15px;">Полный экзамен (10 задач)</strong>
            <span class="card-sub">Сложная фильтрация, HAVING, аналитика и объединение таблиц.</span>
          </button>
        </div>

        <button type="button" class="btn primary" id="startExamBtn">${ic('play', 14)}<span>Начать экзамен (${examSetup.count} задач)</span></button>
      </article>
    `;
    appEl.querySelectorAll('.exam-mode-card').forEach(b => {
      b.onclick = () => { examSetup = { count: Number(b.dataset.ec), diff: b.dataset.ed }; renderExamView(); };
    });
    document.getElementById('startExamBtn').onclick = startExamSprint;
    return;
  }

  if (examState.phase === 'done') {
    const correct = examState.answers.filter(a => a && a.ok).length;
    const total = examState.tasks.length;
    const pct = Math.round((correct / Math.max(1, total)) * 100);
    const spent = examState.totalSec - Math.max(0, examState.secLeft);
    const grade = pct >= 90 ? 'Отлично (Профи)' : pct >= 70 ? 'Хорошо (Зачёт)' : pct >= 50 ? 'Удовлетворительно' : 'Нужна практика';
    appEl.innerHTML = `
      <article class="card top-bar">${cardBgArt("aurora")}
        <div class="exam-report-top">
          <div>
            <span class="badge ${pct >= 70 ? 'easy' : 'med'}">${grade}</span>
            <h2 style="margin:8px 0 4px;font-size:22px;font-weight:800;">Экзамен завершён</h2>
            <div class="card-sub">Верно решено: <b>${correct} из ${total}</b> · Время: <b>${Math.floor(spent / 60)}м ${spent % 60}с</b> · Награда: <b>+${correct * 25} XP</b></div>
          </div>
          <div class="exam-score-big">${pct}%</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px;">
          <button type="button" class="btn primary" id="retryExamBtn">${ic('refresh', 14)}<span>Пройти ещё раз</span></button>
          <button type="button" class="btn" id="backExamSetupBtn">${ic('back', 14)}<span>Выбрать другой режим</span></button>
        </div>
      </article>
      <article class="card">
        <div class="card-head"><span class="card-title">${ic('book', 16)}<span>Разбор ответов</span></span></div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${examState.tasks.map((t, i) => {
            const ans = examState.answers[i];
            const ok = ans && ans.ok;
            return `<div class="exam-review-row ${ok ? 'ok' : 'bad'}">
              <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center;">
                <strong style="font-size:13.5px;">${i + 1}. ${esc(t.title)}</strong>
                <span class="badge ${ok ? 'easy' : 'med'}">${ok ? 'Верно' : 'Ошибка / Пропуск'}</span>
              </div>
              <div class="card-sub">Твой запрос:</div>
              <div class="exam-review-sql">${esc(ans?.sql || '— не отправлено —')}</div>
              ${!ok ? `<div class="card-sub">Эталон:</div><div class="exam-review-sql" style="color:var(--green-bright);">${esc(t.solution)}</div>` : ''}
            </div>`;
          }).join('')}
        </div>
      </article>
    `;
    document.getElementById('retryExamBtn').onclick = startExamSprint;
    document.getElementById('backExamSetupBtn').onclick = () => { examState = null; renderExamView(); };
    return;
  }

  // Active exam task
  const t = examState.tasks[examState.idx];
  const tbl = DB[t.table];
  const mm = String(Math.floor(Math.max(0, examState.secLeft) / 60)).padStart(2, '0');
  const ss = String(Math.max(0, examState.secLeft) % 60).padStart(2, '0');
  const curAns = examState.answers[examState.idx];

  appEl.innerHTML = `
    <div class="exam-hud">
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
        <span class="badge hard">Экзамен · Задача ${examState.idx + 1} / ${examState.tasks.length}</span>
        <div class="exam-dots">
          ${examState.tasks.map((_, i) => {
            const a = examState.answers[i];
            const cls = i === examState.idx ? 'cur' : (a ? (a.ok ? 'ok' : 'bad') : '');
            return `<span class="exam-dot ${cls}">${i + 1}</span>`;
          }).join('')}
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:10px;">
        <span class="exam-timer ${examState.secLeft <= 45 ? 'low' : ''}" id="examTimerEl">${mm}:${ss}</span>
        <button type="button" class="btn sm" id="finishExamEarlyBtn">Завершить</button>
      </div>
    </div>

    <div class="ws-grid">
      <div class="ws-col">
        <article class="card top-bar">${cardBgArt("streams")}
          <div class="card-head">
            <span class="card-title">${ic('timer', 16)}<span>${esc(t.title)}</span></span>
            <span class="badge ${t.cls}">${esc(t.level)}</span>
          </div>
          <div class="task-goal">
            <span class="task-goal-label">Задание экзамена (без подсказок)</span>
            <div class="task-goal-text">${t.desc}</div>
          </div>
        </article>
        <article class="card">
          <div class="card-head">
            <span class="card-title">${ic('table', 16)}<span>Таблица: ${esc(t.table)}</span></span>
            <span class="card-sub">${tbl.rows.length} строк</span>
          </div>
          <div class="tbl-wrap" style="max-height:240px;">${tableHtml({ columns: tbl.cols.map(c => c.name), rows: tbl.rows })}</div>
        </article>
      </div>

      <div class="ws-col">
        <article class="card">
          <div class="card-head"><span class="card-title">${ic('code', 16)}<span>Твой SQL-ответ</span></span></div>
          <div id="examPipeHost">${renderPipelineHtml(examState.sql)}</div>
          <div class="code-frame">
            <div class="code-editor-wrap">
              <div class="code-gutter" id="examGutter" aria-hidden="true">1<br>2<br>3<br>4</div>
              <div class="code-layer">
                <pre class="code-hl" id="examHl" aria-hidden="true"></pre>
                <textarea class="sql-textarea" id="examSqlInput" spellcheck="false">${esc(examState.sql)}</textarea>
              </div>
            </div>
            <div class="code-foot">
              <span class="card-sub">Ctrl + Enter — ответить</span>
              <div style="display:flex;gap:8px;">
                <button type="button" class="btn sm" id="examSkipBtn">Пропустить</button>
                <button type="button" class="btn primary" id="examSubmitBtn">${ic('play', 14)}<span>${examState.idx < examState.tasks.length - 1 ? 'Ответить и далее' : 'Ответить и завершить'}</span></button>
              </div>
            </div>
          </div>
          ${curAns && curAns.err ? `<div class="verdict show err" style="margin-top:12px;"><div class="verdict-msg">${ic('alert', 16)}<span>${esc(curAns.err)}</span></div></div>` : ''}
        </article>
      </div>
    </div>
  `;

  const ta = document.getElementById('examSqlInput');
  ta.oninput = () => { examState.sql = ta.value; };
  bindEditorSyntax('examSqlInput', 'examHl', 'examGutter', 'examPipeHost');

  function submitExamTask(skip) {
    const q = skip ? '' : ta.value.trim();
    let ok = false, err = '';
    if (!skip) {
      try {
        const res = runSQL(q);
        const exp = runSQL(t.solution);
        ok = diagnoseDiff(res, exp).ok;
      } catch (e) { err = e.message; }
    }
    examState.answers[examState.idx] = { sql: q, ok, err };
    if (examState.idx < examState.tasks.length - 1) {
      examState.idx++;
      examState.sql = `SELECT  FROM ${examState.tasks[examState.idx].table};`;
      renderExamView();
    } else {
      finishExamSprint();
    }
  }

  ta.onkeydown = e => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); submitExamTask(false); } };
  document.getElementById('examSubmitBtn').onclick = () => submitExamTask(false);
  document.getElementById('examSkipBtn').onclick = () => submitExamTask(true);
  document.getElementById('finishExamEarlyBtn').onclick = finishExamSprint;
}


let heroTickerId = null;
const HERO_QUERIES = [
  "SELECT students.name, orders.total FROM orders JOIN students ON orders.student_id = students.id;",
  "SELECT city, AVG(score) AS avg_score FROM students GROUP BY city ORDER BY avg_score DESC;",
  "SELECT students.name, products.title, orders.total FROM orders JOIN students ... JOIN products ...;",
  "SELECT category, COUNT(*) FROM products GROUP BY category HAVING COUNT(*) > 1;"
];
function startHeroTicker() {
  if (heroTickerId) { clearInterval(heroTickerId); heroTickerId = null; }
  const el = document.getElementById('heroSqlTicker');
  if (!el) return;
  let i = 0;
  heroTickerId = setInterval(() => {
    const t = document.getElementById('heroSqlTicker');
    if (!t) { clearInterval(heroTickerId); heroTickerId = null; return; }
    i = (i + 1) % HERO_QUERIES.length;
    t.style.animation = 'none';
    void t.offsetWidth;
    t.textContent = HERO_QUERIES[i];
    t.style.animation = '';
  }, 3400);
}


/* ---------------- VIEW: BEGINNER ONBOARDING ("С НУЛЯ") ---------------- */
let introStep = 0;
let introAnatomyIdx = 0;
let introDemoRan = false;

function renderIntroView() {
  const steps = [
    { num: 'Шаг 1', short: 'Что такое БД?' },
    { num: 'Шаг 2', short: 'Что такое SQL?' },
    { num: 'Шаг 3', short: 'Из чего запрос?' },
    { num: 'Шаг 4', short: 'Ключи PK и FK' },
    { num: 'Шаг 5', short: 'Как учиться здесь' }
  ];

  const anatomy = [
    { tok: 'SELECT name, score', title: 'SELECT — ЧТО показать', desc: 'Говорит базе, какие именно столбцы вывести. Если написать звёздочку *, база покажет вообще все столбцы таблицы.' },
    { tok: 'FROM students', title: 'FROM — ОТКУДА взять', desc: 'Указывает имя таблицы, из которой мы берём данные. В нашем тренажёре их три: students (ученики), products (товары) и orders (заказы).' },
    { tok: 'WHERE score >= 90', title: 'WHERE — КАКИЕ строки оставить', desc: 'Фильтр: база проверяет каждую строку и оставляет только те, где условие верно (например, балл 90 и выше).' },
    { tok: 'ORDER BY score DESC', title: 'ORDER BY — КАК отсортировать', desc: 'Расставляет найденные строки по порядку: ASC — от меньшего к большему, DESC — от большего к меньшему (топ лидеров).' }
  ];

  let bodyHtml = '';
  if (introStep === 0) {
    bodyHtml = `
      <div class="intro-grid">
        <article class="card top-bar">${cardBgArt('waves')}
          <div class="card-head"><span class="card-title">${ic('db', 16)}<span>Шаг 1. Что такое база данных (БД)?</span></span></div>
          <p class="card-sub" style="font-size:13.5px;color:var(--text);line-height:1.65;">
            Представь обычный <b>школьный журнал</b> или <b>каталог интернет-магазина</b>. Если записывать всех учеников и покупки вперемешку на одном листе, ты ничего не найдёшь. <b>База данных (БД)</b> — это электронное хранилище, где вся информация разложена по полочкам — в <b>таблицы</b>.
          </p>
          <div class="intro-term-list">
            <div class="intro-term"><strong>Таблица (Table)</strong><p>Отдельный список для одного типа объектов. Например: таблица <code>students</code> хранит только учеников, а <code>products</code> — только товары.</p></div>
            <div class="intro-term"><strong>Столбец / Поле (Column)</strong><p>Характеристика объекта: имя (<code>name</code>), балл (<code>score</code>), город (<code>city</code>). У каждого столбца есть тип: текст (<code>TEXT</code>) или число (<code>INT</code>).</p></div>
            <div class="intro-term"><strong>Строка / Запись (Row)</strong><p>Один конкретный объект — например, вся информация об одном ученике (Жахонгир, группа A1, балл 96, город Ургенч).</p></div>
          </div>
        </article>
        <article class="card">
          <div class="card-head"><span class="card-title">${ic('table', 16)}<span>Как выглядит таблица students</span></span></div>
          <div class="card-sub">Верхняя строка — названия <b>столбцов</b>. Каждая строка ниже — один <b>ученик</b>.</div>
          <table class="mini-demo-tbl">
            <thead><tr><th>id</th><th>name</th><th>score</th><th>city</th></tr></thead>
            <tbody>
              <tr class="hl"><td>1</td><td>Жахонгир</td><td>96</td><td>Ургенч</td></tr>
              <tr><td>2</td><td>Суннатилло</td><td>84</td><td>Хива</td></tr>
              <tr><td>3</td><td>Умар</td><td>72</td><td>Ургенч</td></tr>
            </tbody>
          </table>
          <div class="task-goal" style="margin-top:14px;">
            <span class="task-goal-label">Запомни просто</span>
            <div class="task-goal-text">База данных = папка с таблицами. Таблица = столбцы (свойства) + строки (конкретные записи).</div>
          </div>
        </article>
      </div>`;
  } else if (introStep === 1) {
    bodyHtml = `
      <div class="intro-grid">
        <article class="card top-bar">${cardBgArt('orbits')}
          <div class="card-head"><span class="card-title">${ic('code', 16)}<span>Шаг 2. Что такое SQL и зачем он нужен?</span></span></div>
          <p class="card-sub" style="font-size:13.5px;color:var(--text);line-height:1.65;">
            <b>SQL</b> (читается «эс-кью-эль» — <i>Structured Query Language</i>) — это специальный язык, на котором люди общаются с базами данных. Когда в таблице 5 строк, её можно посмотреть глазами. А когда в Instagram, банке или магазине <b>10 миллионов строк</b> — вручную ничего не найдёшь. SQL находит ответ за миллисекунду!
          </p>
          <div class="intro-term-list">
            <div class="intro-term"><strong>1. Искать и фильтровать (SELECT / WHERE)</strong><p>Например: «Покажи всех учеников из Ургенча с баллом выше 90».</p></div>
            <div class="intro-term"><strong>2. Считать отчёты (COUNT / SUM / AVG / GROUP BY)</strong><p>Например: «Посчитай общую выручку по каждой категории товаров».</p></div>
            <div class="intro-term"><strong>3. Добавлять и менять данные (INSERT / UPDATE / DELETE)</strong><p>Зарегистрировать нового ученика, обновить цену товара или удалить отменённый заказ.</p></div>
          </div>
        </article>
        <article class="card">
          <div class="card-head"><span class="card-title">${ic('sparkle', 16)}<span>Человеческий язык → SQL</span></span></div>
          <div class="intro-term-list" style="margin-top:0;">
            <div class="intro-term">
              <strong>По-русски:</strong>
              <p>«Покажи имена и баллы всех учеников»</p>
            </div>
            <div class="theory-example">SELECT name, score FROM students;<span class="cm">-- SQL читается почти как обычное английское предложение!</span></div>
            <div class="intro-term">
              <strong>Важные правила для новичка:</strong>
              <p>• Слова-команды (<code>SELECT</code>, <code>FROM</code>) принято писать БОЛЬШИМИ буквами, чтобы код легко читался.<br>• Текст в условиях всегда берётся в одинарные кавычки: <code>'Ургенч'</code>.<br>• Числа пишутся без кавычек: <code>90</code>.<br>• В конце запроса ставится точка с запятой <code>;</code>.</p>
            </div>
          </div>
        </article>
      </div>`;
  } else if (introStep === 2) {
    const curA = anatomy[introAnatomyIdx] || anatomy[0];
    bodyHtml = `
      <article class="card top-bar">${cardBgArt('streams')}
        <div class="card-head">
          <div>
            <span class="card-title">${ic('book', 16)}<span>Шаг 3. Анатомия SQL-запроса (нажми на любую часть)</span></span>
            <div class="card-sub" style="margin-top:3px;">Любой SQL-запрос собирается из понятных кирпичиков в строгом порядке.</div>
          </div>
        </div>
        <div class="anatomy-row" id="anatomyRow">
          ${anatomy.map((a, i) => `<button type="button" class="anatomy-chip ${i === introAnatomyIdx ? 'active' : ''}" data-ai="${i}">${esc(a.tok)}</button>`).join('')}
        </div>
        <div class="anatomy-explain">
          <strong style="display:block;font-size:14px;color:var(--accent-2);margin-bottom:4px;">${esc(curA.title)}</strong>
          <div>${esc(curA.desc)}</div>
        </div>
        <div class="task-goal" style="margin-top:14px;">
          <span class="task-goal-label">Порядок, который нельзя путать</span>
          <div class="task-goal-text"><code>SELECT</code> (что) → <code>FROM</code> (откуда) → <code>WHERE</code> (фильтр) → <code>GROUP BY</code> (группы) → <code>ORDER BY</code> (сортировка) → <code>LIMIT</code> (сколько строк)</div>
        </div>
      </article>`;
  } else if (introStep === 3) {
    bodyHtml = `
      <div class="intro-grid">
        <article class="card top-bar">${cardBgArt('circuit')}
          <div class="card-head"><span class="card-title">${ic('key', 16)}<span>Шаг 4. Зачем 3 таблицы и что такое PK / FK?</span></span></div>
          <p class="card-sub" style="font-size:13.5px;color:var(--text);line-height:1.65;">
            Если ученик сделал 50 покупок, неудобно каждый раз заново писать его имя, город и группу. Поэтому данные делят на связанные таблицы и соединяют по номерам — <b>ключам</b>.
          </p>
          <div class="intro-term-list">
            <div class="intro-term"><strong>PK — Primary Key (Первичный ключ)</strong><p>Уникальный номер каждой строки (как номер паспорта). У Жахонгира <code>students.id = 1</code>, и второго ученика с <code>id = 1</code> быть не может.</p></div>
            <div class="intro-term"><strong>FK — Foreign Key (Внешний ключ)</strong><p>Ссылка на PK другой таблицы. В таблице заказов <code>orders</code> записано <code>student_id = 1</code> — значит заказ сделал ученик с <code>id = 1</code> (Жахонгир)!</p></div>
            <div class="intro-term"><strong>JOIN — объединение по ключам</strong><p>Команда <code>JOIN</code> склеивает <code>orders</code> и <code>students</code> по правилу <code>orders.student_id = students.id</code>, чтобы в отчёте сразу было видно имя покупателя.</p></div>
          </div>
        </article>
        <article class="card">
          <div class="card-head"><span class="card-title">${ic('db', 16)}<span>Наши 3 учебные таблицы</span></span></div>
          <div class="intro-term-list" style="margin-top:0;">
            <div class="intro-term"><strong>1. students (Ученики)</strong><p><code>id (PK)</code>, <code>name</code>, <code>group_name</code>, <code>score</code>, <code>typing_cpm</code>, <code>city</code></p></div>
            <div class="intro-term"><strong>2. products (Товары и курсы)</strong><p><code>id (PK)</code>, <code>title</code>, <code>category</code>, <code>price</code>, <code>stock</code></p></div>
            <div class="intro-term"><strong>3. orders (Заказы)</strong><p><code>id (PK)</code>, <code>student_id (FK → students.id)</code>, <code>product_id (FK → products.id)</code>, <code>qty</code>, <code>total</code>, <code>status</code></p></div>
          </div>
        </article>
      </div>`;
  } else {
    const demoRes = introDemoRan ? runSQL('SELECT name, score, city FROM students WHERE score >= 90 ORDER BY score DESC;') : null;
    bodyHtml = `
      <div class="intro-grid">
        <article class="card top-bar">${cardBgArt('aurora')}
          <div class="card-head"><span class="card-title">${ic('award', 16)}<span>Шаг 5. Как приступить к обучению здесь?</span></span></div>
          <div class="intro-term-list" style="margin-top:0;">
            <div class="intro-term"><strong>1. Если ты совсем новичок — выбери режим «Из блоков»</strong><p>В каждом уроке есть переключатель «Код / Из блоков». Сначала собирай команды из готовых карточек, чтобы привыкнуть к порядку слов.</p></div>
            <div class="intro-term"><strong>2. Не бойся ошибок — база подскажет сама</strong><p>Если таблица не совпала, красным подсветятся отличия, а кнопки «Подсказка», «Шаблон» и «ИИ-разбор» объяснят, что исправить.</p></div>
            <div class="intro-term"><strong>3. Закончились уроки? Открой «ИИ-учитель»</strong><p>Он объяснит любую тему в чате и создаст бесконечное число новых задач твоего уровня. А в «Экзамене» можно проверить себя на время!</p></div>
          </div>
        </article>
        <article class="card">
          <div class="card-head"><span class="card-title">${ic('play', 16)}<span>Попробуй первый запуск прямо сейчас</span></span></div>
          <div class="theory-example">SELECT name, score, city FROM students WHERE score >= 90 ORDER BY score DESC;<span class="cm">-- Найдёт отличников (балл ≥ 90) по убыванию</span></div>
          <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn primary sm" id="runIntroDemoBtn">${ic('play', 13)}<span>Запустить пример</span></button>
            <button type="button" class="btn good sm" id="finishIntroBtn">${ic('check', 14)}<span>Всё понятно — начать Урок 1!</span></button>
          </div>
          <div class="tbl-wrap" style="margin-top:12px;">
            ${demoRes ? tableHtml(demoRes) : '<div class="empty-box" style="padding:18px;">Нажми «Запустить пример», чтобы увидеть, как SQL мгновенно фильтрует таблицу.</div>'}
          </div>
        </article>
      </div>`;
  }

  appEl.innerHTML = `
    <div class="ws-top">
      <div class="ws-crumb">
        <button type="button" class="btn sm" id="introBackCourse">${ic('back', 14)}<span>К карте курса</span></button>
        <span class="badge easy">Вводный курс · С нуля</span>
      </div>
      <div class="ws-lesson-nav">
        <button type="button" class="btn sm" id="introPrevBtn" ${introStep <= 0 ? 'disabled' : ''}>${ic('back', 13)}<span>Назад</span></button>
        <span class="card-sub">Шаг ${introStep + 1} из ${steps.length}</span>
        ${introStep < steps.length - 1
          ? `<button type="button" class="btn primary sm" id="introNextBtn"><span>Далее</span>${ic('next', 13)}</button>`
          : `<button type="button" class="btn good sm" id="introDoneTopBtn"><span>К Уроку 1</span>${ic('next', 13)}</button>`}
      </div>
    </div>

    <div class="intro-steps-bar" id="introStepsBar">
      ${steps.map((s, i) => `<button type="button" class="intro-step-pill ${i === introStep ? 'active' : ''}" data-is="${i}"><small>${s.num}</small><strong>${s.short}</strong></button>`).join('')}
    </div>

    ${bodyHtml}
  `;

  function completeIntroAndStart() {
    if (!saved.introDone) {
      saved.introDone = true;
      saved.xp += 10;
      persist();
      updateTopStats();
      showXpBurst('+10 XP · База изучена!');
      launchCelebration();
    }
    openLesson(1);
  }

  document.getElementById('introBackCourse').onclick = () => { view = 'course'; render(); };
  document.getElementById('introPrevBtn').onclick = () => { if (introStep > 0) { introStep--; renderIntroView(); } };
  const nBtn = document.getElementById('introNextBtn');
  if (nBtn) nBtn.onclick = () => { if (introStep < steps.length - 1) { introStep++; renderIntroView(); } };
  const dtBtn = document.getElementById('introDoneTopBtn');
  if (dtBtn) dtBtn.onclick = completeIntroAndStart;
  document.querySelectorAll('#introStepsBar [data-is]').forEach(b => {
    b.onclick = () => { introStep = Number(b.dataset.is); renderIntroView(); };
  });
  document.querySelectorAll('#anatomyRow [data-ai]').forEach(b => {
    b.onclick = () => { introAnatomyIdx = Number(b.dataset.ai); renderIntroView(); };
  });
  const demoBtn = document.getElementById('runIntroDemoBtn');
  if (demoBtn) demoBtn.onclick = () => { introDemoRan = true; renderIntroView(); };
  const finBtn = document.getElementById('finishIntroBtn');
  if (finBtn) finBtn.onclick = completeIntroAndStart;
}

function render() {
  renderNav();
  updateTopStats();
  if (view === 'course') renderCourse();
  else if (view === 'intro') renderIntroView();
  else if (view === 'lesson') renderLesson();
  else if (view === 'exam') renderExamView();
  else if (view === 'ai') renderAiTeacherView();
  else if (view === 'schema') renderSchemaView();
  else if (view === 'cheat') renderCheatView();
  else renderSandbox();
  bindSpotlights();
  startHeroTicker();
}

/* ---------------- Init ---------------- */


rootEl.querySelector('#sqlCancelReset').onclick = () => {
  rootEl.querySelector('#sqlResetModal').classList.remove('open');
};
rootEl.querySelector('#sqlConfirmReset').onclick = () => {
  saved.solved = [];
  saved.xp = 0;
  persist();
  rootEl.querySelector('#sqlResetModal').classList.remove('open');
  render();
  showXpBurst('Прогресс сброшен');
};
rootEl.querySelector('#sqlResetModal').onclick = e => {
  if (e.target.id === 'resetModal') e.currentTarget.classList.remove('open');
};
render();
loadCloudProgress();
return function cleanupSqlLab() { stopExamTimer(); if (heroTickerId) { clearInterval(heroTickerId); heroTickerId = null; } };

    })();

    placeInd();

    return function unmountAll() {
      navObs.disconnect();
      window.removeEventListener('resize', onResize);
      rootEl.removeEventListener('pointerdown', onRipple, true);
      if (typeof appCleanup === 'function') appCleanup();
    };
  }

  function SqlTrainerLMS(props) {
    const hostRef = React.useRef(null);
    const isLight = props && props.theme === 'light';

    React.useEffect(() => {
      ensureSqlStyles();
      if (!hostRef.current) return;
      return mountSqlLab(hostRef.current);
    }, []);

    return React.createElement('div', {
      ref: hostRef,
      className: 'sqllab-root',
      'data-theme': isLight ? 'light' : 'dark'
    });
  }

  window.SqlTrainerLMS = SqlTrainerLMS;
})();
