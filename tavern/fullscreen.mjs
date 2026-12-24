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

/**
 * 《神陨妄信之庭 · 星权圣陆》伪0层同层全宽大前端总入口 — tavern/fullscreen.mjs
 * 严格遵循 β3-8 同层大前端规范：
 * 1. 打开角色卡时在酒馆顶栏下方挂载「打开剧情界面」按钮；点击居中展示 16:9 封面（max-width: 864px，四周留 16px，
 *    底部暗色渐变衬托作品名，整张可点；封面加载失败自动回退纯色底 + 作品名 +「进入剧情」）。
 * 2. 显示封面或剧情界面时，给宿主页 #chat 与从 #send_textarea 向上寻得的 #form_sheld（次选 #send_form）
 *    添加专用属性 data-iw-fullscreen-hidden="true" 与 inert，用 CSS 控制隐藏，100% 保留原节点、消息与输入草稿。
 * 3. 封面下方与剧情界面右上角均提供 ≥44×44px、带高对比键盘聚焦描边的宿主页级「返回聊天」按钮（即使子页面加载失败也可点击恢复）；
 *    返回聊天、切走角色卡（CHAT_CHANGED）或停用/卸载脚本（pagehide/dispose）时完整恢复原界面。
 * 4. 通过 new URL('./tavern-entry.mjs', import.meta.url) 与 new URL('../assets/cover.webp', import.meta.url) 按相对路径加载模块化资源。
 */

const WORK_TITLE = '神陨妄信之庭 · 星权圣陆';
const WORK_SUBTITLE = 'INNERWORLD · AETHERIUS CHRONICLES';
const COVER_URL = new URL('../assets/cover.webp', import.meta.url).href;
const ENTRY_MODULE_URL = new URL('./tavern-entry.mjs', import.meta.url).href;

const HOST_DOC = (() => {
  try {
    if (window.parent && window.parent !== window && window.parent.document) {
      return window.parent.document;
    }
  } catch (_) {}
  return document;
})();
const HOST_WIN = HOST_DOC.defaultView || window;

const ATTR_HIDDEN = 'data-iw-fullscreen-hidden';
const STYLE_ID = 'iw-layer0-host-style';
const LAUNCH_BAR_ID = 'iw-layer0-launch-bar';
const OVERLAY_ID = 'iw-layer0-overlay-root';
const TOP_RETURN_ID = 'iw-layer0-host-return-btn';
const SINGLETON_KEY = '__IW_LAYER0_CONTROLLER__';

// 若热重载或重复执行，先清理上一实例并恢复宿主 DOM
if (HOST_WIN[SINGLETON_KEY] && typeof HOST_WIN[SINGLETON_KEY].teardown === 'function') {
  try { HOST_WIN[SINGLETON_KEY].teardown(); } catch (_) {}
}

let currentPhase = 'chat'; // 'chat' | 'cover' | 'story'
let mountedAppHandle = null;
let pendingMount;
const addedInert = new WeakSet();
function syncStoryPhase() {
  const frame = mountedAppHandle?.iframe?.contentWindow;
  if (frame) frame.dispatchEvent(new frame.CustomEvent('iw:paused', { detail: currentPhase !== 'story' }));
}
function leaveConversation() {
  restoreNativeChat();
  pendingMount?.abort();
  pendingMount = null;
  mountedAppHandle?.unmount();
  mountedAppHandle = null;
}
const cleanups = [];

