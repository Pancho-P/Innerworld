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

// 07_layer0_fullscreen.js — 神权·伪0层全屏星脉远征引擎 V5.2（Poaries β3-8 云端模块化入口）
// 在酒馆宿主页顶栏下方挂载「📖 打开剧情界面」，使用 inert + CSS 无损隐藏 #chat 与输入区，100% 保留原生聊天与未发送草稿。
(async () => {
  const ENTRY_URL = 'https://testingcf.jsdelivr.net/gh/Pancho-P/Innerworld@v3.4.0/tavern/fullscreen.mjs';
  try {
    await import(ENTRY_URL);
  } catch (err) {
    console.warn('[伪0层全屏引擎] 云端模块加载失败，当前保持原生楼层聊天模式:', err);
  }
})();
