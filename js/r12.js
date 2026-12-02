/* ==========================================================================
   Revision 12: Dimension and Motion (shared interaction layer)
   Loaded after r10.js on every page except brand.html and present.html.
   1. Count-up figures that start when they enter the viewport
   2. Scroll-triggered, staggered content reveals (images, headlines, cards)
   3. Restored timeline: the line draws marker to marker and stays drawn
   4. Smooth internal and footer anchors with a coordinated arrival
   5. Layered heroes: atmospheric light, technical linework, faint emblem
   6. Hero photography drift
   7. Floating controls step aside for forms, map controls and the footer
   Every effect respects prefers-reduced-motion. Nothing hides content
   unless JavaScript is running and motion is allowed.
   ========================================================================== */
(function () {
  "use strict";
  const G = window.GCRE || {};
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const ready = (fn) => (document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", fn) : fn());
  const root = document.documentElement;
  root.classList.add("r12");
  if (!reduce && "IntersectionObserver" in window) root.classList.add("r12-motion");

  /* ---------- 1. Count-up when the figure is actually seen ---------- */
  if (G.countUp) {
    const fmt = (v) => Math.round(v).toLocaleString("en-US");
    G.countUp = function (scope) {
      if (!scope) return;
      const els = $$("[data-count]", scope);
      const run = (el) => {
        if (el.dataset.counted) return;
        el.dataset.counted = "1";
        const to = parseFloat(el.dataset.count), dur = 1900, t0 = performance.now();
        if (reduce || !isFinite(to)) { el.textContent = isFinite(to) ? fmt(to) : el.dataset.count; return; }
        const tick = (t) => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4); el.textContent = fmt(to * e); if (k < 1) requestAnimationFrame(tick); };
        requestAnimationFrame(tick);
      };
      if (!("IntersectionObserver" in window)) { els.forEach(run); return; }
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }), { threshold: 0.6 });
      els.forEach((el) => io.observe(el));
    };
  }

  /* ---------- 2. Scroll-triggered reveals ---------- */
  // Applied automatically to the building blocks of every section, staggered
  // within each group. Uses the individual `translate` property and a CSS
  // animation, so components keep their own hover transforms and transitions.
  const AUTO = [
    ".eyebrow", ".sh__title", ".sh__lede", ".sh__sub", ".sh__cta", "main h2", ".lead", ".btn-row",
    ".pcard", ".svc-row", ".person", ".who__item", ".sv-aud__i", ".sv-del > li", ".faq__item", ".cb",
    ".closing__item", ".pathway", ".aud-card", ".markets__list > li", ".la-inc > div", ".contact__card",
    ".contact__form", ".form--framed", ".about-svc > a", ".num", ".team-row", ".doc-card", ".stat",
    "[data-r12-auto]", ".r12-card", ".r12-cs", ".r12-q", ".r12-pt", ".r12-figure", ".markets__office", ".markets__lede"
  ].join(",");
  const SKIP = ".hx, .page-hero, .la-hero, .site-header, .site-footer, .modal, .drawer, [data-reveal], .proc, .internal-only, .r12-hero-form, .anat, .sv-steps";
  let io = null;
  function observe(el) {
    if (!io) {
      io = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("r12-in");
        io.unobserve(e.target);
      }), { rootMargin: "0px 0px -9% 0px", threshold: 0.1 });
    }
    io.observe(el);
  }
  function autoReveal(scope) {
    if (!root.classList.contains("r12-motion")) return;
    const els = $$(AUTO, scope || document).filter((el) => !el.hasAttribute("data-r12") && !el.closest(SKIP) && !el.parentElement.closest("[data-r12]:not(section)") && !el.classList.contains("is-par"));
    const groups = new Map();
    els.forEach((el) => { const p = el.parentElement; if (!groups.has(p)) groups.set(p, []); groups.get(p).push(el); });
    groups.forEach((list) => list.forEach((el, i) => {
      el.setAttribute("data-r12", el.matches("figure, .r12-figure") ? "mask" : "up");
      el.style.setProperty("--r12d", Math.min(i, 6) * 0.085 + "s");
      // Anything already scrolled past (for example after an anchor jump) shows at once
      if (el.getBoundingClientRect().bottom < 0) el.classList.add("r12-in", "r12-now");
      else observe(el);
    }));
  }
  G.r12Reveal = autoReveal;

  /* ---------- 3. Restored timeline ---------- */
  // r10.js builds the track; Revision 12 keeps the completed line visible and
  // reveals each step's content as the travelling point reaches its marker.
  function timelines() {
    $$(".proc").forEach((wrap) => {
      wrap.classList.add("r12-proc");
      const steps = $$(":scope > ol > li", wrap);
      const done = () => wrap.classList.add("is-done");
      if (reduce) { steps.forEach((li) => li.classList.add("is-lit")); done(); return; }
      new MutationObserver(() => { if (steps.length && steps.every((li) => li.classList.contains("is-lit"))) setTimeout(done, 500); })
        .observe(wrap, { subtree: true, attributes: true, attributeFilter: ["class"] });
    });
  }

  /* ---------- 4. Smooth anchors with a coordinated arrival ---------- */
  const headerOffset = () => { const h = $(".site-header"); return (h ? h.getBoundingClientRect().height : 80) + 18; };
  function arrive(el) {
    el.classList.remove("r12-arrive"); void el.offsetWidth; el.classList.add("r12-arrive");
    $$("[data-r12]:not(.r12-in)", el).forEach((x) => x.classList.add("r12-in"));
    setTimeout(() => el.classList.remove("r12-arrive"), 1800);
  }
  function glide(el, smooth = true) {
    const y = el.getBoundingClientRect().top + scrollY - headerOffset();
    scrollTo({ top: Math.max(0, y), behavior: reduce || !smooth ? "auto" : "smooth" });
    arrive(el);
    if (!el.hasAttribute("tabindex") && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) el.setAttribute("tabindex", "-1");
    setTimeout(() => el.focus({ preventScroll: true }), reduce ? 0 : 700);
  }
  G.glide = glide;
  function anchors() {
    document.addEventListener("click", (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest && e.target.closest('a[href*="#"]');
      if (!a || a.hasAttribute("data-open") || a.hasAttribute("data-lightbox") || a.target === "_blank") return;
      let u; try { u = new URL(a.getAttribute("href"), location.href); } catch (x) { return; }
      if (u.origin !== location.origin || u.pathname !== location.pathname || u.search !== location.search || u.hash.length < 2) return;
      const t = document.getElementById(decodeURIComponent(u.hash.slice(1)));
      if (!t) return;
      e.preventDefault();
      history.pushState(null, "", u.hash);
      glide(t);
    });
    // Arriving from another page (for example a footer link): settle just above, then glide in
    const id = location.hash.length > 1 ? decodeURIComponent(location.hash.slice(1)) : "";
    if (!id || !/^[\w-]+$/.test(id)) return;
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    addEventListener("load", () => {
      const t = document.getElementById(id);
      if (!t) return;
      const y = t.getBoundingClientRect().top + scrollY - headerOffset();
      scrollTo({ top: Math.max(0, y - innerHeight * 0.5), behavior: "auto" });
      setTimeout(() => glide(t, true), 120);
    });
  }

  /* ---------- 5. Layered heroes ---------- */
  // Technical linework drawn as hairlines, each page with its own drawing.
  // Coordinates use a 1440 x 800 field anchored to the right of the composition.
  const ring = (cx, cy, r, extra = "") => `<circle cx="${cx}" cy="${cy}" r="${r}" ${extra}/>`;
  // Revision 13: every drawing is specific to its page and carries no decorative text.
  const LINES = {
    // Cartographic contours: regional knowledge (Our Team, Leasing Analysis)
    survey() {
      const cx = 1090, cy = 420; let d = "";
      for (let k = 0; k < 8; k++) {
        const r = 70 + k * 50, pts = [];
        for (let a = 0; a <= 360; a += 6) {
          const t = a * Math.PI / 180, w = 1 + 0.09 * Math.sin(3 * t + k * 0.7) + 0.05 * Math.cos(5 * t - k);
          pts.push(`${(cx + Math.cos(t) * r * w * 1.3).toFixed(1)},${(cy + Math.sin(t) * r * w * 0.78).toFixed(1)}`);
        }
        d += `<polyline class="${k % 3 ? "f" : ""}" points="${pts.join(" ")}"/>`;
      }
      return d;
    },
    // Landlord: retail storefront elevation with suites, demising lines and available frontage
    elevation() {
      const base = 730, left = 520, right = 1440, h = 112;
      const suites = [0, 118, 236, 310, 428, 546, 640, 758, 876];
      let s = `<path d="M300 ${base} H1440"/><path class="f" d="M300 ${base + 7} H1440"/><path d="M${left} ${base} V${base - h} H${right}"/><path class="f" d="M${left - 24} ${base - h} H${right}"/><path d="M${left} ${base - h + 22} H${right}"/>`;
      suites.forEach((x, i) => {
        const X = left + x;
        s += `<path class="dash" d="M${X} ${base - h} V${base + 22}"/>`;
        if (i < suites.length - 1) { const w = suites[i + 1] - x; s += `<path class="f" d="M${X + 14} ${base} V${base - h + 36} H${X + w - 14} V${base}"/><path class="f" d="M${X + w / 2} ${base} V${base - h + 36}"/>`; }
      });
      const av = [left + 310, left + 428];
      s += `<path class="hl" d="M${av[0]} ${base + 40} H${av[1]}"/><path class="hl" d="M${av[0]} ${base + 33} V${base + 47} M${av[1]} ${base + 33} V${base + 47}"/><path class="hl" d="M${av[0] + 14} ${base} V${base - h + 36} H${av[1] - 14} V${base}"/>`;
      return s;
    },
    // Tenant: abstract site selection map, access points and a trade-area boundary
    sitesel() {
      const roads = ["M640 640 C 820 600, 980 540, 1440 470", "M900 120 C 940 300, 980 460, 1020 800", "M700 300 C 900 330, 1150 360, 1440 300", "M1180 80 C 1160 260, 1190 520, 1260 800"];
      const boundary = "M820 250 C 900 170, 1120 150, 1240 220 C 1340 290, 1360 440, 1280 540 C 1190 640, 960 660, 860 590 C 770 520, 760 330, 820 250 Z";
      const sites = [[1000, 470], [1110, 380], [930, 360], [1200, 520]];
      const access = [[1018, 560], [1150, 330], [944, 318]];
      return roads.map((d, i) => `<path class="${i > 1 ? "f" : ""}" d="${d}"/>`).join("") + `<path class="dash" d="${boundary}"/>` +
        sites.map(([x, y], i) => `<rect class="${i === 0 ? "hl" : ""}" x="${x - 7}" y="${y - 7}" width="14" height="14"/>`).join("") +
        access.map(([x, y]) => `<path class="f" d="M${x - 10} ${y} L${x} ${y - 10} L${x + 10} ${y}"/>`).join("");
    },
    // Buyer: parcel analysis, building footprints and property boundaries
    plan() {
      let stalls = "";
      for (let x = 880; x <= 1260; x += 16) stalls += `<path class="f" d="M${x} 500 V536"/><path class="f" d="M${x} 572 V608"/>`;
      return `<path d="M780 190 L1360 168 L1392 700 L812 726 Z"/><path class="dash" d="M760 168 L1384 144 L1418 726 L790 752 Z"/><path class="f" d="M1080 179 L1100 712"/>` +
        `<path class="hl" d="M880 236 H1250 V420 H880 Z"/><path class="f" d="M1003 236 V420 M1126 236 V420"/>${stalls}<path class="f" d="M860 554 H1290"/><path d="M1300 600 H1350 V660 H1300 Z"/>`;
    },
    // Seller: property elevation, valuation reference lines and market exposure
    valuation() {
      const base = 690; let s = `<path d="M760 ${base} H1440"/><path d="M880 ${base} V430 H1080 V${base}"/><path class="f" d="M1080 ${base} V510 H1200 V${base}"/>`;
      for (let y = 470; y < base; y += 44) s += `<path class="f" d="M900 ${y} H1060"/>`;
      [[300, "hl"], [360, ""], [420, "f"]].forEach(([y, c]) => { s += `<path class="dash ${c}" d="M700 ${y} H1440"/><path class="${c || "f"}" d="M700 ${y - 6} V${y + 6}"/>`; });
      for (let i = 0; i < 6; i++) s += `<path class="f" d="M1080 430 L1440 ${180 + i * 60}"/>`;
      return s;
    },
    // Property Managers: a stacking plan of suites; available suites outlined
    suites() {
      let s = ""; const x0 = 330, x1 = 1000, y0 = 200, rows = 8, rh = 66, cols = [0, 140, 260, 410, 520, 670];
      for (let r = 0; r <= rows; r++) s += `<path class="${r % 2 ? "f" : ""}" d="M${x0} ${y0 + r * rh} H${x1}"/>`;
      for (let r = 0; r < rows; r++) cols.forEach((c, i) => { if (i) s += `<path class="f" d="M${x0 + c} ${y0 + r * rh} V${y0 + (r + 1) * rh}"/>`; });
      [[2, 1], [4, 3], [6, 2]].forEach(([r, c]) => { const xa = x0 + cols[c], xb = x0 + cols[c + 1]; s += `<path class="hl" d="M${xa + 8} ${y0 + r * rh + 8} H${xb - 8} V${y0 + (r + 1) * rh - 8} H${xa + 8} Z"/>`; });
      return s;
    }
  };
  function heroes() {
    $$("[data-layers]").forEach((h) => {
      if (h.querySelector(".r12-layers")) return;
      const kind = h.getAttribute("data-layers");
      const draw = LINES[kind];
      const L = document.createElement("div");
      L.className = "r12-layers r12-layers--" + kind;
      L.setAttribute("aria-hidden", "true");
      L.innerHTML = `<span class="r12-glow"></span>${draw ? `<svg class="r12-lines" viewBox="0 0 1440 800" preserveAspectRatio="xMaxYMid slice">${draw()}</svg>` : ""}${h.hasAttribute("data-mark") ? '<span class="r12-mark"></span>' : ""}`;
      const media = h.querySelector(".page-hero__media, .la-hero__photo, .hx__shade");
      if (media && media.nextSibling) media.parentNode.insertBefore(L, media.nextSibling); else h.insertBefore(L, h.firstChild);
      // stroke drawing: each path draws in sequence
      $$(".r12-lines :is(path, polyline, circle)", L).forEach((p, i) => { p.setAttribute("pathLength", "1"); p.style.setProperty("--i", Math.min(i, 40)); });
      requestAnimationFrame(() => h.classList.add("r12-drawn"));
    });
  }
  G.r12Heroes = heroes;

  /* ---------- 6. Hero photography drift ---------- */
  function drift() {
    if (reduce) return;
    const els = $$(".page-hero__media, .la-hero__photo, .r12-drift");
    if (!els.length) return;
    let tick = false;
    const upd = () => { tick = false; const y = scrollY; els.forEach((el) => { if (y < innerHeight * 1.4) el.style.setProperty("--hy", (y * 0.16).toFixed(1) + "px"); }); };
    addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
    els.forEach((el) => el.classList.add("r12-drifting"));
    upd();
  }

  /* ---------- 7. Floating controls never cover forms, map controls or the footer ---------- */
  function fabGuard() {
    const AVOID = "form:not([role=search]):not(.newsletter), .leaflet-control-zoom, .map-legend, .map-area-toggle, .view-toggle, .site-footer, .la-card, .r12-hero-form, .contact__card, .mobile-view-toggle, .hx-quick, .hx-find, .btn-row, .p-acts, .sv12-nav";
    let tick = false;
    const check = () => {
      tick = false;
      const f = $(".fabx"), cc = $(".pp-launch, .pp__toggle, #ppToggle");
      [f, cc].forEach((el) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (!r.width) return;
        const hit = $$(AVOID).some((a) => {
          if (a.closest(".modal, .drawer")) return false;
          const q = a.getBoundingClientRect();
          return q.width && q.bottom > r.top - 8 && q.top < r.bottom + 8 && q.right > r.left - 8 && q.left < r.right + 8;
        });
        el.classList.toggle("is-tucked", hit);
      });
    };
    const req = () => { if (!tick) { tick = true; requestAnimationFrame(check); } };
    addEventListener("scroll", req, { passive: true });
    addEventListener("resize", req);
    setTimeout(check, 600);
  }

  /* ---------- Illustrated coverage map (Property Managers) ----------
     A simplified drawing of Northeast Ohio: shoreline, interstates, cities and
     each active Guggenheim listing. Not a survey map. */
  G.r12Coverage = function (svg, legend) {
    if (!svg || !G.properties) return;
    const X = (lng) => (lng + 84.2) * 227, Y = (lat) => (42.6 - lat) * 303;
    const pts = (arr) => arr.map(([la, ln]) => `${X(ln).toFixed(1)},${Y(la).toFixed(1)}`).join(" ");
    const lake = [[41.69,-83.45],[41.6,-83.2],[41.51,-82.94],[41.54,-82.71],[41.45,-82.71],[41.40,-82.55],[41.42,-82.36],[41.47,-82.18],[41.51,-82.03],[41.49,-81.92],[41.51,-81.69],[41.55,-81.60],[41.60,-81.53],[41.67,-81.43],[41.76,-81.28],[41.82,-81.05],[41.86,-80.95],[41.90,-80.80],[41.97,-80.55],[42.0,-80.4],[42.13,-80.09],[42.24,-79.8],[42.5,-79.2],[42.75,-78.9],[42.85,-78.3],[43.4,-78.3],[43.4,-79.8],[42.7,-81.0],[42.66,-81.21],[42.45,-81.6],[42.27,-81.85],[42.09,-82.46],[41.91,-82.51],[42.03,-82.74],[42.10,-83.11],[41.92,-83.38]];
    const roads = [[[41.65,-83.55],[41.37,-82.1],[41.45,-81.92],[41.50,-81.69],[41.58,-81.52],[41.71,-81.25],[41.82,-80.80],[41.92,-80.52],[42.07,-80.1]], [[41.6,-83.6],[41.35,-82.1],[41.30,-81.84],[41.24,-81.35],[41.10,-80.75],[41.05,-80.3]], [[41.48,-81.69],[41.30,-81.82],[41.14,-81.86],[40.75,-82.5],[40.3,-82.9]], [[41.48,-81.67],[41.08,-81.52],[40.80,-81.40],[40.3,-81.45]], [[41.08,-81.52],[41.16,-81.2],[41.10,-80.75]], [[41.17,-81.80],[41.39,-81.44],[41.62,-81.40]]];
    const cities = [["Cleveland", 41.50, -81.69], ["Akron", 41.08, -81.52], ["Canton", 40.80, -81.38], ["Youngstown", 41.10, -80.65], ["Mansfield", 40.76, -82.52]];
    const hq = [41.3898, -81.4412];
    const seen = new Set();
    const sites = G.properties.filter((p) => !seen.has(p.site || p.id) && seen.add(p.site || p.id));
    const vb = (svg.getAttribute("viewBox") || "40 40 900 600").split(/\s+/).map(Number);
    const inView = sites.filter((p) => X(p.lng) > vb[0] && X(p.lng) < vb[0] + vb[2] && Y(p.lat) > vb[1] && Y(p.lat) < vb[1] + vb[3]);
    svg.innerHTML = `
      <defs><clipPath id="cvClip"><rect x="${vb[0]}" y="${vb[1] - 600}" width="${vb[2] + 600}" height="${vb[3] + 600}"/></clipPath></defs><g clip-path="url(#cvClip)">
      <g class="cv__grid">${Array.from({ length: 15 }, (_, i) => `<line x1="${40 + i * 100}" y1="-560" x2="${40 + i * 100}" y2="640"/>`).join("")}${Array.from({ length: 13 }, (_, i) => `<line x1="40" y1="${-560 + i * 100}" x2="1440" y2="${-560 + i * 100}"/>`).join("")}</g>
      <polygon class="cv__lake" points="${pts(lake)}"/>
      <text class="cv__water" x="${X(-81.55)}" y="${Y(41.92)}">Lake Erie</text>
      <g class="cv__roads">${roads.map((r) => `<polyline points="${pts(r)}"/>`).join("")}</g>
      <g class="cv__cities">${cities.map(([n, la, ln]) => `<circle cx="${X(ln)}" cy="${Y(la)}" r="2"/><text x="${X(ln) + 8}" y="${Y(la) + 4}">${n}</text>`).join("")}</g>
      <g class="cv__links">${inView.map((p) => `<path d="M${X(hq[1]).toFixed(1)},${Y(hq[0]).toFixed(1)} L${X(p.lng).toFixed(1)},${Y(p.lat).toFixed(1)}"/>`).join("")}</g>
      <g class="cv__pts">${inView.map((p, i) => `<a href="${G.propURL ? G.propURL(p) : "property.html?id=" + p.id}" aria-label="${p.name}, ${p.city}. View property"><title>${p.name}, ${p.city}</title><circle class="cv__ring" style="--d:${(i % 6) * .5}s" cx="${X(p.lng).toFixed(1)}" cy="${Y(p.lat).toFixed(1)}" r="5"/><circle class="cv__pt" cx="${X(p.lng).toFixed(1)}" cy="${Y(p.lat).toFixed(1)}" r="4.5"/></a>`).join("")}</g>
      <g class="cv__hq"><circle class="cv__hqr" cx="${X(hq[1])}" cy="${Y(hq[0])}" r="22"/><image href="assets/brand/mark-circle.png" x="${X(hq[1]) - 15}" y="${Y(hq[0]) - 15}" width="30" height="30"/><text x="${X(hq[1]) + 26}" y="${Y(hq[0]) + 5}">Solon Headquarters</text></g></g>`;
    if (legend) {
      const R = {}, LS = {};
      sites.forEach((p) => { R[p.region] = (R[p.region] || 0) + 1; });
      G.properties.forEach((p) => { LS[p.region] = (LS[p.region] || 0) + 1; });
      legend.innerHTML = Object.entries(R).sort((a, b) => b[1] - a[1]).map(([r, n]) => `<li><a href="properties.html?region=${encodeURIComponent(r)}&view=map"><span class="r12-big">${n}</span><b>${r}</b><small>${n === 1 ? "property" : "properties"}${LS[r] !== n ? `, ${LS[r]} listings` : ""}</small></a></li>`).join("");
    }
  };

  /* ---------- Small helpers used by pages ---------- */
  // Display a phone number with spaces: 216 765 8000
  G.telSpaced = (s) => String(s || "").replace(/\D/g, "").replace(/^1?(\d{3})(\d{3})(\d{4})$/, "$1 $2 $3");

  ready(() => {
    heroes();
    timelines();
    anchors();
    drift();
    autoReveal(document);
    // pages that render after first paint (cards, filters) get picked up once more
    setTimeout(() => autoReveal(document), 400);
    addEventListener("load", () => { autoReveal(document); fabGuard(); });
  });
})();
