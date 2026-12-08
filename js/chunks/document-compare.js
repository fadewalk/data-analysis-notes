// Pure target discovery, axis selection, linked menu filtering and headings for Duo View.
(function (global) {
  'use strict';

  function normalizeItem(raw) {
    const item = raw && typeof raw === 'object' ? raw : {};
    return {
      ...item,
      code: typeof item.code === 'string' ? item.code : '',
      label: typeof item.label === 'string' ? item.label : '',
      direction: typeof item.direction === 'string' && item.direction ? item.direction : 'ltr',
      version: typeof item.version === 'string' ? item.version : '',
      latest: Boolean(item.latest),
    };
  }

  function langKey(item) {
    return item.code || item.label || '';
  }

  function sameLang(a, b) {
    if (!a || !b) return false;
    if (a.code && b.code) return a.code === b.code;
    return Boolean(a.label && b.label && a.label === b.label);
  }

  function createModel(rawCurrent, rawTargets) {
    const current = normalizeItem(rawCurrent);
    const targets = (Array.isArray(rawTargets) ? rawTargets : []).map(normalizeItem);
    const configuredOrder = Array.isArray(rawCurrent?.versions)
      ? rawCurrent.versions.filter(v => typeof v === 'string')
      : [];
    const seenVersions = [];
    const addVersion = v => {
      if (!seenVersions.includes(v)) seenVersions.push(v);
    };
    configuredOrder.forEach(v => {
      if (v === current.version || targets.some(t => t.version === v)) addVersion(v);
    });
    addVersion(current.version);
    targets.forEach(t => addVersion(t.version));

    const targetVersions = seenVersions.filter(v => targets.some(t => t.version === v));
    const seenLanguages = new Set([langKey(current)]);
    targets.forEach(t => seenLanguages.add(langKey(t)));

    const variesVersion = seenVersions.filter(Boolean).length > 1;
    const variesLanguage = seenLanguages.size > 1;
    const hasTranslation = targets.some(t => t.version === current.version);
    const hasVersion = targets.some(t => t.version !== current.version);

    return {
      current,
      targets,
      orderedVersions: seenVersions,
      targetVersions,
      variesVersion,
      variesLanguage,
      hasTranslation,
      hasVersion,
    };
  }

  function headingParts(item, model) {
    const parts = [];
    if (!item) return parts;
    if (item.label && (model.variesLanguage || !model.variesVersion || !item.version)) {
      parts.push({ text: item.label, lang: item.code, dir: item.direction });
    }
    if (item.version && (model.variesVersion || !item.label)) {
      parts.push({ text: item.version, dir: 'auto' });
    }
    return parts;
  }

  function formatHeading(item, model) {
    return headingParts(item, model).map(part => part.text).join(' · ');
  }

  function matchLanguageInPool(pool, wanted) {
    if (!wanted || !pool.length) return -1;
    const exact = pool.find(entry =>
      wanted.code && entry.target.code === wanted.code &&
      (!wanted.label || entry.target.label === wanted.label));
    if (exact) return exact.index;
    const byCode = wanted.code ? pool.find(entry => entry.target.code === wanted.code) : null;
    if (byCode) return byCode.index;
    const byLabel = wanted.label ? pool.find(entry => entry.target.label === wanted.label) : null;
    return byLabel ? byLabel.index : -1;
  }

  function languagesForVersion(model, version) {
    const v = typeof version === 'string' ? version : '';
    const list = [];
    model.targets.forEach((target, index) => {
      if (target.version === v) list.push({ target, index });
    });
    return list;
  }

  function selectVersionTarget(model, wantedVersion, preferredLang) {
    const pool = languagesForVersion(model, wantedVersion);
    if (!pool.length) return -1;
    if (preferredLang) {
      const hit = matchLanguageInPool(pool, preferredLang);
      if (hit >= 0) return hit;
    }
    const sameAsLeft = matchLanguageInPool(pool, model.current);
    if (sameAsLeft >= 0) return sameAsLeft;
    return pool[0].index;
  }

  function defaultOtherVersion(model, rememberedVersion) {
    const otherVersions = model.targetVersions.filter(v => v !== model.current.version);
    if (!otherVersions.length) return '';
    if (rememberedVersion && otherVersions.includes(rememberedVersion)) return rememberedVersion;
    if (!model.current.latest) {
      const latestVer = otherVersions.find(v =>
        model.targets.some(t => t.version === v && t.latest));
      if (latestVer) return latestVer;
    }
    const currentPos = model.orderedVersions.indexOf(model.current.version);
    if (currentPos >= 0) {
      const after = model.orderedVersions.slice(currentPos + 1).find(v => otherVersions.includes(v));
      if (after) return after;
    }
    return otherVersions[0];
  }

  function selectInitial(model, options = {}) {
    if (!model.targets.length) return -1;
    const saved = options.savedTarget;
    if (saved && typeof saved === 'object') {
      if (typeof saved.version === 'string' && saved.version) {
        const pool = languagesForVersion(model, saved.version);
        const hit = matchLanguageInPool(pool, saved);
        if (hit >= 0) return hit;
        if (pool.length) return pool[0].index;
      }
      const allPool = model.targets.map((target, index) => ({ target, index }));
      const legacyHit = matchLanguageInPool(allPool, saved);
      if (legacyHit >= 0) return legacyHit;
    }

    const preference = options.preference && typeof options.preference === 'object' ? options.preference : {};
    const reqAxis = options.axis;
    let axis;
    if (reqAxis === 'version' && model.hasVersion) axis = 'version';
    else if (reqAxis === 'translation' && model.hasTranslation) axis = 'translation';
    else axis = model.hasTranslation ? 'translation' : 'version';

    if (axis === 'translation' && model.hasTranslation) {
      const pool = languagesForVersion(model, model.current.version);
      const langPref = preference.language || preference.target;
      const hit = matchLanguageInPool(pool, langPref);
      return hit >= 0 ? hit : pool[0].index;
    }

    if (model.hasVersion) {
      const ver = defaultOtherVersion(model, preference.version);
      const hit = selectVersionTarget(model, ver, null);
      if (hit >= 0) return hit;
    }

    return 0;
  }

  function selectForVersion(model, version, currentRightTarget) {
    return selectVersionTarget(model, version, currentRightTarget);
  }

  function keyAction(model, currentRightTarget, key, shortcuts) {
    if (!key || typeof key !== 'string' || !currentRightTarget) return null;
    const lower = key.toLowerCase();
    const bKey = typeof shortcuts?.translation === 'string' ? shortcuts.translation.toLowerCase() : '';
    const vKey = typeof shortcuts?.version === 'string' ? shortcuts.version.toLowerCase() : '';
    if (lower !== bKey && lower !== vKey) return null;
    const diffVersion = model.variesVersion && currentRightTarget.version !== model.current.version;
    const diffLanguage = model.variesLanguage && !sameLang(currentRightTarget, model.current);
    if (lower === bKey && bKey) {
      if (!diffVersion || (diffVersion && diffLanguage) || !model.hasTranslation) {
        return { type: 'close' };
      }
      return { type: 'switch', axis: 'translation' };
    }
    if (lower === vKey && vKey) {
      if (diffVersion || !model.hasVersion) {
        return { type: 'close' };
      }
      return { type: 'switch', axis: 'version' };
    }
    return null;
  }

  const api = {
    createModel,
    formatHeading,
    headingParts,
    keyAction,
    languagesForVersion,
    selectForVersion,
    selectInitial,
  };
  global.OinkCompareTargets = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof window === 'object' ? window : globalThis);

;
// Pure geometry shared by the reader and its bounded-position tests.
(function (global) {
  'use strict';
  const clamp = (value, low, high) => Math.max(low, Math.min(high, value));

  function result(knots, options = {}) {
    return {
      knots,
      syncable: options.syncable !== false,
      approximate: options.approximate === true,
      reason: options.reason || '',
    };
  }

  function progressMap(leftMax, rightMax, options = {}) {
    return result([[0, 0], [leftMax, rightMax]], {
      approximate: true,
      ...options,
    });
  }

  function create(left, right, leftMax, rightMax) {
    if (!(leftMax > 0 && rightMax > 0)) return null;
    const valid = rows => Array.isArray(rows) && rows.every(row => row.id && Number.isFinite(row.y)) &&
      new Set(rows.map(row => row.id)).size === rows.length;
    if (!valid(left) || !valid(right)) {
      return progressMap(leftMax, rightMax, { syncable: false, reason: 'invalid-headings' });
    }
    const rightByID = new Map(right.map((row, index) => [row.id, { ...row, index }]));
    const pairs = [];
    let lastIndex = -1;
    for (const row of left) {
      const peer = rightByID.get(row.id);
      if (!peer) continue;
      if (peer.index <= lastIndex) {
        return progressMap(leftMax, rightMax, { syncable: false, reason: 'out-of-order-headings' });
      }
      lastIndex = peer.index;
      pairs.push([clamp(row.y, 0, leftMax), clamp(peer.y, 0, rightMax)]);
    }
    // Unreachable edge headings cannot form an interpolation interval. Keep
    // a single top/bottom knot, never divide by zero or reverse near the end.
    const knots = [[0, 0]];
    for (const pair of pairs) {
      if (pair[0] >= leftMax || pair[1] >= rightMax) continue;
      const prev = knots[knots.length - 1];
      if (pair[0] > prev[0] && pair[1] > prev[1]) knots.push(pair);
    }
    const usablePairs = knots.length - 1;
    // Identity and usable geometry are separate facts. Unmatched headings lower
    // confidence. Matched headings that cannot reach the reading line (a short
    // final section, a tall viewport) add no knot without being a mismatch, so
    // one usable common anchor keeps the map exact. With no usable anchor at
    // all, the map is overall progress and says so.
    const reason = pairs.length === 0
      ? (left.length === 0 && right.length === 0 ? 'no-headings' : 'no-common-headings')
      : pairs.length !== left.length || pairs.length !== right.length
        ? 'partial-headings'
        : '';

    // A page without headings still has a useful, bounded reading progress,
    // and the reader explains that estimate beside the Sync control.
    if (usablePairs === 0) return progressMap(leftMax, rightMax, { reason: reason || 'no-usable-headings' });
    knots.push([leftMax, rightMax]);
    return result(knots, { approximate: Boolean(reason), reason });
  }

  function project(knots, position, from = 0) {
    const points = Array.isArray(knots) ? knots : knots?.knots;
    if (!points || points.length < 2) return 0;
    const to = 1 - from;
    const value = clamp(position, 0, points[points.length - 1][from]);
    let low = 0, high = points.length - 1;
    while (high - low > 1) {
      const mid = (low + high) >>> 1;
      if (points[mid][from] <= value) low = mid;
      else high = mid;
    }
    const a = points[low], b = points[high];
    const t = (value - a[from]) / (b[from] - a[from]);
    return a[to] + t * (b[to] - a[to]);
  }
  const api = { create, project, clamp };
  global.OinkCompareScroll = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof window === 'object' ? window : globalThis);

;
// Two ordinary documents, one temporary reader. No content cloning or pair URLs.
(function () {
  'use strict';
  const geometry = window.OinkCompareScroll;
  const targetsHelper = window.OinkCompareTargets;
  const paneFlag = 'oink_compare_pane';
  let active = null;
  let leavingHistory = false;
  let queuedOpen = null;

  // The last explicit language, version and Sync choices, per viewer and per
  // site. Storage can be unavailable (private windows, blocked site data).
  const preferenceKey = 'td-compare-reader';
  function readPreference() {
    try {
      const value = JSON.parse(localStorage.getItem(preferenceKey) || 'null');
      return value && typeof value === 'object' ? value : {};
    } catch (_) { return {}; }
  }
  function writePreference(update) {
    try { localStorage.setItem(preferenceKey, JSON.stringify({ ...readPreference(), ...update })); } catch (_) {}
  }
  const validMark = mark => Boolean(mark) && typeof mark === 'object' && Number.isFinite(mark.fraction) &&
    typeof mark.before === 'string' && typeof mark.after === 'string';

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function pageURL(value) {
    try {
      const url = new URL(value, location.href);
      if (url.origin !== location.origin || !/^https?:$/.test(url.protocol)) return null;
      url.searchParams.delete(paneFlag);
      url.hash = '';
      return url;
    } catch (_) { return null; }
  }

  function article(win) { return win.document.querySelector('#td-main-content .td-content'); }
  function headings(win) {
    return [...(article(win)?.querySelectorAll('h2[id], h3[id], h4[id], h5[id], h6[id]') || [])]
      .filter(node => node.getClientRects().length && node.getBoundingClientRect().height > 0 &&
        win.getComputedStyle(node).visibility !== 'hidden')
      .map(node => ({ id: node.id, y: node.getBoundingClientRect().top + win.scrollY }));
  }
  function maxScroll(win) { return Math.max(0, win.document.documentElement.scrollHeight - win.innerHeight); }
  function motionBehavior() {
    return matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
  }

  // A heading interval survives reflow when the original page becomes a pane.
  function bookmark(win) {
    const offset = win.OinkComparePane ? 24 :
      (win.document.querySelector('.td-site-header')?.getBoundingClientRect().height || 0) + 24;
    const rows = [{ id: '', y: 0 }, ...headings(win), { id: '', y: win.document.documentElement.scrollHeight }];
    const position = win.scrollY + offset;
    let index = 0;
    while (index < rows.length - 2 && rows[index + 1].y <= position) index++;
    const a = rows[index], b = rows[index + 1];
    return { before: a.id, after: b.id, fraction: geometry.clamp((position - a.y) / Math.max(1, b.y - a.y), 0, 1), top: win.scrollY < 1 };
  }
  function restore(pane, mark) {
    if (!pane.ready || !mark) return;
    const win = pane.frame.contentWindow;
    const rows = new Map(headings(win).map(row => [row.id, row.y]));
    const a = mark.before ? rows.get(mark.before) : 0;
    const b = mark.after ? rows.get(mark.after) : win.document.documentElement.scrollHeight;
    if (a === undefined || b === undefined) return;
    const y = geometry.clamp(mark.top ? 0 : a + mark.fraction * (b - a) - 24, 0, maxScroll(win));
    // Even an instant scroll to the current pixel cancels native smooth scrolling.
    if (Math.abs(y - win.scrollY) >= 1) scroll(pane, y);
  }
  function scroll(pane, y, behavior = 'instant') {
    // Both heading restoration and peer sync write directly to the viewport,
    // which can scroll programmatically even when a diagram locks it.
    if (pane.diagram?.open) return;
    const win = pane.frame.contentWindow;
    pane.expected = geometry.clamp(y, 0, maxScroll(win));
    pane.following = behavior === 'smooth';
    win.scrollTo({ top: pane.expected, left: win.scrollX, behavior });
  }

  function close(restoreFocus = true, fromHistory = false) {
    if (!active) return;
    const state = active;
    active = null;
    state.controller.abort();
    state.panes.forEach(pane => pane.dispose?.());
    cancelAnimationFrame(state.pendingScroll);
    cancelAnimationFrame(state.pendingMeasure);
    clearTimeout(state.saveTimer);
    state.dialog.close();
    state.dialog.remove();
    document.documentElement.classList.remove('td-compare-open');
    window.scrollTo({ top: state.y, left: state.x, behavior: 'instant' });
    if (restoreFocus) {
      const origin = state.returnFocus;
      const target = origin?.isConnected && origin.getClientRects().length && !origin.closest('[inert], dialog:not([open])')
        ? origin : state.trigger;
      if (target?.isConnected) {
        if (window.OinkSurfaceCoordinator?.restoreFocus) window.OinkSurfaceCoordinator.restoreFocus(target, { preventScroll: true });
        else target.focus({ preventScroll: true });
      }
    }
    if (!fromHistory && history.state?.oinkCompareReader === state.token) {
      leavingHistory = true;
      history.back();
    }
  }

  function createPicker({ kind, iconClass, menuLabel, signal, onCloseOthers }) {
    const root = element('div', `td-language-selector td-language-selector--menu td-compare__menu td-compare__${kind}-menu`);
    root.setAttribute('data-td-menu-ready', '');
    const trigger = element('button', `td-language-selector__trigger td-compare__menu-trigger td-compare__${kind}-trigger`);
    trigger.type = 'button';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute(`data-td-compare-${kind}`, '');
    const icon = element('i', iconClass);
    icon.setAttribute('aria-hidden', 'true');
    const triggerLabel = element('bdi', 'td-compare__value');
    const prompt = element('span', 'visually-hidden', menuLabel);
    trigger.append(icon, prompt, triggerLabel);
    const list = element('ul', `td-compare__menu-list td-compare__${kind}-list`);
    list.id = `td-compare-${kind}-list`;
    prompt.id = `td-compare-${kind}-prompt`;
    triggerLabel.id = `td-compare-${kind}-value`;
    trigger.setAttribute('aria-labelledby', `${prompt.id} ${triggerLabel.id}`);
    list.setAttribute('role', 'listbox');
    list.setAttribute('aria-label', menuLabel);
    trigger.setAttribute('aria-controls', list.id);
    root.append(trigger, list);

    let options = [];
    let optionSignature = '';
    let selectCallback = null;
    let currentItems = [];
    let activeIdx = 0;
    let closeTimer = 0;
    let suppressOpen = false;
    let pointerFocusedTrigger = false;
    let openedByActivation = false;
    let query = '';
    let typedAt = 0;

    function focusOption(index) {
      if (!options.length) return;
      const safeIndex = (index + options.length) % options.length;
      options[safeIndex].focus();
    }
    function openMenu(focusIndex = null, explicit = false) {
      window.clearTimeout(closeTimer);
      onCloseOthers?.();
      if (explicit) openedByActivation = true;
      root.classList.add('td-is-open');
      trigger.setAttribute('aria-expanded', 'true');
      if (focusIndex !== null) focusOption(focusIndex);
    }
    function closeMenu(returnFocus = list.contains(document.activeElement)) {
      window.clearTimeout(closeTimer);
      query = '';
      openedByActivation = false;
      root.classList.remove('td-is-open');
      trigger.setAttribute('aria-expanded', 'false');
      if (returnFocus && root.isConnected) {
        suppressOpen = true;
        trigger.focus({ preventScroll: true });
        suppressOpen = false;
      }
    }
    function closeMenuSoon() {
      window.clearTimeout(closeTimer);
      closeTimer = window.setTimeout(() => closeMenu(), 140);
    }
    function setOptions(items, selectedPos, onSelect) {
      selectCallback = onSelect;
      currentItems = items;
      activeIdx = Math.max(0, selectedPos);
      const nextSig = items.map(item => `${item.optionValue}\u0000${item.label}\u0000${item.code || ''}\u0000${item.direction || ''}`).join('\u0001');
      if (nextSig !== optionSignature || options.length !== items.length) {
        optionSignature = nextSig;
        list.replaceChildren();
        options = items.map((item, pos) => {
          const li = element('li');
          li.setAttribute('role', 'presentation');
          const btn = element('button', 'td-language-selector__item');
          btn.type = 'button';
          btn.tabIndex = -1;
          btn.setAttribute('role', 'option');
          btn.setAttribute(`data-td-compare-${kind}-option`, String(item.optionValue));
          const label = element('bdi', '', item.label);
          if (item.code) label.lang = item.code;
          if (item.direction) label.dir = item.direction;
          btn.append(label);
          btn.addEventListener('click', () => {
            const latest = currentItems[pos];
            if (latest && selectCallback) selectCallback(latest);
          }, { signal });
          li.append(btn);
          list.append(li);
          return btn;
        });
      }
      options.forEach((btn, pos) => {
        const isSelected = pos === activeIdx;
        btn.classList.toggle('active', isSelected);
        btn.setAttribute('aria-selected', String(isSelected));
      });
      const currentItem = items[activeIdx];
      if (currentItem) {
        triggerLabel.textContent = currentItem.label;
        if (currentItem.code) triggerLabel.lang = currentItem.code;
        if (currentItem.direction) triggerLabel.dir = currentItem.direction;
        trigger.title = `${menuLabel}: ${currentItem.label}`;
      }
    }

    trigger.addEventListener('pointerdown', () => { pointerFocusedTrigger = true; }, { signal });
    trigger.addEventListener('pointercancel', () => { pointerFocusedTrigger = false; }, { signal });
    trigger.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      const focusedByPointer = pointerFocusedTrigger;
      pointerFocusedTrigger = false;
      if (root.classList.contains('td-is-open') && openedByActivation) closeMenu();
      else openMenu(null, focusedByPointer || !root.classList.contains('td-is-open'));
    }, { signal });
    trigger.addEventListener('keydown', event => {
      if (event.isComposing || event.keyCode === 229) return;
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openMenu(event.key === 'ArrowUp' ? options.length - 1 : activeIdx, true);
      } else if (event.key === 'Escape' && root.classList.contains('td-is-open')) {
        event.preventDefault();
        closeMenu();
      }
    }, { signal });
    list.addEventListener('keydown', event => {
      if (event.isComposing || event.keyCode === 229) return;
      const current = options.indexOf(document.activeElement);
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        focusOption(current + (event.key === 'ArrowDown' ? 1 : -1));
      } else if (event.key === 'Home' || event.key === 'End') {
        event.preventDefault();
        focusOption(event.key === 'Home' ? 0 : options.length - 1);
      } else if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu(true);
      } else if (event.key === 'Tab') {
        // Continue from the trigger, including when Tab moves backwards.
        closeMenu(true);
      }
    }, { signal });
    // Keyboard focus can still be on the trigger of an already open list.
    root.addEventListener('keydown', event => {
      if (!root.classList.contains('td-is-open') || event.defaultPrevented ||
          event.isComposing || event.keyCode === 229 || event.ctrlKey || event.altKey || event.metaKey ||
          [...event.key].length !== 1 || !event.key.trim()) return;
      event.preventDefault();
      const now = performance.now();
      const key = event.key.normalize('NFKC').toLowerCase();
      query = now - typedAt < 700 && query !== key ? query + key : key;
      typedAt = now;
      const current = document.activeElement === trigger ? activeIdx : options.indexOf(document.activeElement);
      for (let step = 1; step <= options.length; step++) {
        const pos = (current + step + options.length) % options.length;
        const item = currentItems[pos];
        if ([item.label, item.code].some(value => value?.normalize('NFKC').toLowerCase().startsWith(query))) {
          focusOption(pos);
          break;
        }
      }
    }, { signal });
    root.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'touch') openMenu();
    }, { signal });
    root.addEventListener('pointerleave', event => {
      if (event.pointerType !== 'touch' && !list.contains(document.activeElement)) closeMenuSoon();
    }, { signal });
    root.addEventListener('focusin', () => {
      if (suppressOpen) {
        suppressOpen = false;
        return;
      }
      if (pointerFocusedTrigger && document.activeElement === trigger) return;
      openMenu();
    }, { signal });
    root.addEventListener('focusout', event => {
      if (!root.contains(event.relatedTarget)) closeMenuSoon();
    }, { signal });

    return {
      root,
      trigger,
      isOpen: () => root.classList.contains('td-is-open'),
      close: closeMenu,
      setOptions,
      snapshotFocus: () => ({
        focusedTrigger: document.activeElement === trigger,
        focusedOptionPos: options.indexOf(document.activeElement),
        wasOpen: root.classList.contains('td-is-open'),
        wasActivated: openedByActivation,
      }),
      restoreFocusSnapshot: snap => {
        if (!snap || !root.isConnected) return;
        const focusTarget = snap.focusedTrigger
          ? trigger
          : (snap.focusedOptionPos >= 0 && snap.focusedOptionPos < options.length ? options[snap.focusedOptionPos] : null);
        if (focusTarget && document.activeElement !== focusTarget) {
          suppressOpen = true;
          focusTarget.focus({ preventScroll: true });
          suppressOpen = false;
        }
        window.clearTimeout(closeTimer);
        root.classList.toggle('td-is-open', snap.wasOpen);
        trigger.setAttribute('aria-expanded', String(snap.wasOpen));
        openedByActivation = snap.wasActivated;
      },
    };
  }

  // A restore belongs to one existing history token, including after a lazy
  // load or a queued open. It must never create a new entry after Back.
  function open(config, trigger, options = {}) {
    const resumeToken = options.resumeToken;
    if (resumeToken && history.state?.oinkCompareReader !== resumeToken) return;
    if (active) return;
    if (leavingHistory) {
      if (!resumeToken) queuedOpen = { config, trigger, options };
      return;
    }
    const currentURL = pageURL(config.current.url);
    const targets = config.targets.map(target => ({ ...target, parsed: pageURL(target.url) }))
      .filter(target => target.parsed && target.parsed.pathname !== currentURL?.pathname);
    if (!currentURL || !targets.length) return;
    const model = targetsHelper.createModel(config.current, targets);
    function paneLabel(descriptor) {
      const label = element('span', 'td-compare__heading-text');
      for (const part of targetsHelper.headingParts(descriptor, model)) {
        if (label.hasChildNodes()) label.append(' · ');
        const value = element('bdi', '', part.text);
        if (part.lang) value.lang = part.lang;
        value.dir = part.dir || 'auto';
        label.append(value);
      }
      return label;
    }
    const labels = config.labels;
    const sourceMark = bookmark(window);
    const saved = resumeToken && history.state?.oinkCompareSession?.token === resumeToken
      ? history.state.oinkCompareSession : null;
    const preference = readPreference();
    const initialIndex = Math.max(0, targetsHelper.selectInitial(model, {
      axis: options.axis,
      savedTarget: saved?.target,
      preference,
    }));
    const savedSync = saved ? saved.sync : preference.sync;
    const initialMarks = (saved?.marks || []).map(mark => validMark(mark) ? mark : null);
    window.OinkSurfaceCoordinator?.closeOthers('document-compare');
    const returnFocus = document.activeElement && document.activeElement !== document.body ? document.activeElement : null;
    const dialog = element('dialog', 'td-compare');
    dialog.setAttribute('data-td-compare', '');
    dialog.setAttribute('aria-labelledby', 'td-compare-title');
    const toolbar = element('div', 'td-compare__toolbar');
    const title = element('h2', 'td-compare__title', labels.title);
    title.id = 'td-compare-title'; title.tabIndex = -1;
    const syncControl = element('div', 'td-compare__sync-control');
    const sync = element('button', 'td-compare__sync');
    sync.type = 'button'; sync.disabled = true;
    sync.setAttribute('role', 'switch');
    sync.setAttribute('aria-checked', 'true');
    sync.setAttribute('data-td-compare-sync', '');
    const syncTrack = element('span', 'td-compare__switch');
    syncTrack.setAttribute('aria-hidden', 'true');
    sync.append(element('span', 'td-compare__sync-label', labels.sync), syncTrack);
    const syncNote = element('span', 'td-compare__sync-note');
    syncNote.hidden = true;
    const syncWarning = element('button', 'td-compare__sync-warning');
    syncWarning.type = 'button';
    syncWarning.append(element('i', 'fa-solid fa-exclamation'));
    syncWarning.firstChild.setAttribute('aria-hidden', 'true');
    const syncTip = element('span', 'td-compare__sync-tip');
    syncTip.id = `td-compare-sync-tip-${Date.now()}`;
    syncTip.setAttribute('role', 'tooltip');
    syncWarning.setAttribute('aria-labelledby', syncTip.id);
    syncNote.append(syncWarning, syncTip);

    const shortcuts = config.shortcuts || {
      translation: typeof config.shortcut === 'string' && config.shortcut.toUpperCase() === 'B' ? 'B' : '',
      version: typeof config.shortcut === 'string' && config.shortcut.toUpperCase() === 'V' ? 'V' : '',
    };
    const closeKeys = ['Escape', shortcuts.translation, shortcuts.version].filter(Boolean).join(' ');
    const exit = element('button', 'td-compare__close');
    exit.type = 'button'; exit.setAttribute('data-td-compare-close', '');
    exit.setAttribute('aria-label', labels.close);
    exit.setAttribute('aria-keyshortcuts', closeKeys);
    exit.title = labels.close;
    exit.append(element('i', 'fa-solid fa-xmark', ''));
    syncControl.append(sync, syncNote);
    toolbar.append(title, syncControl, exit);
    const mobile = element('div', 'td-compare__mobile');
    const panesRoot = element('div', 'td-compare__panes');

    const controller = new AbortController();
    const signal = controller.signal;
    let versionPicker;
    let languagePicker;
    versionPicker = createPicker({
      kind: 'version',
      iconClass: 'fa-solid fa-code-branch',
      menuLabel: labels.version,
      signal,
      onCloseOthers: () => languagePicker?.close(),
    });
    languagePicker = createPicker({
      kind: 'language',
      iconClass: 'fa-solid fa-language',
      menuLabel: labels.language,
      signal,
      onCloseOthers: () => versionPicker?.close(),
    });

    const state = {
      controller, dialog, trigger, returnFocus, x: scrollX, y: scrollY,
      token: resumeToken || `${Date.now()}-${Math.random()}`, panes: [], owner: 0,
      map: null, pendingScroll: 0, pendingMeasure: 0, lastFollow: 0, saveTimer: 0,
      syncWanted: typeof savedSync === 'boolean' ? savedSync : true, targetIndex: initialIndex,
    };
    active = state;
    const alive = () => active === state;
    const diagramOpen = () => state.panes.some(pane => pane.ready && pane.diagram?.open);
    let waitingForScroll = false;

    function acceptsText(target) {
      if (target?.tagName === 'INPUT')
        return !/^(button|checkbox|color|file|hidden|image|radio|range|reset|submit)$/i.test(target.type);
      return typeof target?.closest === 'function' &&
        Boolean(target.closest('textarea, select, [contenteditable]:not([contenteditable="false"])'));
    }

    function shortcutDecision(event) {
      if (
        typeof event.key !== 'string' ||
        document.documentElement.hasAttribute('data-td-shortcuts-off') ||
        event.defaultPrevented || event.isComposing || event.keyCode === 229 ||
        event.metaKey || event.ctrlKey || event.altKey || event.shiftKey ||
        acceptsText(event.target) || acceptsText(event.composedPath?.()[0])
      ) return null;
      return targetsHelper.keyAction(model, targets[state.targetIndex], event.key, shortcuts);
    }

    function saveSession() {
      clearTimeout(state.saveTimer);
      if (history.state?.oinkCompareReader !== state.token) return;
      const target = targets[state.targetIndex];
      try {
        history.replaceState({ ...history.state, oinkCompareSession: {
          token: state.token,
          target: { version: target.version || '', code: target.code, label: target.label },
          sync: state.syncWanted,
          side: visibleSide,
          marks: state.panes.map(pane => validMark(pane.mark) ? pane.mark : null),
        } }, '', location.href);
      } catch (_) {}
    }
    function scheduleSave(delay = 300) {
      clearTimeout(state.saveTimer);
      state.saveTimer = setTimeout(saveSession, delay);
    }
    state.save = saveSession;

    function forwardScroll(event) {
      if (event.defaultPrevented || event.isComposing || event.metaKey || event.ctrlKey || event.altKey) return false;
      const pages = { PageDown: 1, PageUp: -1, ' ': event.shiftKey ? -1 : 1 };
      const lines = { ArrowDown: 1, ArrowUp: -1 };
      const edges = { Home: 0, End: 1 };
      if (!(event.key in pages || event.key in lines || event.key in edges) || (event.shiftKey && event.key !== ' ')) return false;
      const pane = state.panes[narrow.matches ? visibleSide : state.owner];
      if (!pane?.ready) return false;
      if (pane.diagram?.open) return true;
      const win = pane.frame.contentWindow;
      state.owner = pane.index;
      pane.following = false;
      pane.expected = null;
      const behavior = motionBehavior();
      if (event.key in edges) win.scrollTo({ top: edges[event.key] * maxScroll(win), behavior });
      else if (event.key in lines) win.scrollBy({ top: lines[event.key] * 40, behavior });
      else win.scrollBy({ top: pages[event.key] * Math.max(40, win.innerHeight * 0.875), behavior });
      return true;
    }

    function follow() {
      if (!state.map || !state.map.syncable || !state.syncWanted || !alive() || waitingForScroll || diagramOpen()) return;
      const source = state.panes[state.owner], target = state.panes[1 - state.owner];
      if (!source.ready || !target.ready) return;
      const now = performance.now();
      const continuous = now - state.lastFollow < 150;
      state.lastFollow = now;
      scroll(target, geometry.project(state.map, source.frame.contentWindow.scrollY, state.owner),
        continuous ? 'instant' : motionBehavior());
      target.mark = bookmark(target.frame.contentWindow);
      scheduleSave();
    }

    function scheduleFollow() {
      waitingForScroll = diagramOpen();
      cancelAnimationFrame(state.pendingScroll);
      if (!waitingForScroll) state.pendingScroll = requestAnimationFrame(follow);
    }

    function updateSyncState() {
      const map = state.map;
      const loading = !map && !state.panes.some(pane => pane.failed);
      sync.disabled = !map?.syncable;
      sync.setAttribute('aria-checked', String(state.syncWanted && (map ? map.syncable : loading)));
      const anchored = map?.knots.length > 2;
      const warning = !map ? '' : !map.syncable ? labels.unavailable
        : map.approximate ? (anchored && map.reason === 'partial-headings' ? labels.approximate : labels.progress)
          : '';
      syncNote.hidden = !warning;
      syncTip.textContent = warning;
      if (!warning) syncNote.classList.remove('td-is-open', 'td-is-dismissed');
    }
    function syncTipVisible() {
      return !syncNote.hidden && !syncNote.classList.contains('td-is-dismissed') &&
        (syncNote.classList.contains('td-is-open') || syncNote.matches(':hover') ||
          syncWarning.matches(':focus-visible'));
    }

    function syncPaneAppearance(pane) {
      if (!pane.ready || !pane.document) return;
      const hostRoot = document.documentElement;
      const paneRoot = pane.document.documentElement;
      for (const attr of ['data-bs-theme', 'data-theme', 'data-td-preset']) {
        const val = hostRoot.getAttribute(attr);
        if (val === null) paneRoot.removeAttribute(attr);
        else paneRoot.setAttribute(attr, val);
      }
      paneRoot.classList.toggle('dark-mode', hostRoot.classList.contains('dark-mode'));
    }

    function measure(preserve = false) {
      if (!alive() || !state.panes.every(pane => pane.ready)) return;
      if (preserve) state.panes.forEach(pane => restore(pane, pane.mark));
      const wins = state.panes.map(pane => pane.frame.contentWindow);
      state.map = geometry.create(...wins.map(win => headings(win).map(row => ({ id: row.id, y: row.y - 24 }))), ...wins.map(maxScroll));
      updateSyncState();
      follow();
    }
    function scheduleMeasure() {
      if (!alive()) return;
      cancelAnimationFrame(state.pendingMeasure);
      state.pendingMeasure = requestAnimationFrame(() => measure(true));
    }

    function handleShortcutDecision(decision) {
      if (!decision) return false;
      if (decision.type === 'close') {
        close();
        return true;
      }
      if (decision.type === 'switch') {
        const nextIdx = targetsHelper.selectInitial(model, {
          axis: decision.axis,
          preference: readPreference(),
        });
        if (nextIdx >= 0) switchToTarget(nextIdx, null);
        return true;
      }
      return false;
    }

    function load(pane, descriptor, mark) {
      // Removing the focused iframe would leave the keyboard outside the dialog.
      if (pane.frame && document.activeElement === pane.frame) title.focus({ preventScroll: true });
      pane.dispose?.();
      pane.failed = false;
      state.map = null; updateSyncState();
      const paneController = new AbortController();
      const paneSignal = paneController.signal;
      let observer, timeout;
      pane.ready = false;
      pane.mark = mark;
      pane.body.replaceChildren();
      pane.body.setAttribute('aria-busy', 'true');
      const frame = element('iframe', 'td-compare__frame');
      frame.title = targetsHelper.formatHeading(descriptor, model) || descriptor.label;
      if (descriptor.code) frame.lang = descriptor.code;
      frame.setAttribute('data-td-compare-frame', String(pane.index));
      pane.frame = frame;
      const loading = element('div', 'td-compare__loading', labels.loading);
      loading.setAttribute('role', 'status');
      pane.dispose = () => {
        paneController.abort(); clearTimeout(timeout); observer?.disconnect();
        pane.ready = false; frame.remove(); loading.remove();
      };
      function fail() {
        if (!alive() || paneSignal.aborted) return;
        pane.dispose();
        pane.body.removeAttribute('aria-busy');
        const failure = element('div', 'td-compare__failure');
        failure.append(element('p', '', labels.error));
        const actions = element('p', 'td-compare__failure-actions');
        const retry = element('button', 'td-compare__retry', labels.retry);
        retry.type = 'button';
        retry.addEventListener('click', () => load(pane, descriptor, pane.mark || mark), { signal });
        const link = element('a');
        link.append(labels.open, ' · ', paneLabel(descriptor));
        link.href = descriptor.parsed.href; link.target = '_blank'; link.rel = 'noopener';
        actions.append(retry, link);
        failure.append(actions); pane.body.replaceChildren(failure);
        pane.failed = true;
        state.map = null; updateSyncState();
      }
      function valid(win) {
        return win.location.origin === location.origin && win.location.pathname === descriptor.parsed.pathname &&
          Boolean(win.OinkComparePane) && win.document.querySelector('meta[name="oink-compare-page"]')?.content === descriptor.parsed.pathname &&
          Boolean(article(win));
      }
      function ready(final, expired = false) {
        if (!alive() || paneSignal.aborted || pane.ready) return;
        const win = frame.contentWindow;
        try {
          if (win.location.href === 'about:blank') {
            if (expired) fail();
            return;
          }
          if (!valid(win)) { if (final) fail(); return; }
          const doc = win.document;
          clearTimeout(timeout);
          pane.ready = true;
          pane.document = doc;
          pane.diagram = doc.querySelector('[data-td-diagram-zoom-dialog]');
          syncPaneAppearance(pane);
          pane.body.removeAttribute('aria-busy');
          loading.remove();
          restore(pane, mark); pane.mark = bookmark(win);
          const own = () => {
            if (pane.diagram?.open) return;
            state.owner = pane.index;
            pane.following = false;
            pane.expected = null;
          };
          for (const type of ['wheel', 'touchstart', 'pointerdown']) {
            doc.addEventListener(type, own, { passive: true, capture: true, signal: paneSignal });
          }
          doc.addEventListener('pointerdown', () => {
            syncNote.classList.remove('td-is-open');
            versionPicker.close(false);
            languagePicker.close(false);
          }, { capture: true, signal: paneSignal });
          const hasOpenPaneDialog = () => Boolean(
            doc.querySelector('dialog[open]') ||
            Array.from(doc.querySelectorAll('[role="dialog"]')).some(node => {
              const style = win.getComputedStyle(node);
              return style.display !== 'none' && style.visibility !== 'hidden' && node.getClientRects().length > 0;
            })
          );
          let composing = false;
          let compositionEndedAt = -Infinity;
          doc.addEventListener('compositionstart', () => { composing = true; }, { signal: paneSignal });
          doc.addEventListener('compositionend', () => { compositionEndedAt = Date.now(); }, { capture: true, signal: paneSignal });
          for (const type of ['compositionend', 'compositioncancel', 'blur']) {
            doc.addEventListener(type, () => { composing = false; }, { capture: true, signal: paneSignal });
          }
          doc.addEventListener('keydown', event => {
            if (event.defaultPrevented || hasOpenPaneDialog()) return;
            if (event.key === 'Escape') {
              if (event.isComposing || (event.keyCode === 229 && Date.now() - compositionEndedAt < 100)) return;
              event.preventDefault(); close(); return;
            }
            if (composing || event.isComposing || event.keyCode === 229) return;
            const decision = shortcutDecision(event);
            if (decision) { event.preventDefault(); handleShortcutDecision(decision); return; }
            if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) own();
          }, { signal: paneSignal });
          win.addEventListener('scroll', () => {
            if (!alive() || !pane.ready) return;
            if (pane.following) {
              if (pane.expected !== null && Math.abs(win.scrollY - pane.expected) < 2) {
                pane.following = false;
                pane.expected = null;
              } else return;
            }
            if (pane.expected !== null && Math.abs(win.scrollY - pane.expected) < 2) {
              pane.expected = null; return;
            }
            pane.expected = null;
            pane.mark = bookmark(win);
            scheduleSave();
            if (state.owner !== pane.index) return;
            scheduleFollow();
          }, { passive: true, signal: paneSignal });
          doc.addEventListener('click', event => {
            const link = event.target.closest('a');
            const rawHref = link && (typeof link.href === 'string'
              ? (link.hasAttribute('href') ? link.href : '')
              : (link.href?.baseVal || link.getAttribute('href') || link.getAttribute('xlink:href') || ''));
            if (!rawHref || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || link.hasAttribute('download')) return;
            const linkTarget = typeof link.target === 'string'
              ? link.target
              : (link.target?.baseVal || link.getAttribute('target') || '');
            const url = new URL(rawHref, win.location.href);
            url.searchParams.delete(paneFlag);
            if (!/^https?:$/.test(url.protocol)) return;
            const paneURL = new URL(win.location.href);
            paneURL.searchParams.delete(paneFlag);
            const sameDocument = url.origin === location.origin &&
              url.pathname === paneURL.pathname &&
              url.search === paneURL.search;
            if (sameDocument && (url.hash || rawHref.includes('#'))) {
              event.preventDefault(); own();
              const rawId = url.hash.slice(1);
              if (!rawId || rawId.toLowerCase() === 'top') {
                scroll(pane, 0, motionBehavior());
                pane.mark = bookmark(win);
                scheduleSave();
                scheduleFollow();
                return;
              }
              let decodedId = rawId;
              try { decodedId = decodeURIComponent(rawId); } catch (_) {}
              const target = doc.getElementById(decodedId) || doc.getElementById(rawId);
              if (!target) return;
              const oldURL = win.location.href;
              win.history.replaceState(win.history.state, '', win.location.pathname + win.location.search + url.hash);
              win.dispatchEvent(new win.HashChangeEvent('hashchange', { oldURL, newURL: win.location.href }));
              target.scrollIntoView({ behavior: 'instant', block: 'start' });
              pane.mark = bookmark(win);
              scheduleSave();
              scheduleFollow();
            } else if (url.origin !== location.origin || linkTarget === '_blank') {
              event.preventDefault(); window.open(url.href, '_blank', 'noopener');
            } else {
              event.preventDefault(); close(false, true);
              location.replace(url.href);
            }
          }, { signal: paneSignal });
          observer = new ResizeObserver(scheduleMeasure);
          observer.observe(article(win));
          doc.addEventListener('load', scheduleMeasure, { capture: true, signal: paneSignal });
          doc.addEventListener('toggle', event => {
            if (event.target === pane.diagram) {
              pane.mark = bookmark(win);
              if (pane.diagram.open) waitingForScroll = true;
            } else scheduleMeasure();
          }, { capture: true, signal: paneSignal });
          doc.addEventListener('td:tab-shown', scheduleMeasure, { signal: paneSignal });
          doc.fonts?.ready.then(() => { if (!paneSignal.aborted) scheduleMeasure(); });
          measure();
        } catch (_) { fail(); }
      }
      frame.addEventListener('td:compare-pane-ready', () => ready(false), { signal: paneSignal });
      frame.addEventListener('load', () => {
        if (!pane.ready) ready(true);
        else if (frame.contentDocument !== pane.document) fail();
        else scheduleMeasure();
      }, { signal: paneSignal });
      pane.body.append(frame, loading);
      const url = new URL(descriptor.parsed);
      url.searchParams.set(paneFlag, '1');
      frame.contentWindow.location.replace(url.href);
      timeout = setTimeout(() => ready(true, true), 15000);
    }

    [model.current, targets[initialIndex]].forEach((descriptor, index) => {
      const panel = element('section', 'td-compare__pane');
      panel.setAttribute('data-td-compare-side', String(index));
      const header = element('div', 'td-compare__pane-heading');
      header.append(paneLabel(descriptor));
      const body = element('div', 'td-compare__body');
      panel.append(header, body); panesRoot.append(panel);
      const tab = element('button', 'td-compare__tab');
      tab.append(paneLabel(descriptor));
      tab.title = tab.textContent;
      tab.type = 'button'; tab.setAttribute('aria-pressed', String(index === 0));
      mobile.append(tab);
      state.panes.push({ panel, header, body, tab, index, ready: false, expected: null, following: false });
    });

    const narrow = matchMedia('(max-width: 899px)');
    let visibleSide = saved?.side === 1 ? 1 : 0;

    function showSide(index) {
      if (index !== visibleSide) scheduleSave(0);
      visibleSide = index;
      state.panes.forEach(pane => {
        const hidden = narrow.matches && pane.index !== index;
        pane.panel.classList.toggle('td-compare__pane--hidden', hidden);
        pane.panel.inert = hidden;
        pane.panel.setAttribute('aria-hidden', String(hidden));
        pane.tab.setAttribute('aria-pressed', String(pane.index === index));
      });
    }

    function syncChildren(parent, nextNodes) {
      if (parent.childNodes.length === nextNodes.length &&
          nextNodes.every((node, i) => parent.childNodes[i] === node)) {
        return;
      }
      parent.replaceChildren(...nextNodes);
    }

    function switchToTarget(index, prefUpdate, returnTriggerPicker = null) {
      const descriptor = targets[index];
      if (!descriptor) return;
      if (index === state.targetIndex && !state.panes[1].failed) {
        returnTriggerPicker?.close(true);
        return;
      }
      state.targetIndex = index;
      if (prefUpdate) writePreference(prefUpdate);
      returnTriggerPicker?.close(true);
      renderRightControls();
      scheduleSave(0);
      const mark = state.panes[0].ready ? bookmark(state.panes[0].frame.contentWindow) : sourceMark;
      state.owner = 0;
      load(state.panes[1], descriptor, mark);
      waitingForScroll = diagramOpen();
    }

    function renderRightControls() {
      const descriptor = targets[state.targetIndex];
      const versionSnap = versionPicker.snapshotFocus();
      const langSnap = languagePicker.snapshotFocus();

      const versionList = model.targetVersions;
      const hasVersionMenu = versionList.length > 1;
      const hasVersionText = !hasVersionMenu && model.variesVersion && Boolean(descriptor.version);

      const langPool = targetsHelper.languagesForVersion(model, descriptor.version);
      const hasLangMenu = langPool.length > 1;
      const hasLangText = !hasLangMenu && (model.variesLanguage || !model.variesVersion);

      if (hasVersionMenu) {
        const verPos = Math.max(0, versionList.indexOf(descriptor.version));
        versionPicker.setOptions(
          versionList.map(v => ({ label: v, optionValue: v })),
          verPos,
          chosen => {
            const nextIdx = targetsHelper.selectForVersion(model, chosen.optionValue, targets[state.targetIndex]);
            if (nextIdx >= 0) switchToTarget(nextIdx, { version: chosen.optionValue }, versionPicker);
          },
        );
      } else {
        versionPicker.close(false);
      }

      if (hasLangMenu) {
        const langPos = Math.max(0, langPool.findIndex(entry => entry.index === state.targetIndex));
        languagePicker.setOptions(
          langPool.map(entry => ({
            label: entry.target.label,
            code: entry.target.code,
            direction: entry.target.direction,
            optionValue: entry.index,
            target: entry.target,
          })),
          langPos,
          chosen => {
            const langRecord = { code: chosen.target.code, label: chosen.target.label };
            switchToTarget(chosen.optionValue, { language: langRecord, target: langRecord }, languagePicker);
          },
        );
      } else {
        languagePicker.close(false);
      }

      showSide(visibleSide);
      dialog.classList.toggle('td-compare--narrow', narrow.matches);

      const rightTab = state.panes[1].tab;
      rightTab.replaceChildren(paneLabel(descriptor));
      rightTab.title = rightTab.textContent;

      if (narrow.matches) {
        state.panes[1].header.replaceChildren(paneLabel(descriptor));
        const mobileChildren = [state.panes[0].tab, state.panes[1].tab];
        if (hasLangMenu) mobileChildren.push(languagePicker.root);
        if (hasVersionMenu) mobileChildren.push(versionPicker.root);
        syncChildren(mobile, mobileChildren);
      } else {
        syncChildren(mobile, [state.panes[0].tab, state.panes[1].tab]);
        const headerNodes = [];
        if (hasLangMenu) {
          headerNodes.push(languagePicker.root);
        } else if (hasLangText) {
          const langSpan = element('span', 'td-compare__heading-text', descriptor.label);
          if (descriptor.code) langSpan.setAttribute('lang', descriptor.code);
          if (descriptor.direction) langSpan.setAttribute('dir', descriptor.direction);
          headerNodes.push(langSpan);
        }
        if (hasVersionText && hasLangText) {
          const sep = element('span', 'td-compare__heading-sep', '·');
          sep.setAttribute('aria-hidden', 'true');
          headerNodes.push(sep);
        }
        if (hasVersionMenu) {
          headerNodes.push(versionPicker.root);
        } else if (hasVersionText) {
          headerNodes.push(element('bdi', 'td-compare__heading-text', descriptor.version));
        }
        syncChildren(state.panes[1].header, headerNodes);
      }

      if (hasVersionMenu) versionPicker.restoreFocusSnapshot(versionSnap);
      if (hasLangMenu) languagePicker.restoreFocusSnapshot(langSnap);
    }

    state.panes.forEach(pane => pane.tab.addEventListener('click', () => showSide(pane.index), { signal }));
    narrow.addEventListener('change', () => { renderRightControls(); scheduleMeasure(); }, { signal });
    window.addEventListener('resize', scheduleMeasure, { signal });
    const mirrorHostAppearance = () => { state.panes.forEach(syncPaneAppearance); scheduleMeasure(); };
    window.addEventListener('td-theme-change', mirrorHostAppearance, { signal });
    window.addEventListener('td-preset-change', mirrorHostAppearance, { signal });

    dialog.addEventListener('pointerdown', event => {
      if (!versionPicker.root.contains(event.target)) versionPicker.close(false);
      if (!languagePicker.root.contains(event.target)) languagePicker.close(false);
      if (!syncNote.contains(event.target)) syncNote.classList.remove('td-is-open');
    }, { signal });

    sync.addEventListener('click', () => {
      if (sync.disabled) return;
      state.syncWanted = !state.syncWanted;
      writePreference({ sync: state.syncWanted });
      scheduleSave(0);
      updateSyncState();
      scheduleFollow();
    }, { signal });
    syncWarning.addEventListener('click', () => {
      syncNote.classList.remove('td-is-dismissed');
      syncNote.classList.toggle('td-is-open');
    }, { signal });
    syncWarning.addEventListener('blur', () => syncNote.classList.remove('td-is-open', 'td-is-dismissed'), { signal });
    syncNote.addEventListener('pointerleave', () => syncNote.classList.remove('td-is-dismissed'), { signal });
    dialog.addEventListener('keydown', event => {
      // The open picker owns printable keys (including B and V) and Escape.
      if (event.target.closest?.('.td-compare__menu.td-is-open')) return;
      if (event.key === 'Escape' && syncTipVisible()) {
        event.preventDefault();
        event.stopPropagation();
        syncNote.classList.remove('td-is-open');
        syncNote.classList.add('td-is-dismissed');
        return;
      }
      const decision = shortcutDecision(event);
      if (decision) { event.preventDefault(); handleShortcutDecision(decision); return; }
      if ((document.activeElement === title || document.activeElement === dialog) && forwardScroll(event)) event.preventDefault();
    }, { capture: true, signal });
    exit.addEventListener('click', () => close(), { signal });
    dialog.addEventListener('cancel', event => {
      event.preventDefault();
      if (versionPicker.isOpen()) { versionPicker.close(true); return; }
      if (languagePicker.isOpen()) { languagePicker.close(true); return; }
      if (syncTipVisible()) {
        syncNote.classList.remove('td-is-open');
        syncNote.classList.add('td-is-dismissed');
        return;
      }
      close();
    }, { signal });
    dialog.addEventListener('close', () => { if (!dialog.open) close(); }, { signal });
    dialog.append(toolbar, mobile, panesRoot);
    document.body.append(dialog);
    document.documentElement.classList.add('td-compare-open');
    dialog.showModal();
    title.focus({ preventScroll: true });
    if (!resumeToken) history.pushState({ ...history.state, oinkCompareReader: state.token }, '', location.href);
    renderRightControls();
    load(state.panes[0], { ...config.current, parsed: currentURL }, initialMarks[0] || sourceMark);
    load(state.panes[1], targets[initialIndex], initialMarks[1] || sourceMark);
  }

  window.addEventListener('popstate', () => {
    leavingHistory = false;
    if (active && history.state?.oinkCompareReader !== active.token) close(true, true);
    const next = queuedOpen;
    queuedOpen = null;
    if (next && !active) queueMicrotask(() => open(next.config, next.trigger, next.options));
  });
  window.addEventListener('beforeprint', () => close(false));
  window.addEventListener('pagehide', () => { queuedOpen = null; active?.save(); close(false, true); });
  window.OinkSurfaceCoordinator?.register('document-compare', close);
  window.OinkCompare = { open, close, isOpen: () => Boolean(active) };
})();
