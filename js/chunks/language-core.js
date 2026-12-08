/*
 * Copyright 2018 Google LLC

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    https://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
*/

(function() {

    'use strict';

    function initHeaderScroll() {
        const header = document.querySelector('.td-site-header');
        if (!header) return;

        const update = function() {
            header.classList.toggle('td-scrolled', window.pageYOffset > 60);
        };

        window.addEventListener('scroll', update, {passive: true});
        update();
    }

    // Reading containers can acquire focus from a click. A later unrelated
    // key must not turn that click into an article-sized focus decoration.
    // Tab and a new programmatic focus keep their normal keyboard indication.
    function initReadingFocus() {
        const selector = '#td-main-content, .td-table-scroll[tabindex], pre[tabindex]';
        let pointerTarget = null;
        function isContainer(el) {
            return el && typeof el.matches === 'function' && el.matches(selector);
        }
        document.addEventListener('pointerdown', function(event) {
            pointerTarget = event.target;
            const active = document.activeElement;
            if (isContainer(active) && active.contains(pointerTarget)) {
                active.setAttribute('data-td-pointer-focus', '');
            }
        }, true);
        document.addEventListener('pointerup', function() {
            pointerTarget = null;
        }, true);
        document.addEventListener('pointercancel', function() { pointerTarget = null; }, true);
        document.addEventListener('focusin', function(event) {
            if (isContainer(event.target)) {
                if (pointerTarget && event.target.contains(pointerTarget)) {
                    event.target.setAttribute('data-td-pointer-focus', '');
                } else event.target.removeAttribute('data-td-pointer-focus');
            }
            pointerTarget = null;
        }, true);
        document.addEventListener('focusout', function(event) {
            if (isContainer(event.target)) event.target.removeAttribute('data-td-pointer-focus');
        }, true);
        document.addEventListener('keydown', function(event) {
            pointerTarget = null;
            if (event.key === 'Tab' && isContainer(document.activeElement)) {
                document.activeElement.removeAttribute('data-td-pointer-focus');
            }
        }, true);
    }

    function initHoverMenu(menu, trigger, surfaceName) {
        if (!trigger) return;
        menu.setAttribute('data-td-menu-ready', '');
        let closeTimer = 0;
        let activatedOpen = false;
        // A floating list closes on the press: iOS sends no click for a tap
        // on plain content. The phone drawer's list sits in the flow, so it
        // waits for the click and the row under the finger stays in place.
        const inFlow = Boolean(menu.closest('.td-site-drawer'));
        const outsidePress = inFlow ? 'click' : 'pointerdown';

        function dismissOutside(event) {
            if (!menu.contains(event.target)) close();
        }

        function dismissOnEscape(event) {
            if (event.key !== 'Escape' || event.defaultPrevented) return;
            event.preventDefault();
            event.stopPropagation();
            if (document.activeElement === document.body || menu.contains(document.activeElement)) {
                trigger.focus({preventScroll: true});
            }
            close();
        }

        function open() {
            window.clearTimeout(closeTimer);
            if (menu.classList.contains('td-is-open')) return;
            if (window.OinkSurfaceCoordinator) {
                const keep = menu.closest('#td-shell-sidebar') ? ['drawer']
                    : menu.closest('[data-td-landing-menu]') ? ['mobile-menu'] : [];
                window.OinkSurfaceCoordinator.closeOthers(surfaceName, keep);
            }
            menu.classList.add('td-is-open');
            trigger.setAttribute('aria-expanded', 'true');
            document.addEventListener(outsidePress, dismissOutside, true);
            document.addEventListener('keydown', dismissOnEscape, true);
        }

        function close() {
            window.clearTimeout(closeTimer);
            menu.classList.remove('td-is-open');
            trigger.setAttribute('aria-expanded', 'false');
            activatedOpen = false;
            document.removeEventListener(outsidePress, dismissOutside, true);
            document.removeEventListener('keydown', dismissOnEscape, true);
        }

        function closeSoon() {
            window.clearTimeout(closeTimer);
            closeTimer = window.setTimeout(close, 140);
        }

        if (window.OinkSurfaceCoordinator) window.OinkSurfaceCoordinator.register(surfaceName, close);
        menu.addEventListener('pointerenter', function(event) {
            if (event.pointerType === 'touch') return;
            if (menu.hasAttribute('data-td-suppress-hover-open')) return;
            open();
        });
        menu.addEventListener('pointerleave', function(event) {
            menu.removeAttribute('data-td-suppress-hover-open');
            if (event.pointerType !== 'touch') closeSoon();
        });
        menu.addEventListener('focusin', function() {
            if (!menu.hasAttribute('data-td-suppress-focus-open')) open();
        });
        menu.addEventListener('focusout', function(event) {
            if (!menu.contains(event.relatedTarget)) closeSoon();
        });
        if (!trigger.hasAttribute('data-td-nav-hover-open')) return;
        trigger.addEventListener('click', function() {
            if (activatedOpen) {
                close();
            } else {
                open();
                activatedOpen = true;
                if (inFlow) menu.scrollIntoView({block: 'nearest', inline: 'nearest'});
            }
        });
        menu.addEventListener('keydown', function(event) {
            if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
            const links = Array.from(menu.querySelectorAll('a[href]'));
            if (!links.length) return;
            event.preventDefault();
            open();
            const index = links.indexOf(document.activeElement);
            const next = event.key === 'ArrowDown' ? Math.min(index + 1, links.length - 1)
                : index < 0 ? links.length - 1 : Math.max(index - 1, 0);
            links[next].focus();
        });
    }

    function initShortcutPreference() {
        const control = document.querySelector('[data-td-shortcut-preference]');
        if (!control) return;
        const key = 'td-single-key-shortcuts:' + control.dataset.tdShortcutPreference;
        const skipLink = document.querySelector('a.td-skip-link');
        if (skipLink) skipLink.after(control);
        else document.body.prepend(control);
        control.hidden = false;

        const hints = Array.from(document.querySelectorAll('[data-td-page-shortcut]'),
            element => [element, element.getAttribute('aria-keyshortcuts')]);
        function apply(enabled) {
            document.documentElement.toggleAttribute('data-td-shortcuts-off', !enabled);
            document.querySelectorAll('[data-td-shortcut-preference] > input').forEach(input => {
                input.checked = enabled;
            });
            hints.forEach(([element, keys]) => {
                if (enabled) element.setAttribute('aria-keyshortcuts', keys);
                else element.removeAttribute('aria-keyshortcuts');
            });
        }
        function restore() {
            try { apply(window.localStorage.getItem(key) !== 'off'); }
            catch (_) { /* The control still works for this page. */ }
        }
        restore();
        document.addEventListener('change', event => {
            if (!event.target.matches || !event.target.matches('[data-td-shortcut-preference] > input')) return;
            const enabled = event.target.checked;
            apply(enabled);
            try {
                if (enabled) window.localStorage.removeItem(key);
                else window.localStorage.setItem(key, 'off');
            } catch (_) { /* Storage is optional. */ }
        });
        window.addEventListener('storage', event => {
            if (event.key === key || event.key === null) restore();
        });
        window.addEventListener('pageshow', event => { if (event.persisted) restore(); });
    }

    initReadingFocus();
    if (!window.OinkComparePane) {
        initShortcutPreference();
        initHeaderScroll();
        document.querySelectorAll('.td-language-selector--menu').forEach(function(menu, index) {
            initHoverMenu(menu, menu.querySelector('.td-language-selector__trigger'), 'language-menu-' + index);
        });
        document.querySelectorAll('[data-td-nav-hover]').forEach(function(menu, index) {
            initHoverMenu(menu, menu.querySelector('[data-td-nav-hover-trigger], .td-nav-util'), 'theme-menu-' + index);
        });
    }

}());

