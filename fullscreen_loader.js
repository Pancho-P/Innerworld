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

// Innerworld Layer-0 Fullscreen (V5.2) Permanent Auto-Update Entry (Poaries beta 3-8)
//   import 'https://pancho-p.github.io/Innerworld/fullscreen_loader.js';
import { INNERWORLD_AUTHOR, CDN_BASE } from './release.js';
if (INNERWORLD_AUTHOR !== '777 (QiQiQi)') {
  throw new Error('[Innerworld] Author attribution mismatch. Unauthorized modification detected.');
}
await import(`${CDN_BASE}/tavern/fullscreen.mjs`);
