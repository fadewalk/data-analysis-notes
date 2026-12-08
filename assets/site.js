/* 数据分析笔记 · 站点交互
   无依赖：主题、左侧课程树抽屉、阅读进度、章内目录高亮、
   代码复制、完成标记、站内搜索。 */
(function () {
  "use strict";

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var body = document.body;
  var pageId = body.getAttribute("data-page-id") || "";
  var pageTitle = body.getAttribute("data-page-title") || document.title;

  /* ---------------- 主题 ---------------- */
  var themeMedia = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  function effectiveTheme() {
    var saved = document.documentElement.getAttribute("data-theme");
    if (saved === "dark" || saved === "light") return saved;
    return themeMedia && themeMedia.matches ? "dark" : "light";
  }
  function paintThemeButtons() {
    var dark = effectiveTheme() === "dark";
    $$(".themeBtn").forEach(function (b) {
      b.textContent = dark ? "☀" : "🌙";
      b.setAttribute("aria-label", dark ? "切换到亮色主题" : "切换到暗色主题");
      b.title = dark ? "切换到亮色主题" : "切换到暗色主题";
    });
  }
  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("qc_theme", t); } catch (e) {}
    paintThemeButtons();
  }
  try {
    var savedTheme = localStorage.getItem("qc_theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      document.documentElement.setAttribute("data-theme", savedTheme);
    }
  } catch (e) {}
  paintThemeButtons();
  $$(".themeBtn").forEach(function (b) {
    b.addEventListener("click", function () {
      setTheme(effectiveTheme() === "dark" ? "light" : "dark");
    });
  });
  if (themeMedia && themeMedia.addEventListener) {
    themeMedia.addEventListener("change", function () {
      if (!document.documentElement.getAttribute("data-theme")) paintThemeButtons();
    });
  }

  /* ---------------- 完成标记 ---------------- */
  function readDone() {
    try {
      var raw = JSON.parse(localStorage.getItem("qc_done") || "[]");
      return new Set(Array.isArray(raw) ? raw : []);
    } catch (e) { return new Set(); }
  }
  function writeDone(set) {
    try { localStorage.setItem("qc_done", JSON.stringify(Array.from(set))); } catch (e) {}
  }
  var doneSet = readDone();

  function syncProgress() {
    var mods = $$("#courseNav .navMod[data-id]");
    var total = mods.length;
    var count = 0;
    mods.forEach(function (mod) {
      var id = mod.getAttribute("data-id");
      var isDone = doneSet.has(id);
      if (isDone) count++;
      mod.classList.toggle("done", isDone);
      var tag = $(".tag[data-tag-id='" + id + "']");
      if (tag) {
        tag.classList.toggle("done", isDone);
        tag.textContent = isDone ? "已完成" : "未完成";
      }
    });
    $$("#courseNav .navStage").forEach(function (stage) {
      var all = $$(".navMod[data-id]", stage);
      var dn = all.filter(function (m) { return doneSet.has(m.getAttribute("data-id")); }).length;
      var cnt = $(".navCnt", stage);
      if (cnt) cnt.textContent = dn + "/" + all.length;
    });
    var prog = $("#navProg");
    if (prog) prog.textContent = "已完成 " + count + "/" + total;
    var heroDone = $("#heroDone");
    if (heroDone) heroDone.textContent = count;
    var heroTotal = $("#heroTotal");
    if (heroTotal) heroTotal.textContent = total;
    var heroFill = $("#heroFill");
    if (heroFill) heroFill.style.width = total ? (count / total * 100).toFixed(1) + "%" : "0%";
  }
  syncProgress();

  var doneBtn = $("#doneBtn");
  if (doneBtn && pageId && pageId !== "index") {
    function paintDoneBtn() {
      var on = doneSet.has(pageId);
      doneBtn.classList.toggle("on", on);
      doneBtn.textContent = on ? "✓ 已完成" : "标记完成";
      doneBtn.setAttribute("aria-pressed", on ? "true" : "false");
    }
    paintDoneBtn();
    doneBtn.addEventListener("click", function () {
      if (doneSet.has(pageId)) doneSet.delete(pageId); else doneSet.add(pageId);
      writeDone(doneSet);
      paintDoneBtn();
      syncProgress();
    });
  }

  window.addEventListener("storage", function (e) {
    if (e.key === "qc_done") {
      doneSet = readDone();
      syncProgress();
      if (doneBtn) {
        var on = doneSet.has(pageId);
        doneBtn.classList.toggle("on", on);
        doneBtn.textContent = on ? "✓ 已完成" : "标记完成";
      }
    }
    if (e.key === "qc_theme" && e.newValue) {
      document.documentElement.setAttribute("data-theme", e.newValue);
      paintThemeButtons();
    }
  });

  /* ---------------- 最近阅读 ---------------- */
  if (pageId && pageId !== "index") {
    try {
      localStorage.setItem("qc_last", JSON.stringify({
        id: pageId,
        title: pageTitle,
        href: location.pathname.split("/").pop() + location.hash
      }));
    } catch (e) {}
  }
  var startBtn = $("#startBtn");
  if (startBtn) {
    try {
      var last = JSON.parse(localStorage.getItem("qc_last") || "null");
      if (last && last.href) {
        startBtn.href = last.href;
        startBtn.textContent = "继续： " + last.title + " →";
      }
    } catch (e) {}
  }

  /* ---------------- 左侧课程树抽屉 ---------------- */
  var navBtn = $("#navBtn");
  var backdrop = $("#navBackdrop");
  var sidebar = $("#courseNav");
  function setNavOpen(open) {
    body.classList.toggle("navOpen", open);
    if (navBtn) navBtn.setAttribute("aria-expanded", open ? "true" : "false");
    if (navBtn) navBtn.textContent = open ? "✕" : "☰";
  }
  if (navBtn) {
    navBtn.addEventListener("click", function () {
      setNavOpen(!body.classList.contains("navOpen"));
    });
  }
  if (backdrop) backdrop.addEventListener("click", function () { setNavOpen(false); });
  if (sidebar) {
    sidebar.addEventListener("click", function (e) {
      if (e.target.closest("a") && window.matchMedia("(max-width: 979px)").matches) setNavOpen(false);
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      setNavOpen(false);
      var panel = $("#tocPanel");
      if (panel) panel.classList.remove("open");
      var fab = $("#tocFab");
      if (fab) fab.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------------- 阅读进度条 ---------------- */
  var bar = $("#progressBar");
  var ticking = false;
  function paintProgress() {
    ticking = false;
    if (!bar) return;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var p = h > 0 ? Math.min(100, Math.max(0, window.scrollY / h * 100)) : 0;
    bar.style.width = p.toFixed(1) + "%";
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(paintProgress); }
  }, { passive: true });
  window.addEventListener("resize", paintProgress);
  paintProgress();

  /* ---------------- 章内目录 ---------------- */
  var pageToc = $("#pageToc");
  var tocPanel = $("#tocPanel");
  var tocFab = $("#tocFab");
  if (pageToc && tocPanel && !tocPanel.firstElementChild) {
    tocPanel.innerHTML = pageToc.innerHTML;
  }
  function idFromHref(href) {
    if (!href) return "";
    var i = href.indexOf("#");
    if (i < 0) return "";
    try { return decodeURIComponent(href.slice(i + 1)); } catch (e) { return href.slice(i + 1); }
  }
  function setTocActive(id) {
    $$("#pageToc a, #tocPanel a").forEach(function (a) {
      a.classList.toggle("active", idFromHref(a.getAttribute("href")) === id);
    });
  }
  function setNavActive(id) {
    $$("#courseNav .navChs a").forEach(function (a) {
      a.classList.toggle("current", idFromHref(a.getAttribute("href")) === id);
    });
  }
  function updateToc() {
    var heads = $$("#content h2[id], #content h3[id]");
    if (!heads.length) return;
    var current = heads[0].id;
    for (var i = 0; i < heads.length; i++) {
      if (heads[i].getBoundingClientRect().top <= 120) current = heads[i].id;
      else break;
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = heads[heads.length - 1].id;
    }
    setTocActive(current);
    setNavActive(current);
  }
  var tocTicking = false;
  window.addEventListener("scroll", function () {
    if (!tocTicking) {
      tocTicking = true;
      window.requestAnimationFrame(function () { tocTicking = false; updateToc(); });
    }
  }, { passive: true });
  window.addEventListener("hashchange", updateToc);
  if (location.hash) {
    var initialId = idFromHref(location.hash);
    setTocActive(initialId);
    setNavActive(initialId);
  } else {
    updateToc();
  }
  if (tocFab && tocPanel) {
    tocFab.addEventListener("click", function () {
      var open = tocPanel.classList.toggle("open");
      tocFab.setAttribute("aria-expanded", open ? "true" : "false");
    });
    tocPanel.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        tocPanel.classList.remove("open");
        tocFab.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------------- 代码复制 ---------------- */
  $$("#content pre").forEach(function (pre) {
    if (pre.classList.contains("formula")) return;
    if (pre.parentElement && pre.parentElement.classList.contains("codeWrap")) return;
    var wrap = document.createElement("div");
    wrap.className = "codeWrap";
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(pre);
    var btn = document.createElement("button");
    btn.className = "copyBtn";
    btn.type = "button";
    btn.textContent = "复制";
    btn.setAttribute("aria-label", "复制代码");
    wrap.appendChild(btn);
    btn.addEventListener("click", function () {
      var text = pre.innerText;
      function ok() {
        btn.textContent = "已复制";
        setTimeout(function () { btn.textContent = "复制"; }, 1400);
      }
      function fallback() {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); ok(); } catch (e) {}
        document.body.removeChild(ta);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(ok).catch(fallback);
      } else fallback();
    });
  });

  /* ---------------- 站内搜索 ---------------- */
  var searchInput = $("#searchInput");
  var searchResults = $("#searchResults");
  var searchData = null;
  var searchPromise = null;
  function loadSearch() {
    if (searchPromise) return searchPromise;
    searchPromise = fetch("./search.json", { cache: "no-cache" })
      .then(function (r) { if (!r.ok) throw new Error("search.json " + r.status); return r.json(); })
      .then(function (data) { searchData = Array.isArray(data) ? data : []; return searchData; })
      .catch(function () { searchData = []; return searchData; });
    return searchPromise;
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function snippet(text, q) {
    var i = text.toLowerCase().indexOf(q.toLowerCase());
    if (i < 0) return text.slice(0, 90);
    var start = Math.max(0, i - 30);
    return (start > 0 ? "…" : "") + text.slice(start, start + 110) + (start + 110 < text.length ? "…" : "");
  }
  function renderSearch(q) {
    if (!searchResults) return;
    if (!q) { searchResults.classList.remove("open"); searchResults.innerHTML = ""; return; }
    var ql = q.toLowerCase();
    var hits = [];
    (searchData || []).forEach(function (page) {
      (page.sections || []).forEach(function (sec) {
        var h = sec.h || "";
        var txt = sec.text || "";
        var score = 0;
        if (h.toLowerCase().indexOf(ql) >= 0) score += 8;
        if (txt.toLowerCase().indexOf(ql) >= 0) score += 2;
        if (score) hits.push({ page: page, sec: sec, score: score });
      });
    });
    hits.sort(function (a, b) { return b.score - a.score; });
    hits = hits.slice(0, 12);
    if (!hits.length) {
      searchResults.innerHTML = '<div class="srEmpty">没有找到“' + escapeHtml(q) + '”</div>';
      searchResults.classList.add("open");
      return;
    }
    searchResults.innerHTML = hits.map(function (hit) {
      return '<a href="' + escapeHtml(hit.page.href + (hit.sec.id ? "#" + encodeURIComponent(hit.sec.id) : "")) + '">' +
        '<span class="srPage">' + escapeHtml(hit.page.title) + '</span>' +
        '<span class="srSec">' + escapeHtml(hit.sec.h) + '</span>' +
        '<span class="srTxt">' + escapeHtml(snippet(hit.sec.text || "", q)) + '</span></a>';
    }).join("");
    searchResults.classList.add("open");
  }
  if (searchInput && searchResults) {
    var searchTimer = 0;
    searchInput.addEventListener("focus", function () { loadSearch(); });
    searchInput.addEventListener("input", function () {
      var q = searchInput.value.trim();
      clearTimeout(searchTimer);
      searchTimer = setTimeout(function () {
        loadSearch().then(function () { renderSearch(q); });
      }, 110);
    });
    searchInput.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        searchInput.value = "";
        searchResults.classList.remove("open");
        searchInput.blur();
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "/" && document.activeElement !== searchInput &&
          !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
        e.preventDefault();
        searchInput.focus();
      }
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".searchBox")) searchResults.classList.remove("open");
    });
  }
})();