function injectHostStyles() {
  if (HOST_DOC.getElementById(STYLE_ID)) return;
  const style = HOST_DOC.createElement('style');
  style.id = STYLE_ID;
  style.textContent = `
    [${ATTR_HIDDEN}="true"] {
      display: none !important;
    }
    #${LAUNCH_BAR_ID} {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 6px 12px;
      background: linear-gradient(90deg, rgba(10,15,30,0.92), rgba(22,30,54,0.95), rgba(10,15,30,0.92));
      border-bottom: 1px solid rgba(234, 179, 8, 0.42);
      z-index: 35;
    }
    .iw-l0-btn {
      min-width: 44px;
      min-height: 44px;
      padding: 0 18px;
      border-radius: 9px;
      border: 1.5px solid #eab308;
      background: linear-gradient(135deg, #162038, #0b1020);
      color: #fde047;
      font-family: 'PingFang SC', 'Microsoft YaHei', system-ui, sans-serif;
      font-size: 13.5px;
      font-weight: 700;
      letter-spacing: 0.5px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.55);
      transition: background 0.18s ease, transform 0.15s ease, color 0.18s ease;
    }
    .iw-l0-btn:hover {
      background: linear-gradient(135deg, #854d0e, #1e293b);
      color: #fffbeb;
      transform: translateY(-1px);
    }
    .iw-l0-btn:focus-visible,
    .iw-l0-cover-btn:focus-visible {
      outline: 3px solid #fde047 !important;
      outline-offset: 3px !important;
    }
    #${OVERLAY_ID} {
      display: none;
      width: 100%;
      min-height: calc(100dvh - 48px);
      box-sizing: border-box;
      position: relative;
      z-index: 40;
    }
    #${OVERLAY_ID}[data-phase="cover"],
    #${OVERLAY_ID}[data-phase="story"] {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    .iw-l0-cover-wrap {
      width: 100%;
      box-sizing: border-box;
      padding: 16px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    .iw-l0-cover-btn {
      position: relative;
      width: 100%;
      max-width: 864px;
      aspect-ratio: 16 / 9;
      padding: 0;
      border-radius: 14px;
      overflow: hidden;
      border: 1.5px solid rgba(250, 204, 21, 0.72);
      background: #0d1324;
      cursor: pointer;
      text-align: left;
      box-shadow: 0 24px 68px rgba(0, 0, 0, 0.85);
      display: block;
    }
    .iw-l0-cover-btn > img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .iw-l0-cover-fallback {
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
    .iw-l0-cover-btn.is-broken > img {
      display: none;
    }
    .iw-l0-cover-btn.is-broken .iw-l0-cover-fallback {
      display: flex;
    }
    .iw-l0-cover-caption {
      position: absolute;
      inset: auto 0 0 0;
      padding: 48px 24px 20px;
      background: linear-gradient(180deg, rgba(4, 7, 16, 0) 0%, rgba(4, 7, 16, 0.78) 54%, rgba(4, 7, 16, 0.96) 100%);
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 12px;
      flex-wrap: wrap;
    }
    .iw-l0-story-mount {
      display: none;
      width: 100%;
      flex: 1;
      min-height: 0;
    }
    #${OVERLAY_ID}[data-phase="story"] .iw-l0-cover-wrap {
      display: none;
    }
    #${OVERLAY_ID}[data-phase="story"] {
      min-height:0;max-height:calc(100dvh - 68px);margin-top:54px;
      justify-content:flex-start;overflow-y:auto;overscroll-behavior:contain;
    }
    #${OVERLAY_ID}[data-phase="story"] .iw-l0-story-mount {
      flex:0 0 auto;
      display: block;
    }
    #${TOP_RETURN_ID} {
      display: none;
      position: fixed;
      top: 10px;
      right: 14px;
      z-index: 2147483640;
    }
    #${TOP_RETURN_ID}[data-visible="true"] {
      display: inline-flex;
    }
  `;
  HOST_DOC.head.appendChild(style);
}

function findHostInputContainer() {
  const ta = HOST_DOC.querySelector('#send_textarea');
  if (ta) {
    const sheld = ta.closest('#form_sheld');
    if (sheld) return sheld;
    const form = ta.closest('#send_form');
    if (form) return form;
  }
  return HOST_DOC.querySelector('#form_sheld') || HOST_DOC.querySelector('#send_form');
}

function setHostChatHidden(hidden) {
  const chat = HOST_DOC.querySelector('#chat');
  const inputContainer = findHostInputContainer();
  for (const el of [chat, inputContainer]) {
    if (!el) continue;
    if (hidden) {
      el.setAttribute(ATTR_HIDDEN, 'true');
      if (!el.hasAttribute('inert')) {
        addedInert.add(el);
        el.setAttribute('inert', '');
      }
    } else {
      el.removeAttribute(ATTR_HIDDEN);
      if (addedInert.delete(el)) el.removeAttribute('inert');
    }
  }
}

async function enterStoryFrontend(storyMountEl) {
  currentPhase = 'story';
  const overlay = HOST_DOC.getElementById(OVERLAY_ID);
  const topReturn = HOST_DOC.getElementById(TOP_RETURN_ID);
  const launchBar = HOST_DOC.getElementById(LAUNCH_BAR_ID);
  if (overlay) overlay.setAttribute('data-phase', 'story');
  if (topReturn) topReturn.setAttribute('data-visible', 'true');
  if (launchBar) launchBar.style.display = 'none';
  setHostChatHidden(true);

  syncStoryPhase();
  if (!mountedAppHandle && !pendingMount) {
    const request = new AbortController();
    pendingMount = request;
    try {
      const mod = await import(ENTRY_MODULE_URL);
      if (typeof mod.mountInnerworldApp === 'function') {
        mountedAppHandle = await mod.mountInnerworldApp(storyMountEl, {
          signal: request.signal,
          hostWindow: HOST_WIN,
          hostDocument: HOST_DOC,
          onRequestReturnChat: () => restoreNativeChat(),
        });
        mountedAppHandle.iframe.addEventListener('load', syncStoryPhase, { once: true });
        syncStoryPhase();
      }
    } catch (err) {
      if (request.signal.aborted) return;
      console.error('[Innerworld fullscreen.mjs] 加载剧情界面失败:', err);
      storyMountEl.innerHTML = `
        <div style="max-width:560px;margin:80px auto;padding:24px;border-radius:12px;background:#111827;border:1px solid #f43f5e;color:#f8fafc;text-align:center;">
          <h3 style="margin:0 0 8px;color:#fda4af;">剧情界面资源加载失败</h3>
          <p style="font-size:13px;color:#cbd5e1;margin:0;">请检查网络或 CDN 版本号配置，您可点击右上角「返回聊天」无损回到酒馆原界面。</p>
        </div>`;
    } finally {
      if (pendingMount === request) pendingMount = null;
    }
  }
}

