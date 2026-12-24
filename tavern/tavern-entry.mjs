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

// 父页是酒馆，加载模块的脚本窗口才拥有酒馆助手的角色脚本接口（严禁使用废弃命名空间前缀）。
const APP_HTML_URL = new URL('../app/Innerworld_App.html', import.meta.url).href;
const BRIDGE_KEYS = [
  'SillyTavern', 'Mvu', 'AGDivineEye', 'getAllVariables', 'getVariables', 'updateVariablesWith',
  'waitGlobalInitialized', 'tavern_events', 'triggerSlash', 'setChatMessages', 'getChatMessages',
  'getLastMessageId', 'getCurrentMessageId', 'eventOn', 'eventEmit', 'toastr'
];

export async function mountInnerworldApp(containerEl, { signal, hostWindow = window.parent } = {}) {
  const resp = await fetch(APP_HTML_URL, { signal });
  if (!resp.ok) throw new Error(`HTTP ${resp.status} when loading ${APP_HTML_URL}`);
  const html = await resp.text();
  signal?.throwIfAborted();
  const iframe = containerEl.ownerDocument.createElement('iframe');
  iframe.title = 'Innerworld · 星脉远征 V5.2';
  iframe.style.cssText = 'width:100%;height:1px;border:0;display:block;background:#070b15';
  const bridge = {};
  for (const key of BRIDGE_KEYS) {
    Object.defineProperty(bridge, key, {
      enumerable: true,
      get() {
        const src = window[key] !== undefined ? window : hostWindow;
        const value = src?.[key];
        return typeof value === 'function' ? value.bind(src) : value;
      }
    });
  }
  iframe.iwBridge = bridge;
  const script = `<script>
    const iwBridge = window.frameElement && window.frameElement.iwBridge;
    if (iwBridge) {
      for (const key of Object.keys(iwBridge)) {
        Object.defineProperty(window, key, { configurable: true, get: () => iwBridge[key] });
      }
    }
  <\/script>`;
  iframe.srcdoc = html.replace('<head>', '<head>' + script);
  containerEl.replaceChildren(iframe);
  return {
    iframe,
    unmount() {
      iframe.remove();
      delete iframe.iwBridge;
    }
  };
}
