/* ==========================================================================
   Revision 10: shared interaction layer
   - Custom G cursor (desktop, fine pointer only)
   - Photo movement on scroll (parallax) for editorial imagery
   - Reusable process component (.how__steps): a dot travels steps 1 to 3
   - Broker Connections network (#tc): points and fine lines follow the cursor
   Every effect respects prefers-reduced-motion and leaves keyboard, touch,
   text selection and form fields untouched.
   ========================================================================== */
(function () {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const ready = (fn) => (document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", fn) : fn());

  /* ---------- 1. Custom cursor: small circle carrying the original G ---------- */
  function cursor() {
    if (!fine) return;
    const c = document.createElement("div");
    c.className = "gcur"; c.setAttribute("aria-hidden", "true");
    c.innerHTML = '<span class="gcur__disc"><img src="assets/brand/hires-mark-positive.png" alt=""></span>';
    document.body.appendChild(c);
    document.documentElement.classList.add("has-gcur");
    const TEXT = 'input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="range"]), textarea, select, [contenteditable="true"], iframe';
    const LINK = 'a, button, [role="button"], [role="tab"], label, summary, [data-lightbox], [data-open], .leaflet-marker-icon, .leaflet-interactive, .geo__mkt, .geo__pt, input[type="checkbox"], input[type="radio"], input[type="submit"]';
    let x = -100, y = -100, tx = -100, ty = -100, raf = 0;
    const loop = () => {
      const k = reduce ? 1 : 0.38;
      x += (tx - x) * k; y += (ty - y) * k;
      c.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(loop) : 0;
    };
    addEventListener("pointermove", (e) => {
      if (e.pointerType && e.pointerType !== "mouse") { c.classList.remove("is-on"); return; }
      tx = e.clientX; ty = e.clientY;
      if (!c.classList.contains("is-on")) { x = tx; y = ty; c.classList.add("is-on"); }
      const t = e.target instanceof Element ? e.target : null;
      const txt = !!(t && t.closest(TEXT));
      c.classList.toggle("is-text", txt);
      c.classList.toggle("is-link", !txt && !!(t && t.closest(LINK)));
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
    document.addEventListener("mouseleave", () => c.classList.remove("is-on"));
    document.addEventListener("mouseenter", () => c.classList.add("is-on"));
    addEventListener("pointerdown", () => c.classList.add("is-down"), { passive: true });
    addEventListener("pointerup", () => c.classList.remove("is-down"), { passive: true });
    addEventListener("blur", () => c.classList.remove("is-on"));
  }

  /* ---------- 2. Photo movement on scroll ---------- */
  const PAR = ".ab__img, .aud-card__photo, .svc-photo, .fo__photo, .r10-par";
  function parallax() {
    if (reduce) return;
    let els = [], ticking = false;
    const collect = () => { els = Array.from(document.querySelectorAll(PAR)); els.forEach((el) => el.classList.add("is-par")); };
    const update = () => {
      ticking = false;
      const vh = innerHeight;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) continue;
        const p = (r.top + r.height / 2 - vh / 2) / vh;          // -1 .. 1 across the viewport
        const amp = Math.min(48, r.height * 0.09);
        el.style.setProperty("--py", (p * -amp).toFixed(1) + "px");
      }
    };
    const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    collect(); update();
    addEventListener("scroll", req, { passive: true });
    addEventListener("resize", () => { collect(); req(); });
    // Pages render some imagery after load (cards, services): pick it up
    new MutationObserver(() => { collect(); req(); }).observe(document.body, { childList: true, subtree: true });
  }

  /* ---------- 3. Process component: travelling dot, steps illuminate ---------- */
  function process() {
    // Revision 11: the line starts at the first point, reaches the second and the last,
    // then fades. Points light as the travelling dot reaches them.
    const DUR = 2600;
    document.querySelectorAll("ol.how__steps, ol.pillars, ol.proc-steps").forEach((ol) => {
      if (ol.closest(".proc")) return;
      const wrap = document.createElement("div");
      wrap.className = "proc";
      ol.parentNode.insertBefore(wrap, ol); wrap.appendChild(ol);
      const track = document.createElement("div");
      track.className = "proc__track"; track.setAttribute("aria-hidden", "true");
      track.innerHTML = '<span class="proc__fill"></span><span class="proc__dot"></span>';
      wrap.insertBefore(track, ol);
      const steps = Array.from(ol.children);
      steps.forEach((li, i) => { li.classList.add("proc__step"); li.style.setProperty("--i", i); if (!li.querySelector("a,button")) li.setAttribute("tabindex", "0"); });
      const measure = () => {
        const vertical = getComputedStyle(track).width === "1px";
        const pos = steps.map((li) => vertical ? li.offsetTop : li.offsetLeft);
        wrap.style.setProperty("--end", Math.max(0, pos[pos.length - 1]) + "px");
        wrap.dataset.pos = pos.join(",");
        return pos;
      };
      measure();
      addEventListener("resize", measure);
      const run = () => {
        if (wrap.classList.contains("is-run")) return;
        const pos = measure(), end = pos[pos.length - 1] || 1;
        wrap.classList.add("is-run");
        steps.forEach((li, i) => setTimeout(() => li.classList.add("is-lit"), reduce ? 0 : 200 + DUR * (pos[i] / end)));
      };
      if (reduce || !("IntersectionObserver" in window)) { run(); return; }
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { run(); io.disconnect(); } }), { threshold: 0.4 });
      io.observe(wrap);
    });
  }

  /* ---------- 4. Broker Connections: four practice points joined to the emblem ----------
     Revision 11: a minimal architectural diagram, not a dot field. Each point is a
     practice area; fine lines run to the original Guggenheim emblem (.net-hub).
     The lines bend slightly toward the cursor and the nearest point brightens. */
  function network() {
    const sec = document.querySelector("[data-net]");
    if (!sec) return;
    const hub = sec.querySelector(".net-hub");
    const LABELS = ["Leasing", "Tenant Representation", "Investment Sales", "Property Management"];
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "net2"); svg.setAttribute("aria-hidden", "true");
    sec.insertBefore(svg, sec.firstChild);
    let pts = [], mx = null, my = null, raf = 0;
    function layout() {
      const r = sec.getBoundingClientRect();
      svg.setAttribute("viewBox", `0 0 ${r.width} ${r.height}`);
      const h = hub ? hub.getBoundingClientRect() : null;
      const hx = h ? h.left - r.left + h.width / 2 : r.width * .62, hy = h ? h.top - r.top + h.height / 2 : r.height / 2;
      const wide = r.width >= 1000;
      // positions relative to the hub, kept clear of the headline column and the buttons
      const off = wide ? [[-255, -80], [-185, 74], [-105, -112], [-30, 108]] : [[-140, -64], [-70, 70], [60, -70], [130, 64]];
      pts = off.map(([dx, dy], i) => ({ x: Math.max(16, Math.min(r.width - 16, hx + dx)), y: Math.max(14, Math.min(r.height - 14, hy + dy)), label: LABELS[i], lit: 0 }));
      svg.innerHTML = pts.map((p, i) => `<path class="net2__l" data-i="${i}"/><circle class="net2__p" data-i="${i}" r="3.2" cx="${p.x}" cy="${p.y}"/><circle class="net2__r" data-i="${i}" r="9" cx="${p.x}" cy="${p.y}"/>${wide ? `<text class="net2__t" x="${p.x}" y="${p.y + (p.y < hy ? -14 : 22)}" text-anchor="middle">${p.label}</text>` : ""}`).join("");
      svg._hub = [hx, hy];
      draw();
    }
    function draw() {
      raf = 0;
      const [hx, hy] = svg._hub || [0, 0];
      pts.forEach((p, i) => {
        let cx = (p.x + hx) / 2, cy = (p.y + hy) / 2, near = 0;
        if (mx !== null && !reduce) {
          const d = Math.hypot(mx - cx, my - cy); near = Math.max(0, 1 - d / 260);
          cx += (mx - cx) * near * .22; cy += (my - cy) * near * .22;
        }
        const path = svg.querySelector(`.net2__l[data-i="${i}"]`);
        path.setAttribute("d", `M${p.x},${p.y} Q${cx.toFixed(1)},${cy.toFixed(1)} ${hx},${hy}`);
        const on = mx !== null && Math.hypot(mx - p.x, my - p.y) < 120;
        path.classList.toggle("is-on", near > .35 || on);
        svg.querySelector(`.net2__p[data-i="${i}"]`).classList.toggle("is-on", on);
        svg.querySelector(`.net2__r[data-i="${i}"]`).classList.toggle("is-on", on);
      });
    }
    const req = () => { if (!raf) raf = requestAnimationFrame(draw); };
    sec.addEventListener("pointermove", (e) => { const r = sec.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; req(); });
    sec.addEventListener("pointerleave", () => { mx = my = null; req(); });
    // keyboard and touch: focusing the section's actions lights the whole diagram
    sec.addEventListener("focusin", () => sec.classList.add("net-focus"));
    sec.addEventListener("focusout", () => sec.classList.remove("net-focus"));
    layout();
    addEventListener("resize", () => { clearTimeout(layout._t); layout._t = setTimeout(layout, 120); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  }

  /* ---------- 5. Market Insights sign-up: labelled field, inline validation ---------- */
  // Email delivery is not connected in the prototype, so the confirmation never claims a subscription was stored.
  function subscribe() {
    document.querySelectorAll("form[data-sub]").forEach((f) => {
      const input = f.querySelector('input[type="email"]'), msg = f.querySelector(".sub2__msg");
      const base = msg ? msg.textContent : "";
      const ok = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
      input.addEventListener("input", () => { if (f.classList.contains("is-error") && ok(input.value.trim())) { f.classList.remove("is-error"); input.removeAttribute("aria-invalid"); msg.textContent = base; } });
      f.addEventListener("submit", (e) => {
        e.preventDefault();
        const v = input.value.trim();
        if (!ok(v)) {
          f.classList.add("is-error"); input.setAttribute("aria-invalid", "true");
          msg.textContent = v ? "Enter a valid email address, for example name@company.com." : "Enter your email address.";
          input.focus(); return;
        }
        f.classList.remove("is-error"); f.classList.add("is-done"); input.removeAttribute("aria-invalid");
        msg.textContent = "Thank you for your interest. Market Insights sign-ups open when the new website launches; we have not stored your address.";
      });
    });
  }

  ready(() => { cursor(); parallax(); process(); network(); subscribe(); });
})();
