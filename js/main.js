/* LA-DFW — nav dropdowns, mobile menu, scroll reveals. Vanilla JS, no deps. */
(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");

  /* ---- Active nav state (header is identical on every page) ---- */
  (function () {
    var here = location.pathname.split("/").pop() || "index.html";
    var eventsPages = ["upcoming-events.html","smart-money-talks.html","events-2025.html","events-2024.html","events-2023.html","events-2022.html","summer-picnic-2023.html","garba-1.html","garba-2.html"];
    document.querySelectorAll(".nav__menu a[href]").forEach(function (a) {
      if (a.getAttribute("href") === here) {
        a.classList.add("is-current");
        var drop = a.closest(".has-drop");
        if (drop) { var t = drop.querySelector(".nav__link"); if (t) t.classList.add("is-current"); }
      }
    });
    // top-level link states
    var map = { "sponsors.html": "Sponsors", "leadership.html": "Leadership", "sponsorship.html": "Sponsorship" };
    document.querySelectorAll(".nav__menu > a.nav__link").forEach(function (a) {
      if (a.getAttribute("href") === here) a.classList.add("is-current");
    });
    // Events dropdown trigger active when on any events page
    if (eventsPages.indexOf(here) !== -1) {
      var triggers = document.querySelectorAll(".has-drop > .nav__link");
      if (triggers[1]) triggers[1].classList.add("is-current"); // 2nd dropdown = Events
    }
    // Home dropdown trigger: default-current only on the Home-group pages
    var homeGroup = ["index.html","about-us.html","become-a-member.html",""];
    var homeTrigger = document.querySelector(".has-drop > .nav__link");
    if (homeTrigger) {
      homeTrigger.classList.toggle("is-current", homeGroup.indexOf(here) !== -1);
    }
  })();

  /* ---- Mobile menu toggle ---- */
  var burger = document.querySelector(".nav__burger");
  var menu = document.querySelector(".nav__menu");
  if (burger && menu) {
    burger.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });
  }

  /* ---- Dropdowns: click/keyboard (hover handled in CSS on desktop) ---- */
  var drops = Array.prototype.slice.call(document.querySelectorAll(".has-drop"));

  function closeAll(except) {
    drops.forEach(function (d) {
      if (d === except) return;
      var t = d.querySelector(".nav__link");
      var p = d.querySelector(".drop");
      if (t) t.setAttribute("aria-expanded", "false");
      if (p) p.classList.remove("is-open");
    });
  }

  drops.forEach(function (d) {
    var trigger = d.querySelector(".nav__link");
    var panel = d.querySelector(".drop");
    if (!trigger || !panel) return;

    trigger.addEventListener("click", function (e) {
      e.preventDefault();
      var isOpen = panel.classList.contains("is-open");
      closeAll(d);
      panel.classList.toggle("is-open", !isOpen);
      trigger.setAttribute("aria-expanded", String(!isOpen));
    });

    // keyboard: arrow down opens + focuses first item
    trigger.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        panel.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
        var first = panel.querySelector("a");
        if (first) first.focus();
      } else if (e.key === "Escape") {
        panel.classList.remove("is-open");
        trigger.setAttribute("aria-expanded", "false");
      }
    });

    panel.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        panel.classList.remove("is-open");
        trigger.setAttribute("aria-expanded", "false");
        trigger.focus();
      }
    });
  });

  // close on outside click / Esc
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".has-drop")) closeAll(null);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAll(null);
  });

  /* ---- Scroll reveals ---- */
  var reveals = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0, rootMargin: "0px 0px -6% 0px" }); // threshold 0: tall blocks (long prose) reveal as soon as they enter
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }
})();

/* =========================================================================
   EXPERIENCE LAYER: scroll effects, card hover physics, Liquid Glass heroes.
   Progressive: every effect is optional, and the page works without it.
   ========================================================================= */
