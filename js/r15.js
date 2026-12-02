/* ==========================================================================
   Guggenheim CRE | Revision 15: targeted behaviour on top of Revision 14
   ========================================================================== */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const page = (location.pathname.split("/").pop() || "index.html").replace(".html", "") || "index";
  const later = (fn) => (document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => setTimeout(fn, 0)) : setTimeout(fn, 0));

  /* Services: the Explore Our Services control sits under the service links */
  function servicesNext() {
    if (page !== "services") return;
    const tries = { n: 0 };
    (function go() {
      const n = $(".page-hero--split .r13-next--hero"), links = $(".page-hero--split .aud-links");
      if (!n || !links) { if (tries.n++ < 40) return setTimeout(go, 50); return; }
      n.classList.add("r15-next-inline");
      links.insertAdjacentElement("afterend", n);
    })();
  }

  /* Service pages: the closing banner runs edge to edge into the footer */
  function fullBanners() {
    if (page !== "service") return;
    const c = $("main > .r13-callout");
    if (c) c.classList.add("r15-full");
  }


  /* Work With Us: the lead-generation menu, styled after the Color + Type panel */
  const ARROW = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
  const CLOSE = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const WWU = [
    ["List Your Property", "Market your available commercial space.", "#", "list-property"],
    ["Request a Leasing Strategy", "Develop a plan to attract qualified tenants.", "service.html?s=landlord#svForm"],
    ["Complimentary Property Leasing Analysis", "Understand your property's market potential.", "leasing-analysis.html"],
    ["Submit Your Space Requirements", "Find the right location for your business.", "service.html?s=tenant#svForm"],
    ["Share Your Investment Criteria", "Identify acquisition opportunities.", "service.html?s=buyer#svForm"],
    ["Request a Property Evaluation", "Explore your asset's sale potential.", "service.html?s=seller#svForm"],
    ["Request a Leasing Proposal", "Leasing support for property managers.", "property-managers.html#pmForm"]
  ];
  let wwuSet = null;
  function closePP() { const pp = $("#pp"); if (pp && pp.classList.contains("is-open")) { const c = $(".pp__close", pp); if (c) c.click(); } }
  function workWithUs() {
    if ($("#wwu")) return;
    const el = document.createElement("div");
    el.className = "wwu"; el.id = "wwu";
    el.innerHTML = `<div class="wwu__panel" id="wwuPanel" role="dialog" aria-modal="false" aria-labelledby="wwuTitle" hidden>
        <div class="wwu__head"><h2 class="wwu__title" id="wwuTitle">Work With Us</h2><button type="button" class="wwu__close" aria-label="Close Work With Us">${CLOSE}</button></div>
        <p class="wwu__intro">How can we help with your commercial real estate needs?</p>
        <ul class="wwu__list">${WWU.map(([t, d, h, open]) => `<li><a href="${h}"${open ? ` data-open="${open}"` : ""}><span class="wwu__t">${t}</span><span class="wwu__d">${d}</span><span class="wwu__go">${ARROW}</span></a></li>`).join("")}</ul>
      </div>
      <button type="button" class="wwu__toggle" aria-expanded="false" aria-controls="wwuPanel"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg><span>Work With Us</span></button>`;
    document.body.appendChild(el);
    const panel = $(".wwu__panel", el), tog = $(".wwu__toggle", el);
    const set = (o) => {
      el.classList.toggle("is-open", o); panel.hidden = !o; tog.setAttribute("aria-expanded", String(o));
      if (o) closePP();
    };
    wwuSet = set;
    tog.addEventListener("click", () => set(!el.classList.contains("is-open")));
    $(".wwu__close", el).addEventListener("click", () => { set(false); tog.focus(); });
    document.addEventListener("pointerdown", (e) => { if (el.classList.contains("is-open") && !el.contains(e.target)) set(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && el.classList.contains("is-open")) { set(false); tog.focus(); } });
    $$(".wwu__list a", el).forEach((a) => a.addEventListener("click", () => setTimeout(() => set(false), 0)));
    if (window.GCRE && GCRE.wireOpeners) GCRE.wireOpeners(el);
    // sit beside the Color + Type control without overlapping it
    const place = () => {
      const t = $(".pp__toggle");
      const r = t ? t.getBoundingClientRect() : null;
      el.style.left = r && r.width ? Math.round(r.right + 10) + "px" : "16px";
    };
    place(); addEventListener("resize", place); setTimeout(place, 600);
  }

  /* Color + Type: Escape closes it, and opening it closes Work With Us */
  function ppKeys() {
    const pp = $("#pp"); if (!pp) return;
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && pp.classList.contains("is-open")) { const c = $(".pp__close", pp); if (c) c.click(); const t = $(".pp__toggle", pp); if (t) t.focus(); } });
    const t = $(".pp__toggle", pp); if (t) t.addEventListener("click", () => { if (wwuSet) wwuSet(false); });
  }


  /* Optional homepage hero (for review only): a barely-there architectural photograph
     beneath the approved navy gradient. The approved hero stays the default; the option
     is switched on from the Color + Type panel or with ?hero=photo. */
  const HERO_KEY = "gcre-hero";
  function heroPref() { try { return sessionStorage.getItem(HERO_KEY) === "photo"; } catch (e) { return false; } }
  function applyHero(on) { document.documentElement.classList.toggle("r15-hero-photo", !!on); }
  function heroOption() {
    const q = new URLSearchParams(location.search).get("hero");
    if (q === "photo" || q === "default") { try { sessionStorage.setItem(HERO_KEY, q); } catch (e) {} }
    applyHero(heroPref());
    const pane = $('#pp .pp__pane[data-pane="color"]');
    if (!pane || $("#heroSwitch")) return;
    const row = document.createElement("div");
    row.className = "pp__row r15-hero-row";
    row.innerHTML = '<span>Homepage hero: subdued photograph<small>Option for review. The approved hero remains the default.</small></span><button class="switch" role="switch" id="heroSwitch" aria-checked="false" aria-label="Homepage hero with a subdued photograph"></button>';
    pane.appendChild(row);
    const sw = $("#heroSwitch");
    sw.setAttribute("aria-checked", String(heroPref()));
    sw.addEventListener("click", () => {
      const on = sw.getAttribute("aria-checked") !== "true";
      sw.setAttribute("aria-checked", String(on));
      try { sessionStorage.setItem(HERO_KEY, on ? "photo" : "default"); } catch (e) {}
      applyHero(on);
    });
  }


  /* Footer wordmark: the supplied vector outlines (Helvetica Neue lettering converted to outlines,
     "Asset 11 GGG Light outline H ORT Blue Full Vertical.svg"), so no font file is needed. The lettering
     takes exactly the footprint of the approved text wordmark: same width (so the existing fitting is
     unchanged), same baseline, same 1px outline in the palette's outline colour and the same fade. */
  const FW_PATHS = ["M132.12,204.73q-17.49,6.9-35.25,6.91-22.56,0-40.32-8.32t-30.17-22.42-18.89-32.43T1,110.41q0-22,6.06-41.88,6.06-19.88,18.05-34.82,11.98-14.94,29.89-23.83Q72.9,1,96.87,1q16.35,0,30.88,3.81,14.52,3.8,25.94,11.98,11.42,8.18,19.18,20.73,7.75,12.55,10.57,30.31h-26.79q-1.97-11.56-7.33-19.88-5.36-8.31-13.25-13.68-7.9-5.35-17.91-8.03-10.01-2.68-21.29-2.68-18.33,0-31.44,7.33-13.11,7.34-21.43,19.32-8.32,11.98-12.26,27.35-3.96,15.37-3.95,31.44,0,15.79,4.51,30.31,4.51,14.53,13.25,25.66,8.74,11.14,21.57,17.77,12.83,6.62,29.75,6.62,15.79,0,27.92-5.07,12.12-5.08,20.44-13.96,8.32-8.88,12.55-20.87,4.23-11.98,3.67-25.8h-64.3v-22.56h88.26v106.03h-16.92l-7.04-25.1Q149.6,197.83,132.12,204.73Z", "M322.45,207.13v-23.13h-.56q-7.62,13.54-19.46,19.88t-27.91,6.35q-14.39,0-23.97-3.81-9.59-3.81-15.51-10.86-5.92-7.04-8.32-16.77-2.4-9.73-2.4-21.57V61.34h23.97v98.7q0,13.53,7.9,21.43,7.89,7.89,21.71,7.89,11,0,19.03-3.38,8.04-3.39,13.4-9.59,5.35-6.2,8.03-14.52,2.68-8.31,2.68-18.19V61.34h23.97v145.79H322.45Z", "M493.89,248.29q-16.35,17.77-51.32,17.77-10.15,0-20.72-2.26t-19.18-7.33-14.24-13.25-6.2-20.02h23.97q.28,6.48,4.09,11,3.8,4.5,9.3,7.33,5.5,2.81,11.99,4.09,6.48,1.26,12.4,1.26,11.85,0,20.02-4.08,8.18-4.09,13.54-11.28,5.35-7.19,7.75-17.34,2.39-10.16,2.4-22.28v-9.59h-.56q-6.21,13.54-18.76,19.88-12.55,6.35-26.64,6.35-16.36,0-28.48-5.93-12.13-5.92-20.31-15.93-8.18-10-12.26-23.4-4.09-13.39-4.09-28.34,0-12.97,3.38-26.65,3.39-13.67,11.28-24.81,7.89-11.14,20.87-18.33,12.97-7.19,31.86-7.19,13.81,0,25.38,6.06,11.56,6.07,18.05,18.19h.28v-20.87h22.56v133.38Q510.25,230.53,493.89,248.29ZM463.3,182.74q8.31-4.94,13.39-12.98,5.08-8.03,7.47-18.18,2.4-10.16,2.4-20.31,0-9.58-2.25-18.89-2.27-9.3-7.2-16.78-4.93-7.46-12.82-11.98-7.9-4.51-19.18-4.51-11.56,0-19.74,4.37-8.18,4.37-13.39,11.7-5.22,7.34-7.62,16.92-2.39,9.59-2.39,20.02,0,9.87,1.97,19.74,1.97,9.87,6.77,17.9,4.79,8.04,12.69,12.98,7.89,4.93,19.74,4.93Q454.98,187.67,463.3,182.74Z", "M659.13,248.29q-16.36,17.77-51.32,17.77-10.15,0-20.73-2.26t-19.17-7.33-14.24-13.25-6.2-20.02h23.96q.28,6.48,4.09,11,3.81,4.5,9.31,7.33,5.5,2.81,11.98,4.09,6.49,1.26,12.41,1.26,11.84,0,20.02-4.08,8.18-4.09,13.53-11.28,5.36-7.19,7.76-17.34,2.39-10.16,2.4-22.28v-9.59h-.57q-6.2,13.54-18.75,19.88-12.55,6.35-26.65,6.35-16.35,0-28.48-5.93-12.12-5.92-20.3-15.93-8.18-10-12.26-23.4-4.1-13.39-4.09-28.34,0-12.97,3.38-26.65,3.38-13.67,11.28-24.81,7.89-11.14,20.87-18.33,12.96-7.19,31.86-7.19,13.81,0,25.38,6.06,11.56,6.07,18.04,18.19h.29v-20.87h22.55v133.38Q675.48,230.53,659.13,248.29ZM628.53,182.74q8.32-4.94,13.4-12.98,5.07-8.03,7.47-18.18,2.39-10.16,2.4-20.31,0-9.58-2.26-18.89-2.26-9.3-7.19-16.78-4.94-7.46-12.83-11.98-7.9-4.51-19.17-4.51-11.57,0-19.74,4.37-8.18,4.37-13.4,11.7-5.22,7.34-7.61,16.92-2.4,9.59-2.4,20.02,0,9.87,1.98,19.74,1.97,9.87,6.77,17.9,4.79,8.04,12.69,12.98,7.88,4.93,19.73,4.93Q620.22,187.67,628.53,182.74Z", "M818.16,197.82q-16.35,12.41-41.17,12.41-17.48,0-30.31-5.64t-21.57-15.79-13.11-24.25-4.94-30.74q0-16.63,5.08-30.45,5.07-13.82,14.24-23.97,9.16-10.15,21.71-15.79,12.54-5.64,27.49-5.64,19.46,0,32.29,8.04,12.83,8.03,20.59,20.44,7.75,12.41,10.71,27.07,2.96,14.66,2.4,27.91h-109.13q-.28,9.6,2.26,18.19,2.53,8.61,8.17,15.23,5.64,6.63,14.38,10.57,8.74,3.96,20.59,3.95,15.23,0,24.95-7.05,9.73-7.04,12.83-21.43h23.69Q834.51,185.41,818.16,197.82ZM812.38,104.2q-3.24-7.61-8.74-13.11-5.5-5.5-12.97-8.74-7.48-3.24-16.5-3.24-9.3,0-16.77,3.24-7.48,3.25-12.83,8.88-5.36,5.65-8.46,13.11-3.11,7.48-3.67,15.94h83.75Q815.62,111.82,812.38,104.2Z", "M892.32,61.34v23.13h.56q14.95-26.51,47.37-26.51,14.39,0,23.97,3.95t15.51,10.99,8.32,16.78,2.4,21.57v95.88h-23.97v-98.7q0-13.53-7.9-21.43-7.89-7.89-21.71-7.89-11,0-19.03,3.38-8.04,3.39-13.4,9.59-5.36,6.2-8.03,14.52-2.69,8.32-2.68,18.19v82.34h-23.97V61.34H892.32Z", "M1053.89,5.79v76.98h.57q2.81-6.76,7.89-11.42t11.42-7.61,13.25-4.37,13.4-1.41q14.38,0,23.97,3.95,9.58,3.95,15.5,10.99,5.93,7.06,8.32,16.78,2.39,9.73,2.4,21.57v95.88h-23.97v-98.7q0-13.53-7.89-21.43-7.9-7.89-21.72-7.89-10.99,0-19.03,3.38-8.04,3.38-13.39,9.59-5.36,6.2-8.04,14.52-2.68,8.32-2.68,18.19v82.34h-23.97V5.79H1053.89Z", "M1293.29,197.82q-16.36,12.41-41.17,12.41-17.49,0-30.31-5.64t-21.57-15.79-13.11-24.25-4.94-30.74q0-16.63,5.08-30.45,5.07-13.82,14.24-23.97,9.16-10.15,21.71-15.79,12.54-5.64,27.49-5.64,19.46,0,32.29,8.04,12.83,8.03,20.58,20.44,7.75,12.41,10.72,27.07,2.96,14.66,2.39,27.91h-109.12q-.28,9.6,2.26,18.19,2.53,8.61,8.17,15.23,5.64,6.63,14.38,10.57,8.74,3.96,20.59,3.95,15.22,0,24.95-7.05,9.73-7.04,12.83-21.43h23.69Q1309.64,185.41,1293.29,197.82ZM1287.51,104.2q-3.24-7.61-8.74-13.11-5.5-5.5-12.97-8.74-7.48-3.24-16.5-3.24-9.3,0-16.78,3.24-7.47,3.25-12.83,8.88-5.36,5.65-8.45,13.11-3.11,7.48-3.67,15.94h83.75Q1290.75,111.82,1287.51,104.2Z", "M1346.3,35.12V5.79h23.97v29.33H1346.3ZM1370.27,61.34v145.79h-23.97V61.34H1370.27Z", "M1433.43,61.34v21.43h.56q16.35-24.81,47.09-24.81,13.54,0,24.53,5.64t15.51,19.17q7.33-11.84,19.32-18.32,11.98-6.49,26.36-6.49,11,0,19.88,2.4,8.88,2.4,15.23,7.47,6.34,5.07,9.87,13.11,3.52,8.04,3.52,19.32v106.87h-23.97v-95.59q0-6.77-1.12-12.69-1.13-5.93-4.23-10.3-3.11-4.36-8.6-6.9-5.5-2.54-14.24-2.54-17.77,0-27.92,10.15-10.15,10.15-10.15,27.07v90.8h-23.97v-95.59q0-7.05-1.27-12.98-1.27-5.92-4.37-10.29-3.1-4.37-8.32-6.77-5.22-2.39-13.39-2.39-10.44,0-17.91,4.23-7.47,4.23-12.12,10.15-4.65,5.92-6.77,12.26-2.11,6.35-2.11,10.58v90.8h-23.97V61.34H1433.43Z"];
  function footerOutline() {
    const el = $(".footer-word"); if (!el || el.querySelector(".r15-fw__svg")) return;
    // measured from the approved Revision 15 wordmark, in em of the wordmark's font size
    const BOX_W = 5.223, INK_L = 0.035, INK_W = 5.173, BASE = 0.7641;
    const VB_W = 1616.3, VB_H = 267.06, X0 = 1, X1 = 1615.3, BASE_Y = 207.13;
    const k = INK_W / (X1 - X0);
    const svg = `<svg class="r15-fw__svg" viewBox="0 0 ${VB_W} ${VB_H}" aria-hidden="true" focusable="false" style="left:${(INK_L - X0 * k).toFixed(4)}em;top:${(BASE - BASE_Y * k).toFixed(4)}em;width:${(VB_W * k).toFixed(4)}em;height:${(VB_H * k).toFixed(4)}em">${FW_PATHS.map((d) => `<path d="${d}"/>`).join("")}</svg>`;
    // keep the same span: the approved fitting (r13.js) measures it
    let sp = el.querySelector("span");
    if (!sp) { sp = document.createElement("span"); el.appendChild(sp); }
    sp.textContent = ""; sp.className = "r15-fw"; sp.style.width = BOX_W + "em";
    sp.insertAdjacentHTML("beforeend", svg);
    const tone = () => { const c = getComputedStyle(el).webkitTextStrokeColor; if (c) el.querySelector(".r15-fw__svg").style.stroke = c; };
    tone();
    document.addEventListener("gcre:theme", () => setTimeout(tone, 0));
    dispatchEvent(new Event("resize")); // let the approved fitting re-measure
  }

  later(() => { footerOutline(); servicesNext(); fullBanners(); workWithUs(); ppKeys(); heroOption(); });
})();
