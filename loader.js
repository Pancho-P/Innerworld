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

// Innerworld Permanent Single-Entry Hot-Update Loader (Poaries beta 3-8 pattern)
//   import 'https://pancho-p.github.io/Innerworld/loader.js';
// Fallback jsDelivr URL (before GitHub Pages is enabled):
//   import 'https://testingcf.jsdelivr.net/gh/Pancho-P/Innerworld@main/loader.js';
import { INNERWORLD_TAG, INNERWORLD_AUTHOR, INNERWORLD_COPYRIGHT, INNERWORLD_NOTICE, CDN_BASE } from './release.js';

if (INNERWORLD_AUTHOR !== '777 (QiQiQi)') {
  throw new Error('[Innerworld] Author attribution mismatch. Unauthorized modification detected.');
}

const MODULES = [
  'scripts/02_mvu_zod_schema.js',
  'scripts/03_divine_engine.js',
  'scripts/04_theme_beautifier.js',
  'scripts/05_divine_eye_codex.js',
  'scripts/06_chronicle_and_communicator.js',
  'scripts/07_layer0_fullscreen.js',
];

if (typeof window !== 'undefined') {
  window.__AG_INNERWORLD_TAG__ = INNERWORLD_TAG;
  window.__AG_INNERWORLD_CDN__ = CDN_BASE;
}

if (typeof console !== 'undefined' && typeof console.info === 'function') {
  console.info(`%cInnerworld ${INNERWORLD_TAG}%c | ${INNERWORLD_COPYRIGHT}\n${INNERWORLD_NOTICE}`, 'color:#f3d483;font-weight:700;', 'color:#94a3b8;');
}

for (const rel of MODULES) {
  await import(`${CDN_BASE}/${rel}`);
}
