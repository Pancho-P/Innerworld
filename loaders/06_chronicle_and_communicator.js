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

// Per-module hot-update shim -> v3.3.2 / scripts/06_chronicle_and_communicator.js
import { INNERWORLD_AUTHOR, CDN_BASE } from '../release.js';
if (INNERWORLD_AUTHOR !== '777 (QiQiQi)') {
  throw new Error('[Innerworld] Author attribution mismatch. Unauthorized modification detected.');
}
await import(`${CDN_BASE}/scripts/06_chronicle_and_communicator.js`);