function openCoverScreen() {
  currentPhase = 'cover';
  syncStoryPhase();
  const overlay = HOST_DOC.getElementById(OVERLAY_ID);
  const topReturn = HOST_DOC.getElementById(TOP_RETURN_ID);
  const launchBar = HOST_DOC.getElementById(LAUNCH_BAR_ID);
  if (overlay) overlay.setAttribute('data-phase', 'cover');
  if (topReturn) topReturn.setAttribute('data-visible', 'false');
  if (launchBar) launchBar.style.display = 'none';
  setHostChatHidden(true);
}

export function restoreNativeChat() {
  currentPhase = 'chat';
  syncStoryPhase();
  setHostChatHidden(false);
  const overlay = HOST_DOC.getElementById(OVERLAY_ID);
  const topReturn = HOST_DOC.getElementById(TOP_RETURN_ID);
  const launchBar = HOST_DOC.getElementById(LAUNCH_BAR_ID);
  if (overlay) overlay.removeAttribute('data-phase');
  if (topReturn) topReturn.setAttribute('data-visible', 'false');
  if (launchBar) launchBar.style.display = 'flex';
}

function mountHostControls() {
  injectHostStyles();

  // 1. 顶栏下方「打开剧情界面」按钮
  let launchBar = HOST_DOC.getElementById(LAUNCH_BAR_ID);
  if (!launchBar) {
    launchBar = HOST_DOC.createElement('div');
    launchBar.id = LAUNCH_BAR_ID;
    const openBtn = HOST_DOC.createElement('button');
    openBtn.type = 'button';
    openBtn.className = 'iw-l0-btn';
    openBtn.innerHTML = '<span>📖 打开剧情界面</span>';
    openBtn.addEventListener('click', openCoverScreen);
    launchBar.appendChild(openBtn);

    const topBarAnchor =
      HOST_DOC.querySelector('#top-settings-holder') ||
      HOST_DOC.querySelector('#top-bar') ||
      HOST_DOC.querySelector('#sheld');
    if (topBarAnchor && topBarAnchor.parentNode) {
      if (topBarAnchor.id === 'sheld') {
        topBarAnchor.insertBefore(launchBar, topBarAnchor.firstChild);
      } else {
        topBarAnchor.parentNode.insertBefore(launchBar, topBarAnchor.nextSibling);
      }
    } else {
      HOST_DOC.body.insertBefore(launchBar, HOST_DOC.body.firstChild);
    }
  }

  // 2. 宿主页级右上角「返回聊天」按钮（≥44×44px，即使剧情模块报错依然可点）
  let topReturn = HOST_DOC.getElementById(TOP_RETURN_ID);
  if (!topReturn) {
    topReturn = HOST_DOC.createElement('button');
    topReturn.type = 'button';
    topReturn.id = TOP_RETURN_ID;
    topReturn.className = 'iw-l0-btn';
    topReturn.textContent = '↩ 返回聊天';
    topReturn.addEventListener('click', restoreNativeChat);
    HOST_DOC.body.appendChild(topReturn);
  }

  // 3. 封面与全宽剧情挂载层
  let overlay = HOST_DOC.getElementById(OVERLAY_ID);
  if (!overlay) {
    overlay = HOST_DOC.createElement('section');
    overlay.id = OVERLAY_ID;
    overlay.innerHTML = `
      <div class="iw-l0-cover-wrap">
        <button type="button" class="iw-l0-cover-btn" id="iw-l0-cover-trigger" aria-label="进入 ${WORK_TITLE} 剧情界面">
          <img id="iw-l0-cover-img" alt="${WORK_TITLE}" />
          <div class="iw-l0-cover-fallback">
            <div style="font-size:26px;font-weight:800;letter-spacing:2px;">${WORK_TITLE}</div>
            <div style="padding:8px 18px;border-radius:99px;border:1.5px solid #fde047;color:#fffbeb;font-size:14px;font-weight:700;">进入剧情 ▸</div>
          </div>
          <div class="iw-l0-cover-caption">
            <div>
              <div style="font-size:11px;color:#fde047;letter-spacing:2px;font-weight:700;">${WORK_SUBTITLE}</div>
              <div style="font-size:clamp(22px,3.2vw,30px);font-weight:900;color:#ffffff;letter-spacing:1.5px;margin-top:2px;text-shadow:0 2px 14px rgba(0,0,0,0.95);">${WORK_TITLE}</div>
            </div>
            <span style="padding:6px 15px;border-radius:99px;background:rgba(234,179,8,0.24);border:1.5px solid #fde047;color:#fffbeb;font-size:13px;font-weight:700;">进入剧情 ▸</span>
          </div>
        </button>
        <div style="margin-top:14px;">
          <button type="button" class="iw-l0-btn" id="iw-l0-cover-back">↩ 返回聊天</button>
        </div>
      </div>
      <div class="iw-l0-story-mount" id="iw-l0-story-mount"></div>
    `;

    const chatEl = HOST_DOC.querySelector('#chat');
    if (chatEl && chatEl.parentNode) {
      chatEl.parentNode.insertBefore(overlay, chatEl);
    } else {
      HOST_DOC.body.appendChild(overlay);
    }

    const coverBtn = overlay.querySelector('#iw-l0-cover-trigger');
    const coverImg = overlay.querySelector('#iw-l0-cover-img');
    const coverBack = overlay.querySelector('#iw-l0-cover-back');
    const storyMount = overlay.querySelector('#iw-l0-story-mount');

    if (coverImg) {
      coverImg.addEventListener('error', () => coverBtn?.classList.add('is-broken'));
      coverImg.src = COVER_URL;
    }
    coverBtn?.addEventListener('click', () => enterStoryFrontend(storyMount));
    coverBack?.addEventListener('click', restoreNativeChat);
  }
}

