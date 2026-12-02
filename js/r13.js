/* ==========================================================================
   Revision 13: Architectural Intelligence, 2040 and Beyond
   Loaded after r12.js on every page except brand.html and present.html.
   1. Opening logo introduction (homepage, first visit of a session)
   2. Signature fading footer wordmark, fitted so the full name stays visible
   3. Scroll-driven background transformations between adjoining sections
   4. Animated Next Step circles, ghost typography and slide-in compositions
   5. Back to Top
   6. Branded, accessible dropdowns (native select kept in sync underneath)
   7. Services overview requests through a branded form (no mail app launch)
   8. Compact closing callouts where a page has none
   Nothing here can hide content permanently: every hidden state has a
   timed or scroll-based release, and reduced motion skips the effects.
   ========================================================================== */
(function () {
  "use strict";
  const G = window.GCRE || {};
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const ready = (fn) => (document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", fn) : fn());
  const page = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "") || "index";
  const svc = new URLSearchParams(location.search).get("s") || "";
  const DOWN = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 4v15M6 13l6 6 6-6"/></svg>';
  const UP = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 20V5M6 11l6-6 6 6"/></svg>';
  const ARROW = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
  document.documentElement.classList.add("r13");

  /* ---------- 1. Opening logo introduction ----------
     Plays whenever the homepage is entered from outside the site (typed URL,
     bookmark, link, search result or reload). It is skipped when a visitor
     returns to the homepage from another page of the site or with the Back
     button, and it can always be skipped. The three Gs are the original mark
     separated into its three layers (exact pixels and colours); they travel
     into place, the official wordmark rises beneath them, and two panels part
     to reveal the homepage. */
  function introWanted() {
    if (/[?&]intro=1/.test(location.search)) return true;
    let internal = false;
    try { internal = !!document.referrer && new URL(document.referrer).origin === location.origin && !/\/(index\.html)?$/.test(new URL(document.referrer).pathname); } catch (e) {}
    const nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
    if (nav && nav.type === "back_forward") return false;
    return !internal;
  }
  function intro() {
    if (!$(".hx") || !introWanted()) return finishPre();
    const el = document.createElement("div");
    el.className = "r13-intro" + (reduce ? " r13-intro--still" : "");
    el.setAttribute("role", "presentation");
    el.innerHTML = '<span class="r13-intro__panel r13-intro__panel--l"></span><span class="r13-intro__panel r13-intro__panel--r"></span>' +
      '<div class="r13-intro__stage" aria-hidden="true">' +
      '<span class="r13-intro__line r13-intro__line--a"></span><span class="r13-intro__line r13-intro__line--b"></span>' +
      '<span class="r13-intro__mark"><img class="g g--back" src="assets/brand/mark-g-back.svg" alt=""><img class="g g--middle" src="assets/brand/mark-g-middle.svg" alt=""><img class="g g--front" src="assets/brand/mark-g-front.svg" alt=""></span>' +
      '<span class="r13-intro__word"><img src="assets/brand/wordmark-reversed.svg" alt=""></span></div>' +
      '<button class="r13-intro__skip" type="button">Skip Introduction</button>';
    document.body.appendChild(el);
    document.documentElement.classList.add("r13-intro-on");
    finishPre();
    let gone = false;
    const done = () => {
      if (gone) return; gone = true;
      el.classList.add("is-open");
      document.documentElement.classList.remove("r13-intro-on");
      setTimeout(() => el.remove(), 1500);
    };
    const t = setTimeout(done, reduce ? 1200 : 3300);
    el.querySelector("button").addEventListener("click", () => { clearTimeout(t); done(); });
    addEventListener("keydown", (e) => { if (e.key === "Escape") done(); }, { once: true });
    setTimeout(() => { if (el.isConnected) el.remove(); document.documentElement.classList.remove("r13-intro-on"); }, 7000);
  }
  function finishPre() { document.documentElement.classList.remove("r13-pre"); }

  /* ---------- 2. Signature footer wordmark: full name, fitted to the viewport ---------- */
  function footerWord() {
    const el = $(".footer-word");
    if (!el) return;
    if (!el.querySelector("span")) el.innerHTML = "<span>Guggenheim</span>";
    const span = el.querySelector("span");
    const fit = () => {
      // fit the word to the footer's own content width, keeping every other style as approved
      el.style.fontSize = "";
      const avail = el.clientWidth;
      const w = span.getBoundingClientRect().width || 1;
      if (w > avail) el.style.fontSize = (parseFloat(getComputedStyle(el).fontSize) * avail / w * 0.995).toFixed(2) + "px";
    };
    fit();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    addEventListener("resize", () => { clearTimeout(fit._t); fit._t = setTimeout(fit, 80); });
  }

  /* ---------- 3. Whole-section movement (Revision 13b) ----------
     Each section's background is moved onto its own layer. As the section
     rises into view, that layer opens from a centred panel to the full width,
     overlapping the bottom of the section above, while its colour changes from
     the section above to its own. The section's entire content block travels
     with it. Everything is scroll-linked, so it reverses when scrolling up, and
     content is never hidden: only positions and backgrounds move. */
  const rgb = (c) => { const m = String(c).match(/[\d.]+/g); return m ? m.map(Number) : null; };
  const solid = (cs) => { const c = rgb(cs.backgroundColor); return c && (c[3] === undefined || c[3] >= 1) ? c : null; };
  const EXCLUDE = ".hx, .stats, .page-hero, .la-hero, .ins-mast, .markets, .pm-cover, .mapstate, .sv12-hero, .story, .numbers, .r13-callout, .closing-band--card";
  function sectionMotion() {
    if (reduce) return;
    const secs = $$("main > section").filter((s) => s.offsetHeight > 160);
    const pageBg = rgb(getComputedStyle(document.body).backgroundColor) || [245, 247, 250];
    const items = [];
    // read every section's original background before changing any of them
    const snap = secs.map((s) => { const c = getComputedStyle(s); return { backgroundColor: c.backgroundColor, backgroundImage: c.backgroundImage, backgroundSize: c.backgroundSize, backgroundPosition: c.backgroundPosition, backgroundRepeat: c.backgroundRepeat }; });
    secs.forEach((s, i) => {
      if (i === 0 || s.matches(EXCLUDE)) return;
      const cs = snap[i];
      const hasImg = cs.backgroundImage !== "none";
      const own = solid(cs) || (hasImg ? null : pageBg);
      const pcs = snap[i - 1];
      const prevFlat = pcs.backgroundImage === "none" ? solid(pcs) : null;
      const from = prevFlat || own || pageBg;
      // the section's real background moves to a layer that can open and recolour
      const bg = document.createElement("span");
      bg.className = "r13-bg"; bg.setAttribute("aria-hidden", "true");
      bg.style.backgroundColor = solid(cs) ? cs.backgroundColor : `rgb(${pageBg.slice(0, 3).join(",")})`;
      if (hasImg) { bg.style.backgroundImage = cs.backgroundImage; bg.style.backgroundSize = cs.backgroundSize; bg.style.backgroundPosition = cs.backgroundPosition; bg.style.backgroundRepeat = cs.backgroundRepeat; }
      s.insertBefore(bg, s.firstChild);
      s.classList.add("r13-sec");
      s.style.setProperty("background", prevFlat ? `rgb(${prevFlat.slice(0, 3).join(",")})` : "transparent", "important");
      items.push({ s, bg, own: own && !hasImg ? own : null, from });
    });
    if (!items.length) return;
    const ease = (t) => 1 - Math.pow(1 - t, 3);
    let tick = false;
    const update = () => {
      tick = false;
      const vh = innerHeight;
      items.forEach((it) => {
        const top = it.s.getBoundingClientRect().top;
        const p = Math.max(0, Math.min(1, (vh - top) / (vh * 0.7)));
        const k = ease(p);
        it.s.style.setProperty("--sp", k.toFixed(3));
        if (it.own) it.bg.style.backgroundColor = `rgb(${it.from.map((v, j) => Math.round(v + (it.own[j] - v) * k)).slice(0, 3).join(",")})`;
      });
    };
    const req = () => { if (!tick) { tick = true; requestAnimationFrame(update); } };
    addEventListener("scroll", req, { passive: true });
    addEventListener("resize", req);
    update();
  }

  /* ---------- 3b. Section-level motion (Revision 14) ----------
     Transform-only and scroll-linked: whole content blocks rise or travel in
     from the side, photographs open from an inset frame. Backgrounds and layout
     never change, nothing is hidden, and a half-finished transition is always
     readable. Each page chooses which sections move and how. */
  const MOTION = {
    index: [["#properties", "rise"], [".fo", "open", ".fo__photo"], [".svc-home", "slide-l"], [".r12-results", "rise"], [".people-band", "slide-r"], [".aud", "open", ".aud-card__photo"]],
    about: [[".about-story", "slide-l"], [".who", "rise"], [".how", "slide-r"], [".closing", "rise"]],
    services: [["main > section:nth-of-type(2)", "open", ".svc-photo"]],
    service: [[".sv12-over", "rise"], [".sv12-feature", "slide-l"], [".sv12-aud", "rise"], [".sv12-del", "slide-r"], [".sv12-proof", "rise"]],
    "property-managers": [[".pm-intro", "rise"], [".pm-sup", "slide-l"], [".sv12-proof", "rise"]],
    insights: [["main > section:nth-of-type(2)", "open", ".ins-c__media"], [".res-sec", "rise"]],
    team: [[".team-ed", "rise"]],
    contact: [[".r12-brokers", "rise"], [".contact", "slide-r"]],
    "case-studies": [[".cs-frame", "rise"], [".cs-lib", "slide-l"]],
    "leasing-analysis": [[".la-inc-sec", "rise"], [".la-steps-r12", "slide-r"]]
  };
  function sectionMotion2() {
    if (reduce) return;
    const items = [];
    (MOTION[page] || []).forEach(([sel, kind, media]) => {
      const sec = $(sel);
      if (!sec) return;
      sec.classList.add("r14-" + kind);
      if (kind.startsWith("slide")) sec.style.overflowX = "clip";
      if (media) $$(media, sec).forEach((m) => m.classList.add("r14-open__media"));
      items.push(sec);
    });
    if (!items.length) return;
    const ease = (t) => 1 - Math.pow(1 - t, 3);
    let tick = false;
    const update = () => {
      tick = false;
      const vh = innerHeight;
      items.forEach((sec) => {
        const top = sec.getBoundingClientRect().top;
        sec.style.setProperty("--m", ease(Math.max(0, Math.min(1, (vh - top) / (vh * 0.55)))).toFixed(3));
      });
    };
    addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener("resize", update);
    update();
  }

  /* ---------- 4a. Next Step circles ---------- */
  function nextCircle(href, label, extra = "") {
    const a = document.createElement("a");
    a.className = "r12-next r13-next " + extra;
    a.href = href;
    a.innerHTML = `<span>${label}</span><span class="r12-next__c">${DOWN}</span>`;
    return a;
  }
  const ensureId = (el, id) => { if (!el) return null; if (!el.id) el.id = id; return "#" + el.id; };
  function nexts() {
    const add = (container, targetSel, label, mode, id) => {
      const c = typeof container === "string" ? $(container) : container, t = $(targetSel);
      if (!c || !t) return;
      const href = ensureId(t, id);
      if (mode === "hero") { const n = nextCircle(href, label, "r13-next--hero"); c.appendChild(n); return; }
      const w = document.createElement("div"); w.className = "r12-next-wrap r13-next-wrap"; w.appendChild(nextCircle(href, label));
      const wraps = c.querySelectorAll(":scope > .wrap"); (wraps.length ? wraps[wraps.length - 1] : (c.querySelector(".wrap") || c)).appendChild(w);
    };
    if (page === "index") add("#about", "#services", "Explore Our Services", "inline");
    if (page === "about") add(".about-story", ".who", "Who We Work With", "inline", "who");
    if (page === "services") add("main > .page-hero", "main > section:nth-of-type(2)", "Explore Our Services", "hero", "svc-start");
    if (page === "team") add("main > .page-hero", ".team-ed", "Meet the Team", "hero", "team-list");
    if (page === "property-managers") add(".pm-intro", "#support", "Learn More", "inline");
    if (page === "service") add(".sv12-over", ".sv12-approach", "Learn More", "inline", "approach");
    if (page === "insights") {
      const link = $('.ins-c__text a.link-arrow[href="#resources"]');
      if (link) link.remove();
      add(".ins-c", "#resources", "Browse Downloads & Resources", "inline");
      const sec = $(".ins-c") && $(".ins-c").closest("section");
      if (sec && !sec.querySelector(".r13-next")) add(sec, "#resources", "Browse Downloads & Resources", "inline");
    }
  }

  /* ---------- 4b. Ghost typography: the footer wordmark's language, used sparingly ---------- */
  function ghosts() {
    const G2 = {};
    const g = G2[page];
    if (!g) return;
    const host = $(g[0]);
    if (!host || host.querySelector(".r13-ghost")) return;
    const s = document.createElement("span");
    s.className = "r13-ghost r13-ghost--" + page;
    s.setAttribute("aria-hidden", "true");
    s.textContent = g[1];
    host.appendChild(s);
  }

  /* ---------- 4c. Horizontal slide-ins for selected compositions ---------- */
  function slides() {
    const sets = [[".sv12-feature--rows .sv12-f__i", "alt"], [".svc-index .svc-row", "right"], [".pm-sup__i", "alt"], [".about-svc > a", "right"], [".markets__list > li", "left"], [".cs-frame__steps li", "alt"]];
    sets.forEach(([sel, mode]) => $$(sel).forEach((el, i) => el.setAttribute("data-r12-auto", "")));
    if (G.r12Reveal) G.r12Reveal(document);
    sets.forEach(([sel, mode]) => $$(sel).forEach((el, i) => { if (el.hasAttribute("data-r12")) el.setAttribute("data-r12", mode === "alt" ? (i % 2 ? "right" : "left") : mode); }));
  }

  /* ---------- 5. Back to Top ---------- */
  function backToTop() {
    const b = document.createElement("button");
    b.type = "button"; b.className = "r13-top"; b.setAttribute("aria-label", "Back to top");
    b.innerHTML = `<span class="r13-top__c">${UP}</span>`;
    document.body.appendChild(b);
    b.addEventListener("click", () => { scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); const h = $(".site-header a, main a, main button"); setTimeout(() => h && h.focus({ preventScroll: true }), reduce ? 0 : 700); });
    let tick = false;
    const upd = () => { tick = false; b.classList.toggle("is-on", scrollY > innerHeight * 0.8); const dark = document.elementsFromPoint(innerWidth - 40, innerHeight - 110).some((e) => e.closest && e.closest(".on-dark, .site-footer, .r12-results, .fo")); b.classList.toggle("on-dark-bg", dark); };
    addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
    upd();
  }

  /* ---------- 6. Branded dropdowns ---------- */
  let ddSeq = 0;
  function dropdowns(scope) {
    $$("select:not([multiple]):not([data-native])", scope || document).forEach((sel) => {
      if (sel.dataset.r13dd) return;
      sel.dataset.r13dd = "1";
      const id = "r13dd" + (++ddSeq);
      const wrap = document.createElement("span");
      wrap.className = "r13-dd";
      sel.parentNode.insertBefore(wrap, sel);
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "r13-dd__btn"; btn.id = id + "b";
      btn.setAttribute("aria-haspopup", "listbox"); btn.setAttribute("aria-expanded", "false");
      const list = document.createElement("ul");
      list.className = "r13-dd__list"; list.id = id + "l"; list.setAttribute("role", "listbox"); list.tabIndex = -1; list.hidden = true;
      btn.setAttribute("aria-controls", list.id);
      wrap.appendChild(btn); wrap.appendChild(list); wrap.appendChild(sel);
      sel.tabIndex = -1; sel.setAttribute("aria-hidden", "true"); sel.classList.add("r13-dd__native");
      // labels point at the visible control
      if (sel.id) $$(`label[for="${sel.id}"]`).forEach((l) => { l.setAttribute("for", btn.id); btn.setAttribute("aria-labelledby", (l.id || (l.id = id + "lab")) + " " + btn.id); });
      else if (sel.getAttribute("aria-label")) btn.setAttribute("aria-label", sel.getAttribute("aria-label"));
      else { const l = sel.closest("label"); const t = l && l.querySelector(".sr-only"); if (t) btn.setAttribute("aria-label", t.textContent.trim()); }
      if (sel.required) btn.setAttribute("aria-required", "true");
      let active = 0;
      const opts = () => Array.from(sel.options);
      const render = () => {
        list.innerHTML = opts().map((o, i) => `<li role="option" id="${id}o${i}" data-i="${i}" aria-selected="${o.selected}">${o.textContent}</li>`).join("");
      };
      const sync = () => { const o = sel.options[sel.selectedIndex]; btn.innerHTML = `<span class="r13-dd__v">${o ? o.textContent : ""}</span><svg class="r13-dd__ch" width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M1 1.5l5 5 5-5"/></svg>`; };
      const mark = () => { $$("li", list).forEach((li, i) => li.classList.toggle("is-active", i === active)); const li = list.children[active]; if (li) { btn.setAttribute("aria-activedescendant", li.id); li.scrollIntoView({ block: "nearest" }); } };
      const open = () => { if (!list.hidden) return; render(); active = Math.max(0, sel.selectedIndex); list.hidden = false; wrap.classList.add("is-open"); btn.setAttribute("aria-expanded", "true"); mark(); };
      const close = (focus) => { list.hidden = true; wrap.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); btn.removeAttribute("aria-activedescendant"); if (focus) btn.focus(); };
      const choose = (i) => { if (sel.selectedIndex !== i) { sel.selectedIndex = i; sel.dispatchEvent(new Event("input", { bubbles: true })); sel.dispatchEvent(new Event("change", { bubbles: true })); } sync(); close(true); };
      btn.addEventListener("click", () => (list.hidden ? open() : close()));
      list.addEventListener("mousedown", (e) => e.preventDefault());
      list.addEventListener("click", (e) => { const li = e.target.closest("li"); if (li) choose(+li.dataset.i); });
      list.addEventListener("mousemove", (e) => { const li = e.target.closest("li"); if (li && +li.dataset.i !== active) { active = +li.dataset.i; mark(); } });
      let typed = "", typedT;
      btn.addEventListener("keydown", (e) => {
        const n = sel.options.length;
        if (["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) {
          e.preventDefault();
          if (list.hidden) { open(); return; }
          active = e.key === "ArrowDown" ? Math.min(n - 1, active + 1) : e.key === "ArrowUp" ? Math.max(0, active - 1) : e.key === "Home" ? 0 : n - 1; mark();
        } else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (list.hidden) open(); else choose(active); }
        else if (e.key === "Escape" && !list.hidden) { e.preventDefault(); e.stopPropagation(); close(true); }
        else if (e.key === "Tab" && !list.hidden) { close(); }
        else if (e.key.length === 1 && /\S/.test(e.key)) {
          typed += e.key.toLowerCase(); clearTimeout(typedT); typedT = setTimeout(() => (typed = ""), 600);
          const i = opts().findIndex((o) => o.textContent.toLowerCase().startsWith(typed));
          if (i >= 0) { if (list.hidden) { sel.selectedIndex = i; sel.dispatchEvent(new Event("change", { bubbles: true })); sync(); } else { active = i; mark(); } }
        }
      });
      btn.addEventListener("blur", () => setTimeout(() => { if (!wrap.contains(document.activeElement)) close(); }, 120));
      document.addEventListener("pointerdown", (e) => { if (!wrap.contains(e.target)) close(); });
      sel.addEventListener("change", sync);
      // reflect values set by page scripts (search filters restored from the URL, form resets)
      const form = sel.form; if (form) form.addEventListener("reset", () => setTimeout(sync, 0));
      setInterval(() => { if (list.hidden && btn.querySelector(".r13-dd__v") && btn.querySelector(".r13-dd__v").textContent !== (sel.options[sel.selectedIndex] || {}).textContent) sync(); }, 700);
      sync();
    });
  }
  G.r13Dropdowns = dropdowns;

  /* ---------- 7. Services overview requests ---------- */
  function overviewRequests() {
    const d = document.createElement("div");
    d.className = "r13-dialog"; d.hidden = true;
    d.innerHTML = `<div class="r13-dialog__scrim" data-x></div><div class="r13-dialog__card" role="dialog" aria-modal="true" aria-labelledby="r13dT">
      <button class="r13-dialog__x" type="button" aria-label="Close" data-x><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 5l14 14M19 5L5 19"/></svg></button>
      <div class="eyebrow"><span class="signal" aria-hidden="true"></span>Services Overview</div>
      <h2 class="r13-dialog__t" id="r13dT">Request the <span id="r13dName">Services</span> Overview</h2>
      <p class="r13-dialog__p">A Guggenheim broker will send the overview and answer any questions about the service.</p>
      <form class="form form--framed" data-demo-form novalidate>
        <div class="row2"><div class="fld"><label for="ov1">Name *</label><input id="ov1" autocomplete="name" required></div><div class="fld"><label for="ov2">Company</label><input id="ov2" autocomplete="organization"></div></div>
        <div class="fld"><label for="ov3">Email *</label><input id="ov3" type="email" autocomplete="email" required></div>
        <input type="hidden" name="overview" id="ov4">
        <div class="form-actions"><button class="btn btn--lg" type="submit">Request the Overview ${ARROW}</button></div>
        <div class="form-success"><strong>Thank you</strong><p class="muted">Online submissions are not active in this preview, so nothing was sent. Please call 216.765.8000 or email brokerage@guggenheiminc.com.</p></div>
      </form></div>`;
    document.body.appendChild(d);
    if (G.wireForms) G.wireForms(d);
    dropdowns(d);
    let last = null;
    const close = () => { d.classList.remove("is-open"); setTimeout(() => (d.hidden = true), 300); document.documentElement.classList.remove("r13-lock"); if (last) last.focus(); };
    $$("[data-x]", d).forEach((x) => x.addEventListener("click", close));
    d.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
    document.addEventListener("click", (e) => {
      const a = e.target.closest && e.target.closest('a[href^="mailto:"]');
      if (!a || !/overview/i.test(decodeURIComponent(a.getAttribute("href")))) return;
      e.preventDefault();
      last = a;
      const subj = decodeURIComponent((a.getAttribute("href").split("subject=")[1] || "")).replace(/\s*services overview$/i, "").replace(/\s*overview$/i, "");
      $("#r13dName", d).textContent = subj ? subj.replace(/^\w/, (c) => c.toUpperCase()) : "Services";
      $("#ov4", d).value = subj;
      const f = d.querySelector("form"); f.classList.remove("is-sent"); f.reset();
      d.hidden = false; requestAnimationFrame(() => d.classList.add("is-open"));
      document.documentElement.classList.add("r13-lock");
      setTimeout(() => $("#ov1", d).focus(), 120);
    });
  }

  /* ---------- 8. Compact closing callouts where a page ends without one ---------- */
  function callouts() {
    const main = $("main");
    if (!main || main.querySelector(".r13-callout")) return;
    const C = {
      team: null,
      services: null && ["Discuss Your Objectives", "Leasing, acquisition, disposition or a portfolio: one conversation sets the right plan in motion.", "Talk to a Broker", "contact"],
      contact: ["Find Your Next Location", "Search available retail, office, industrial and investment properties across Northeast Ohio.", "Explore Properties", "properties.html"],
      broker: ["Start a Conversation", "Every assignment begins with a conversation about your property, your market and your goals.", "Talk to a Broker", "contact"],
      insights: null, index: null, about: null, "case-studies": null, "leasing-analysis": null, "property-managers": null, properties: null, property: null, legal: null
    };
    let c = C[page];
    if (page === "service") {
      const S = { landlord: ["Unlock Your Property's Potential", "Request a leasing strategy for your available space.", "Request a Leasing Strategy", "#svForm"], tenant: ["Find Your Next Location", "Share your requirements and we'll start the search.", "Submit Your Space Requirements", "#svForm"], buyer: ["Discuss Your Investment Strategy", "Tell us what you are looking for and we'll bring opportunities that fit.", "Share Your Requirements", "#svForm"], seller: ["Prepare Your Asset for Market", "Request a perspective on value, timing and the right buyers.", "Request a Property Evaluation", "#svForm"] };
      c = S[svc] || S.landlord;
    }
    if (!c) return;
    const sec = document.createElement("section");
    sec.className = "r13-callout on-dark";
    sec.setAttribute("aria-label", c[0]);
    const primary = c[3] === "contact" ? `<button type="button" class="btn btn--lg btn--light" data-open="contact">${c[2]} ${ARROW}</button>` : `<a class="btn btn--lg btn--light" href="${c[3]}">${c[2]} ${ARROW}</a>`;
    sec.innerHTML = `<div class="r13-callout__in"><span class="r13-callout__mark" aria-hidden="true"></span><div class="r13-callout__text"><h2 class="r13-callout__t">${c[0]}</h2><p>${c[1]}</p></div><div class="r13-callout__act">${primary}<a class="btn btn--lg btn--outline" href="tel:+12167658000">Call 216 765 8000</a></div></div>`;
    main.appendChild(sec);
    if (G.wireOpeners) G.wireOpeners(sec);
  }

  /* ---------- Pre-paint guard for the introduction ---------- */
  // index.html adds r13-pre in its <head> on a first visit, so the homepage does
  // not flash before the introduction. CSS releases it after 2.5 s regardless.
  intro();

  ready(() => {
    callouts();
    footerWord();
    nexts();
    ghosts();
    dropdowns(document);
    overviewRequests();
    backToTop();
    slides();
    sectionMotion2();
    // measure backgrounds once styles and late content have settled
    // dropdowns rendered later (modals, filter panels)
    setTimeout(() => dropdowns(document), 800);
  });
})();