(function () {
  "use strict";
  var script = document.currentScript;
  var BASE = script && script.src ? script.src.replace(/main\.js(?:[?#].*)?$/, "") : "js/";
  var mq = function (q) { return window.matchMedia && window.matchMedia(q).matches; };
  var REDUCE = mq("(prefers-reduced-motion: reduce)");
  var FINE = mq("(hover: hover) and (pointer: fine)");

  /* ---- Stagger reveal delays among sibling items ---- */
  document.querySelectorAll("[data-reveal]").forEach(function (el) {
    var sibs = el.parentElement ? Array.prototype.filter.call(el.parentElement.children, function (c) { return c.hasAttribute("data-reveal"); }) : [];
    var i = sibs.indexOf(el);
    if (i > 0) el.style.setProperty("--d", Math.min(i, 6) * 0.09 + "s");
  });

  /* ---- Header state, reading progress, back-to-top, hero parallax ---- */
  var header = document.querySelector(".site-header");
  var bar = null;
  if (header) {
    bar = document.createElement("div");
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    header.appendChild(bar);
  }
  var toTop = document.createElement("button");
  toTop.type = "button";
  toTop.className = "to-top";
  toTop.setAttribute("aria-label", "Back to top");
  toTop.innerHTML = '<svg viewBox="0 0 52 52" aria-hidden="true"><circle class="ring-bg" cx="26" cy="26" r="23" fill="none" stroke-width="2.5"/>' +
    '<circle class="ring" cx="26" cy="26" r="23" fill="none" stroke-width="2.5" stroke-dasharray="144.5" stroke-dashoffset="144.5"/></svg>' +
    '<svg class="arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  document.body.appendChild(toTop);
  var ring = toTop.querySelector(".ring");
  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: REDUCE ? "auto" : "smooth" });
    var skip = document.querySelector(".lockup");
    if (skip) skip.focus({ preventScroll: true });
  });

  var heroStage = document.querySelector(".hero, .page-hero");
  var ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    if (header) header.classList.toggle("is-scrolled", y > 16);
    if (bar) bar.style.transform = "scaleX(" + p + ")";
    toTop.classList.toggle("is-on", y > 640);
    ring.style.strokeDashoffset = String(144.5 * (1 - p));
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();

  /* ---- Cards: 3D tilt + cursor spotlight (desktop pointers only) ---- */
  var CARDS = ".feature, .event-card, .photo-card, .team-card, .sponsor-card, .involve__card, .donate-card";
  document.querySelectorAll(CARDS).forEach(function (card) {
    card.classList.add("fx-card");
    if (!FINE) return;
    var raf = 0, ev = null;
    var maxTilt = card.classList.contains("team-card--sm") ? 7 : 5;
    function apply() {
      raf = 0;
      if (!ev) return;
      var r = card.getBoundingClientRect();
      var x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
      card.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
      card.style.setProperty("--my", (y * 100).toFixed(1) + "%");
      if (!REDUCE) {
        card.style.setProperty("--ry", ((x - 0.5) * 2 * maxTilt).toFixed(2) + "deg");
        card.style.setProperty("--rx", ((0.5 - y) * 2 * maxTilt).toFixed(2) + "deg");
      }
    }
    card.addEventListener("pointerenter", function () { card.classList.add("is-tilting"); });
    card.addEventListener("pointermove", function (e) { ev = e; if (!raf) raf = requestAnimationFrame(apply); });
    card.addEventListener("pointerleave", function () {
      ev = null;
      card.classList.remove("is-tilting");
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });
  });

  /* ---- Magnetic call-to-action buttons ---- */
  if (FINE && !REDUCE) {
    document.querySelectorAll(".hero__cta .btn, .nav__cta .btn, .involve .btn, .page-hero .btn").forEach(function (btn) {
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) * 0.22, dy = (e.clientY - (r.top + r.height / 2)) * 0.3;
        btn.style.translate = dx.toFixed(1) + "px " + dy.toFixed(1) + "px";
      });
      btn.addEventListener("pointerleave", function () { btn.style.translate = ""; });
      btn.style.transition = "translate .35s cubic-bezier(.22,.61,.36,1), transform .18s cubic-bezier(.22,.61,.36,1), box-shadow .3s, background .3s, color .3s";
    });
  }

  /* ======================================================================
     Liquid Glass heroes
     ====================================================================== */
  if (!heroStage) return;
  var isHome = heroStage.classList.contains("hero");

  // Mark the glass elements now so their layout is stable; they show frosted CSS until the engine binds them.
  var glassEls = [];
  function markGlass(el, group) { if (el) { el.classList.add("glass"); glassEls.push({ el: el, group: group }); } }
  if (isHome) {
    document.querySelectorAll(".hero__meta > div").forEach(function (d, i) { markGlass(d, "pill" + i); });
    markGlass(heroStage.querySelector(".hero__cta .btn--on-dark"), "cta");
    markGlass(heroStage.querySelector(".hero__badge"), "badge");
  } else {
    markGlass(heroStage.querySelector(".breadcrumb"), "crumb");
  }

  // Probe WebGL2 before downloading the engine.
  try { if (!document.createElement("canvas").getContext("webgl2")) return; } catch (e) { return; }

  // Load the engine last: after the page has fully loaded and the browser is idle, so it never delays the first paint.
  function loadEngine() {
    var tag = document.createElement("script");
    tag.src = BASE + "vendor/liquid-glass.js";
    tag.async = true;
    tag.onload = initGlass;
    document.head.appendChild(tag);
  }
  function whenIdle() { if ("requestIdleCallback" in window) requestIdleCallback(loadEngine, { timeout: 2500 }); else setTimeout(loadEngine, 300); }
  if (document.readyState === "complete") whenIdle(); else window.addEventListener("load", whenIdle, { once: true });

  function initGlass() {
    if (!window.LiquidGlass) return;
    var canvas = document.createElement("canvas");
    canvas.className = "lg-canvas";
    heroStage.insertBefore(canvas, heroStage.firstChild);

    var painter = makePainter(heroStage, isHome ? heroStage.querySelector(".hero__frame img") : null);
    painter.draw();

    var shapes = glassEls.map(function (g) { return { element: g.el, group: g.group }; });

    var glass = LiquidGlass.create(canvas, {
      background: painter.canvas,
      fit: "fill",
      maxDpr: 1.5,
      backgroundColor: "#0D162F",
      shapes: shapes,
      params: {
        thickness: 14, ior: 1.45, refraction: 0.062, dispersion: 8,
        blur: 14, tint: [16, 26, 58, 0.42],
        fresnelStrength: 26, fresnelRange: 28,
        glareStrength: 92, glareAngle: -50, glareConvergence: 55,
        shadowStrength: 18, shadowSpread: 22, shadowOffset: [0, 12],
      },
      onError: function (e) { console.warn("[LiquidGlass]", e); },
    });
    if (!glass) return;
    glass.ready.then(function () { heroStage.setAttribute("data-lg-on", ""); }).catch(function () { heroStage.removeAttribute("data-lg-on"); });

    // A slow, light animation: the mandala turns, the halo breathes, the diyas twinkle. It is throttled
    // (24 fps desktop, 15 fps touch), runs only while the hero is on screen and the tab is visible, and is
    // skipped entirely for prefers-reduced-motion and Save-Data visitors (they get the still composition).
    var animate = !REDUCE && !(navigator.connection && navigator.connection.saveData);
    var frameMs = 1000 / (FINE ? 24 : 15);
    var running = false, raf = 0, last = 0;
    function tick(now) {
      raf = requestAnimationFrame(tick);
      if (now - last < frameMs) return;
      last = now;
      painter.draw(now);
      glass.updateBackground();
    }
    function play() { glass.resume(); if (animate && !running) { running = true; last = 0; raf = requestAnimationFrame(tick); } }
    function stop() { running = false; cancelAnimationFrame(raf); glass.pause(); }
    function repaint() { painter.draw(performance.now()); glass.updateBackground(); glass.refresh(); }
    var rt = 0;
    window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(repaint, 150); }, { passive: true });
    var art = heroStage.querySelector(".hero__art");
    if (art) art.addEventListener("transitionend", function (e) { if (e.target === art) repaint(); });
    var img = isHome ? heroStage.querySelector(".hero__frame img") : null;
    if (img && !img.complete) img.addEventListener("load", repaint, { once: true });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) { en[0].isIntersecting ? play() : stop(); }).observe(heroStage);
    } else play();
  }

  /* ---- Procedural festive background: navy, soft gold/saffron/maroon light, a breathing golden
          halo, a slowly turning gold mandala, twinkling diya sparkles, and (home) the devotional painting, so the glass refracts real detail. */
  function makePainter(stage, paintingImg) {
    var cv = document.createElement("canvas");
    var ctx = cv.getContext("2d");
    var W = 0, H = 0, S = 1, rings = [], mandalaR = 0;

    var rnd = (function (seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; })(20221);
    var sparks = [];
    for (var i = 0; i < 70; i++) sparks.push({ x: rnd(), y: rnd(), r: 0.6 + rnd() * 1.8, p: rnd() * 6.28, s: 0.6 + rnd() * 1.6 });

    var ORBS = isHome ? [
      { c: "227,190,99", x: 0.86, y: 0.0, r: 0.62, a: 0.30, sx: 0.05, sy: 0.04, f: 0.00011 },
      { c: "142,42,63", x: 0.02, y: 1.02, r: 0.70, a: 0.55, sx: 0.06, sy: 0.05, f: 0.00009 },
      { c: "224,123,41", x: 0.55, y: 0.95, r: 0.38, a: 0.26, sx: 0.08, sy: 0.04, f: 0.00014 },
      { c: "70,104,190", x: 0.30, y: 0.18, r: 0.46, a: 0.28, sx: 0.06, sy: 0.06, f: 0.00012 },
    ] : [
      { c: "227,190,99", x: 0.92, y: -0.1, r: 0.60, a: 0.30, sx: 0.05, sy: 0.06, f: 0.00011 },
      { c: "142,42,63", x: 0.00, y: 1.15, r: 0.65, a: 0.55, sx: 0.06, sy: 0.05, f: 0.00009 },
      { c: "224,123,41", x: 0.70, y: 0.95, r: 0.36, a: 0.24, sx: 0.07, sy: 0.05, f: 0.00014 },
      { c: "70,104,190", x: 0.42, y: 0.1, r: 0.42, a: 0.22, sx: 0.06, sy: 0.05, f: 0.00012 },
    ];

    function buildRings() {
      mandalaR = isHome ? Math.max(W, H) * 0.42 : Math.min(H * 0.95, W * 0.36);
      rings = [];
      var defs = [
        { r: 0.30, n: 12, kind: "petal", a: 0.22, w: 1.4, dir: 1 },
        { r: 0.46, n: 24, kind: "dot", a: 0.30, w: 1, dir: -1 },
        { r: 0.60, n: 20, kind: "petal", a: 0.15, w: 1.2, dir: -1 },
        { r: 0.78, n: 36, kind: "arch", a: 0.13, w: 1.1, dir: 1 },
        { r: 0.96, n: 48, kind: "dot", a: 0.18, w: 1, dir: 1 },
      ];
      defs.forEach(function (d) {
        var R = mandalaR * d.r, size = Math.ceil((R + mandalaR * 0.12) * 2);
        var oc = document.createElement("canvas");
        oc.width = oc.height = size;
        var o = oc.getContext("2d"), c = size / 2;
        o.translate(c, c);
        o.strokeStyle = "rgba(227,190,99," + d.a + ")";
        o.fillStyle = "rgba(227,190,99," + d.a * 1.3 + ")";
        o.lineWidth = d.w * S;
        o.beginPath(); o.arc(0, 0, R, 0, Math.PI * 2); o.stroke();
        for (var k = 0; k < d.n; k++) {
          o.save();
          o.rotate((k / d.n) * Math.PI * 2);
          if (d.kind === "petal") {
            var L = mandalaR * 0.13, Wd = L * 0.42;
            o.beginPath();
            o.moveTo(R, 0);
            o.quadraticCurveTo(R + L * 0.5, -Wd, R + L, 0);
            o.quadraticCurveTo(R + L * 0.5, Wd, R, 0);
            o.stroke();
          } else if (d.kind === "dot") {
            o.beginPath(); o.arc(R, 0, 2.2 * S, 0, Math.PI * 2); o.fill();
          } else {
            var step = (Math.PI * 2) / d.n;
            o.beginPath(); o.arc(0, 0, R + mandalaR * 0.05, -step / 2, step / 2); o.stroke();
            o.beginPath(); o.moveTo(R, 0); o.lineTo(R + mandalaR * 0.05, 0); o.stroke();
          }
          o.restore();
        }
        rings.push({ cv: oc, dir: d.dir, speed: 0.00005 - d.r * 0.00003 }); // rad/ms: inner ~2.3°/s, outer ~1.2°/s
      });
    }

    function resize() {
      var r = stage.getBoundingClientRect();
      S = Math.min(window.devicePixelRatio || 1, FINE ? 1.5 : 1.25);
      var w = Math.max(2, Math.round(r.width * S)), h = Math.max(2, Math.round(r.height * S));
      if (w !== W || h !== H) { W = cv.width = w; H = cv.height = h; buildRings(); }
      return r;
    }

    function roundRect(x, y, w, h, rad) {
      ctx.beginPath();
      ctx.moveTo(x + rad, y);
      ctx.arcTo(x + w, y, x + w, y + h, rad);
      ctx.arcTo(x + w, y + h, x, y + h, rad);
      ctx.arcTo(x, y + h, x, y, rad);
      ctx.arcTo(x, y, x + w, y, rad);
      ctx.closePath();
    }

    function draw(t) {
      var sr = resize();
      t = t || 0;
      var px = 0, py = 0;

      var g = ctx.createLinearGradient(0, 0, W * 0.4, H);
      g.addColorStop(0, "#1C2D5C"); g.addColorStop(1, "#0B1430");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

      ctx.globalCompositeOperation = "lighter";
      ORBS.forEach(function (o, i) {
        var ox = (o.x + Math.sin(t * o.f + i * 1.7) * o.sx - px * 0.04 * (i + 1)) * W;
        var oy = (o.y + Math.cos(t * o.f * 1.3 + i) * o.sy - py * 0.04 * (i + 1)) * H;
        var R = o.r * Math.max(W, H);
        var rg = ctx.createRadialGradient(ox, oy, 0, ox, oy, R);
        rg.addColorStop(0, "rgba(" + o.c + "," + o.a + ")");
        rg.addColorStop(0.45, "rgba(" + o.c + "," + o.a * 0.4 + ")");
        rg.addColorStop(1, "rgba(" + o.c + ",0)");
        ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
      });

      // mandala centre: behind the painting on Home, off to the right on interior pages
      var mx, my, fr = null;
      if (paintingImg) {
        var fig = paintingImg.parentElement.getBoundingClientRect();
        fr = { x: (fig.left - sr.left) * S, y: (fig.top - sr.top) * S, w: fig.width * S, h: fig.height * S };
        mx = fr.x + fr.w / 2; my = fr.y + fr.h / 2;
      } else { mx = W * 0.8; my = H * 0.52; }
      mx -= px * 18 * S; my -= py * 18 * S;
      // breathing golden halo
      var breath = 0.5 + 0.5 * Math.sin(t * 0.0009);
      var hr = mandalaR * (0.62 + 0.06 * breath);
      var halo = ctx.createRadialGradient(mx, my, 0, mx, my, hr);
      halo.addColorStop(0, "rgba(255,226,150," + (0.2 + 0.14 * breath) + ")");
      halo.addColorStop(0.5, "rgba(227,190,99," + (0.08 + 0.06 * breath) + ")");
      halo.addColorStop(1, "rgba(227,190,99,0)");
      ctx.fillStyle = halo;
      ctx.fillRect(mx - hr, my - hr, hr * 2, hr * 2);
      rings.forEach(function (rg) {
        ctx.save();
        ctx.translate(mx, my);
        ctx.rotate(t * rg.speed * rg.dir);
        ctx.drawImage(rg.cv, -rg.cv.width / 2, -rg.cv.height / 2);
        ctx.restore();
      });

      // diya sparkles
      sparks.forEach(function (s) {
        var a = 0.25 + 0.6 * (0.5 + 0.5 * Math.sin(t * 0.0012 * s.s + s.p));
        var x = s.x * W - px * 10 * S * s.r, y = s.y * H - py * 10 * S * s.r;
        var rr = s.r * S * 3.2;
        var sg = ctx.createRadialGradient(x, y, 0, x, y, rr);
        sg.addColorStop(0, "rgba(255,230,170," + a + ")");
        sg.addColorStop(1, "rgba(255,200,110,0)");
        ctx.fillStyle = sg; ctx.fillRect(x - rr, y - rr, rr * 2, rr * 2);
      });
      ctx.globalCompositeOperation = "source-over";

      // the painting, with its gold frame, at the exact spot the DOM figure occupies
      if (fr && paintingImg.complete && paintingImg.naturalWidth) {
        var rad = 20 * S, bw = 3 * S;
        ctx.save();
        ctx.shadowColor = "rgba(5,10,26,0.55)"; ctx.shadowBlur = 50 * S; ctx.shadowOffsetY = 22 * S;
        roundRect(fr.x, fr.y, fr.w, fr.h, rad); ctx.fillStyle = "#C8A24A"; ctx.fill();
        ctx.restore();
        ctx.save();
        roundRect(fr.x + bw, fr.y + bw, fr.w - bw * 2, fr.h - bw * 2, rad - bw); ctx.clip();
        var iw = paintingImg.naturalWidth, ih = paintingImg.naturalHeight;
        var sc = Math.max((fr.w - bw * 2) / iw, (fr.h - bw * 2) / ih);
        var dw = iw * sc, dh = ih * sc;
        ctx.drawImage(paintingImg, fr.x + (fr.w - dw) / 2, fr.y + (fr.h - dh) / 2, dw, dh);
        ctx.restore();
        // a soft gilded sheen on the frame
        var sh = ctx.createLinearGradient(fr.x, fr.y, fr.x + fr.w, fr.y + fr.h);
        sh.addColorStop(0, "rgba(255,241,196,0.9)"); sh.addColorStop(0.5, "rgba(200,162,74,0.6)"); sh.addColorStop(1, "rgba(255,226,150,0.9)");
        ctx.lineWidth = bw; ctx.strokeStyle = sh;
        roundRect(fr.x + bw / 2, fr.y + bw / 2, fr.w - bw, fr.h - bw, rad - bw / 2); ctx.stroke();
      }
    }
    return { canvas: cv, draw: draw };
  }
})();

