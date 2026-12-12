// ==UserScript==
// @name         Torn Chain Watcher
// @namespace    https://github.com/vexiumlabs/torn-scripts
// @author       DarrylPhilbin
// @license      GPL-3.0-only
// @copyright    2026 DarrylPhilbin
// @version      2.0.0
// @description  Off-tab desktop alerts for your faction chain using the official Torn API.
// @match        https://www.torn.com/*
// @connect      api.torn.com
// @grant        GM_xmlhttpRequest
// @grant        GM_notification
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_addValueChangeListener
// @grant        GM_registerMenuCommand
// @updateURL    https://raw.githubusercontent.com/VexiumLabs/torn-scripts/main/chain-watcher/torn-chain-watcher.user.js
// @downloadURL  https://raw.githubusercontent.com/VexiumLabs/torn-scripts/main/chain-watcher/torn-chain-watcher.user.js
// @sandbox      DOM
// @run-at       document-end
// @noframes
// ==/UserScript==
// Copyright (C) 2026 DarrylPhilbin
// SPDX-License-Identifier: GPL-3.0-only
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License, version 3, as published
// by the Free Software Foundation. This program comes WITHOUT ANY WARRANTY;
// without even the implied warranty of MERCHANTABILITY or FITNESS FOR A
// PARTICULAR PURPOSE. See https://www.gnu.org/licenses/ for details.