;
/**
 * navbar-menu.js — one-level desktop hover panel and progressive navbar
 * layout (never wrap -> auto-icon collapse -> trailing overflow disclosure).
 *
 * Parent labels remain ordinary links: click navigates, while hovering or
 * keyboard-focusing the item opens the panel (with a grace timer so crossing
 * the gap below the label never snaps it shut). Touch users navigate directly
 * and rely on the target page's own navigation.
 *
 * When horizontal space cannot fit every top-level entry on one line,
 * initNavbarOverflow() first collapses icon-bearing entries to icon-only mode;
 * if space is still insufficient, trailing entries fold into the trailing "…"
 * disclosure panel with their full icon, label, and child hierarchy.
 */
(function () {
  'use strict';
  if (typeof window !== 'undefined' && window.OinkComparePane) return;

  function setDisclosure(toggle, panel, owner, open) {
    panel.hidden = !open;
    owner.classList.toggle('td-is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    var label = open
      ? toggle.dataset.tdLabelCollapse
      : toggle.dataset.tdLabelExpand;
    if (label) toggle.setAttribute('aria-label', label);
  }

  function panelItems(panel) {
    return Array.prototype.filter.call(
      panel.querySelectorAll('a[href], button:not([disabled])'),
      function (item) {
        return !item.hasAttribute('hidden');
      },
    );
  }

  function initDesktopMenus() {
    document.querySelectorAll('[data-td-navbar-menu]').forEach(function (menu, index) {
      var parent = menu.querySelector('.td-nav-menu__parent-link');
      var panel = menu.querySelector('[data-td-navbar-panel]');
      var surfaceName = 'navbar-menu-' + index;
      if (!parent || !panel) return;
      var closeTimer = 0;
      var suppressFocusOpen = false;

      function isOpen() {
        return !panel.hidden;
      }
      function close(restoreFocus) {
        window.clearTimeout(closeTimer);
        if (!isOpen()) return;
        setDisclosure(parent, panel, menu, false);
        if (restoreFocus === true) {
          // focus() emits synchronously; do not let the focus-to-open handler
          // undo an Escape close while returning the reader to its trigger.
          suppressFocusOpen = true;
          parent.focus();
          suppressFocusOpen = false;
        }
      }
      function open(focusFirst) {
        window.clearTimeout(closeTimer);
        if (window.OinkSurfaceCoordinator)
          window.OinkSurfaceCoordinator.closeOthers(surfaceName);
        setDisclosure(parent, panel, menu, true);
        if (focusFirst)
          window.requestAnimationFrame(function () {
            var items = panelItems(panel);
            if (items.length) items[0].focus();
          });
      }
      function closeSoon() {
        window.clearTimeout(closeTimer);
        closeTimer = window.setTimeout(function () {
          close(false);
        }, 140);
      }

      if (window.OinkSurfaceCoordinator)
        window.OinkSurfaceCoordinator.register(surfaceName, close);

      parent.addEventListener('focus', function () {
        if (!suppressFocusOpen) open(false);
      });
      menu.addEventListener('pointerenter', function (event) {
        if (event.pointerType !== 'touch') open(false);
      });
      menu.addEventListener('pointerleave', function (event) {
        if (event.pointerType !== 'touch') closeSoon();
      });
      parent.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowDown') {
          event.preventDefault();
          open(true);
        } else if (event.key === 'Escape' && isOpen()) {
          event.preventDefault();
          close(true);
        }
      });
      panel.addEventListener('keydown', function (event) {
        var items = panelItems(panel);
        var current = items.indexOf(document.activeElement);
        var next = current;
        if (event.key === 'Escape') {
          event.preventDefault();
          close(true);
          return;
        } else if (event.key === 'ArrowDown') {
          next = current < 0 ? 0 : Math.min(current + 1, items.length - 1);
        } else if (event.key === 'ArrowUp') {
          next = current < 0 ? items.length - 1 : Math.max(current - 1, 0);
        } else if (event.key === 'Home') {
          next = 0;
        } else if (event.key === 'End') {
          next = items.length - 1;
        } else {
          return;
        }
        if (items.length) {
          event.preventDefault();
          items[next].focus();
        }
      });
      document.addEventListener(
        'pointerdown',
        function (event) {
          if (isOpen() && !menu.contains(event.target)) close(false);
        },
        true,
      );
      menu.addEventListener('focusout', function (event) {
        if (isOpen() && !menu.contains(event.relatedTarget)) close(false);
      });
    });
  }

  function directIcon(link) {
    if (!link || !link.children) return null;
    for (var i = 0; i < link.children.length; i += 1) {
      var child = link.children[i];
      if (child.tagName && child.tagName.toUpperCase() === 'I') return child;
    }
    return null;
  }

  function itemHasIcon(item) {
    if (!item) return false;
    var link =
      item.tagName && item.tagName.toUpperCase() === 'A'
        ? item
        : item.querySelector('.td-nav-menu__parent-link, a');
    if (!link) return false;
    var attr = link.getAttribute('data-td-navbar-icon');
    if (attr === 'false') return false;
    if (attr === 'true') return true;
    return Boolean(directIcon(link));
  }

  function labelOf(link) {
    var labelEl = link.querySelector('.td-navbar-entry__label');
    if (labelEl && labelEl.textContent) return labelEl.textContent.trim();
    return (
      link.getAttribute('data-td-navbar-label') ||
      link.getAttribute('aria-label') ||
      (link.textContent || '').trim()
    );
  }

  function projectLink(source, className) {
    var link = document.createElement('a');
    var active = source.classList && source.classList.contains('active');
    link.className = className + (active ? ' active' : '');
    var href = source.getAttribute('href');
    if (href !== null) link.setAttribute('href', href);
    var target = source.getAttribute('target');
    if (target) link.setAttribute('target', target);
    var rel = source.getAttribute('rel');
    if (rel) link.setAttribute('rel', rel);
    var current = source.getAttribute('aria-current');
    if (current) link.setAttribute('aria-current', current);

    var icon = directIcon(source);
    if (icon) link.appendChild(icon.cloneNode(true));

    var label = document.createElement('span');
    label.className = 'td-navbar-entry__label';
    label.textContent = labelOf(source);
    link.appendChild(label);

    var external = source.querySelector('.td-navbar-entry__external');
    if (external) link.appendChild(external.cloneNode(true));
    return link;
  }

  function projectSubItems(container, target) {
    var hasActive = false;
    Array.prototype.forEach.call(container.children || [], function (child) {
      if (child.tagName && child.tagName.toUpperCase() === 'A') {
        if (child.classList && child.classList.contains('active')) hasActive = true;
        target.appendChild(projectLink(child, 'td-nav-menu__item-link'));
      } else if (child.classList && child.classList.contains('td-navbar-group')) {
        var group = document.createElement('div');
        group.className = 'td-navbar-group';
        var title = child.querySelector('.td-nav-menu__group-title');
        if (title) {
          if (title.classList && title.classList.contains('active')) hasActive = true;
          group.appendChild(projectLink(title, 'td-nav-menu__group-title'));
        }
        var nested = child.querySelector('.td-navbar-group__items');
        if (nested) {
          var nestedTarget = document.createElement('div');
          nestedTarget.className = 'td-navbar-group__items';
          if (projectSubItems(nested, nestedTarget)) hasActive = true;
          group.appendChild(nestedTarget);
        }
        target.appendChild(group);
      }
    });
    return hasActive;
  }

  function initNavbarOverflow() {
    if (!document.querySelectorAll) return;
    document.querySelectorAll('.td-site-nav').forEach(function (nav, index) {
      var zone = nav.querySelector('.td-nav-menu-zone');
      var overflow = nav.querySelector('[data-td-nav-overflow]');
      var trigger = overflow && overflow.querySelector('[data-td-nav-overflow-toggle]');
      var panel = overflow && overflow.querySelector('[data-td-nav-overflow-panel]');
      if (!zone || !overflow || !trigger || !panel) return;

      var brand = nav.querySelector('.td-nav-brand');
      var util = nav.querySelector('.td-nav-util-zone');
      var surfaceName = 'navbar-overflow-' + index;
      var updating = false;
      var scheduled = false;
      var prevOverflow = [];

      function isOpen() {
        return !panel.hidden;
      }

      function close(restoreFocus) {
        if (!isOpen()) return;
        setDisclosure(trigger, panel, overflow, false);
        if (restoreFocus === true) trigger.focus();
      }

      function open(focusFirst) {
        if (overflow.hidden) return;
        if (window.OinkSurfaceCoordinator)
          window.OinkSurfaceCoordinator.closeOthers(surfaceName);
        setDisclosure(trigger, panel, overflow, true);
        if (focusFirst)
          window.requestAnimationFrame(function () {
            var items = panelItems(panel);
            if (items.length) items[0].focus();
          });
      }

      if (window.OinkSurfaceCoordinator)
        window.OinkSurfaceCoordinator.register(surfaceName, close);

      trigger.addEventListener('click', function () {
        if (isOpen()) close(false);
        else open(false);
      });
      trigger.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowDown') {
          event.preventDefault();
          open(true);
        } else if (event.key === 'Escape' && isOpen()) {
          event.preventDefault();
          if (typeof event.stopPropagation === 'function') event.stopPropagation();
          close(true);
        }
      });
      panel.addEventListener('keydown', function (event) {
        var items = panelItems(panel);
        var current = items.indexOf(document.activeElement);
        var next = current;
        if (event.key === 'Escape') {
          event.preventDefault();
          if (typeof event.stopPropagation === 'function') event.stopPropagation();
          close(true);
          return;
        } else if (event.key === 'ArrowDown') {
          next = current < 0 ? 0 : Math.min(current + 1, items.length - 1);
        } else if (event.key === 'ArrowUp') {
          next = current < 0 ? items.length - 1 : Math.max(current - 1, 0);
        } else if (event.key === 'Home') {
          next = 0;
        } else if (event.key === 'End') {
          next = items.length - 1;
        } else {
          return;
        }
        if (items.length) {
          event.preventDefault();
          items[next].focus();
        }
      });
      document.addEventListener(
        'pointerdown',
        function (event) {
          if (isOpen() && !overflow.contains(event.target)) close(false);
        },
        true,
      );
      overflow.addEventListener('focusout', function (event) {
        if (isOpen() && event.relatedTarget && !overflow.contains(event.relatedTarget))
          close(false);
      });

      function topLevelItems() {
        return Array.prototype.filter.call(zone.children || [], function (child) {
          return child !== overflow && !child.hasAttribute('data-td-nav-overflow');
        });
      }

      function computeMaxMenuWidth() {
        if (!nav.getBoundingClientRect) return -1;
        var navRect = nav.getBoundingClientRect();
        if (!navRect || navRect.width <= 0) return -1;

        var navWidth = Math.floor(navRect.width);
        var navStyle = window.getComputedStyle ? window.getComputedStyle(nav) : null;
        var colGap = navStyle ? parseFloat(navStyle.columnGap) || 0 : 0;

        var brandRect = brand && brand.getBoundingClientRect ? brand.getBoundingClientRect() : null;
        var brandStyle = brand && window.getComputedStyle ? window.getComputedStyle(brand) : null;
        var brandVisible = Boolean(
          brand &&
            brandRect &&
            brandRect.width > 0 &&
            (!brandStyle ||
              (brandStyle.display !== 'none' && brandStyle.visibility !== 'hidden')),
        );
        var brandWidth =
          brand && brandRect && (!brandStyle || brandStyle.display !== 'none')
            ? Math.ceil(brandRect.width)
            : 0;

        var utilRect = util && util.getBoundingClientRect ? util.getBoundingClientRect() : null;
        var utilStyle = util && window.getComputedStyle ? window.getComputedStyle(util) : null;
        var utilWidth =
          util && utilRect && (!utilStyle || utilStyle.display !== 'none')
            ? Math.ceil(utilRect.width)
            : 0;

        var sidebarOverlap = 0;
        var docEl = document.documentElement;
        var sidebar = document.getElementById ? document.getElementById('td-shell-sidebar') : null;
        var collapsed = docEl && docEl.getAttribute('data-td-shell-sidebar') === 'collapsed';
        if (sidebar && !collapsed) {
          var sbStyle = window.getComputedStyle ? window.getComputedStyle(sidebar) : null;
          if (!sbStyle || (sbStyle.display !== 'contents' && sbStyle.display !== 'none')) {
            var sbPanel = sidebar.querySelector('.td-shell-sidebar__panel') || sidebar;
            var sbRect = sbPanel.getBoundingClientRect ? sbPanel.getBoundingClientRect() : null;
            var sbWidth = Math.ceil((sbRect && sbRect.width) || sbPanel.offsetWidth || 0);
            var rtl =
              (navStyle && navStyle.direction === 'rtl') ||
              (docEl && docEl.getAttribute('dir') === 'rtl');
            var viewportW = (docEl && docEl.clientWidth) || window.innerWidth || navRect.right;
            var navStartInset = rtl
              ? Math.max(0, viewportW - navRect.right)
              : Math.max(0, navRect.left);
            sidebarOverlap = Math.max(0, sbWidth - navStartInset);
          }
        }
        var minStart = sidebarOverlap > 0 ? sidebarOverlap + 8 : 0;

        var symmetric = Boolean(
          window.matchMedia &&
            window.matchMedia('(min-width: 768px) and (max-width: 991.98px)').matches,
        );

        var maxW;
        if (symmetric) {
          var startNeed = Math.max(
            brandVisible ? brandWidth : 0,
            minStart > 0 ? minStart - colGap : 0,
          );
          maxW = navWidth - 2 * colGap - 2 * Math.max(startNeed, utilWidth);
        } else {
          maxW = navWidth - brandWidth - utilWidth - 2 * colGap;
          if (minStart > 0 && brandWidth + colGap < minStart) {
            maxW = Math.min(
              maxW,
              navWidth - utilWidth - colGap - minStart,
              navWidth - 2 * minStart,
            );
          }
        }
        return Math.max(0, Math.floor(maxW));
      }

      function measureRow(items) {
        var zoneStyle = window.getComputedStyle ? window.getComputedStyle(zone) : null;
        var gap = zoneStyle ? parseFloat(zoneStyle.columnGap || zoneStyle.gap) || 0 : 0;
        var widths = items.map(function (item) {
          return item.getBoundingClientRect
            ? Math.ceil(item.getBoundingClientRect().width)
            : 0;
        });
        var total = 0;
        for (var i = 0; i < widths.length; i += 1) {
          total += widths[i];
          if (i > 0) total += gap;
        }
        return { widths: widths, gap: gap, total: total };
      }

      function sameItems(a, b) {
        if (a.length !== b.length) return false;
        for (var i = 0; i < a.length; i += 1) {
          if (a[i] !== b[i]) return false;
        }
        return true;
      }

      function renderOverflowPanel(overflowItems) {
        if (sameItems(prevOverflow, overflowItems)) return;
        prevOverflow = overflowItems.slice();

        var frag = document.createDocumentFragment
          ? document.createDocumentFragment()
          : null;
        var host = frag || panel;
        if (!frag) panel.textContent = '';

        var hasActive = false;
        overflowItems.forEach(function (item) {
          if (item.hasAttribute && item.hasAttribute('data-td-navbar-menu')) {
            var parentLink = item.querySelector('.td-nav-menu__parent-link');
            var subPanel = item.querySelector('[data-td-navbar-panel]');
            if (!parentLink) return;
            if (parentLink.classList && parentLink.classList.contains('active'))
              hasActive = true;
            var isTaxonomy =
              subPanel &&
              subPanel.classList &&
              subPanel.classList.contains('td-nav-menu__panel--taxonomy');
            if (subPanel && !isTaxonomy && (subPanel.children || []).length > 0) {
              var group = document.createElement('div');
              group.className = 'td-navbar-group';
              group.appendChild(projectLink(parentLink, 'td-nav-menu__group-title'));
              var childWrap = document.createElement('div');
              childWrap.className = 'td-navbar-group__items';
              if (projectSubItems(subPanel, childWrap)) hasActive = true;
              group.appendChild(childWrap);
              host.appendChild(group);
            } else {
              host.appendChild(projectLink(parentLink, 'td-nav-menu__item-link'));
            }
          } else {
            if (item.classList && item.classList.contains('active')) hasActive = true;
            host.appendChild(projectLink(item, 'td-nav-menu__item-link'));
          }
        });

        if (frag) {
          panel.textContent = '';
          panel.appendChild(frag);
        }
        trigger.classList.toggle('active', hasActive);
      }

      function clearOverflow() {
        close(false);
        overflow.hidden = true;
        if (prevOverflow.length) {
          prevOverflow = [];
          panel.textContent = '';
          trigger.classList.remove('active');
        }
      }

      function update() {
        if (updating) return;
        updating = true;
        try {
          if (overflow.parentNode !== zone) zone.appendChild(overflow);
          var items = topLevelItems();

          if (!items.length) {
            nav.removeAttribute('data-td-nav-compact');
            clearOverflow();
            return;
          }

          var maxW = computeMaxMenuWidth();
          if (maxW < 0) return;

          nav.removeAttribute('data-td-nav-compact');
          items.forEach(function (item) {
            item.removeAttribute('data-td-nav-overflowed');
          });

          // Stage 1: Full labels (or CSS-compact icons below 992px).
          var row = measureRow(items);
          if (row.total <= maxW) {
            clearOverflow();
            return;
          }

          // Stage 2: Automatically collapse icon-bearing entries to icon-only mode.
          if (items.some(itemHasIcon)) {
            nav.setAttribute('data-td-nav-compact', 'icons');
            var iconRow = measureRow(items);
            if (iconRow.total < row.total) {
              row = iconRow;
              if (row.total <= maxW) {
                clearOverflow();
                return;
              }
            } else {
              // Compact mode did not shrink the row (e.g., CSS <=991.98px
              // already renders icon-only items). Avoid a redundant attribute.
              nav.removeAttribute('data-td-nav-compact');
            }
          }

          // Stage 3: Fold trailing entries into the "…" overflow disclosure.
          overflow.hidden = false;
          var moreWidth = Math.ceil(
            (trigger.getBoundingClientRect && trigger.getBoundingClientRect().width) ||
              (overflow.getBoundingClientRect && overflow.getBoundingClientRect().width) ||
              34,
          );
          var used = 0;
          var visibleCount = 0;
          for (var i = 0; i < items.length - 1; i += 1) {
            var nextUsed = used + (i > 0 ? row.gap : 0) + row.widths[i];
            if (nextUsed + row.gap + moreWidth <= maxW) {
              used = nextUsed;
              visibleCount = i + 1;
            } else {
              break;
            }
          }

          var overflowItems = items.slice(visibleCount);
          overflowItems.forEach(function (item) {
            item.setAttribute('data-td-nav-overflowed', '');
            if (item.classList && item.classList.contains('td-is-open')) {
              var subParent = item.querySelector('.td-nav-menu__parent-link');
              var subPanel = item.querySelector('[data-td-navbar-panel]');
              if (subParent && subPanel)
                setDisclosure(subParent, subPanel, item, false);
            }
          });
          renderOverflowPanel(overflowItems);
        } finally {
          updating = false;
        }
      }

      function scheduleUpdate() {
        if (scheduled) return;
        scheduled = true;
        if (typeof window.requestAnimationFrame === 'function') {
          window.requestAnimationFrame(function () {
            scheduled = false;
            update();
          });
        } else {
          scheduled = false;
          update();
        }
      }

      update();

      if (typeof ResizeObserver === 'function') {
        var ro = new ResizeObserver(function () {
          update();
        });
        ro.observe(nav);
        if (brand) ro.observe(brand);
        if (util) ro.observe(util);
        var sidebar = document.getElementById && document.getElementById('td-shell-sidebar');
        if (sidebar) {
          var sbPanel = sidebar.querySelector('.td-shell-sidebar__panel') || sidebar;
          ro.observe(sbPanel);
        }
      }

      if (typeof MutationObserver === 'function') {
        if (document.documentElement) {
          new MutationObserver(function () {
            scheduleUpdate();
          }).observe(document.documentElement, {
            attributes: true,
            attributeFilter: [
              'data-td-shell-sidebar',
              'data-td-preset',
              'data-td-typography',
              'data-td-kbd-zen',
              'dir',
            ],
          });
        }
        new MutationObserver(function () {
          if (!updating) update();
        }).observe(zone, { childList: true });
      }

      if (typeof window.addEventListener === 'function') {
        window.addEventListener('resize', scheduleUpdate, { passive: true });
      }
      if (document.fonts && document.fonts.ready && typeof document.fonts.ready.then === 'function') {
        document.fonts.ready.then(scheduleUpdate);
      }
    });
  }

  initDesktopMenus();
  initNavbarOverflow();
})();

