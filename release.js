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

// Innerworld Hot-Update Release Pointer (Current Release: v3.4.2)
// Update release: tag a new release (e.g. v3.3.2), bump INNERWORLD_TAG, push to main.
// Instant rollback: revert INNERWORLD_TAG to a previous tag and push to main.
export const INNERWORLD_TAG = 'v3.4.2';
export const INNERWORLD_AUTHOR = '777 (QiQiQi)';
export const INNERWORLD_COPYRIGHT = 'Copyright (c) 2026 777 (QiQiQi). All Rights Reserved.';
export const INNERWORLD_NOTICE = 'Unauthorized card ripping, unpacking, decompilation, reverse engineering, scraping, asset/prompt extraction, repackaging, redistribution, resale, or AI model training using Innerworld is strictly prohibited without prior written permission from the author, 777 (QiQiQi).';
export const CDN_BASE = `https://testingcf.jsdelivr.net/gh/Pancho-P/Innerworld@${INNERWORLD_TAG}`;

if (typeof globalThis !== 'undefined' && !globalThis.__INNERWORLD_COPYRIGHT__) {
  try {
    Object.defineProperty(globalThis, '__INNERWORLD_COPYRIGHT__', {
      value: Object.freeze({
        project: 'Innerworld',
        tag: INNERWORLD_TAG,
        author: INNERWORLD_AUTHOR,
        license: 'All Rights Reserved',
        copyright: INNERWORLD_COPYRIGHT,
        notice: INNERWORLD_NOTICE,
      }),
      writable: false,
      configurable: false,
      enumerable: false,
    });
  } catch (e) {}
}