(() => {
  'use strict';

  const ENDPOINT = 'https://api.torn.com/v2/faction/chain';
  const POLL_LOCK = 'vexium-chain-watcher-api-poll-v2';
  const FOCUS_LOCK = 'vexium-chain-watcher-api-focus-v2';
  const SETTINGS = 'chain-watcher-settings-v2';
  const LAST_NOTICE = 'chain-watcher-last-notice-v2';
  const STATUS = 'chain-watcher-status-v2';
  const ACTIVE_MS = 10_000;
  const IDLE_MS = 45_000;
  const TIMEOUT_MS = 8_000;
  const KEY_FORMAT = /^[A-Za-z0-9]{16}$/;

  function readResponse(status, body, nowSeconds) {
    const code = body?.error?.code;
    if (status === 429 || code === 5) return { kind: 'rate' };
    if (status === 401 || status === 403 || [1, 2, 10, 13, 16, 18].includes(code)) return { kind: 'key' };
    if (status !== 200 || !body || body.error) return { kind: 'unavailable' };
    const chain = body.chain;
    if (!chain || ![chain.current, chain.timeout, chain.cooldown].every(Number.isSafeInteger)) {
      return { kind: 'unavailable' };
    }
    if (chain.current < 0 || chain.timeout < 0 || chain.cooldown < 0) return { kind: 'unavailable' };
    if (chain.cooldown > nowSeconds || chain.current === 0 || chain.timeout === 0) return { kind: 'idle' };
    if (!Number.isSafeInteger(chain.id) || !Number.isSafeInteger(chain.start)) return { kind: 'unavailable' };
    return { kind: 'active', id: chain.id, start: chain.start, count: chain.current, seconds: chain.timeout };
  }

  function nextWarning(reading, previous) {
    if (reading.kind !== 'active' || reading.count < 10 || reading.seconds > 60) return 0;
    const tier = reading.seconds <= 30 ? 30 : 60;
    const sameHit = previous?.id === reading.id && previous?.start === reading.start && previous?.count === reading.count;
    if (sameHit && (previous.tier === 30 || previous.tier === tier)) return 0;
    return tier;
  }

  if (typeof module === 'object' && module.exports) {
    module.exports = { readResponse, nextWarning };
    return;
  }

  const locks = navigator.locks;
  let watcher = null;
  let focus = null;
  let leaving = false;

  function settings() {
    const saved = GM_getValue(SETTINGS, null);
    return saved && KEY_FORMAT.test(saved.key || '') ? saved : null;
  }

  function status(text) {
    if (GM_getValue(STATUS, '') !== text) GM_setValue(STATUS, text);
  }

  function onTorn() {
    return !leaving && document.visibilityState === 'visible' && document.hasFocus();
  }

  function stillWatching(key, signal) {
    const saved = settings();
    return !signal.aborted && !leaving && saved?.enabled && saved.key === key;
  }

  function waitForAbort(signal) {
    if (signal.aborted) return Promise.resolve();
    return new Promise(resolve => signal.addEventListener('abort', resolve, { once: true }));
  }

  function syncFocus() {
    if (!locks) return;
    if (!onTorn()) {
      focus?.abort();
      focus = null;
    } else if (!focus) {
      const claim = new AbortController();
      focus = claim;
      void locks.request(FOCUS_LOCK, { signal: claim.signal }, async () => {
        if (onTorn()) await waitForAbort(claim.signal);
      }).catch(() => {}).finally(() => {
        if (focus === claim) focus = null;
      });
    }
  }

  function sleep(ms, signal) {
    if (signal.aborted) return Promise.resolve();
    return new Promise(resolve => {
      const timer = setTimeout(done, ms);
      function done() {
        clearTimeout(timer);
        signal.removeEventListener('abort', done);
        resolve();
      }
      signal.addEventListener('abort', done, { once: true });
    });
  }

  function requestChain(key, signal) {
    if (signal.aborted) return Promise.resolve({ kind: 'aborted' });
    return new Promise(resolve => {
      let req;
      let done = false;
      const started = Date.now();
      const watchdog = setTimeout(() => cancel('unavailable'), TIMEOUT_MS);
      function finish(result) {
        if (done) return;
        done = true;
        clearTimeout(watchdog);
        signal.removeEventListener('abort', abort);
        resolve(result);
      }
      function cancel(kind) {
        finish({ kind });
        req?.abort();
      }
      function abort() { cancel('aborted'); }
      signal.addEventListener('abort', abort, { once: true });
      try {
        // Torn's documented timestamp parameter avoids reusing a stale service-cache response.
        const timestamp = Math.floor(Date.now() / 1000);
        req = GM_xmlhttpRequest({
          method: 'GET',
          url: ENDPOINT + '?timestamp=' + timestamp,
          headers: { Accept: 'application/json', Authorization: 'ApiKey ' + key, 'X-Http-Status-Codes': 'true' },
          anonymous: true,
          redirect: 'error',
          onload(response) {
            if (signal.aborted) { finish({ kind: 'aborted' }); return; }
            if (Date.now() - started >= TIMEOUT_MS) { finish({ kind: 'unavailable' }); return; }
            let body;
            try { body = JSON.parse(response.responseText); } catch { /* HTTP status can still be meaningful. */ }
            finish(readResponse(response.status, body, Math.floor(Date.now() / 1000)));
          },
          onerror: () => finish({ kind: 'unavailable' }),
          ontimeout: () => finish({ kind: 'unavailable' }),
          onabort: () => finish({ kind: 'aborted' }),
        });
      } catch {
        finish({ kind: 'unavailable' });
      }
    });
  }

  async function notifyIfAway(reading, key, started, signal) {
    const tier = nextWarning(reading, GM_getValue(LAST_NOTICE, null));
    if (!tier || signal.aborted || onTorn()) return;
    const snapshot = await locks.query();
    const elapsed = Date.now() - started;
    if (!stillWatching(key, signal) || elapsed >= TIMEOUT_MS || elapsed >= reading.seconds * 1000 || onTorn()
      || snapshot.held.some(lock => lock.name === FOCUS_LOCK)) return;
    GM_notification({
      title: tier === 30 ? 'Torn chain: 30-second warning' : 'Torn chain: 1-minute warning',
      text: reading.count.toLocaleString() + ' hits. Torn reported ' + reading.seconds + ' seconds left.',
      tag: 'vexium-chain-watcher',
      timeout: 7000,
    });
    GM_setValue(LAST_NOTICE, { id: reading.id, start: reading.start, count: reading.count, tier });
  }

  async function watch(key, signal) {
    let failures = 0;
    while (stillWatching(key, signal)) {
      const started = Date.now();
      const result = await requestChain(key, signal);
      if (!stillWatching(key, signal) || result.kind === 'aborted') return;
      if (result.kind === 'key') {
        status('Paused: Torn rejected the key. Set a valid Public key, then enable alerts again.');
        GM_setValue(SETTINGS, { key, enabled: false });
        return;
      }
      let delay;
      if (result.kind === 'active' || result.kind === 'idle') {
        failures = 0;
        delay = result.kind === 'active' ? ACTIVE_MS : IDLE_MS;
        status(result.kind === 'active' ? 'Watching an active chain.' : 'Waiting for an active chain.');
        if (result.kind === 'active') {
          try { await notifyIfAway(result, key, started, signal); }
          catch { status('The API responded, but a desktop alert could not be sent.'); }
        }
      } else {
        failures++;
        delay = Math.min(300_000, 60_000 * 2 ** Math.min(failures - 1, 3));
        status(result.kind === 'rate' ? 'Torn rate limit reached. Retrying more slowly.' : 'Torn API unavailable. Retrying more slowly.');
      }
      await sleep(Math.max(0, delay - (Date.now() - started)), signal);
    }
  }

  function syncWatcher() {
    const saved = settings();
    if (watcher) {
      if (!leaving && saved?.enabled && saved.key === watcher.key) return;
      watcher.controller.abort();
      watcher = null;
    }
    if (leaving || !locks || !saved?.enabled) return;
    const controller = new AbortController();
    const lease = { key: saved.key, controller };
    watcher = lease;
    void locks.request(POLL_LOCK, { signal: controller.signal }, async () => {
      if (!controller.signal.aborted) await watch(lease.key, controller.signal);
    }).catch(() => {
      if (!controller.signal.aborted) status('Could not start the watcher in this browser.');
    }).finally(() => {
      if (watcher === lease) watcher = null;
    });
  }

  function save(config) {
    GM_setValue(SETTINGS, config);
    syncWatcher();
  }

  GM_registerMenuCommand('Set or change Public API key', () => {
    const entered = window.prompt('Paste a Public Torn API key to check your faction chain and show alerts.\nThe key and last warning marker are stored locally in Tampermonkey. Only Torn’s API receives the key; nothing is shared with the developer or other services.');
    if (entered === null) return;
    const key = entered.trim();
    if (!KEY_FORMAT.test(key)) {
      window.alert('Enter a 16-character Torn API key.');
      return;
    }
    save({ key, enabled: false });
    GM_deleteValue(LAST_NOTICE);
    status('Key saved. Choose Enable alerts in the Tampermonkey menu.');
    window.alert('Key saved. Choose Enable alerts in the Tampermonkey menu to start watching.');
  });

  GM_registerMenuCommand('Enable alerts', () => {
    if (!locks) { window.alert('Chain Watcher requires Web Locks. Use an up-to-date desktop browser.'); return; }
    const saved = settings();
    if (!saved) { window.alert('Choose Set or change Public API key first.'); return; }
    if (!saved.enabled) status('Waiting for an API check.');
    save({ key: saved.key, enabled: true });
  });

  GM_registerMenuCommand('Disable alerts', () => {
    const saved = settings();
    if (saved) save({ key: saved.key, enabled: false });
    status('Alerts are off.');
  });

  GM_registerMenuCommand('Test desktop alert', () => {
    GM_notification({ title: 'Torn Chain Watcher', text: 'Desktop notifications are working. This is a test.', timeout: 5000 });
  });

  GM_registerMenuCommand('Watcher status', () => {
    window.alert(settings() ? GM_getValue(STATUS, 'Alerts are off.') : 'No Public API key is configured.');
  });

  GM_registerMenuCommand('Forget key and stop', () => {
    if (!window.confirm('Stop monitoring and remove this script’s saved Torn API key?')) return;
    GM_deleteValue(SETTINGS);
    syncWatcher();
    GM_deleteValue(LAST_NOTICE);
    GM_deleteValue(STATUS);
  });

  GM_addValueChangeListener(SETTINGS, syncWatcher);
  document.addEventListener('visibilitychange', syncFocus);
  window.addEventListener('focus', syncFocus);
  window.addEventListener('blur', syncFocus);
  window.addEventListener('pagehide', () => { leaving = true; syncFocus(); syncWatcher(); });
  window.addEventListener('pageshow', () => { leaving = false; syncFocus(); syncWatcher(); });
  syncFocus();
  syncWatcher();
})();