/* =========================================================================
   UX LAYER 2: self-drawing icons, live event status, photo viewer, image fade-in.
   ========================================================================= */
(function () {
  "use strict";
  var REDUCE = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Line icons draw themselves when they scroll into view ---- */
  var ICONS = ".feature__icon svg, .event-meta svg, .detail-list svg, .aside-card .fact svg, .notice svg, .footer__contact svg";
  if (!REDUCE && "IntersectionObserver" in window) {
    var drawIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        drawIO.unobserve(en.target);
        var parts = en.target.querySelectorAll(".draw-ready");
        requestAnimationFrame(function () {
          parts.forEach(function (p, i) { p.style.transitionDelay = (0.15 + i * 0.12) + "s"; p.style.strokeDashoffset = "0"; });
        });
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(ICONS).forEach(function (svg) {
      var ok = false;
      svg.querySelectorAll("path, circle, rect, line, polyline, ellipse").forEach(function (el) {
        var stroke = el.getAttribute("stroke");
        if (!stroke || stroke === "none" || typeof el.getTotalLength !== "function") return;
        var len = 0;
        try { len = el.getTotalLength(); } catch (e) { len = 0; }
        if (!(len > 0)) return;
        len = Math.ceil(len) + 1;
        el.style.strokeDasharray = len + " " + len;
        el.style.strokeDashoffset = String(len);
        el.classList.add("draw-ready");
        ok = true;
      });
      if (ok) drawIO.observe(svg);
    });
  }

  /* ---- Live event status: countdown on the next event, past events marked and moved last ---- */
  var MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
  var today = new Date(); today.setHours(0, 0, 0, 0);
  document.querySelectorAll(".event-card").forEach(function (card) {
    var chip = card.querySelector(".date-chip");
    if (!chip || card.querySelector(".tag--past")) return; // archive cards are already labelled
    var mEl = chip.querySelector(".m"), dEl = chip.querySelector(".d"), yEl = chip.querySelector(".y");
    if (!mEl || !dEl || !yEl) return;
    var m = MONTHS[mEl.textContent.trim().slice(0, 3).toLowerCase()], d = parseInt(dEl.textContent, 10), y = parseInt(yEl.textContent, 10);
    if (m === undefined || !d || !y) return;
    var diff = Math.round((new Date(y, m, d) - today) / 86400000);
    var badge = document.createElement("span");
    if (diff < 0) {
      card.classList.add("is-past");
      badge.className = "when when--past";
      badge.textContent = "Past event";
      card.querySelectorAll(".event-card__foot .btn").forEach(function (b) {
        if (/rsvp/i.test(b.textContent)) {
          b.textContent = "Event has ended";
          b.classList.add("is-ended");
          b.setAttribute("aria-disabled", "true");
          b.setAttribute("tabindex", "-1");
          b.removeAttribute("href");
        }
      });
    } else if (diff <= 60) {
      card.classList.add("is-soon");
      badge.className = "when when--soon";
      badge.innerHTML = "<i aria-hidden=\"true\"></i>";
      badge.appendChild(document.createTextNode(diff === 0 ? "Today" : diff === 1 ? "Tomorrow" : "In " + diff + " days"));
    } else return;
    var top = card.querySelector(".event-card__top"), tag = top && top.querySelector(".tag");
    if (!top) return;
    var wrap = document.createElement("div");
    wrap.className = "tags";
    if (tag) wrap.appendChild(tag);
    wrap.appendChild(badge);
    top.appendChild(wrap);
  });

  /* ---- Images fade in as they load ---- */
  document.querySelectorAll('main img[loading="lazy"]').forEach(function (img) {
    if (img.complete && img.naturalWidth) return;
    img.classList.add("lazy-fade");
    var done = function () { img.classList.add("is-loaded"); };
    img.addEventListener("load", done, { once: true });
    img.addEventListener("error", done, { once: true });
  });

  /* ---- Photo viewer: click any photo or headshot to see it large ---- */
  var shots = Array.prototype.filter.call(document.querySelectorAll("main img"), function (img) {
    if (img.closest(".hero, a, button, .sponsor-card, .lockup")) return false;
    var w = parseInt(img.getAttribute("width"), 10) || img.naturalWidth || 0;
    return w >= 300;
  });
  if (!shots.length || typeof HTMLDialogElement !== "function") return;
  var ICON = {
    close: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 6l-6 6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };
  var dlg = document.createElement("dialog");
  dlg.className = "lightbox";
  dlg.setAttribute("aria-label", "Photo viewer");
  dlg.innerHTML = '<figure><img alt="" /><figcaption></figcaption></figure>' +
    '<span class="lightbox__count" aria-live="polite"></span>' +
    '<button type="button" class="lightbox__btn lightbox__close" aria-label="Close">' + ICON.close + "</button>" +
    (shots.length > 1 ? '<button type="button" class="lightbox__btn lightbox__prev" aria-label="Previous photo">' + ICON.prev + "</button>" +
      '<button type="button" class="lightbox__btn lightbox__next" aria-label="Next photo">' + ICON.next + "</button>" : "");
  document.body.appendChild(dlg);
  var big = dlg.querySelector("img"), cap = dlg.querySelector("figcaption"), count = dlg.querySelector(".lightbox__count");
  var at = 0, lastFocus = null;
  function show(i) {
    at = (i + shots.length) % shots.length;
    var s = shots[at];
    big.src = s.currentSrc || s.src;
    big.alt = s.alt || "";
    cap.textContent = s.alt || "";
    count.textContent = shots.length > 1 ? (at + 1) + " / " + shots.length : "";
  }
  function open(i) { lastFocus = document.activeElement; show(i); dlg.showModal(); document.body.style.overflow = "hidden"; }
  dlg.addEventListener("close", function () { document.body.style.overflow = ""; if (lastFocus && lastFocus.focus) lastFocus.focus(); });
  dlg.addEventListener("click", function (e) {
    if (e.target === dlg) dlg.close();
    var b = e.target.closest(".lightbox__btn");
    if (!b) return;
    if (b.classList.contains("lightbox__close")) dlg.close();
    else show(at + (b.classList.contains("lightbox__next") ? 1 : -1));
  });
  dlg.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight" && shots.length > 1) show(at + 1);
    else if (e.key === "ArrowLeft" && shots.length > 1) show(at - 1);
  });
  var x0 = null;
  dlg.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  dlg.addEventListener("touchend", function (e) {
    if (x0 === null || shots.length < 2) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1));
    x0 = null;
  });
  shots.forEach(function (img, i) {
    img.classList.add("zoomable");
    img.setAttribute("tabindex", "0");
    img.setAttribute("aria-haspopup", "dialog");
    img.addEventListener("click", function () { open(i); });
    img.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(i); } });
  });
})();