function teardown() {
  pendingMount?.abort();
  restoreNativeChat();
  if (mountedAppHandle && typeof mountedAppHandle.unmount === 'function') {
    try { mountedAppHandle.unmount(); } catch (_) {}
    mountedAppHandle = null;
  }
  while (cleanups.length) {
    const fn = cleanups.pop();
    try { fn(); } catch (_) {}
  }
  HOST_DOC.getElementById(LAUNCH_BAR_ID)?.remove();
  HOST_DOC.getElementById(OVERLAY_ID)?.remove();
  HOST_DOC.getElementById(TOP_RETURN_ID)?.remove();
  HOST_DOC.getElementById(STYLE_ID)?.remove();
  if (HOST_WIN[SINGLETON_KEY]?.teardown === teardown) delete HOST_WIN[SINGLETON_KEY];
}

// 监听酒馆切卡 / 换聊天 / 页面卸载事件，自动恢复宿主页原界面
function bindLifecycleGuards() {
  const initialCardId = HOST_WIN.SillyTavern?.characterId;
  const evSource = HOST_WIN.SillyTavern?.getContext?.().eventSource || HOST_WIN.eventSource || window.eventSource;
  const evTypes = window.tavern_events || HOST_WIN.SillyTavern?.getContext?.().eventTypes || HOST_WIN.event_types || window.event_types;

  if (typeof window.eventOn === 'function' && evTypes?.CHAT_CHANGED) {
    try {
      const stopObj = window.eventOn(evTypes.CHAT_CHANGED, () => {
        const nowId = HOST_WIN.SillyTavern?.characterId;
        if (initialCardId !== undefined && nowId !== initialCardId) {
          teardown();
        } else {
          leaveConversation();
        }
      });
      if (stopObj && typeof stopObj.stop === 'function') cleanups.push(() => stopObj.stop());
    } catch (_) {}
  } else if (evSource && typeof evSource.on === 'function' && evTypes?.CHAT_CHANGED) {
    const onChatChanged = leaveConversation;
    evSource.on(evTypes.CHAT_CHANGED, onChatChanged);
    cleanups.push(() => evSource.removeListener?.(evTypes.CHAT_CHANGED, onChatChanged));
  }

  const onUnload = e => e.type === "pagehide" && !e.persisted ? teardown() : restoreNativeChat();
  window.addEventListener('pagehide', onUnload);
  window.addEventListener('beforeunload', onUnload);
  cleanups.push(() => {
    window.removeEventListener('pagehide', onUnload);
    window.removeEventListener('beforeunload', onUnload);
  });
}

mountHostControls();
bindLifecycleGuards();
HOST_WIN[SINGLETON_KEY] = { restoreNativeChat, openCoverScreen, teardown };