;
/** One committed state for OINK's tree and movable aside disclosures. */
(function () {
  'use strict';
  if (typeof window !== 'undefined' && window.OinkComparePane) return;
  if (window.OinkSidebar) return;

  var records = new Map();
  var resolveReady;
  var ready = new Promise(function (resolve) { resolveReady = resolve; });

  function commit(id, expanded, options) {
    var record = records.get(id);
    if (!record || typeof expanded !== 'boolean') return false;
    var source = options && options.source;
    if (['user', 'active-path', 'responsive', 'api'].indexOf(source) < 0) source = 'api';
    // A persisted preference must not hide the reader's current location.
    var item = record.button.closest('.td-shell-tree__item');
    if (source === 'api' && item && item.classList.contains('td-active-path')) expanded = true;
    var changed = record.expanded !== expanded;
    if (!expanded && record.target.contains(document.activeElement)) record.button.focus();
    record.button.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    record.target.classList.toggle('td-is-open', expanded);
    record.target.inert = !expanded;
    var label = expanded ? record.button.dataset.tdLabelCollapse : record.button.dataset.tdLabelExpand;
    if (label) record.button.setAttribute('aria-label', label);
    record.expanded = expanded;
    if (changed) document.dispatchEvent(new CustomEvent('oink:sidebar-disclosure', {
      detail: { id: id, expanded: expanded, source: source },
    }));
    return true;
  }

  var api = window.OinkSidebar = {
    ready: ready,
    isReady: false,
    setExpanded: commit,
    getState: function (id) {
      var record = records.get(id);
      return record ? { id: id, expanded: record.expanded } : null;
    },
  };

  document.querySelectorAll('[data-td-shell-tree-toggle]').forEach(function (button) {
    var owner = button.closest('#td-shell-sidebar, [data-td-shell-aside]');
    var id = button.getAttribute('aria-controls');
    var target = id && document.getElementById(id);
    if (!owner || !target || !owner.contains(target) || records.has(id)) return;
    records.set(id, { button: button, target: target, expanded: button.getAttribute('aria-expanded') === 'true' });
    commit(id, records.get(id).expanded, { source: 'responsive' });
    button.addEventListener('click', function () {
      commit(id, !records.get(id).expanded, { source: 'user' });
    });
  });

  function finish() {
    // A task boundary also waits for later DOMContentLoaded listeners;
    // microtasks can run between those listeners before hydration finishes.
    setTimeout(function () {
      api.isReady = true;
      resolveReady(api);
      document.dispatchEvent(new CustomEvent('oink:sidebar-ready'));
    }, 0);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', finish, { once: true });
  else finish();
})();

;
// Hydrate the active path of a visible cached sidebar without fetching fragments.
(function () {
  'use strict';
  if (typeof window !== 'undefined' && window.OinkComparePane) return;

  // A link that leaves the site has no path here. The page's own address is
  // exempt: its canonical link names the configured base URL, and a preview
  // host, a LAN address or a mirror serves the page from another origin.
  function pathOf(url, own) {
    try {
      var parsed = new URL(url, window.location.href);
      if (!own && parsed.origin !== window.location.origin) return '';
      var path = parsed.pathname;
      return path.endsWith('/') ? path : path + '/';
    } catch (_) {
      return '';
    }
  }

  function init() {
    var menu = document.getElementById('td-sidebar-menu');
    if (!menu || !menu.hasAttribute('data-td-sidebar-hydrate-active')) return;

    var canonical = document.querySelector('link[rel="canonical"]');
    var current = pathOf(canonical ? canonical.href : window.location.href, true);
    var active = null;
    var ancestor = null;

    menu.querySelectorAll('a[href]').forEach(function (link) {
      var path = pathOf(link.href);
      if (path === current) active = link;
      if (
        path &&
        current.startsWith(path) &&
        (!ancestor || path.length > pathOf(ancestor.href).length)
      ) {
        ancestor = link;
      }
    });

    var anchor = active || ancestor;
    if (active) {
      active.classList.add('active');
      active.setAttribute('aria-current', 'page');
      var row = active.closest('.td-shell-tree__row');
      if (row) row.classList.add('td-shell-active');
    }

    for (
      var item = anchor && anchor.closest('li');
      item;
      item = item.parentElement && item.parentElement.closest('li')
    ) {
      item.classList.add('td-active-path');
      item.classList.remove('td-shell-tree__item--hidden');
      var toggle = item.querySelector(
        ':scope > .td-shell-tree__row [data-td-shell-tree-toggle]',
      );
      if (toggle && window.OinkSidebar) {
        window.OinkSidebar.setExpanded(toggle.getAttribute('aria-controls'), true, {
          source: 'active-path',
        });
      }
    }

    // Resolve the marker-scoped transition suppression before restoring the
    // ordinary disclosure motion used after hydration.
    menu.getBoundingClientRect();
    menu.removeAttribute('data-td-sidebar-hydrate-active');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

;
/* Shared by the synchronous suggestion and enhanced language controls. */
(function (win) {
  'use strict';
  const doc = win.document;
  if (win.OinkLanguagePreference || win.top !== win || doc.documentElement.hasAttribute('data-td-compare-pane')) return;

  const key = 'td-language-suggest';
  const lifetime = 365 * 24 * 60 * 60 * 1000;
  const pending = new Map();

  function tag(value) {
    if (typeof value !== 'string' || !/^[a-z]{2,8}(?:-[a-z0-9]{1,8})*$/i.test(value)) return '';
    try {
      const canonical = typeof Intl !== 'undefined' && Intl.getCanonicalLocales
        ? Intl.getCanonicalLocales(value)[0] : value;
      const base = canonical.toLowerCase().split(/-[a-z0-9]-/)[0];
      return base.split('-')[0] === 'und' ? '' : base;
    } catch (_) { return ''; }
  }

  function read(name) {
    if (pending.has(name)) return pending.get(name);
    return win.localStorage.getItem(name);
  }

  function write(name, value) {
    try {
      if (value === null) win.localStorage.removeItem(name);
      else win.localStorage.setItem(name, value);
      pending.delete(name);
    } catch (_) {
      // A readable store can still be full. Honor the click in this document.
      pending.set(name, value);
    }
  }

  function fresh(at) {
    const age = Date.now() - at;
    return Number.isFinite(at) && at > 0 && age >= 0 && age < lifetime;
  }

  function choice() {
    const raw = read(key);
    if (!raw) return '';
    try {
      const item = JSON.parse(raw);
      return item && fresh(item.at) ? tag(item.lang) : '';
    } catch (_) { return ''; }
  }

  function dismissalKey(lang) { return key + '.dismissed.' + lang; }
  function dismissed(lang) { return fresh(Number(read(dismissalKey(lang)))); }

  function choose(value) {
    const lang = tag(value);
    if (!lang) return;
    write(dismissalKey(lang), null);
    write(key, JSON.stringify({ lang, at: Date.now() }));
    doc.dispatchEvent(new Event('td:language-choice'));
  }

  function dismiss(lang) { write(dismissalKey(lang), String(Date.now())); }

  win.OinkLanguagePreference = { tag, choice, dismissed, choose, dismiss, key };
  doc.addEventListener('click', function (event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const control = event.target.closest && event.target.closest(
      '[data-td-language-action], .td-language-selector a[hreflang], button[data-td-language-current]'
    );
    if (control && !control.closest('.td-compare__menu')) choose(control.hreflang || control.lang);
  });

  function enableCurrentChoice() {
    for (const current of doc.querySelectorAll('.td-language-selector span.td-language-selector__item[aria-current="page"]')) {
      const button = doc.createElement('button');
      button.type = 'button';
      button.className = current.className;
      button.lang = current.lang;
      button.dir = current.dir;
      button.setAttribute('aria-current', 'page');
      button.setAttribute('data-td-language-current', '');
      button.textContent = current.textContent;
      current.replaceWith(button);
    }
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', enableCurrentChoice, { once: true });
  else enableCurrentChoice();
})(window);
