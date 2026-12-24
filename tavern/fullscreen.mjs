/*!
 * Innerworld — Official Hot-Update Module
 * Copyright (c) 2026 777 (QiQiQi). All Rights Reserved.
 * Author / Rights Holder: 777 (QiQiQi)
 *
 * ANTI-RIPPING & ANTI-EXTRACTION NOTICE:
 * Unauthorized card ripping, unpacking, decompilation, reverse engineering,
 * scraping, asset or prompt extraction, repackaging, redistribution, resale,
 * or AI training using this file — in whole or in part — is strictly prohibited
 * without prior written permission from 777 (QiQiQi).
 * Personal play inside SillyTavern via official release channels only.
 * Removing, altering, or obscuring this copyright notice is prohibited.
 */


  const WORK_TITLE = "Innerworld · 星权圣陆";
  const WORK_SUBTITLE = 'INNERWORLD · STAR-VEIN EXPEDITION V5.2';
  const COVER_IMAGE_URL = new URL('../assets/cover.webp', import.meta.url).href;
  const HIDDEN_ATTR = 'data-iw-fullscreen-hidden';
  const SINGLETON_KEY = '__IW_LAYER0_CONTROLLER__';
  const BUILD_REV = 2026122502;
  const VALID_SKINS = ['皇廷金卷', '熔炉赤卷', '灵樱翠卷', '田园封印', '黑金圣谕', '暗曜星冕', '纯净原生态'];
  const BRIDGE_KEYS = [
    'SillyTavern', 'Mvu', 'AGDivineEye', 'getAllVariables', 'getVariables', 'updateVariablesWith',
    'waitGlobalInitialized', 'tavern_events', 'triggerSlash', 'setChatMessages', 'getChatMessages',
    'getLastMessageId', 'getCurrentMessageId', 'eventOn', 'eventEmit', 'toastr'
  ];

  function resolveHostWindow() {
    try { if (window.document && window.document.getElementById('chat')) return window; } catch (_) {}
    try { if (window.parent && window.parent !== window && window.parent.document && window.parent.document.getElementById('chat')) return window.parent; } catch (_) {}
    try { if (window.top && window.top !== window && window.top.document && window.top.document.getElementById('chat')) return window.top; } catch (_) {}
    return (window.parent && window.parent !== window) ? window.parent : window;
  }

  const P = resolveHostWindow();
  const D = P.document || document;

  function resolveGlobalFn(name) {
    try { if (typeof window !== 'undefined' && typeof window[name] === 'function') return window[name].bind(window); } catch (_) {}
    try { if (typeof globalThis !== 'undefined' && typeof globalThis[name] === 'function') return globalThis[name].bind(globalThis); } catch (_) {}
    try { if (P && typeof P[name] === 'function') return P[name].bind(P); } catch (_) {}
    return null;
  }

  if (P[SINGLETON_KEY] && typeof P[SINGLETON_KEY].teardown === 'function') {
    try { P[SINGLETON_KEY].teardown(); } catch (_) {}
  }

  let cachedStoryHtml = '';
  const APP_HTML_URL = new URL('../app/Innerworld_App.html', import.meta.url).href;
  async function loadStoryHtmlText() {
    if (cachedStoryHtml) return cachedStoryHtml;
    const resp = await fetch(APP_HTML_URL);
    if (!resp.ok) throw new Error('HTTP ' + resp.status + ' when loading ' + APP_HTML_URL);
    cachedStoryHtml = await resp.text();
    return cachedStoryHtml;
  }

  let currentMode = 'chat'; // 'chat' | 'cover' | 'story'
  let isTransitioning = false;
  let topLaunchBar = null;
  let stageRoot = null;
  let storyIframe = null;
  let storyLoaded = false;
  let portalVeil = null;
  let styleEl = null;
  let isDestroyed = false;
  let watchTimer = null;
  let topBarResizeObserver = null;
  let skinCycleIdx = 0;
  const hiddenHostNodes = new Set();
  const cleanupCallbacks = [];
  const pendingTimers = new Set();

  const initialCtx = (() => {
    try {
      const st = (P && P.SillyTavern) || (typeof SillyTavern !== 'undefined' ? SillyTavern : null);
      return (st && typeof st.getContext === 'function') ? st.getContext() : null;
    } catch (_) { return null; }
  })();
  const initialCharId = initialCtx ? initialCtx.characterId : undefined;
  const initialGroupId = initialCtx ? initialCtx.groupId : undefined;

  function isInnerworldCharObj(ch) {
    if (!ch || typeof ch !== 'object') return false;
    const nm = String(ch.name || (ch.data && ch.data.name) || '');
    const world = String((ch.data && ch.data.extensions && ch.data.extensions.world) || '');
    const desc = String(ch.description || (ch.data && ch.data.description) || '').slice(0, 500);
    const hay = nm + ' ' + world + ' ' + desc;
    return hay.indexOf('神陨') !== -1 || hay.indexOf('妄星') !== -1 || hay.indexOf('星权圣陆') !== -1
      || hay.indexOf('Innerworld') !== -1 || hay.indexOf('阿斯特蕾亚') !== -1
      || hay.indexOf('神香') !== -1 || hay.indexOf('倒转八方') !== -1 || hay.indexOf('四方圣谕') !== -1;
  }

  function isTargetCardActive() {
    try {
      const st = (P && P.SillyTavern) || (typeof SillyTavern !== 'undefined' ? SillyTavern : null);
      if (!st || typeof st.getContext !== 'function') return true;
      const ctx = st.getContext();
      if (!ctx) return false;
      if (initialGroupId && String(ctx.groupId || '') === String(initialGroupId)) return true;
      if (ctx.groupId) {
        const groups = Array.isArray(ctx.groups) ? ctx.groups : [];
        const grp = groups.find((g) => g && String(g.id) === String(ctx.groupId));
        const members = Array.isArray(grp && grp.members) ? grp.members : [];
        const chars = Array.isArray(ctx.characters) ? ctx.characters : [];
        return members.some((av) => {
          const m = chars.find((c) => c && (c.avatar === av || c.name === av));
          return isInnerworldCharObj(m);
        });
      }
      const chid = ctx.characterId;
      if (chid === undefined || chid === null || chid === '' || Number(chid) < 0) return false;
      if (initialCharId !== undefined && initialCharId !== null && String(chid) === String(initialCharId)) return true;
      const ch = ctx.characters && ctx.characters[chid];
      if (ch) return isInnerworldCharObj(ch);
      return true;
    } catch (_) {
      return true;
    }
  }

  function prefersReducedMotion() {
    try { return Boolean(P.matchMedia && P.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (_) { return false; }
  }

  function syncHostTopBarOffset() {
    let offset = 0;
    try {
      const topHolder = D.getElementById('top-settings-holder') || D.getElementById('top-bar');
      if (topHolder) {
        const r = topHolder.getBoundingClientRect();
        if (r.height > 0 && r.bottom > 0 && r.top <= 4) {
          offset = Math.min(88, Math.max(0, Math.round(r.bottom)));
        }
      }
    } catch (_) {}
    try { D.documentElement.style.setProperty('--iw-host-topbar-offset', offset + 'px'); } catch (_) {}
  }

  function ensureTopBarObserver() {
    if (topBarResizeObserver || typeof P.ResizeObserver !== 'function') return;
    const topHolder = D.getElementById('top-settings-holder') || D.getElementById('top-bar');
    if (!topHolder) return;
    topBarResizeObserver = new P.ResizeObserver(() => syncHostTopBarOffset());
    try { topBarResizeObserver.observe(topHolder); } catch (_) {}
  }

  function injectHostStyles() {
    styleEl = D.getElementById('iw-beta38-host-style');
    if (!styleEl) {
      styleEl = D.createElement('style');
      styleEl.id = 'iw-beta38-host-style';
      D.head.appendChild(styleEl);
    }
    styleEl.textContent = `
      [${HIDDEN_ATTR}="true"] { display: none !important; }
      .iw-fs-topbar {
        position: relative;
        flex: 0 0 auto;
        width: 100%;
        padding: 6px 12px;
        background: linear-gradient(90deg, #0d101d 0%, #1d1322 50%, #0d101d 100%);
        border-bottom: 1.5px solid rgba(234, 179, 8, 0.52);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 7px;
        z-index: 25;
        box-sizing: border-box;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.42);
      }
      .iw-mode-indicator {
        font-size: 11.5px;
        font-weight: 700;
        color: #fde68a;
        padding: 4px 10px;
        border-radius: 999px;
        background: rgba(234, 179, 8, 0.12);
        border: 1px solid rgba(234, 179, 8, 0.4);
        display: inline-flex;
        align-items: center;
        gap: 5px;
        white-space: nowrap;
      }
      .iw-fs-open-btn, .iw-fs-sub-btn, .iw-fs-back-btn {
        min-width: 44px;
        min-height: 38px;
        padding: 6px 14px;
        border-radius: 999px;
        border: 1.5px solid #f59e0b;
        background: linear-gradient(135deg, #9f1239 0%, #be123c 52%, #b45309 100%);
        color: #fff8eb;
        font-family: 'Noto Serif SC', 'PingFang SC', 'Microsoft YaHei', sans-serif;
        font-size: 12.8px;
        font-weight: 700;
        letter-spacing: 0.03em;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        box-shadow: 0 4px 15px rgba(190, 18, 60, 0.38);
        transition: transform 0.18s ease, filter 0.18s ease, box-shadow 0.18s ease;
        white-space: nowrap;
      }
      .iw-fs-sub-btn {
        min-height: 34px;
        padding: 5px 11px;
        font-size: 12px;
        border-color: rgba(234, 179, 8, 0.48);
        background: rgba(17, 22, 37, 0.92);
        color: #fde68a;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
      }
      .iw-fs-back-btn {
        min-height: 44px;
        border-color: #fde047;
        background: linear-gradient(135deg, #1e293b 0%, #3b1d2e 100%);
        color: #fef3c7;
        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.5);
      }
      .iw-fs-open-btn:hover, .iw-fs-sub-btn:hover, .iw-fs-back-btn:hover {
        filter: brightness(1.14);
        transform: translateY(-1px);
      }
      .iw-fs-open-btn:focus-visible, .iw-fs-sub-btn:focus-visible, .iw-fs-back-btn:focus-visible, .iw-fs-cover-card:focus-visible {
        outline: 3px solid #fde047 !important;
        outline-offset: 3px !important;
      }
      /* ====== 全视口 2D 舞台层 ====== */
      #iw-beta38-stage {
        position: fixed !important;
        top: var(--iw-host-topbar-offset, 0px) !important;
        right: 0 !important;
        bottom: 0 !important;
        left: 0 !important;
        width: 100% !important;
        height: calc(100vh - var(--iw-host-topbar-offset, 0px)) !important;
        height: calc(100dvh - var(--iw-host-topbar-offset, 0px)) !important;
        z-index: 2500 !important;
        background: radial-gradient(circle at 50% 22%, #1d1528 0%, #070b15 74%);
        display: none !important;
        flex-direction: column !important;
        overflow: hidden !important;
        box-sizing: border-box !important;
      }
      #iw-beta38-stage.active { display: flex !important; }
      .iw-fs-story-hostbar {
        flex: 0 0 auto;
        width: 100%;
        padding: 5px 12px;
        background: linear-gradient(90deg, #0b0f1c 0%, #221324 50%, #0b0f1c 100%);
        border-bottom: 1.5px solid rgba(234, 179, 8, 0.52);
        display: none;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-wrap: wrap;
        box-sizing: border-box;
        z-index: 12;
      }
      .iw-fs-hostbar-left {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
        min-width: 0;
      }
      .iw-fs-hostbar-title {
        font-family: 'Noto Serif SC', 'Microsoft YaHei', serif;
        font-size: 12.6px;
        font-weight: 800;
        color: #fde047;
        letter-spacing: 0.05em;
        white-space: nowrap;
      }
      .iw-fs-story-wrap {
        position: relative;
        flex: 1 1 auto !important;
        min-height: 0 !important;
        width: 100% !important;
        height: 100% !important;
        display: none;
        flex-direction: column;
        overflow-y: auto;
        overscroll-behavior: contain;
      }
      .iw-fs-iframe {
        width: 100% !important;
        min-height: 100%;
        border: 0 !important;
        display: block !important;
        background: #070b15;
      }
      .iw-fs-cover-wrap {
        margin: auto;
        width: 100%;
        max-width: 896px;
        padding: 16px;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 14px;
      }
      .iw-fs-cover-card {
        position: relative;
        width: 100%;
        max-width: 864px;
        aspect-ratio: 16 / 9;
        border-radius: 14px;
        overflow: hidden;
        border: 2px solid rgba(250, 204, 21, 0.75);
        background: #0d1324;
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.85);
        cursor: pointer;
        padding: 0;
        text-align: left;
        display: block;
      }
      .iw-fs-cover-card > img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        transition: transform 0.38s ease;
      }
      .iw-fs-cover-card:hover > img { transform: scale(1.025); }
      .iw-fs-cover-scrim {
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(4,7,16,0.06) 0%, rgba(4,7,16,0.42) 52%, rgba(4,7,16,0.95) 100%);
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        padding: 20px 24px;
        color: #f8fafc;
      }
      .iw-fs-cover-fallback {
        display: none;
        position: absolute;
        inset: 0;
        background: #0f172a;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 12px;
        color: #fde047;
        padding: 20px;
        text-align: center;
      }
      .iw-fs-cover-card.is-broken > img, .iw-fs-cover-card.is-broken .iw-fs-cover-scrim { display: none; }
      .iw-fs-cover-card.is-broken .iw-fs-cover-fallback { display: flex; }

      /* ====== 动态次元星轨折跃 / 圣典书卷归位 转场特效层 ====== */
      @keyframes iwSpinCw { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      @keyframes iwSpinCcw { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
      @keyframes iwShockwave {
        0% { transform: scale(0.35); opacity: 0.95; }
        100% { transform: scale(2.35); opacity: 0; }
      }
      @keyframes iwSweepBeam {
        0% { transform: translateX(-120%) skewX(-22deg); opacity: 0; }
        35% { opacity: 0.85; }
        100% { transform: translateX(120%) skewX(-22deg); opacity: 0; }
      }
      @keyframes iwStageIrisIn {
        0% { clip-path: circle(7% at 50% 50%); transform: scale(1.035); opacity: 0.35; }
        100% { clip-path: circle(145% at 50% 50%); transform: scale(1); opacity: 1; }
      }
      @keyframes iwStageFoldOut {
        0% { transform: scale(1) translateY(0); opacity: 1; }
        100% { transform: scale(0.962) translateY(12px); opacity: 0; }
      }
      @keyframes iwChatWarpOut {
        0% { transform: scale(1) translateY(0); filter: blur(0px); opacity: 1; }
        100% { transform: scale(0.965) translateY(8px); filter: blur(4px); opacity: 0; }
      }
      @keyframes iwChatUnfurlIn {
        0% { transform: translateY(-12px) scale(0.985); opacity: 0; }
        100% { transform: translateY(0) scale(1); opacity: 1; }
      }
      .iw-chat-warping-out { animation: iwChatWarpOut 0.27s cubic-bezier(0.4, 0, 0.2, 1) forwards !important; }
      .iw-chat-unfurling-in { animation: iwChatUnfurlIn 0.34s cubic-bezier(0.16, 1, 0.3, 1) forwards !important; }
      .iw-stage-iris-in { animation: iwStageIrisIn 0.42s cubic-bezier(0.16, 1, 0.3, 1) forwards !important; }
      .iw-stage-fold-out { animation: iwStageFoldOut 0.24s cubic-bezier(0.4, 0, 0.2, 1) forwards !important; }

      #iw-portal-veil {
        position: fixed !important;
        inset: 0 !important;
        z-index: 2147483645 !important;
        pointer-events: none !important;
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        justify-content: center !important;
        overflow: hidden !important;
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.22s ease, visibility 0.22s ease;
      }
      #iw-portal-veil.is-active {
        opacity: 1;
        visibility: visible;
      }
      #iw-portal-veil.mode-to-2d {
        background: radial-gradient(circle at 50% 50%, rgba(190, 18, 60, 0.36) 0%, rgba(15, 23, 42, 0.92) 56%, rgba(5, 8, 17, 0.97) 100%);
        backdrop-filter: blur(8px);
      }
      #iw-portal-veil.mode-to-prose {
        background: radial-gradient(circle at 50% 50%, rgba(217, 169, 76, 0.32) 0%, rgba(26, 20, 31, 0.92) 58%, rgba(9, 8, 14, 0.97) 100%);
        backdrop-filter: blur(7px);
      }
      .iw-portal-beam {
        position: absolute;
        inset: 0;
        background: linear-gradient(90deg, transparent 0%, rgba(253, 224, 71, 0.24) 50%, transparent 100%);
        animation: iwSweepBeam 0.62s ease-in-out forwards;
      }
      .iw-portal-ring-box {
        position: relative;
        width: 148px;
        height: 148px;
        display: grid;
        place-items: center;
      }
      .iw-portal-shock {
        position: absolute;
        inset: 10px;
        border-radius: 50%;
        border: 2px solid rgba(253, 224, 71, 0.78);
        box-shadow: 0 0 32px rgba(234, 179, 8, 0.55);
        animation: iwShockwave 0.62s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }
      .iw-portal-kicker {
        margin-top: 14px;
        font-size: 11px;
        font-weight: 800;
        letter-spacing: 3.5px;
        color: #fde047;
        text-transform: uppercase;
      }
      .iw-portal-headline {
        margin-top: 5px;
        font-family: 'Noto Serif SC', 'STZhongsong', Georgia, serif;
        font-size: clamp(16px, 2.4vw, 22px);
        font-weight: 800;
        letter-spacing: 2px;
        color: #ffffff;
        text-shadow: 0 2px 18px rgba(234, 179, 8, 0.65);
      }
      .iw-portal-sub {
        margin-top: 4px;
        font-size: 12px;
        color: #cbd5e1;
      }
      @media (max-width: 640px) {
        .iw-fs-topbar {
          padding: 5px 8px;
          gap: 6px;
          flex-wrap: nowrap;
          justify-content: flex-start;
          overflow-x: auto;
          scrollbar-width: none;
        }
        .iw-fs-topbar::-webkit-scrollbar { display: none; }
        .iw-fs-open-btn, .iw-fs-sub-btn { padding: 5px 10px; font-size: 11.5px; min-height: 34px; flex-shrink: 0; }
        .iw-fs-back-btn { min-height: 44px; padding: 6px 11px; font-size: 11.8px; }
      }
    `;
  }

  function ensurePortalVeil() {
    if (portalVeil && D.body && D.body.contains(portalVeil)) return portalVeil;
    portalVeil = D.getElementById('iw-portal-veil') || D.createElement('div');
    portalVeil.id = 'iw-portal-veil';
    (D.body || D.documentElement).appendChild(portalVeil);
    return portalVeil;
  }

  function playModeTransition(direction, titleText, subText, onMidpointSwap, onDone) {
    if (prefersReducedMotion()) {
      try { onMidpointSwap(); } catch (_) {}
      if (onDone) onDone();
      return;
    }
    const veil = ensurePortalVeil();
    const isTo2D = direction === 'to-2d';
    veil.className = isTo2D ? 'mode-to-2d' : 'mode-to-prose';
    veil.innerHTML = `
      <div class="iw-portal-beam"></div>
      <div class="iw-portal-ring-box">
        <div class="iw-portal-shock"></div>
        <svg width="144" height="144" viewBox="0 0 144 144" style="position:absolute;inset:2px;animation:${isTo2D ? 'iwSpinCw' : 'iwSpinCcw'} 2.6s linear infinite;">
          <circle cx="72" cy="72" r="64" fill="none" stroke="#fde047" stroke-width="1.6" stroke-dasharray="6 6" opacity="0.85" />
          <circle cx="72" cy="72" r="54" fill="none" stroke="#fda4af" stroke-width="1.1" opacity="0.55" />
          <polygon points="72,10 86,58 134,72 86,86 72,134 58,86 10,72 58,58" fill="none" stroke="#eab308" stroke-width="1.3" opacity="0.65" />
        </svg>
        <svg width="96" height="96" viewBox="0 0 96 96" style="animation:${isTo2D ? 'iwSpinCcw' : 'iwSpinCw'} 1.9s linear infinite;">
          <circle cx="48" cy="48" r="38" fill="rgba(15,23,42,0.72)" stroke="#fde68a" stroke-width="1.8" stroke-dasharray="3 5" />
          <text x="48" y="56" text-anchor="middle" font-size="26" fill="#fef3c7">${isTo2D ? '🗺️' : '📜'}</text>
        </svg>
      </div>
      <div class="iw-portal-kicker">${isTo2D ? '☸ ASTROLABE WARP · 次元星轨折跃' : '📜 DIVINE SCROLL UNFURL · 圣典书卷归位'}</div>
      <div class="iw-portal-headline">${titleText}</div>
      <div class="iw-portal-sub">${subText}</div>
    `;
    void veil.offsetWidth;
    veil.classList.add('is-active');

    const chatEl = D.getElementById('chat');
    if (isTo2D && chatEl) {
      chatEl.classList.remove('iw-chat-unfurling-in');
      chatEl.classList.add('iw-chat-warping-out');
    } else if (!isTo2D && stageRoot) {
      stageRoot.classList.remove('iw-stage-iris-in');
      stageRoot.classList.add('iw-stage-fold-out');
    }

    isTransitioning = true;
    const tMid = setTimeout(() => {
      pendingTimers.delete(tMid);
      if (chatEl) chatEl.classList.remove('iw-chat-warping-out');
      if (stageRoot) stageRoot.classList.remove('iw-stage-fold-out');
      try { onMidpointSwap(); } catch (e) { console.error('[Innerworld Transition]', e); }

      if (isTo2D && stageRoot) {
        stageRoot.classList.add('iw-stage-iris-in');
      } else if (!isTo2D && chatEl) {
        chatEl.classList.add('iw-chat-unfurling-in');
      }

      const tOut = setTimeout(() => {
        pendingTimers.delete(tOut);
        veil.classList.remove('is-active');
        const tClean = setTimeout(() => {
          pendingTimers.delete(tClean);
          if (stageRoot) stageRoot.classList.remove('iw-stage-iris-in');
          if (chatEl) chatEl.classList.remove('iw-chat-unfurling-in');
          isTransitioning = false;
          if (onDone) onDone();
        }, 260);
        pendingTimers.add(tClean);
      }, 150);
      pendingTimers.add(tOut);
    }, 240);
    pendingTimers.add(tMid);
  }

  function findHostInputContainer() {
    const ta = D.getElementById('send_textarea');
    if (ta) {
      let cur = ta.parentElement;
      let sendFormCandidate = null;
      while (cur && cur !== D.body) {
        if (cur.id === 'form_sheld') return cur;
        if (cur.id === 'send_form' && !sendFormCandidate) sendFormCandidate = cur;
        cur = cur.parentElement;
      }
      if (sendFormCandidate) return sendFormCandidate;
    }
    return D.getElementById('form_sheld') || D.getElementById('send_form') || null;
  }

  function setHostChatHidden(hidden) {
    const chatEl = D.getElementById('chat');
    const inputEl = findHostInputContainer();
    if (hidden) {
      [chatEl, inputEl, topLaunchBar].filter(Boolean).forEach((el) => {
        el.setAttribute(HIDDEN_ATTR, 'true');
        el.setAttribute('inert', '');
        try { el.inert = true; } catch (_) {}
        hiddenHostNodes.add(el);
      });
    } else {
      hiddenHostNodes.forEach((el) => {
        if (!el) return;
        el.removeAttribute(HIDDEN_ATTR);
        el.removeAttribute('inert');
        try { el.inert = false; } catch (_) {}
      });
      hiddenHostNodes.clear();
      D.querySelectorAll('[' + HIDDEN_ATTR + ']').forEach((el) => {
        el.removeAttribute(HIDDEN_ATTR);
        el.removeAttribute('inert');
        try { el.inert = false; } catch (_) {}
      });
      if (topLaunchBar) topLaunchBar.style.display = currentMode === 'chat' ? 'flex' : 'none';
    }
  }

  function syncIframePauseState() {
    try {
      const cw = storyIframe && storyIframe.contentWindow;
      if (cw) cw.dispatchEvent(new cw.CustomEvent('iw:paused', { detail: currentMode !== 'story' }));
    } catch (_) {}
  }

  function attachBridgeToIframe(iframe) {
    const bridge = {};
    for (const key of BRIDGE_KEYS) {
      Object.defineProperty(bridge, key, {
        enumerable: true,
        get() {
          const src = window[key] !== undefined ? window : P;
          const val = src ? src[key] : undefined;
          return typeof val === 'function' ? val.bind(src) : val;
        }
      });
    }
    iframe.iwBridge = bridge;
  }

  function ensureStageDom() {
    if (stageRoot && D.documentElement.contains(stageRoot)) return;
    const old = D.getElementById('iw-beta38-stage');
    if (old) old.remove();

    stageRoot = D.createElement('section');
    stageRoot.id = 'iw-beta38-stage';
    stageRoot.innerHTML = `
      <div class="iw-fs-story-hostbar" id="iwFsStoryHostBar">
        <div class="iw-fs-hostbar-left">
          <span class="iw-fs-hostbar-title">☸ ${WORK_TITLE} · 2D 全景沙盘模式</span>
          <button type="button" class="iw-fs-sub-btn" data-iw-host-pane="pane-realm" data-iw-map="sandbox2d">🗺️ 2D远征大地图</button>
          <button type="button" class="iw-fs-sub-btn" data-iw-host-pane="pane-homestead">🏰 炉火领地</button>
          <button type="button" class="iw-fs-sub-btn" data-iw-host-pane="pane-roster">👑 27女主名录</button>
          <button type="button" class="iw-fs-sub-btn" data-iw-host-pane="pane-clash">🎲 2.5D星骰台</button>
          <button type="button" class="iw-fs-sub-btn" data-iw-host-pane="pane-opening">🎬 序章海报殿</button>
        </div>
        <button type="button" class="iw-fs-back-btn" id="iwFsBackFromStory" aria-label="动态切回普通正文游玩模式">📜 切回「普通正文模式」</button>
      </div>

      <div class="iw-fs-cover-wrap" id="iwFsCoverWrap">
        <button type="button" class="iw-fs-cover-card" id="iwFsCoverCard" aria-label="点击封面进入 ${WORK_TITLE} 2D 全景界面">
          <img id="iwFsCoverImg" alt="${WORK_TITLE}" />
          <div class="iw-fs-cover-scrim">
            <div style="font-size:11.5px;color:#fde047;letter-spacing:2px;font-weight:800;">${WORK_SUBTITLE}</div>
            <div style="font-family:'Noto Serif SC',Georgia,serif;font-size:clamp(20px,3vw,29px);font-weight:900;color:#fff;margin-top:3px;">${WORK_TITLE}</div>
            <div style="font-size:12.5px;color:#e2e8f0;margin-top:5px;">✦ 点击封面展开 2D 星脉远征大地图 · 炉火领地 · 27女主四态名录 · 2.5D 星骰智斗台</div>
          </div>
          <div class="iw-fs-cover-fallback">
            <div style="font-size:24px;font-weight:800;">${WORK_TITLE}</div>
            <span class="iw-fs-open-btn">🗺️ 进入 2D 全景沙盘 ▸</span>
          </div>
        </button>
        <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
          <button type="button" class="iw-fs-open-btn" id="iwFsEnterFromCover">🗺️ 进入 2D 星脉远征沙盘</button>
          <button type="button" class="iw-fs-sub-btn" id="iwFsOpeningFromCover">🎬 天际序章海报殿</button>
          <button type="button" class="iw-fs-back-btn" id="iwFsBackFromCover">📜 返回普通正文聊天</button>
        </div>
      </div>

      <div class="iw-fs-story-wrap" id="iwFsStoryWrap">
        <iframe class="iw-fs-iframe" id="iwFsStoryIframe" title="${WORK_TITLE} 2D 全景互动前端"></iframe>
      </div>
    `;
    (D.body || D.documentElement).appendChild(stageRoot);

    const coverCard = stageRoot.querySelector('#iwFsCoverCard');
    const coverImg = stageRoot.querySelector('#iwFsCoverImg');
    if (coverImg) {
      coverImg.addEventListener('error', () => coverCard.classList.add('is-broken'));
      coverImg.addEventListener('load', () => coverCard.classList.remove('is-broken'));
      coverImg.src = COVER_IMAGE_URL;
    }
    coverCard.addEventListener('click', () => enterStoryFrontend({ pane: 'pane-realm', mapMode: 'sandbox2d' }));
    stageRoot.querySelector('#iwFsEnterFromCover').addEventListener('click', () => enterStoryFrontend({ pane: 'pane-realm', mapMode: 'sandbox2d' }));
    stageRoot.querySelector('#iwFsOpeningFromCover').addEventListener('click', () => enterStoryFrontend({ pane: 'pane-opening' }));
    stageRoot.querySelector('#iwFsBackFromCover').addEventListener('click', () => restoreNativeChat());
    stageRoot.querySelector('#iwFsBackFromStory').addEventListener('click', () => restoreNativeChat());

    stageRoot.querySelectorAll('[data-iw-host-pane]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pane = btn.getAttribute('data-iw-host-pane');
        const mapMode = btn.getAttribute('data-iw-map') || '';
        sendPaneCommandToIframe(pane, mapMode);
      });
    });

    storyIframe = stageRoot.querySelector('#iwFsStoryIframe');
  }

  function sendPaneCommandToIframe(pane, mapMode) {
    if (!storyIframe || !storyIframe.contentWindow) return;
    try {
      const tgt = (P.location && P.location.origin && P.location.origin !== 'null') ? P.location.origin : '*';
      storyIframe.contentWindow.postMessage({ __iw_host_to_app__: true, pane, mapMode }, tgt);
    } catch (_) {}
  }

  function mountTopBarLauncher() {
    const chatEl = D.getElementById('chat');
    const sheldEl = D.getElementById('sheld');
    const targetParent = (chatEl && chatEl.parentNode) || sheldEl || D.body;
    if (topLaunchBar && D.documentElement.contains(topLaunchBar)) {
      if (chatEl && chatEl.parentNode && topLaunchBar.parentNode !== chatEl.parentNode) {
        chatEl.parentNode.insertBefore(topLaunchBar, chatEl);
      }
      return;
    }
    const stray = D.getElementById('iw-beta38-topbar');
    if (stray) stray.remove();

    topLaunchBar = D.createElement('div');
    topLaunchBar.id = 'iw-beta38-topbar';
    topLaunchBar.className = 'iw-fs-topbar';
    topLaunchBar.innerHTML = `
      <span class="iw-mode-indicator">📜 普通正文模式</span>
      <button type="button" class="iw-fs-open-btn" id="iwTopEnter2dBtn">🗺️ 切换 2D 全景前端</button>
      <button type="button" class="iw-fs-sub-btn" data-iw-quick-pane="pane-opening">🎬 序章海报殿</button>
      <button type="button" class="iw-fs-sub-btn" data-iw-quick-pane="pane-homestead">🏰 炉火领地</button>
      <button type="button" class="iw-fs-sub-btn" data-iw-quick-pane="pane-roster">👑 27女主名录</button>
      <button type="button" class="iw-fs-sub-btn" data-iw-quick-pane="pane-clash">🎲 2.5D星骰台</button>
      <button type="button" class="iw-fs-sub-btn" id="iwTopOpenCoverBtn">🖼️ 16:9封面</button>
      <button type="button" class="iw-fs-sub-btn" id="iwTopCycleSkinBtn" title="快捷切换普通正文卷轴外观或纯净无包裹">🎨 切换书卷/纯净</button>
    `;

    if (chatEl && chatEl.parentNode) {
      chatEl.parentNode.insertBefore(topLaunchBar, chatEl);
    } else if (targetParent) {
      targetParent.insertBefore(topLaunchBar, targetParent.firstChild);
    }

    topLaunchBar.querySelector('#iwTopEnter2dBtn').addEventListener('click', () => {
      enterStoryFrontend({ pane: 'pane-realm', mapMode: 'sandbox2d' });
    });
    topLaunchBar.querySelectorAll('[data-iw-quick-pane]').forEach((btn) => {
      btn.addEventListener('click', () => {
        enterStoryFrontend({ pane: btn.getAttribute('data-iw-quick-pane') });
      });
    });
    topLaunchBar.querySelector('#iwTopOpenCoverBtn').addEventListener('click', () => openCoverScreen());
    topLaunchBar.querySelector('#iwTopCycleSkinBtn').addEventListener('click', function () {
      skinCycleIdx = (skinCycleIdx + 1) % VALID_SKINS.length;
      const nextSkin = VALID_SKINS[skinCycleIdx];
      this.textContent = '🎨 外观：' + nextSkin;
      const emitFn = resolveGlobalFn('eventEmit');
      if (emitFn) {
        try { emitFn('ag_style_manual_change', { style: nextSkin }); } catch (_) {}
      }
      const c = D.getElementById('chat');
      if (c) c.setAttribute('data-ag-style', nextSkin);
    });
  }

  function openCoverScreen() {
    if (isDestroyed || !isTargetCardActive() || isTransitioning) return;
    ensureStageDom();
    syncHostTopBarOffset();
    ensureTopBarObserver();
    playModeTransition('to-2d', '正在展开 16:9 圣典剧场封面…', '原聊天记录与输入框草稿已无损封存', () => {
      currentMode = 'cover';
      setHostChatHidden(true);
      stageRoot.classList.add('active');
      stageRoot.querySelector('#iwFsCoverWrap').style.display = 'flex';
      stageRoot.querySelector('#iwFsStoryWrap').style.display = 'none';
      stageRoot.querySelector('#iwFsStoryHostBar').style.display = 'none';
      syncIframePauseState();
    });
  }

  async function mountStoryHtmlIfNeeded() {
    if (storyLoaded || !storyIframe) return;
    attachBridgeToIframe(storyIframe);
    storyIframe.srcdoc = '<!doctype html><body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#070b15;color:#fde047;font-family:sans-serif;text-align:center;padding:24px;"><div><div style="font-size:15px;font-weight:800;letter-spacing:0.1em;">☸ 正在展开 2D 星脉远征全景沙盘…</div><div style="margin-top:8px;font-size:12px;color:#94a3b8;">可随时点击右上角「📜 切回普通正文模式」无损返回聊天</div></div></body>';
    try {
      const rawHtml = await loadStoryHtmlText();
      const bridgeBootScript = `<script>
        (function(){
          var b = window.frameElement && window.frameElement.iwBridge;
          if (b) {
            Object.keys(b).forEach(function(k){
              Object.defineProperty(window, k, { configurable: true, get: function(){ return b[k]; } });
            });
          }
        })();
      <\/script>`;
      storyIframe.srcdoc = rawHtml.replace('<head>', '<head>' + bridgeBootScript);
      storyIframe.addEventListener('load', () => syncIframePauseState(), { once: true });
      storyLoaded = true;
    } catch (err) {
      console.error('[Innerworld Layer0] 加载 2D 界面失败:', err);
      storyIframe.srcdoc = '<body style="background:#0f172a;color:#fde047;font-family:sans-serif;padding:40px;text-align:center;"><h3>2D 全景界面加载未完成</h3><p style="color:#cbd5e1;font-size:13px;">请检查网络或点击上方「📜 切回普通正文模式」无损回到聊天流。</p></body>';
    }
  }

  function enterStoryFrontend(opts) {
    if (isDestroyed || !isTargetCardActive() || isTransitioning) return;
    const cfg = (opts && typeof opts === 'object') ? opts : {};
    const desiredPane = cfg.pane || 'pane-realm';
    const desiredMapMode = cfg.mapMode || (desiredPane === 'pane-realm' ? 'sandbox2d' : '');
    P.__IW_INITIAL_BOOT__ = { pane: desiredPane, mapMode: desiredMapMode };

    ensureStageDom();
    syncHostTopBarOffset();
    ensureTopBarObserver();

    const paneTitleMap = {
      'pane-realm': '正在展开「2D 星脉远征全景大地图」…',
      'pane-opening': '正在展开「天际序章 · 宽幅海报圣殿」…',
      'pane-homestead': '正在展开「炉火圣居 · 2D 领地营建与露营」…',
      'pane-roster': '正在展开「27 女主四态立绘与密折名录」…',
      'pane-clash': '正在展开「2.5D 星骰 × 领域智斗交锋台」…'
    };
    const headline = paneTitleMap[desiredPane] || '正在展开「2D 星脉远征全景沙盘」…';

    if (currentMode === 'story') {
      sendPaneCommandToIframe(desiredPane, desiredMapMode);
      return;
    }

    const needAnimate = currentMode === 'chat';
    const doSwap = () => {
      currentMode = 'story';
      setHostChatHidden(true);
      stageRoot.classList.add('active');
      stageRoot.querySelector('#iwFsCoverWrap').style.display = 'none';
      stageRoot.querySelector('#iwFsStoryWrap').style.display = 'flex';
      stageRoot.querySelector('#iwFsStoryHostBar').style.display = 'flex';
      if (!storyLoaded) {
        mountStoryHtmlIfNeeded();
      } else {
        syncIframePauseState();
        sendPaneCommandToIframe(desiredPane, desiredMapMode);
      }
    };

    if (needAnimate) {
      playModeTransition('to-2d', headline, '当前聊天楼层、MVU 数值与未发送草稿已实时同步带入', doSwap);
    } else {
      doSwap();
    }
  }

  export function restoreNativeChat(skipAnim) {
    if (currentMode === 'chat') {
      setHostChatHidden(false);
      return;
    }
    if (isTransitioning && !skipAnim) return;

    const doRestore = () => {
      currentMode = 'chat';
      syncIframePauseState();
      if (stageRoot) {
        stageRoot.classList.remove('active');
        const hb = stageRoot.querySelector('#iwFsStoryHostBar');
        if (hb) hb.style.display = 'none';
      }
      setHostChatHidden(false);
    };

    if (skipAnim) {
      doRestore();
    } else {
      playModeTransition('to-prose', '正在切回「普通正文游玩模式」…', '远征进度已自动归档 · 原聊天流与输入框草稿无损恢复', doRestore);
    }
  }

  function isTrustedBridgeSource(ev) {
    if (!ev) return false;
    const hostOrigin = (P.location && P.location.origin && P.location.origin !== 'null') ? P.location.origin : '';
    if (ev.origin && ev.origin !== 'null' && hostOrigin && ev.origin !== hostOrigin) return false;
    if (ev.source === P || ev.source === window) return true;
    if (storyIframe && storyIframe.contentWindow && ev.source === storyIframe.contentWindow) return true;
    try {
      const frames = D.querySelectorAll('#chat iframe');
      for (let i = 0; i < frames.length; i++) {
        if (frames[i] && frames[i].contentWindow === ev.source) return true;
      }
    } catch (_) {}
    return false;
  }

  function onBridgeMessage(ev) {
    if (isDestroyed || !isTargetCardActive()) return;
    const d = ev && ev.data;
    if (!d || !d.__iw_bridge__) return;
    if (!isTrustedBridgeSource(ev)) return;
    if (d.cmd === 'ENTER_2D') {
      if (typeof d.draftText === 'string' && d.draftText) {
        const ta = D.getElementById('send_textarea');
        if (ta) {
          ta.value = d.draftText;
          ta.dispatchEvent(new Event('input', { bubbles: true }));
        }
      }
      enterStoryFrontend({ pane: d.pane || 'pane-realm', mapMode: d.mapMode || 'sandbox2d' });
    } else if (d.cmd === 'OPEN_COVER') {
      openCoverScreen();
    } else if (d.cmd === 'EXIT_TO_PROSE') {
      restoreNativeChat(false);
    } else if (d.cmd === 'SWITCH_PANE' && d.pane) {
      sendPaneCommandToIframe(d.pane, d.mapMode || '');
    }
  }

  function removeHostUiForInactiveCard() {
    restoreNativeChat(true);
    if (topLaunchBar) { topLaunchBar.remove(); topLaunchBar = null; }
    if (stageRoot) { stageRoot.remove(); stageRoot = null; }
    if (portalVeil) { portalVeil.remove(); portalVeil = null; }
    if (styleEl) { styleEl.remove(); styleEl = null; }
    storyIframe = null;
    storyLoaded = false;
  }

  function checkCardActiveOrSync() {
    if (isDestroyed) return;
    try {
      if (!isTargetCardActive()) {
        removeHostUiForInactiveCard();
      } else {
        injectHostStyles();
        syncHostTopBarOffset();
        ensureTopBarObserver();
        mountTopBarLauncher();
        if (topLaunchBar) topLaunchBar.style.display = currentMode === 'chat' ? 'flex' : 'none';
      }
    } catch (_) {}
  }

  function teardown() {
    if (isDestroyed) return;
    isDestroyed = true;
    if (watchTimer !== null) {
      try { clearInterval(watchTimer); } catch (_) {}
      watchTimer = null;
    }
    pendingTimers.forEach((t) => { try { clearTimeout(t); } catch (_) {} });
    pendingTimers.clear();
    if (topBarResizeObserver) {
      try { topBarResizeObserver.disconnect(); } catch (_) {}
      topBarResizeObserver = null;
    }
    removeHostUiForInactiveCard();
    while (cleanupCallbacks.length) {
      const fn = cleanupCallbacks.pop();
      try {
        if (typeof fn === 'function') fn();
        else if (fn && typeof fn.stop === 'function') fn.stop();
      } catch (_) {}
    }
    if (P[SINGLETON_KEY] === api) {
      try { delete P[SINGLETON_KEY]; } catch (_) {}
    }
  }

  checkCardActiveOrSync();

  P.addEventListener('message', onBridgeMessage);
  cleanupCallbacks.push(() => P.removeEventListener('message', onBridgeMessage));
  P.addEventListener('resize', syncHostTopBarOffset);
  cleanupCallbacks.push(() => P.removeEventListener('resize', syncHostTopBarOffset));

  const onUnload = (e) => {
    if (e && e.type === 'pagehide' && !e.persisted) teardown();
    else restoreNativeChat(true);
  };
  window.addEventListener('pagehide', onUnload);
  window.addEventListener('beforeunload', onUnload);
  cleanupCallbacks.push(() => {
    window.removeEventListener('pagehide', onUnload);
    window.removeEventListener('beforeunload', onUnload);
  });

  try {
    const evOn = resolveGlobalFn('eventOn');
    const getBtnEv = resolveGlobalFn('getButtonEvent');
    const tev = (typeof tavern_events !== 'undefined' ? tavern_events : null) || P.tavern_events || {};
    if (evOn) {
      [tev.CHAT_CHANGED, tev.CHARACTER_SELECTED, tev.GROUP_SELECTED, tev.CHAT_LOADED].filter(Boolean).forEach((ev) => {
        cleanupCallbacks.push(evOn(ev, () => {
          if (!isTargetCardActive()) removeHostUiForInactiveCard();
          else {
            restoreNativeChat(true);
            storyLoaded = false;
            if (storyIframe) storyIframe.srcdoc = '';
            checkCardActiveOrSync();
          }
        }));
      });
      if (getBtnEv) {
        const bEnter = getBtnEv('🗺️ 切换 2D 全景前端');
        if (bEnter) cleanupCallbacks.push(evOn(bEnter, () => enterStoryFrontend({ pane: 'pane-realm', mapMode: 'sandbox2d' })));
        const bExit = getBtnEv('📜 切回普通正文模式');
        if (bExit) cleanupCallbacks.push(evOn(bExit, () => restoreNativeChat(false)));
      }
    }
    watchTimer = setInterval(() => {
      if (!isDestroyed) checkCardActiveOrSync();
    }, 1500);
  } catch (_) {}

  const api = {
    version: '5.2.1-dualmode',
    buildRev: BUILD_REV,
    openCoverScreen,
    enterStoryFrontend,
    returnToChat: () => restoreNativeChat(false),
    restoreNativeChat,
    teardown,
    getMode: () => currentMode
  };
  P[SINGLETON_KEY] = api;
