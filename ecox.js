/* =====================================================================
   EcoX — page behaviour for the "drawing set" design (all pages, EN + AR)
   1. top bar (solid on scroll, mobile menu)
   2. the wire: single-line diagram at the page edge, energises per chapter
   3. the breaker: throw it (click, key or drag) to power the site into
      daylight; the state carries across pages for this browser session
   site.js still handles company data, counters, filters, forms, map, lightbox.
   ===================================================================== */
(function () {
  "use strict";
  var doc = document.documentElement;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var KEY = "ecox-energised";
  function store(v) { try { v ? sessionStorage.setItem(KEY, "1") : sessionStorage.removeItem(KEY); } catch (e) {} }
  function stored() { try { return sessionStorage.getItem(KEY) === "1"; } catch (e) { return false; } }

  /* ---------- 1. bar ---------- */
  var bar = document.querySelector(".bar");
  var cover = document.querySelector(".cover, .phero");
  var menu = bar && bar.querySelector(".bar__menu");
  var links = bar && bar.querySelector(".bar__links");
  if (menu && links) {
    menu.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      menu.setAttribute("aria-expanded", String(open));
      bar.classList.toggle("is-solid", open || scrolled());
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && links.classList.contains("is-open")) { menu.click(); menu.focus(); }
    });
  }
  function scrolled() {
    var y = window.scrollY || 0;
    return !cover || y > Math.max(40, (cover.offsetHeight || 0) * (cover.classList.contains("cover") ? 0.04 : 0.35));
  }

  /* ---------- 2. the wire ---------- */
  var wire = document.querySelector(".wire");
  var nodes = [];
  if (wire) {
    var list = wire.querySelector(".wire__nodes");
    nodes = Array.prototype.map.call(document.querySelectorAll("[data-wire]"), function (sec) {
      if (!sec.id) sec.id = "s-" + Math.random().toString(36).slice(2, 8);
      var li = document.createElement("li"); li.className = "wire__node";
      li.innerHTML = '<a href="#' + sec.id + '"><i></i><span></span></a>';
      li.querySelector("span").textContent = sec.getAttribute("data-wire");
      list.appendChild(li);
      return { sec: sec, li: li };
    });
  }
  function layoutWire() {
    if (!wire) return;
    var H = Math.max(1, doc.scrollHeight - innerHeight);
    nodes.forEach(function (n) {
      var t = Math.min(1, Math.max(0, (n.sec.getBoundingClientRect().top + scrollY) / (doc.scrollHeight)));
      n.li.style.top = "calc(" + (t * 100).toFixed(2) + "% - 8px)";
      n.at = n.sec.getBoundingClientRect().top + scrollY;
    });
    wire._H = H;
  }

  var ticking = false;
  function frame() {
    ticking = false;
    var y = scrollY || 0;
    if (bar) bar.classList.toggle("is-solid", scrolled() || (links && links.classList.contains("is-open")));
    if (wire) {
      var p = doc.classList.contains("is-on") ? 1 : Math.min(1, Math.max(0, (y + innerHeight * 0.5) / doc.scrollHeight));
      wire.style.setProperty("--wire", p.toFixed(4));
      nodes.forEach(function (n) { n.li.classList.toggle("is-live", doc.classList.contains("is-on") || n.at <= y + innerHeight * 0.5); });
    }
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", function () { layoutWire(); onScroll(); });
  addEventListener("load", function () { layoutWire(); onScroll(); });
  layoutWire(); frame();

  /* ---------- 3. the breaker ---------- */
  function setOn(on, fromUser) {
    doc.classList.toggle("is-on", on);
    store(on);
    document.querySelectorAll(".breaker").forEach(function (b) {
      b.setAttribute("aria-checked", String(on));
      b.style.setProperty("--throw", on ? 1 : 0);
    });
    document.querySelectorAll(".panel__state").forEach(function (s) {
      s.textContent = on ? s.getAttribute("data-on") : s.getAttribute("data-off");
    });
    frame();
    if (on && fromUser) {
      var next = document.querySelector(".panel__after a");
      if (next) setTimeout(function () { next.focus({ preventScroll: true }); }, reduce ? 0 : 700);
    }
  }
  if (stored()) setOn(true, false);

  document.querySelectorAll(".breaker").forEach(function (b) {
    b.setAttribute("role", "switch");
    b.setAttribute("aria-checked", String(doc.classList.contains("is-on")));
    var box = b.querySelector(".breaker__box");
    var drag = null, moved = false;

    b.addEventListener("click", function (e) {
      e.preventDefault();
      if (moved) { moved = false; return; }
      setOn(!doc.classList.contains("is-on"), true);
    });
    b.addEventListener("keydown", function (e) {
      if (e.key === " " || e.key === "Spacebar") { e.preventDefault(); setOn(!doc.classList.contains("is-on"), true); }
    });
    if (!box) return;
    box.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      drag = { y: e.clientY, start: doc.classList.contains("is-on") ? 1 : 0 };
      moved = false;
      b.classList.add("is-dragging");
    });
    addEventListener("pointermove", function (e) {
      if (!drag) return;
      var d = (drag.y - e.clientY) / 116;
      if (Math.abs(drag.y - e.clientY) > 4) moved = true;
      b.style.setProperty("--throw", Math.min(1, Math.max(0, drag.start + d)).toFixed(3));
    });
    addEventListener("pointerup", function () {
      if (!drag) return;
      b.classList.remove("is-dragging");
      var t = parseFloat(getComputedStyle(b).getPropertyValue("--throw")) || 0;
      drag = null;
      if (moved) setOn(t > 0.5, true);
    });
  });
})();
