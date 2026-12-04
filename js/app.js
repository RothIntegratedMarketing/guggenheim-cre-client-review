/* ==========================================================================
   Guggenheim CRE: shared application shell
   Header, footer, search overlay, forms, reveal motion, maps and the
   presentation palette switcher. Plain JS, no framework, no build step.
   (Production: header/footer move into server-side templates for SEO.)
   ========================================================================== */
(function () {
  const G = window.GCRE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  G.$ = $; G.$$ = $$;

  /* ---------- Icons (inline, 1.25px stroke) ---------- */
  const ic = (d, s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="square" aria-hidden="true">${d}</svg>`;
  G.icon = {
    arrow: ic('<path d="M4 12h15M13 6l6 6-6 6"/>', 16),
    arrowLg: ic('<path d="M3 12h17M14 5l7 7-7 7"/>', 28),
    search: ic('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>'),
    menu: ic('<path d="M3 8h18M3 16h18"/>', 24),
    close: ic('<path d="M5 5l14 14M19 5L5 19"/>', 24),
    left: ic('<path d="M15 5l-7 7 7 7"/>'),
    right: ic('<path d="M9 5l7 7-7 7"/>'),
    download: ic('<path d="M12 3v13M6 11l6 6 6-6M4 21h16"/>', 18),
    lock: ic('<rect x="5" y="11" width="14" height="10"/><path d="M8 11V7a4 4 0 018 0v4"/>', 18),
    map: ic('<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>', 18),
    list: ic('<path d="M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1"/>', 18),
    calendar: ic('<rect x="3.5" y="5" width="17" height="15.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>', 16),
    doc: ic('<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>', 16),
    phone: ic('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A16 16 0 014 5a1 1 0 011-1z"/>', 16),
    card: ic('<rect x="3" y="5" width="18" height="14"/><circle cx="9" cy="11" r="2.2"/><path d="M5.8 16.5c.6-1.6 1.8-2.5 3.2-2.5s2.6.9 3.2 2.5M14 10h4M14 13.5h4"/>', 16),
    ext: ic('<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>', 14),
    heart: ic('<path d="M12 20s-7.2-4.5-9.1-9.1A4.9 4.9 0 0112 7.1a4.9 4.9 0 019.1 3.8C19.2 15.5 12 20 12 20z"/>', 18),
    palette: ic('<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1.2"/><circle cx="12" cy="7.5" r="1.2"/><circle cx="16" cy="10" r="1.2"/>', 18)
  };

  G.tel = (ph) => "tel:+1" + String(ph).replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
  G.social = [
    ["LinkedIn", "https://www.linkedin.com/company/guggenheim-commercial-real-estate-group/"],
    ["Facebook", "https://www.facebook.com/GuggenheimCommercialRealEstateGroup"],
    ["Instagram", "https://www.instagram.com/guggenheimcregroup/"]
  ];
  G.socialHTML = (cls = "") => `<ul class="social ${cls}" aria-label="Guggenheim on social media">${G.social.map(([n, u], i) => `<li><a ${i === 0 ? 'class="social__primary" ' : ""}href="${u}" target="_blank" rel="noopener">${n} ${G.icon.ext}</a></li>`).join("")}</ul>`;

  /* ---------- Theme registry (keep in sync with tokens.css) ---------- */
  /* Palette registry (keep in sync with tokens.css). spec = Canva palette:
     p primary · s secondary · a accent · n neutral. Revision 3 (Dec 1 2026). */
  G.themes = [
    { id: "", name: "Current Guggenheim identity", note: "Existing logo blues · default",
      spec: { p: ["#07142A", "#1F5CA8"], s: ["#123F7A", "#5E93D6", "#A9C8EE"], a: ["#7FB2F0"], n: ["#E9EEF4", "#F5F7FA"] } },
    { id: "tonal-blues", name: "Tonal Architectural Blues", note: "Six selected colors · Dec 2026",
      spec: { p: ["#061526", "#003B71"], s: ["#4B98D8", "#A6C9E8"], a: ["#0071CE"], n: ["#EAF3FA"] } },
    { id: "slate", name: "Titanium Blue", note: "Muted Blues & Slate · working palette",
      spec: { p: ["#10151E", "#101F38"], s: ["#243E60", "#466B96"], a: ["#829DBB"], n: ["#BBC9DA", "#E8EDF4"] } },
    { id: "indigo", name: "Midnight Blue & Indigo", note: "Midnight foundation · muted blue-violet highlights",
      spec: { p: ["#0B1430", "#142450"], s: ["#233C78", "#3F5FA8", "#B5C2E2"], a: ["#737FAF", "#A6B0D4", "#555F88"], n: ["#E6EAF5", "#F6F7FB"] } },
    { id: "atmos-indigo", name: "Atmospheric Indigo", note: "Indigo · metallic sapphire · ice",
      spec: { p: ["#11131E", "#293567"], s: ["#40558B", "#063C70", "#94BDD4"], a: ["#1979BC"], n: ["#F5F7FA"] } },
    { id: "blue-gold", name: "Blue & Gold", note: "Rich blues · restrained metallic gold",
      spec: { p: ["#0A1A33", "#133766"], s: ["#24508E", "#3B6FB6", "#B9CBE3"], a: ["#C4A25A", "#D9BC7C"], n: ["#E9EEF5", "#F7F8FA"] } },
    { id: "copper", name: "Blue & Copper", note: "Blue foundation · copper details",
      spec: { p: ["#0B1426", "#1C2E4F"], s: ["#2F4A74", "#4A6B9A", "#BAC7DA"], a: ["#B8743E", "#D39462"], n: ["#E8ECF1", "#F6F6F5"] } },
    { id: "brick", name: "Midnight Navy & Brick", note: "Brick as architectural accent",
      spec: { p: ["#0B1220", "#1A2B45"], s: ["#2C4366", "#48648C", "#B6C3D5"], a: ["#B4502F", "#D9785A"], n: ["#E7EAEF", "#F6F6F4"] } },
    { id: "teal", name: "Blue & Teal", note: "Blue identity · teal contrast",
      spec: { p: ["#071A2E", "#0E3358"], s: ["#1D4F80", "#2F6FA6", "#B2CBE0"], a: ["#2E9E92", "#6CC3B5"], n: ["#E4EDF3", "#F5F8FA"] } },
    { id: "editorial", name: "Editorial Architectural", note: "Homepage reference · gold detail",
      spec: { p: ["#0A1A33", "#283A55"], s: ["#3E5677", "#95A5B5"], a: ["#C9A85A", "#D8BC7A"], n: ["#E6E8E7", "#FAF9F5"] } }
  ];
  G.themes.forEach((t) => { t.sw = [...t.spec.p, ...t.spec.s, ...t.spec.a, ...t.spec.n]; });
  /* ---------- Typography registry (keep in sync with tokens.css) ---------- */
  G.types = [
    { id: "precision", name: "01 · Architectural Precision", note: "Barlow Condensed Regular/Medium · Inter Light", disp: "'Barlow Condensed'", dw: 400, fig: "'Barlow Condensed'", fw: 500 },
    { id: "editorial", name: "02 · Editorial Sophistication", note: "Libre Baskerville · Montserrat", disp: "'Libre Baskerville'", dw: 400, fig: "'Montserrat'", fw: 500 },
    { id: "modern", name: "03 · Contemporary Modernism", note: "Manrope · Source Sans 3", disp: "'Manrope'", dw: 500, fig: "'Manrope'", fw: 600 },
    { id: "v1", name: "v1 · Original prototype (internal)", note: "Helvetica Neue Thin (system font) · Open Sans", disp: "'Helvetica Neue'", dw: 200, fig: "'Helvetica Neue'", fw: 200 }
  ];
  G.defaultType = "precision";
  /* Review preferences (color, type and the panel's switches) last for the current visit only,
     so every new visit opens in the defaults: Current Guggenheim identity + Architectural Precision.
     Saved properties are not affected (they keep their own storage). */
  try { ["gcre-theme", "gcre-type-r3", "gcre-type", "gcre-flags", "gcre-portrait", "gcre-map2", "gcre-demo-tags", "gcre-hero"].forEach((k) => localStorage.removeItem(k)); } catch (e) {}
  const store = {
    get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  };
  G.setTheme = function (id) {
    if (id) document.documentElement.setAttribute("data-theme", id);
    else document.documentElement.removeAttribute("data-theme");
    store.set("gcre-theme", id || "");
    $$(".pp__opt").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.theme === (id || ""))));
    const t = G.themes.find((x) => x.id === (id || ""));
    const dots = $(".pp__dots"); if (dots && t) dots.innerHTML = t.sw.slice(0, 3).map((c) => `<i style="background:${c}"></i>`).join("");
    document.dispatchEvent(new CustomEvent("gcre:theme"));
  };
  G.setType = function (id) {
    if (!G.types.some((t) => t.id === id)) id = G.defaultType;
    document.documentElement.setAttribute("data-type", id);
    store.set("gcre-type-r3", id);
    document.querySelectorAll(".pp__type").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.type === id)));
    document.dispatchEvent(new CustomEvent("gcre:type"));
  };
  // URL ?type= wins, then the saved choice (revision 3 key), then the default
  const qsType = new URLSearchParams(location.search).get("typo"); // ?type= is the property-type filter
  let initialType = qsType || store.get("gcre-type-r3") || G.defaultType;
  if (!G.types.some((t) => t.id === initialType)) initialType = G.defaultType;
  document.documentElement.setAttribute("data-type", initialType);
  G.store = store;
  // URL ?theme= wins (handy for sharing a direction), then saved choice
  /* Client mode: ?client=1 hides internal tools and notes (saved until ?client=0) */
  // One presentation-ready experience. Development notes live in PROJECT-NOTES.md, never on the page.
  document.documentElement.classList.add("is-client");
  const qsTheme = new URLSearchParams(location.search).get("theme");
  const initial = qsTheme !== null ? qsTheme : (store.get("gcre-theme") || "");
  if (initial) document.documentElement.setAttribute("data-theme", initial);

  /* ---------- Shared bits ---------- */
  G.propURL = (p) => `listing-${p.id}.html`;
  /* Just Listed expires automatically 30 days after justListedSince */
  G.JUST_LISTED_DAYS = 30;
  G.isJustListed = (p) => { if (!p || !p.justListedSince) return false; const d = (Date.now() - new Date(p.justListedSince + "T00:00:00").getTime()) / 864e5; return d >= 0 && d <= G.JUST_LISTED_DAYS; };
  G.statusHTML = (p, cls = "") => G.isJustListed(p) ? `<span class="status ${cls}"><i class="signal" aria-hidden="true"></i>Just Listed</span>` : "";
  G.classLine = (p) => `For ${p.deal} <i aria-hidden="true">|</i> ${p.type}`;
  G.roster = (G.roster || ["steven-roth", "barry-rothschild", "dean-august", "steve-hagen"]);
  G.counts = () => {
    const P = G.properties;
    const uniq = new Set(P.map((p) => p.site || p.id));
    return { total: uniq.size, listings: P.length, lease: P.filter((p) => p.deal === "Lease").length, sale: P.filter((p) => p.deal === "Sale").length, markets: new Set(P.map((p) => p.region)).size };
  };
  G.coverHTML = function (p, mode, opts = {}) {
    const src = G.thumb(p, mode);
    const tag = opts.tag === false ? "" : `<span class="cover__tag label ${p.deal === "Sale" ? "is-sale" : ""}">For ${p.deal}</span>`;
    if (!src) {
      // Branded auto-generated cover for listings without a brochure yet
      return `<div class="cover cover--generated" ${opts.attrs || ""}>${tag}
        <span class="demo-flag gen-flag">Photo pending</span><img class="gen-mark" src="assets/brand/logo-mark.png" alt="" style="margin-left:auto">
        <div><div class="gen-title">${p.name}</div><div class="gen-sub label">${p.city}, ${p.state} · ${p.sfLabel}</div></div></div>`;
    }
    return `<div class="cover" ${opts.attrs || ""}>${tag}${opts.status === false ? "" : G.statusHTML(p)}<img src="${src}" alt="${p.name}, ${p.city}, ${p.state}" loading="lazy" decoding="async"></div>`;
  };
  /* Count-up statistics: start at zero when the block enters the viewport */
  G.countUp = function (root) {
    const els = Array.from(root.querySelectorAll("[data-count]"));
    const run = (el) => {
      const to = parseFloat(el.dataset.count), dur = 1600, t0 = performance.now();
      const fmt = (v) => Math.round(v).toLocaleString("en-US");
      const tick = (t) => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(to * e); if (k < 1) requestAnimationFrame(tick); };
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = fmt(to); return; }
      requestAnimationFrame(tick);
    };
    if (!("IntersectionObserver" in window)) { els.forEach(run); return; }
    const io = new IntersectionObserver((ents) => ents.forEach((e) => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }), { threshold: .5 });
    els.forEach((el) => io.observe(el));
  };
  /* Guided search (concept): turns a plain-language request into the existing
     filters. Rule-based and local; a production version would call an AI
     model against live listings. Nothing leaves the browser. */
  G.parseQuery = function (text) {
    const t = " " + (text || "").toLowerCase().replace(/[–—]/g, "-") + " ";
    const out = { deal: "", types: [], regions: [], min: "", max: "", uses: [], offering: "" };
    const tl = t.replace(/net[- ]lease/g, "netlease");
    const sale = /\b(buy|purchase|acquire|invest(ment|or)?|for sale|own)\b/.test(tl), lease = /\b(lease|leasing|rent|tenant|for lease|space for)\b/.test(tl);
    out.deal = sale && lease ? (/\b(for sale|buy|purchase)\b/.test(tl) ? "Sale" : "Lease") : sale ? "Sale" : lease ? "Lease" : "";
    const typeWords = {
      Retail: /\b(retail|store|shop|storefront|restaurant|cafe|coffee|salon|boutique|fitness|gym|strip|shopping|drive[- ]?thru|quick service)\b/,
      Office: /\b(office|professional|medical|dental|clinic|headquarters)\b/,
      Industrial: /\b(industrial|warehouse|flex|distribution|manufacturing|dock|loading)\b/,
      Land: /\b(land|acre|acres|development site|parcel|lot)\b/,
      Multifamily: /\b(multifamily|multi-family|apartment|apartments|units)\b/
    };
    // Investment is an offering, not a property type
    if (/\b(net[- ]lease|nnn|cap rate|income|investment|investor)\b/.test(t)) out.offering = "Investment";
    Object.entries(typeWords).forEach(([k, re]) => { if (re.test(t)) out.types.push(k); });
    const uses = { Restaurant: /\b(restaurant|cafe|coffee|drive[- ]?thru|quick service)\b/, Medical: /\b(medical|dental|clinic)\b/, Fitness: /\b(fitness|gym)\b/, Salon: /\b(salon|spa)\b/ };
    Object.entries(uses).forEach(([k, re]) => { if (re.test(t)) out.uses.push(k); });
    const cityRegion = {}; G.properties.forEach((p) => (cityRegion[p.city.toLowerCase()] = p.region));
    Object.assign(cityRegion, { cleveland: "Greater Cleveland", "northeast ohio": "Greater Cleveland", solon: "Greater Cleveland", beachwood: "Greater Cleveland", akron: "Akron / Canton", canton: "Akron / Canton", "cuyahoga falls": "Akron / Canton", chicago: "Chicago", lima: "West Central Ohio" });
    Object.entries(cityRegion).forEach(([c, r]) => { if (t.includes(" " + c) && !out.regions.includes(r)) out.regions.push(r); });
    const num = (x) => { let v = parseFloat(x.replace(/,/g, "")); if (/k$/.test(x)) v *= 1000; return Math.round(v); };
    const N = "(\\d[\\d,]*(?:\\.\\d+)?k?)";
    const unit = "\\s*(?:sf|sq\\.? ?ft|square feet|square foot|ft2)?";
    let m;
    if ((m = t.match(new RegExp("between\\s+" + N + unit + "\\s+(?:and|-|to)\\s+" + N)) ) || (m = t.match(new RegExp(N + unit + "\\s*(?:-|to)\\s*" + N + "\\s*(?:sf|sq|square)")))) { out.min = num(m[1]); out.max = num(m[2]); }
    else if ((m = t.match(new RegExp("(under|less than|up to|max(?:imum)?|no more than)\\s+" + N)))) out.max = num(m[2]);
    else if ((m = t.match(new RegExp("(over|at least|more than|min(?:imum)?|minimum of)\\s+" + N)))) out.min = num(m[2]);
    else if ((m = t.match(new RegExp(N + "\\s*(?:sf|sq\\.? ?ft|square feet|square foot)")))) { const n = num(m[1]); out.min = Math.round(n * 0.7); out.max = Math.round(n * 1.4); }
    return out;
  };
  G.queryChips = (q) => [q.deal && `For ${q.deal}`, ...q.types, q.offering && `${q.offering} Offering`, ...q.regions, q.min && q.max ? `${(+q.min).toLocaleString()} – ${(+q.max).toLocaleString()} SF` : q.min ? `${(+q.min).toLocaleString()}+ SF` : q.max ? `Up to ${(+q.max).toLocaleString()} SF` : "", ...q.uses.map((u) => `Use: ${u}`)].filter(Boolean);
  G.queryURL = (q, text) => { const u = new URLSearchParams(); if (q.deal) u.set("deal", q.deal); if (q.types.length) u.set("type", q.types.join(",")); if (q.offering) u.set("offering", q.offering); if (q.regions.length) u.set("region", q.regions.join(",")); if (q.min) u.set("min", q.min); if (q.max) u.set("max", q.max); u.set("ask", text); return "properties.html?" + u; };
  G.priceLine = (p) => (p.deal === "Sale" ? p.price : p.price);

  /* ---------- Header ---------- */
  function header(active) {
    const c = G.counts();
    const feat = G.getProperty("barrington-town-center-sale");
    return `
    <a class="skip-link" href="#main">Skip to content</a>
    <header class="site-header" id="siteHeader">
      <div class="wrap">
        <a class="brand" href="index.html" aria-label="Guggenheim Commercial Real Estate Group, home">
          <img src="assets/brand/logo-horizontal-white-text.png" alt="Guggenheim Commercial Real Estate Group" width="1200" height="228">
        </a>
        <nav class="nav" aria-label="Primary">
          <div class="nav-item">
            <a href="properties.html" ${active === "properties" ? 'aria-current="page"' : ""}>Properties</a>
            <div class="mega" role="group" aria-label="Property shortcuts">
              <div class="mega__links">
                <a href="properties.html">All Properties <span>${c.total}</span></a>
                <a href="properties.html?deal=Lease">For Lease <span>${c.lease}</span></a>
                <a href="properties.html?deal=Sale">For Sale <span>${c.sale}</span></a>
                <a href="properties.html?offering=Investment">Investment Offerings <span>${G.properties.filter((p) => p.offering === "Investment").length}</span></a>
                <a href="properties.html?view=map">Map Search <span>→</span></a>
                <a href="properties.html?saved=1">Saved Properties <span class="saved-count" hidden>0</span></a>
                <a href="#" data-open="offmarket">Off-Market Search <span>→</span></a>
              </div>
              <a class="mega__feature" href="${G.propURL(feat)}">
                <img src="${feat.photos[0]}" alt="" loading="lazy">
                <div class="mega__cap"><div class="label" style="color:var(--c-accent-on-dark)">Featured | For ${feat.deal}</div><div style="font-family:var(--font-property);font-weight:var(--property-weight);font-size:1.3rem;text-transform:var(--property-case);letter-spacing:var(--property-tracking)">${feat.name}</div></div>
              </a>
            </div>
          </div>
          <a href="team.html" ${active === "team" ? 'aria-current="page"' : ""}>Our Team</a>
          <a href="services.html" ${active === "services" ? 'aria-current="page"' : ""}>Services</a>
          <a href="insights.html" ${active === "insights" ? 'aria-current="page"' : ""}>Insights</a>
          <a href="about.html" ${active === "about" ? 'aria-current="page"' : ""}>About</a>
          <a href="contact.html" ${active === "contact" ? 'aria-current="page"' : ""}>Contact</a>
          <a href="#" data-open="list-property" class="nav-cta">List a Property</a>
        </nav>
        <div class="header-tools">
          <a class="icon-btn saved-link" href="properties.html?saved=1" aria-label="Saved properties">${G.icon.heart}<span class="saved-count" hidden>0</span></a>
          <button class="icon-btn" data-open-search aria-label="Search properties">${G.icon.search}</button>
          <button class="icon-btn menu-btn" data-open-drawer aria-label="Open menu" aria-expanded="false">${G.icon.menu}</button>
        </div>
      </div>
    </header>
    <div class="drawer" id="drawer" aria-hidden="true">
      <div class="drawer__top"><img src="assets/brand/logo-horizontal-white-text.png" alt="Guggenheim"><button class="icon-btn" data-close-drawer aria-label="Close menu">${G.icon.close}</button></div>
      <nav aria-label="Mobile">
        <a href="properties.html">Properties</a><a href="properties.html?view=map">Map Search</a><a href="team.html">Our Team</a>
        <a href="services.html">Services</a><a href="case-studies.html">Case Studies</a><a href="insights.html">Insights</a><a href="about.html">About</a><a href="contact.html">Contact</a><a href="#" data-open="list-property">List a Property</a>
      </nav>
      <div class="drawer__meta"><a class="link-arrow" href="#" data-open="contact">Contact ${G.icon.arrow}</a></div>
    </div>
    <div class="search-overlay" id="searchOverlay" role="dialog" aria-modal="true" aria-label="Search properties">
      <button class="icon-btn search-close" data-close-search aria-label="Close search">${G.icon.close}</button>
      <div class="wrap">
        <div class="label label--accent" style="color:var(--c-accent-on-dark)">Search ${c.total} properties</div>
        <form action="properties.html" role="search"><input name="q" id="overlayQ" placeholder="Property, city, address…" autocomplete="off" aria-label="Search">${G.icon.arrowLg}</form>
        <div class="search-results" id="overlayResults"></div>
      </div>
    </div>`;
  }

  /* ---------- Footer ---------- */
  G.contactEmail = "brokerage@guggenheiminc.com"; // verified by client, Dec 1 2026
  function footer() {
    return `
    <footer class="site-footer on-dark" id="contact">
      <div class="wrap">
        <div class="footer-grid">
          <div class="footer-id">
            <img class="footer-logo" src="assets/brand/logo-horizontal-white-text.png" alt="Guggenheim Commercial Real Estate Group" loading="lazy">
            <address>30775 Bainbridge Rd., Suite 210<br>Solon, OH 44139</address>
            <p class="footer-tel"><a href="tel:+12167658000">T 216.765.8000</a><span>F 216.765.1719</span></p>
          </div>
          <nav class="footer-nav" aria-label="Footer">
            <div><h4 class="footer-h">Properties</h4><ul>
              <li><a href="properties.html">Explore Properties</a></li><li><a href="properties.html?deal=Lease">For Lease</a></li><li><a href="properties.html?deal=Sale">For Sale</a></li><li><a href="properties.html?view=map">Map Search</a></li><li><a href="#" data-open="describe">Find Your Fit</a></li></ul></div>
            <div><h4 class="footer-h">Company</h4><ul>
              <li><a href="about.html">About Guggenheim</a></li><li><a href="about.html#markets">Our Markets</a></li><li><a href="services.html">Our Services</a></li><li><a href="case-studies.html">Case Studies</a></li><li><a href="team.html">Our Team</a></li><li><a href="insights.html">Market Insights</a></li></ul></div>
            <div><h4 class="footer-h">Work With Us</h4><ul>
              <li><a href="#" data-open="list-property">List a Property</a></li><li><a href="service.html?s=landlord#svForm">Get a Leasing Strategy</a></li><li><a href="leasing-analysis.html">Property Leasing Analysis</a></li><li><a href="property-managers.html">For Property Managers</a></li><li><a href="contact.html">Contact</a></li></ul></div>
          </nav>
          <div class="footer-news"><h4 class="footer-h">New Listings by Email</h4>
            <p>Receive new availability and investment offerings as they come to market.</p>
            <form class="newsletter" data-demo-form data-done="Thank you. Email alerts are not active in this preview, so your address was not stored."><label class="sr-only" for="nl">Email</label><input id="nl" type="email" placeholder="Email address" required><button class="btn btn--sm" type="submit">Subscribe ${G.icon.arrow}</button></form>
          </div>
        </div>
        <div class="footer-contact">
          <span class="footer-h">Leasing &amp; General Inquiries</span>
          ${G.contactEmail ? `<a class="footer-email" href="mailto:${G.contactEmail}">${G.contactEmail}</a>` : `<a class="footer-email" href="#" data-open="contact">Start a conversation ${G.icon.arrow}</a><p class="data-note">Supply the verified leasing or general-inquiry email address; it replaces this line automatically (G.contactEmail in js/app.js).</p>`}
        </div>
        <div class="footer-follow"><span class="footer-h">Follow Guggenheim</span>${G.socialHTML("social--footer")}</div>
        <div class="footer-word" aria-hidden="true"><span>Guggenheim</span></div>
        <div class="footer-base">
          <span>© 2026 Guggenheim Commercial Real Estate Group. All rights reserved.</span>
          <nav class="footer-legal" aria-label="Legal"><a href="legal.html?p=privacy">Privacy Policy</a><a href="legal.html?p=terms">Terms of Use</a><a href="legal.html?p=accessibility">Accessibility</a></nav>
        </div>
      </div>
    </footer>`;
  }

  /* ---------- Modals (all simulated; nothing is sent) ---------- */
  function modals() {
    const types = ["Retail", "Office", "Industrial", "Land", "Multifamily", "Mixed-Use", "Other"].map((t) => `<option>${t}</option>`).join("");
    const formFoot = `<div class="form-success"><strong style="font-family:var(--font-head2);font-weight:var(--head2-weight);font-size:1.3rem">Thank you</strong><p class="muted" style="margin:.4rem 0 0">Thank you. Online submissions are not active in this preview, so nothing was sent. Please call 216.765.8000 or email <a href="mailto:brokerage@guggenheiminc.com">brokerage@guggenheiminc.com</a> and a Guggenheim broker will respond.</p></div>`;
    return `
    <div class="modal" id="modal-inquiry" role="dialog" aria-modal="true" aria-labelledby="mi-title"><div class="modal__card">
      <button class="icon-btn modal__close" data-close-modal aria-label="Close">${G.icon.close}</button>
      <div class="label label--accent">Property Inquiry</div><h2 class="h3 mt-4" id="mi-title">Request Information</h2>
      <p class="muted" id="mi-prop"></p>
      <div class="mi-broker" id="mi-broker"></div>
      <form class="form" data-demo-form>
        <div class="row2"><div class="fld"><label for="i1">Name</label><input id="i1" required></div><div class="fld"><label for="i2">Company</label><input id="i2"></div></div>
        <div class="row2"><div class="fld"><label for="i3">Email</label><input id="i3" type="email" required></div><div class="fld"><label for="i4">Phone</label><input id="i4" type="tel"></div></div>
        <div class="row2"><div class="fld"><label for="i7">Request</label><select id="i7"><option value="info">Request Information</option><option value="tour">Schedule a Tour</option><option value="callback">Request a Callback</option><option value="brochure">Request a Brochure</option></select></div><div class="fld" id="i8w"><label for="i8">Preferred Day and Time</label><input id="i8" placeholder="e.g. Tuesday afternoon"></div></div>
        <div class="fld"><label for="i5">I am a…</label><select id="i5"><option>Prospective tenant</option><option>Investor / buyer</option><option>Cooperating broker</option><option>Other</option></select></div>
        <div class="fld"><label for="i6">Message</label><textarea id="i6" placeholder="Space requirements, timing, use…"></textarea></div>
        <div><button class="btn" type="submit">Send Inquiry ${G.icon.arrow}</button> <span class="demo-flag" style="margin-left:.75rem">Simulated</span></div>
        ${formFoot}
      </form></div></div>

    <div class="modal modal--drawer" id="modal-list-property" role="dialog" aria-modal="true" aria-labelledby="ml-title"><div class="modal__card">
      <button class="icon-btn modal__close" data-close-modal aria-label="Close">${G.icon.close}</button>
      <div class="label label--accent">Send Us a Property</div><h2 class="h3 mt-4" id="ml-title">List Your Property with Guggenheim</h2>
      <p class="muted">Tell us about the asset and your objective. A broker will follow up to discuss leasing or disposition strategy.</p>
      <form class="form" data-demo-form novalidate>
        <input type="hidden" name="inquiry_type" id="mlType" value="list-property">
        <fieldset><legend class="label">Your details</legend>
          <div class="row2"><div class="fld"><label for="l1">Name *</label><input id="l1" autocomplete="name" required></div><div class="fld"><label for="l7">Company</label><input id="l7" autocomplete="organization"></div></div>
          <div class="row2"><div class="fld"><label for="l2">Email *</label><input id="l2" type="email" autocomplete="email" required></div><div class="fld"><label for="l8">Phone</label><input id="l8" type="tel" autocomplete="tel"></div></div>
        </fieldset>
        <fieldset><legend class="label">The property</legend>
          <div class="fld"><label for="l3">Property address *</label><input id="l3" required></div>
          <div class="row2"><div class="fld"><label for="l4">Property Type</label><select id="l4">${types}</select></div><div class="fld"><label for="l5">Objective</label><select id="l5"><option>Lease</option><option>Sell</option><option>Evaluate Options</option></select></div></div>
          <div class="row2"><div class="fld"><label for="l6">Approx. size (SF)</label><input id="l6" inputmode="numeric" pattern="[0-9,]*"></div><div class="fld"><label for="l9">Occupancy</label><select id="l9"><option>Vacant</option><option>Partially leased</option><option>Fully leased</option></select></div></div>
          <div class="fld"><label for="l10">Anything else we should know?</label><textarea id="l10" placeholder="Timing, tenancy, recent improvements…"></textarea></div>
          <div class="fld"><label for="l11">Supporting files (rent roll, site plan, photos)</label><input id="l11" type="file" multiple></div>
        </fieldset>
        <div class="form-actions"><button class="btn" type="submit">Submit Property ${G.icon.arrow}</button></div>
        <p class="proto-note">Prototype form: validation is live, but submissions are not sent or stored. In production this routes to the assigned broker and the CRM.</p>
        ${formFoot}
      </form></div></div>

    <div class="modal modal--drawer" id="modal-contact" role="dialog" aria-modal="true" aria-labelledby="mc-title"><div class="modal__card">
      <button class="icon-btn modal__close" data-close-modal aria-label="Close">${G.icon.close}</button>
      <div class="label label--accent">Talk to a Broker</div><h2 class="h3 mt-4" id="mc-title">Reach Our Brokerage Team</h2>
      <div class="bk-choose" role="group" aria-label="How would you like to reach us?">
        <a class="bk-choose__a" href="tel:+12167658000">${G.icon.phone}<span><b>Call a Broker</b><small>216.765.8000</small></span></a>
        <button type="button" class="bk-choose__a" id="bkEmail">${G.icon.doc}<span><b>Email a Broker</b><small>Send a quick inquiry</small></span></button>
      </div>
      <ul class="bk-list">${G.roster.map((id) => G.getBroker(id)).filter(Boolean).map((b) => `<li class="bk"><a class="bk__ph" href="broker.html?id=${b.id}"><img src="${b.photo}" alt=""></a><span class="bk__id"><a class="bk__n" href="broker.html?id=${b.id}">${b.name}</a><span class="bk__t">${b.title}</span></span><span class="bk__acts"><a href="${G.tel(b.phone)}" aria-label="Call ${b.name}, ${b.phone}">${G.icon.phone}<span>Call</span></a><a href="mailto:${b.email}" aria-label="Email ${b.name}">${G.icon.doc}<span>Email</span></a></span></li>`).join("")}</ul>
      <h3 class="label mt-6" id="bkFormH">Send a Quick Inquiry</h3>
      <form class="form mt-4" id="bkForm" data-demo-form novalidate aria-labelledby="bkFormH">
        <div class="row2"><div class="fld"><label for="c1">Name *</label><input id="c1" autocomplete="name" required></div><div class="fld"><label for="c2">Email *</label><input id="c2" type="email" autocomplete="email" required></div></div>
        <div class="fld"><label for="c3">How can we help?</label><textarea id="c3"></textarea></div>
        <div class="form-actions"><button class="btn" type="submit">Send Inquiry ${G.icon.arrow}</button></div>
        <p class="proto-note">Prototype form: nothing is sent. The phone and email links above are live.</p>
        ${formFoot}
      </form></div></div>

    <div class="modal modal--drawer" id="modal-describe" role="dialog" aria-modal="true" aria-labelledby="md-title"><div class="modal__card">
      <button class="icon-btn modal__close" data-close-modal aria-label="Close">${G.icon.close}</button>
      <div class="eyebrow">Guided Property Search</div><h2 class="h3 mt-4" id="md-title">Describe what you're looking for</h2>
      <p class="muted">Tell us the location, size and use in your own words and we'll match available properties.</p>
      <form class="form describe" id="describeForm">
        <div class="fld"><label for="dq">Your requirements</label><textarea id="dq" rows="4" placeholder="Retail space near Cleveland with 2,000 to 4,000 square feet"></textarea></div>
        <div class="describe__eg"><span class="label muted">Try</span>
          <button type="button">Retail space near Cleveland with 2,000 to 4,000 square feet</button>
          <button type="button">Net-lease investment property for sale</button>
          <button type="button">Warehouse with loading docks, at least 20,000 SF</button></div>
        <div class="describe__out" aria-live="polite"><span class="label muted">We'll search for</span><div class="chips" id="dqChips"><span class="muted">Start typing…</span></div></div>
        <div class="form-actions"><button class="btn" type="submit">Show Matching Properties ${G.icon.arrow}</button></div>
        <p class="proto-note">Concept prototype: requests are interpreted by simple rules in your browser, not an AI service. A production version would use an AI model connected to live listings.</p>
      </form></div></div>

    <div class="modal modal--drawer" id="modal-offmarket" role="dialog" aria-modal="true" aria-labelledby="mof-title"><div class="modal__card">
      <button class="icon-btn modal__close" data-close-modal aria-label="Close">${G.icon.close}</button>
      <div class="label label--accent">Off-Market Opportunities</div><h2 class="h3 mt-4" id="mof-title">Tell Us What You're Looking For</h2>
      <p class="muted">Our search extends beyond publicly marketed properties. Share your criteria and a broker will follow up confidentially.</p>
      <form class="form" data-demo-form novalidate>
        <fieldset><legend class="label">Your requirements</legend>
          <div class="row2"><div class="fld"><label for="of1">Preferred Location *</label><input id="of1" placeholder="City, corridor or submarket" required></div><div class="fld"><label for="of2">Property Type *</label><select id="of2" required><option value="">Select</option><option>Retail</option><option>Office</option><option>Industrial</option><option>Investment / Net Lease</option><option>Land</option><option>Other</option></select></div></div>
          <div class="row2"><div class="fld"><label for="of3">Lease or Purchase</label><select id="of3"><option>Lease</option><option>Purchase</option><option>Either</option></select></div><div class="fld"><label for="of4">Space Requirement</label><input id="of4" placeholder="e.g. 2,000 to 4,000 SF"></div></div>
          <div class="row2"><div class="fld"><label for="of5">Timing</label><select id="of5"><option>Within 3 months</option><option>3 to 6 months</option><option>6 to 12 months</option><option>Exploring options</option></select></div><div class="fld"><label for="of6">Budget or Price Range</label><input id="of6" placeholder="Optional"></div></div>
        </fieldset>
        <fieldset><legend class="label">Your details</legend>
          <div class="row2"><div class="fld"><label for="of7">Name *</label><input id="of7" autocomplete="name" required></div><div class="fld"><label for="of8">Company</label><input id="of8" autocomplete="organization"></div></div>
          <div class="row2"><div class="fld"><label for="of9">Email *</label><input id="of9" type="email" autocomplete="email" required></div><div class="fld"><label for="of10">Phone</label><input id="of10" type="tel" autocomplete="tel"></div></div>
          <div class="fld"><label for="of11">Anything Else We Should Know</label><textarea id="of11" placeholder="Use, co-tenancy, access, visibility, parking…"></textarea></div>
        </fieldset>
        <div><button class="btn" type="submit">Send My Criteria ${G.icon.arrow}</button> <span class="demo-flag" style="margin-left:.75rem">Simulated</span></div>
        ${formFoot}
      </form></div></div>

    <div class="modal" id="modal-om" role="dialog" aria-modal="true" aria-labelledby="mo-title"><div class="modal__card">
      <button class="icon-btn modal__close" data-close-modal aria-label="Close">${G.icon.close}</button>
      <div class="label label--accent">Confidential Offering</div><h2 class="h3 mt-4" id="mo-title">Request the Offering Memorandum</h2>
      <p class="muted">Access requires acceptance of a confidentiality agreement. In production this step captures the signed CA, then releases a tracked download link.</p>
      <form class="form" data-demo-form>
        <div class="row2"><div class="fld"><label for="o1">Name</label><input id="o1" required></div><div class="fld"><label for="o2">Company</label><input id="o2"></div></div>
        <div class="row2"><div class="fld"><label for="o3">Email</label><input id="o3" type="email" required></div><div class="fld"><label for="o4">Role</label><select id="o4"><option>Principal / investor</option><option>Broker</option><option>Lender</option></select></div></div>
        <label class="check"><input type="checkbox" required> I agree to the confidentiality terms</label>
        <div><button class="btn" type="submit">Request Access ${G.icon.lock}</button> <span class="demo-flag" style="margin-left:.75rem">Simulated</span></div>
        ${formFoot}
      </form></div></div>
    <div class="cursor-img" id="cursorImg" aria-hidden="true"><img alt=""></div>`;
  }

  /* ---------- Presentation panel ---------- */
  function panel() {
    const opts = G.themes.map((t) => `
      <button class="pp__opt" data-theme="${t.id}" aria-pressed="false">
        <span class="pp__sw" style="grid-template-columns:repeat(${t.sw.length},1fr)">${t.sw.map((c) => `<i style="background:${c}"></i>`).join("")}</span>
        <span class="pp__name">${t.name}<small>${t.note}</small></span>
      </button>`).join("");
    return `
    <div class="pp" id="pp">
      <div class="pp__panel" role="dialog" aria-label="Presentation controls">
        <div class="pp__tabs" role="tablist"><button role="tab" aria-selected="true" data-tab="color">Color</button><button role="tab" aria-selected="false" data-tab="type">Type</button><button type="button" class="pp__close" aria-label="Close color and type panel">${G.icon.close}</button></div>
        <div class="pp__pane" data-pane="color">
          <p class="pp-internal">One website, re-skinned entirely through design tokens. Color and type are independent. Exploratory directions; none are approved.</p><p class="pp-client">Preview the website in each color direction. Color and typography can be combined freely.</p>
          ${opts}
        </div>
        <div class="pp__pane" data-pane="type" hidden>
          <p class="pp-internal">Typography systems swap through the same tokens, independently of color. v1 is kept for comparison. None are approved.</p><p class="pp-client">Preview the website in each typography direction.</p>
          ${G.types.map((t) => `<button class="pp__type ${t.id === "v1" ? "pp-internal" : ""}" data-type="${t.id}" aria-pressed="false"><span class="pp__aa" style="font-family:${t.disp};font-weight:${t.dw}">Aa</span><span class="pp__name">${t.name}<small>${t.note}</small></span><span class="pp__fig" style="font-family:${t.fig};font-weight:${t.fw}">21,007 SF</span></button>`).join("")}
          <a class="link-arrow pp__compare" href="typography.html">Compare the Typography Systems Side by Side ${G.icon.arrow}</a>
        </div>
        <div class="pp__row pp-internal"><span>Broker portraits: blue tint</span><button class="switch" role="switch" id="tintSwitch" aria-checked="false" aria-label="Blue-tinted broker portraits"></button></div>
        <div class="pp__row pp-internal"><span>Map: dark basemap (comparison)</span><button class="switch" role="switch" id="mapSwitch" aria-checked="false" aria-label="Dark basemap"></button></div>
        <div class="pp__row pp-internal"><span>Show prototype flags</span><button class="switch" role="switch" id="flagSwitch" aria-checked="true" aria-label="Show prototype flags"></button></div>
      </div>
      <button class="pp__toggle" aria-expanded="false">${G.icon.palette}<span class="pp__dots"></span>Color + Type</button>
    </div>`;
  }

  /* ---------- Licensed stock photography ----------
     Unsplash License (free for commercial use, no attribution required; we log credits anyway).
     Editorial and atmospheric use only. Never presented as Guggenheim listings or projects.
     Source log: README.md, "Photography Sources". Replace with commissioned photography when available. */
  G.stock = {
    "skyline-dusk":   ["1547916721-7469af15e2a3", "DJ Johnson", "Downtown Cleveland skyline across the water"],
    "skyline-day":    ["1578009661061-f2ef694ebedb", "DJ Johnson", "Downtown Cleveland from above"],
    "skyline-night":  ["1585231645197-67fdd27fcf21", "DJ Johnson", "Downtown Cleveland at night"],
    "waterfront":     ["1606161577560-f5852ef3cb87", "DJ Johnson", "Cleveland lakefront and skyline"],
    "lakefront":      ["1604173413099-cd2b0493bb7c", "DJ Johnson", "Cleveland skyline across Lake Erie"],
    "glass-curve":    ["1621831337128-35676ca30868", "Kenrick Baksh", "Curved glass office facade"],
    "glass-abstract": ["1602150137620-510810591dff", "Gary Ellis", "Glass and metal architectural detail"],
    "angles":         ["1759898897021-9f706f5768dc", "Ryunosuke Kikuno", "Angular architectural facade"],
    "office-glass":   ["1623051786552-e46ef84e6c07", "the blowup", "Glass office building"],
    "office-white":   ["1587994990528-14263e4ee443", "Clark Van Der Beken", "Contemporary office building"],
    "office-curve":   ["1709497197725-2e97c76b31d0", "Dimitris Asproloupos", "Curving office building and street"],
    "plaza":          ["1741241524287-73f305fb22f2", "Brett Wharton", "Mixed-use plaza"],
    "storefront":     ["1758448500866-ed2d4187e32e", "Aalo Lens", "Retail entrance and storefronts"],
    "terrace":        ["1788248006678-cbede5ee368e", "Declan Sun", "Landscaped commercial courtyard"],
    "facades":        ["1779790542380-4a38837adefc", "boyang li", "Contemporary facades on a city plaza"],
    "brick-glass":    ["1786561367243-74b293e93d2c", "Tasha Kostyuk", "Brick and glass adaptive reuse"],
    "retail-glass":   ["1668984862920-1957a901a173", "Aditya Chinchure", "Glass-fronted retail pavilion"],
    "streetcorner":   ["1784358582539-f10766868e9e", "Maverick Frame", "Commercial street corner"],
    // Placeholder editorial imagery supplied by Guggenheim (Dec 1 2026). Never presented as a listing.
    "ph-storefront":  ["assets/photos/placeholder-storefront.jpg", "Guggenheim (placeholder)", "Retail storefronts"],
    "ph-aerial":      ["assets/photos/placeholder-aerial.jpg", "Guggenheim (placeholder)", "Shopping center from above"],
    "ph-signage":     ["assets/photos/placeholder-signage.jpg", "Guggenheim (placeholder)", "Retail space for lease sign"],
    "cle-tower":      ["1666302650092-0f03bf4848a5", "DD Wido", "Terminal Tower, Cleveland (shown in black and white)"],
    /* Revision 11: supplied stock (gcre stock fillers), editorial only, never a listing */
    "ed-hero":        ["assets/photos/editorial/hero-glass-facade-2600.jpg", "Supplied stock", "Geometric glass facade of a modern office tower", [960, 2600]],
    "ed-about-a":     ["assets/photos/editorial/about-sky-1800.jpg", "Supplied stock", "Modern architecture rising against the sky", [960, 1800]],
    "ed-about-b":     ["assets/photos/editorial/about-balconies-1400.jpg", "Supplied stock", "Curved balconies on an urban building", [960, 1400]],
    "ed-team":        ["assets/photos/editorial/team-professionals-2200.jpg", "Supplied stock", "Three professionals walking across a city square", [960, 2200]],
    "svc-tenant":     ["assets/photos/editorial/svc-tenant-1800.jpg", "Supplied stock", "Business professionals reviewing plans in an open commercial space", [960, 1800]],
    "svc-invest":     ["assets/photos/editorial/svc-invest-1800.jpg", "Supplied stock", "Aerial view of a commercial district with shopping centers", [960, 1800]],
    "svc-manage":     ["assets/photos/editorial/svc-manage-1800.jpg", "Supplied stock", "Modern office building against the sky", [960, 1800]],
    "ed-ins-intro":   ["assets/photos/editorial/ins-intro-1800.jpg", "Supplied stock", "Aerial view of urban roads, retail centers and parking", [960, 1800]],
    "ed-buyer":       ["assets/photos/editorial/buyer-facade-1800.jpg", "Supplied stock", "Office building facade with horizontal window bands", [960, 1800]],
    "ed-res-plans":   ["assets/photos/editorial/res-plans-1800.jpg", "Supplied stock", "Rolled architectural plans on a blue surface", [960, 1800]],
    "ed-owners":      ["assets/photos/editorial/owners-warehouse-1600.jpg", "Supplied stock", "Modern industrial building with loading docks and a glass entrance", [960, 1600]],
    "ed-ins-commentary": ["assets/photos/editorial/ins-commentary-1600.jpg", "Supplied stock", "Architectural model and laptop on a desk", [960, 1600]],
    "ph-report":      ["assets/photos/placeholder-report.jpg", "Guggenheim (placeholder)", "Report pages"],
    "mono-steps":     ["1569525987258-6aa03a5e4926", "Andrew Whitmore", "Stepped facade, black and white"],
    "mono-balcony":   ["1551161440-88a5c5b09ba0", "Juan Carlos Becerra", "Horizontal balcony lines, black and white"],
    "mono-mirror":    ["1542753172-bcd7253a78a1", "Jonas Off", "Reflective grid facade"],
    "mono-curve":     ["1565371557106-c2abcc6fb36a", "Marina Reizberg", "Curved concrete facade"],
    "mono-tower":     ["1595769557174-77c5002cff45", "Klim Musalimov", "Dark tower against clouds"],
    "mono-facade":    ["1608093792180-305adefec717", "Flow Clark", "Angular concrete facade"],
    "modern-blue":    ["1515263487990-61b07816b324", "Luke van Zyl", "Contemporary building, low angle"],
    "white-modern":   ["1479839672679-a46483c0e7c8", "Joel Filipe", "White modern building and sky"],
    "dark-facade":    ["1619218070141-bcfeb8b93074", "Mark Tryapichnikov", "Dark and white grid facade"],
    "blue-facade":    ["1448630360428-65456885c650", "Étienne Beauregard-Riverin", "Window grid in cool light"],
    "glass-blue":     ["1603779931001-a6b508e5da81", "Adam Ulrich", "Glass facade, overcast"],
    "glass-stone":    ["1524292691042-82ed9c62673b", "Bernard Hermant", "Glass and stone commercial facade"],
    "dark-concrete":  ["1772642986691-bff3d6f9ac6b", "Paul Kottis", "Concrete and glass building"],
    "white-stack":    ["1459767129954-1b1c1f9b9ace", "Grant Lemons", "Stacked white volumes"],
    "angular-dark":   ["1766866771433-c3042a3ce7a3", "Hiroya Nakashima", "Angular building against sky"],
    "mono-wave":      ["1613484259733-383234e8e8af", "Kir Simakov", "Curved white facade at night"],
    "mono-fins":      ["1504802318913-d3f9a487448c", "Ricardo Gomez Angel", "Vertical fins, black and white"],
    "mono-arc":       ["1749090445090-bc84628de6e6", "Victoria Wang", "Converging architectural lines"],
    "mono-ribs":      ["1620047034805-7c49f66518f8", "Amir Hosseini", "Ribbed concrete curve"],
    "mono-chevron":   ["1485797532868-c4401a435f08", "freddie marriage", "Chevron balconies"],
    "mono-sweep":     ["1525367922492-f15fe7b709cb", "Akira Hojo", "Sweeping dark facade"],
    "mono-waveglass": ["1634307449380-3137f7902d30", "Clark Van Der Beken", "Undulating glass facade"],
    "mono-night":     ["1446797376004-9352dfc9f789", "Alex Padurariu", "Tower from below at dusk"]
  };
  G.stockURL = (k, w = 1600) => { const s = G.stock[k]; return !s ? "" : s[0].startsWith("assets/") ? s[0] : `https://images.unsplash.com/photo-${s[0]}?auto=format&fit=crop&w=${w}&q=78`; };
  G.stockImg = (k, o = {}) => {
    const s = G.stock[k]; if (!s) return "";
    const w = o.w || 1600, ws = [Math.round(w / 2), w, Math.round(w * 1.5)];
    if (s[0].startsWith("assets/")) {
      // Local editorial files: responsive pair (-960 and full) when listed, descriptive alt unless decorative
      const alt = o.decorative ? "" : (s[2] || "").replace(/\s*\(.*?\)\s*$/, "");
      const set = s[3] ? `srcset="${s[3].map((x) => `${s[0].replace(/-\d+\.jpg$/, `-${x}.jpg`)} ${x}w`).join(", ")}" sizes="${o.sizes || "100vw"}"` : "";
      return `<img src="${s[0]}" ${set} alt="${alt}" ${o.eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
    }
    return `<img src="${G.stockURL(k, w)}" srcset="${ws.map((x) => `${G.stockURL(k, x)} ${x}w`).join(", ")}" sizes="${o.sizes || "100vw"}" alt="" ${o.eager ? 'fetchpriority="high"' : 'loading="lazy"'} data-credit="${s[1]} / Unsplash">`;
  };
  G.fillStock = (root = document) => $$("[data-stock]", root).forEach((el) => {
    if (el.dataset.filled) return; el.dataset.filled = "1";
    el.insertAdjacentHTML("afterbegin", G.stockImg(el.dataset.stock, { w: +el.dataset.w || 1600, sizes: el.dataset.sizes, eager: el.hasAttribute("data-eager"), decorative: !!el.closest('[aria-hidden="true"]') }));
  });
  // Small row of broker portraits for "Connect With Our Team" style bands
  G.faces = (n = 4) => G.roster.map((id) => G.getBroker(id)).filter(Boolean).slice(0, n).map((b) => `<a class="face portrait" href="broker.html?id=${b.id}" title="${b.name}"><img src="${b.photo}" alt="${b.name}" loading="lazy"></a>`).join("");

  /* ---------- Saved properties (prototype: kept in this visitor's browser; production: account sync) ---------- */
  const FAVK = "gcre-saved";
  G.saved = () => { try { return JSON.parse(localStorage.getItem(FAVK) || "[]").filter((id) => G.getProperty(id)); } catch (e) { return []; } };
  G.isSaved = (id) => G.saved().includes(id);
  G.syncSaved = () => {
    const list = G.saved();
    $$("[data-fav]").forEach((b) => { const on = list.includes(b.dataset.fav), p = G.getProperty(b.dataset.fav); b.setAttribute("aria-pressed", String(on)); b.setAttribute("aria-label", `${on ? "Remove" : "Save"} ${p ? p.name : "property"}${on ? " from saved properties" : ""}`); const t = b.querySelector(".fav__t"); if (t) t.textContent = on ? "Saved" : "Save"; });
    $$(".saved-count").forEach((e) => { e.textContent = list.length; e.hidden = !list.length; });
  };
  G.toggleSaved = (id) => {
    let list = G.saved(); list = list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
    try { localStorage.setItem(FAVK, JSON.stringify(list)); } catch (e) {}
    G.syncSaved(); document.dispatchEvent(new CustomEvent("gcre:saved", { detail: list }));
  };
  G.favBtn = (p, cls = "") => `<button type="button" class="fav ${cls}" data-fav="${p.id}" aria-pressed="${G.isSaved(p.id)}" aria-label="Save ${p.name}">${G.icon.heart}<span class="fav__t">${G.isSaved(p.id) ? "Saved" : "Save"}</span></button>`;
  document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("[data-fav]"); if (!b) return; e.preventDefault(); e.stopPropagation(); G.toggleSaved(b.dataset.fav); }, true);

  /* ---------- Lightbox (any element with data-lightbox="image url") ---------- */
  G.lightbox = function (src, caption, download, dlName) {
    let lb = $("#gLightbox");
    if (!lb) {
      document.body.insertAdjacentHTML("beforeend", `<div class="glb" id="gLightbox" role="dialog" aria-modal="true" aria-label="Image viewer" hidden>
        <div class="glb__bar"><span class="glb__cap"></span><span class="glb__tools"><button type="button" class="glb__zoom">${G.icon.search}<span>Zoom</span></button><a class="glb__dl" href="#">${G.icon.download}<span>Download</span></a><button type="button" class="glb__x" aria-label="Close">${G.icon.close}</button></span></div>
        <div class="glb__stage"><img alt=""></div></div>`);
      lb = $("#gLightbox");
      const close = () => { lb.classList.remove("is-open", "is-zoom"); setTimeout(() => { lb.hidden = true; }, 250); document.documentElement.classList.remove("glb-lock"); if (lb._from) lb._from.focus(); };
      lb.querySelector(".glb__x").addEventListener("click", close);
      lb.querySelector(".glb__zoom").addEventListener("click", () => lb.classList.toggle("is-zoom"));
      lb.querySelector(".glb__stage img").addEventListener("click", () => lb.classList.toggle("is-zoom"));
      lb.querySelector(".glb__stage").addEventListener("click", (e) => { if (e.target === e.currentTarget) close(); });
      document.addEventListener("keydown", (e) => { if (e.key === "Escape" && lb.classList.contains("is-open")) close(); });
    }
    lb._from = document.activeElement;
    const img = lb.querySelector(".glb__stage img"); img.src = src; img.alt = caption || "";
    lb.querySelector(".glb__cap").textContent = caption || "";
    const dl = lb.querySelector(".glb__dl"); dl.hidden = !download; if (download) { dl.href = download; dl.setAttribute("download", dlName || ""); }
    lb.hidden = false; document.documentElement.classList.add("glb-lock");
    requestAnimationFrame(() => { lb.classList.add("is-open"); lb.querySelector(".glb__x").focus(); });
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("[data-lightbox]"); if (!t) return;
    e.preventDefault(); G.lightbox(t.dataset.lightbox, t.dataset.caption, t.dataset.download, t.dataset.dlname);
  });

  /* ---------- Mount ---------- */
  G.mount = function (active, opts = {}) {
    document.body.insertAdjacentHTML("afterbegin", header(active));
    document.body.insertAdjacentHTML("beforeend", (opts.footer === false ? "" : footer()) + modals() + panel()
      + `<div class="fabx" id="fabx"><button class="fab gmark" data-open="contact" aria-label="Talk to a Broker"><span class="gmark__ring" aria-hidden="true"></span><span class="gmark__ring gmark__ring--2" aria-hidden="true"></span><img class="gmark__img" src="assets/brand/mark-circle.png" alt=""><span class="fab__t">Talk to a Broker</span></button><div class="fabx__acts" role="group" aria-label="Quick broker contact"><a class="fabx__a" href="tel:+12167658000">${G.icon.phone}<span>Call a Broker</span></a><button type="button" class="fabx__a" data-open="contact" data-topic="email">${G.icon.doc}<span>Email a Broker</span></button></div></div>`);
    G.fillStock(document);
    wire();
    G.setTheme(initial);
    G.setType(initialType);
    if (store.get("gcre-flags") === "0") toggleFlags(false);
    G.syncSaved();
    requestAnimationFrame(() => document.body.classList.add("is-loaded"));
  };

  function toggleFlags(on) {
    document.body.classList.toggle("hide-flags", !on);
    const s = $("#flagSwitch"); if (s) s.setAttribute("aria-checked", String(on));
    store.set("gcre-flags", on ? "1" : "0");
  }

  function wire() {
    // header scroll states
    const h = $("#siteHeader"); let lastY = 0;
    const onScroll = () => {
      const y = window.scrollY;
      h.classList.toggle("is-solid", y > 40 || document.body.classList.contains("force-solid"));
      h.classList.toggle("is-hidden", y > 600 && y > lastY + 4 && !document.body.classList.contains("no-hide"));
      if (y < lastY - 4) h.classList.remove("is-hidden");
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

    // drawer
    const drawer = $("#drawer");
    $$("[data-open-drawer]").forEach((b) => b.addEventListener("click", () => { drawer.classList.add("is-open"); drawer.setAttribute("aria-hidden", "false"); }));
    $$("[data-close-drawer], #drawer nav a").forEach((b) => b.addEventListener("click", () => { drawer.classList.remove("is-open"); drawer.setAttribute("aria-hidden", "true"); }));

    // search overlay with live results
    const so = $("#searchOverlay"), q = $("#overlayQ"), res = $("#overlayResults");
    const openSearch = () => { so.classList.add("is-open"); setTimeout(() => q.focus(), 60); renderOverlay(""); };
    const closeSearch = () => so.classList.remove("is-open");
    $$("[data-open-search]").forEach((b) => b.addEventListener("click", openSearch));
    $$("[data-close-search]").forEach((b) => b.addEventListener("click", closeSearch));
    function renderOverlay(term) {
      const list = G.search(term).slice(0, 6);
      res.innerHTML = list.map((p) => `<a href="${G.propURL(p)}"><img src="${G.thumb(p, "cover") || "assets/brand/logo-mark.png"}" alt=""><span><span class="sr-name">${p.name}</span><br><span class="muted" style="color:var(--c-on-dark-muted)">${p.address}, ${p.city}, ${p.state}</span></span><span class="label">For ${p.deal}</span></a>`).join("") || `<p class="muted" style="color:var(--c-on-dark-muted)">No matches. Try a city such as “Aurora” or a type such as “retail”.</p>`;
    }
    q.addEventListener("input", () => renderOverlay(q.value));

    // modals
    G.wireOpeners(document);
    $$("[data-close-modal]").forEach((b) => b.addEventListener("click", () => b.closest(".modal").classList.remove("is-open")));
    $$(".modal").forEach((m) => m.addEventListener("click", (e) => { if (e.target === m) m.classList.remove("is-open"); }));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { $$(".modal.is-open").forEach((m) => m.classList.remove("is-open")); closeSearch(); drawer.classList.remove("is-open"); $("#pp").classList.remove("is-open"); }
      if (e.key === "/" && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
    });
    G.wireForms(document);
    const i7 = $("#i7"); if (i7) i7.addEventListener("change", () => { $("#mi-title").textContent = TOPIC[i7.value][0]; $("#i8w").hidden = !(i7.value === "tour" || i7.value === "callback"); });

    // presentation panel
    const pp = $("#pp");
    const ppSet = (o) => { pp.classList.toggle("is-open", o); pp.querySelector(".pp__toggle").setAttribute("aria-expanded", String(o)); };
    pp.querySelector(".pp__toggle").addEventListener("click", () => ppSet(!pp.classList.contains("is-open")));
    pp.querySelector(".pp__close").addEventListener("click", () => ppSet(false));
    // Close when the visitor clicks or taps anywhere outside the panel, so the page can be scrolled and used
    document.addEventListener("pointerdown", (e) => { if (pp.classList.contains("is-open") && !pp.contains(e.target)) ppSet(false); });
    $$(".pp__opt").forEach((b) => b.addEventListener("click", () => G.setTheme(b.dataset.theme)));
    $$(".pp__type").forEach((b) => b.addEventListener("click", () => G.setType(b.dataset.type)));
    $$(".pp__tabs [role=tab]").forEach((t) => t.addEventListener("click", () => {
      $$(".pp__tabs [role=tab]").forEach((x) => x.setAttribute("aria-selected", String(x === t)));
      $$(".pp__pane").forEach((p) => { p.hidden = p.dataset.pane !== t.dataset.tab; });
    }));
    wireDescribe();
    const ms = $("#mapSwitch"); if (ms) { ms.setAttribute("aria-checked", String(G.mapVariant() === "noir")); ms.addEventListener("click", () => { const on = ms.getAttribute("aria-checked") !== "true"; ms.setAttribute("aria-checked", String(on)); G.setMapVariant(on ? "noir" : "light"); }); }
    // phones: the floating broker button appears once the visitor scrolls past the first screen
    document.body.classList.add("fab-on");
    // Avoid two identical Talk to a Broker controls on screen at once
    const inPage = $$(".ins-soon__act");
    if (inPage.length && "IntersectionObserver" in window) { const vis = new Set(); const io = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? vis.add(e.target) : vis.delete(e.target))); document.body.classList.toggle("fab-dup", vis.size > 0); }, { threshold: 0.2 }); inPage.forEach((el) => io.observe(el)); }
    $("#flagSwitch").addEventListener("click", (e) => toggleFlags(e.currentTarget.getAttribute("aria-checked") !== "true"));
    const tint = (on) => { document.documentElement.setAttribute("data-portrait", on ? "tint" : "mono"); $("#tintSwitch").setAttribute("aria-checked", String(on)); store.set("gcre-portrait", on ? "tint" : "mono"); };
    tint(store.get("gcre-portrait") === "tint");
    $("#tintSwitch").addEventListener("click", (e) => tint(e.currentTarget.getAttribute("aria-checked") !== "true"));

    G.reveal(document);
  }

  G.wireOpeners = function (root) {
    $$("[data-open]", root).forEach((el) => {
      if (el.dataset.wired) return; el.dataset.wired = "1";
      el.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); G.openModal(el.dataset.open, el.dataset.prop, el.dataset.topic); });
    });
  };

  function wireDescribe() {
    const f = $("#describeForm"); if (!f) return;
    const ta = $("#dq"), chips = $("#dqChips");
    const upd = () => { const c = G.queryChips(G.parseQuery(ta.value)); chips.innerHTML = c.length ? c.map((x) => `<span class="chip">${x}</span>`).join("") : `<span class="muted">${ta.value.trim() ? "All properties (add a place, size or use)" : "Start typing…"}</span>`; };
    ta.addEventListener("input", upd);
    f.querySelectorAll(".describe__eg button").forEach((b) => b.addEventListener("click", () => { ta.value = b.textContent; upd(); ta.focus(); }));
    f.addEventListener("submit", (e) => { e.preventDefault(); if (!ta.value.trim()) { ta.focus(); return; } location.href = G.queryURL(G.parseQuery(ta.value), ta.value.trim()); });
  }
  G.wireForms = function (root) {
    $$("form[data-demo-form]", root).forEach((f) => f.addEventListener("submit", (e) => {
      e.preventDefault();
      if (f.classList.contains("newsletter")) { f.innerHTML = `<span class="form-done">${document.documentElement.classList.contains("is-client") ? (f.dataset.done || "Thank you for subscribing.") : "Thank you for subscribing."}</span>`; return; }
      // Inline validation (forms marked novalidate handle their own messages)
      f.querySelectorAll(".err").forEach((x) => x.remove());
      const bad = Array.from(f.querySelectorAll("input, select, textarea")).filter((el) => !el.checkValidity());
      if (bad.length) {
        bad.forEach((el) => {
          el.classList.add("was-validated");
          const msg = el.validity.valueMissing ? "Required" : el.validity.typeMismatch ? "Enter a valid email address" : el.validity.patternMismatch ? "Numbers only" : "Check this field";
          el.closest(".fld")?.insertAdjacentHTML("beforeend", `<div class="err" role="alert">${msg}</div>`);
          el.addEventListener("input", () => { if (el.checkValidity()) { el.classList.remove("was-validated"); el.closest(".fld")?.querySelector(".err")?.remove(); } }, { once: false });
        });
        bad[0].focus(); return;
      }
      if (document.documentElement.classList.contains("is-client")) {
        const fs = f.querySelector(".form-success");
        if (fs) fs.innerHTML = `<strong style="font-family:var(--font-head2);font-weight:var(--head2-weight);font-size:1.2rem">Thank you</strong><p class="muted" style="margin:.4rem 0 0">Thank you. Online submissions are not active in this preview, so nothing was sent. Please call 216.765.8000 or email <a href="mailto:brokerage@guggenheiminc.com">brokerage@guggenheiminc.com</a> and a Guggenheim broker will respond.</p>`;
      }
      f.classList.add("is-sent");
    }));
  };

  const TOPIC = { info: ["Request Information", "Space requirements, timing, use…"], tour: ["Schedule a Tour", "Preferred dates, number of attendees, anything we should prepare…"], callback: ["Request a Callback", "Best number and time to reach you, and what you'd like to discuss…"], brochure: ["Request a Brochure", "Anything specific you'd like included…"] };
  G.openModal = function (name, propId, topic) {
    const m = $("#modal-" + name); if (!m) return;
    const f = m.querySelector("form"); if (f) { f.classList.remove("is-sent"); f.reset(); }
    if (name === "list-property") {
      const vac = topic === "vacancy";
      $("#ml-title").textContent = vac ? "Send Us a Vacancy" : "List Your Property with Guggenheim";
      $("#mlType").value = vac ? "vacancy" : "list-property";
      $("#l5").value = vac ? "Lease" : "Lease";
      m.querySelector(".label.label--accent").textContent = vac ? "For Property Managers" : "Send Us a Property";
    }
    if (name === "inquiry") {
      const p = propId && G.getProperty(propId), t = TOPIC[topic] ? topic : "info";
      $("#mi-title").textContent = TOPIC[t][0];
      $("#i7").value = t; $("#i6").placeholder = TOPIC[t][1];
      $("#i8w").hidden = !(t === "tour" || t === "callback");
      $("#mi-prop").textContent = p ? `${p.name}, ${p.address}, ${p.city}, ${p.state}` : "";
      const b = p && p.brokers && G.getBroker(p.brokers[0]);
      $("#mi-broker").innerHTML = b ? `<img src="${b.photo}" alt=""><span><small>Listing broker</small><b>${b.name}</b><a href="${G.tel(b.phone)}">${b.phone}</a></span>` : (p ? `<img src="assets/brand/mark-circle.png" alt=""><span><small>Main office</small><b>Guggenheim Commercial Real Estate Group</b><a href="tel:+12167658000">216.765.8000</a></span>` : "");
    }
    m.classList.add("is-open");
    if (name === "contact") {
      const goForm = () => { const f2 = $("#bkForm"); f2.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); let n = 0; const tryF = () => { const c = $("#c1"); c.focus({ preventScroll: true }); if (document.activeElement !== c && ++n < 15) setTimeout(tryF, 100); }; setTimeout(tryF, 200); };
      const be = $("#bkEmail"); if (be && !be.dataset.wired) { be.dataset.wired = "1"; be.addEventListener("click", goForm); }
      if (topic === "email") { setTimeout(goForm, 120); return; }
      setTimeout(() => { const first = m.querySelector(".bk-choose__a"); first && first.focus({ preventScroll: true }); }, 80);
      return;
    }
    setTimeout(() => { const i = m.querySelector("input,select,textarea"); i && i.focus(); }, 80);
  };

  /* ---------- Reveal on scroll ---------- */
  // Returning to a page (back button / bfcache) must never leave content hidden
  addEventListener("pageshow", () => $$("[data-reveal]").forEach((e) => { if (e.getBoundingClientRect().top < innerHeight) e.classList.add("is-in"); }));
  G.reveal = function (root) {
    const els = $$("[data-reveal]:not(.is-in)", root);
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("is-in")); return; }
    els.forEach((e) => { if (e.getBoundingClientRect().bottom < 0) e.classList.add("is-in"); });
    const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach((e) => io.observe(e));
  };

  /* ---------- Search (shared by overlay, home and search page) ---------- */
  G.search = function (term) {
    const t = (term || "").trim().toLowerCase();
    if (!t) return G.properties.slice();
    const words = t.split(/\s+/);
    return G.properties.filter((p) => {
      const hay = [p.name, p.tagline, p.address, p.city, p.state, p.zip, p.region, p.county, p.type, p.subtype, p.deal, "for " + p.deal, (p.highlights || []).join(" ")].join(" ").toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  };

  /* ---------- Maps: brand-toned vector basemap (revision 6) ----------
     MapLibre GL renders OpenFreeMap vector tiles inside Leaflet, so markers,
     popups, filtering and list sync are unchanged. Every layer is re-toned
     from the active palette's tokens:
     streets lighter than blocks, water deepest, restrained parks, light labels,
     no POI icons or shields. "noir" (default) or "light" basemap; internal
     switch in the Color + Type panel. Aerial view = Esri World Imagery. */
  const STYLE_URL = { noir: "https://tiles.openfreemap.org/styles/dark", light: "https://tiles.openfreemap.org/styles/positron" };
  const RASTER = {
    streets: ["https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}"],
    satellite: ["https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}"]
  };
  const hasGL = (() => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch (e) { return false; } })();
  G.mapVariant = () => (store.get("gcre-map2") === "noir" ? "noir" : "light");
  const tok = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim() || "#000000";
  const hex = (h) => { h = h.replace("#", ""); if (h.length === 3) h = h.split("").map((c) => c + c).join(""); return [0, 2, 4].map((i) => parseInt(h.substr(i, 2), 16)); };
  const mix = (a, b, t) => { const A = hex(a), B = hex(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join(""); };
  function mapPalette(variant) {
    const deep = tok("--a-deep"), rich = tok("--a-rich"), soft = tok("--a-soft"), mist = tok("--a-mist");
    if (variant === "light") {
      // Cool neutral land, muted blue water, white local streets with a hairline
      // casing, blue-gray highways that read at a glance, quiet labels.
      const land = mix("#F1F3F5", soft, .07);
      const water = mix(soft, "#ffffff", .32);
      return { land, landUse: mix(land, deep, .018), water, waterLine: mix(water, deep, .14), park: mix(land, "#A9BCAE", .16), building: mix(land, deep, .055), buildingLine: mix(land, deep, .09),
        roadMinor: "#ffffff", roadMid: "#ffffff", roadMajor: mix(soft, deep, .2), casing: mix(land, deep, .12), path: mix(land, deep, .07), rail: mix(land, deep, .2), boundary: mix(land, deep, .38),
        labelMinor: mix(deep, "#ffffff", .45), labelMajor: mix(deep, "#ffffff", .08), labelWater: mix(deep, soft, .35), halo: mix(land, "#ffffff", .5) };
    }
    const land = mix(deep, rich, .7);
    return { land, landUse: mix(land, "#ffffff", .02), water: mix(deep, "#000000", .3), park: mix(land, soft, .06), building: mix(land, soft, .1), buildingLine: mix(land, soft, .14),
      roadMinor: mix(land, soft, .15), roadMid: mix(land, soft, .34), roadMajor: mix(land, soft, .62), casing: land, path: mix(land, soft, .13), rail: mix(land, soft, .2), boundary: mix(land, soft, .35), waterLine: mix(deep, soft, .18),
      labelMinor: mix(soft, land, .25), labelMajor: mix(mist, "#ffffff", .5), labelWater: mix(soft, land, .35), halo: land };
  }
  function retone(mm, variant) {
    const st = mm.getStyle(); if (!st) return;
    const P = mapPalette(variant);
    const has = (id, ...k) => k.some((x) => id.includes(x));
    st.layers.forEach((l) => {
      const id = l.id.toLowerCase();
      const set = (p, v) => { try { mm.setPaintProperty(l.id, p, v); } catch (e) {} };
      const hide = () => { try { mm.setLayoutProperty(l.id, "visibility", "none"); } catch (e) {} };
      if (l.type === "background") set("background-color", P.land);
      else if (l.type === "fill") {
        if (has(id, "water", "ocean", "lake", "river")) { set("fill-color", P.water); set("fill-opacity", 1); }
        else if (has(id, "park", "grass", "wood", "forest", "golf", "cemetery", "pitch", "landcover", "vegetation", "scrub")) { set("fill-color", P.park); set("fill-opacity", 1); }
        else if (has(id, "building")) { set("fill-color", P.building); set("fill-outline-color", P.buildingLine); set("fill-opacity", 1); }
        else { set("fill-color", P.landUse); set("fill-opacity", 1); }
      } else if (l.type === "fill-extrusion") hide();
      else if (l.type === "line") {
        set("line-opacity", 1);
        if (has(id, "casing", "-case")) set("line-color", P.casing);
        else if (has(id, "water", "river", "stream", "canal")) set("line-color", P.waterLine);
        else if (has(id, "admin", "boundary")) { set("line-color", P.boundary); set("line-opacity", .4); }
        else if (has(id, "rail", "transit")) set("line-color", P.rail);
        else if (has(id, "motorway", "trunk", "major")) set("line-color", P.roadMajor);
        else if (has(id, "primary", "secondary")) set("line-color", P.roadMid);
        else if (has(id, "path", "pedestrian", "footway", "cycle", "steps", "track")) set("line-color", P.path);
        else if (has(id, "road", "street", "tertiary", "minor", "service", "bridge", "tunnel", "link", "highway")) set("line-color", P.roadMinor);
        else if (has(id, "building")) set("line-color", P.buildingLine);
        else if (has(id, "aeroway", "runway", "taxiway")) set("line-color", P.roadMid);
      } else if (l.type === "symbol") {
        if (has(id, "poi", "transit", "aerialway", "housenumber", "shield", "oneway", "ferry", "airport")) { hide(); return; }
        const place = has(id, "place", "city", "town", "village", "neighbourhood", "suburb", "state", "country");
        set("text-color", has(id, "water", "marine") ? P.labelWater : place ? P.labelMajor : P.labelMinor);
        set("text-halo-color", P.halo); set("text-halo-width", 1.4); set("text-halo-blur", .4); set("icon-opacity", 0);
      } else if (l.type === "circle" || l.type === "heatmap") hide();
    });
  }
  G.createMap = function (el, opts = {}) {
    if (!window.L) {
      el.insertAdjacentHTML("beforeend", `<div class="map-fallback"><div><div class="label">Interactive Map</div><p>The live map needs an internet connection.<br>Listings and filters continue to work offline.</p></div></div>`);
      return null;
    }
    const map = L.map(el, { zoomControl: opts.zoom !== false, scrollWheelZoom: !!opts.scroll, attributionControl: true, zoomSnap: 0.25, maxZoom: 19, minZoom: 4 });
    if (opts.zoom !== false) map.zoomControl.setPosition("topright");
    map.attributionControl.setPrefix(false);
    map.on("popupopen", (e) => { el.classList.add("has-popup"); G.wireOpeners(e.popup.getElement()); }); map.on("popupclose", () => el.classList.remove("has-popup"));
    let layers = [];
    map.setStyle = (style) => {
      layers.forEach((l) => map.removeLayer(l)); layers = []; map._mm = null;
      const sat = style === "satellite", variant = G.mapVariant();
      document.documentElement.setAttribute("data-map", variant);
      if (!sat && hasGL && L.maplibreGL) {
        const gl = L.maplibreGL({ style: STYLE_URL[variant], attribution: '<a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a> © <a href="https://www.openmaptiles.org/" target="_blank" rel="noopener">OpenMapTiles</a> Data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>' }).addTo(map);
        // Leaflet defers onAdd until the map has a view, so hook the GL map when it exists
        const hook = () => {
          const mm = gl.getMaplibreMap && gl.getMaplibreMap(); if (!mm || mm._gcre) return; mm._gcre = 1; map._mm = mm;
          const go = () => retone(mm, variant);
          if (mm.isStyleLoaded()) go(); mm.on("load", go); mm.on("styledata", () => { if (!mm._toned) { mm._toned = 1; go(); } });
        };
        gl.on("add", hook); hook();
        layers = [gl];
      } else if (sat && hasGL && L.maplibreGL) {
        // Aerial: Esri World Imagery drawn by MapLibre. On high-density screens each tile is laid out at
        // 128 CSS px so the imagery is fetched one zoom level deeper (full device resolution, no upscaling).
        // Labels and major roads are crisp vector layers from the same OpenFreeMap source as the standard map.
        const [base] = RASTER.satellite;
        const ts = (window.devicePixelRatio || 1) >= 1.5 ? 128 : 256;
        const gl = L.maplibreGL({ attribution: 'Imagery © Esri, Maxar, Earthstar Geographics | Labels <a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a> © OpenMapTiles © OpenStreetMap', style: { version: 8,
          glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
          sources: { img: { type: "raster", tiles: [base], tileSize: ts, maxzoom: 19 } },
          layers: [
            { id: "bg", type: "background", paint: { "background-color": "#27303a" } },
            { id: "img", type: "raster", source: "img", paint: { "raster-saturation": -0.62, "raster-contrast": 0.16, "raster-brightness-min": 0.05, "raster-brightness-max": 0.97, "raster-hue-rotate": 12, "raster-fade-duration": 120, "raster-resampling": "linear" } }
          ] } }).addTo(map);
        const addLabels = (mm) => fetch(STYLE_URL.light).then((r) => r.json()).then((st) => {
          if (mm.getSource("omt")) return;
          mm.addSource("omt", st.sources.openmaptiles);
          const halo = { "text-color": "#ffffff", "text-halo-color": "rgba(10,16,24,.85)", "text-halo-width": 1.4, "text-halo-blur": .4 };
          [
            { id: "roads-major", type: "line", source: "omt", "source-layer": "transportation", minzoom: 9, filter: ["match", ["get", "class"], ["motorway", "trunk"], true, false], paint: { "line-color": "rgba(255,255,255,.55)", "line-width": ["interpolate", ["linear"], ["zoom"], 9, .6, 14, 2.2] } },
            { id: "roads-primary", type: "line", source: "omt", "source-layer": "transportation", minzoom: 12, filter: ["match", ["get", "class"], ["primary", "secondary"], true, false], paint: { "line-color": "rgba(255,255,255,.35)", "line-width": ["interpolate", ["linear"], ["zoom"], 12, .5, 16, 1.6] } },
            { id: "water-names", type: "symbol", source: "omt", "source-layer": "water_name", layout: { "text-field": ["get", "name:latin"], "text-font": ["Noto Sans Italic"], "text-size": 13, "text-letter-spacing": .2 }, paint: { ...halo, "text-color": "#dfe8f2" } },
            { id: "road-names", type: "symbol", source: "omt", "source-layer": "transportation_name", minzoom: 13, filter: ["match", ["get", "class"], ["motorway", "trunk", "primary", "secondary", "tertiary"], true, false], layout: { "symbol-placement": "line", "text-field": ["get", "name:latin"], "text-font": ["Noto Sans Regular"], "text-size": 11 }, paint: halo },
            { id: "place-village", type: "symbol", source: "omt", "source-layer": "place", minzoom: 11, filter: ["==", ["get", "class"], "village"], layout: { "text-field": ["get", "name:latin"], "text-font": ["Noto Sans Regular"], "text-size": 11 }, paint: halo },
            { id: "place-town", type: "symbol", source: "omt", "source-layer": "place", minzoom: 8, filter: ["==", ["get", "class"], "town"], layout: { "text-field": ["get", "name:latin"], "text-font": ["Noto Sans Regular"], "text-size": ["interpolate", ["linear"], ["zoom"], 8, 11, 13, 14] }, paint: halo },
            { id: "place-city", type: "symbol", source: "omt", "source-layer": "place", filter: ["==", ["get", "class"], "city"], layout: { "text-field": ["get", "name:latin"], "text-font": ["Noto Sans Bold"], "text-size": ["interpolate", ["linear"], ["zoom"], 6, 12, 12, 17], "text-transform": "uppercase", "text-letter-spacing": .08 }, paint: halo }
          ].forEach((l) => mm.addLayer(l));
        }).catch(() => {});
        const hook = () => { const mm = gl.getMaplibreMap && gl.getMaplibreMap(); if (!mm || mm._gcreSat) return; mm._gcreSat = 1; if (mm.isStyleLoaded()) addLabels(mm); else mm.once("load", () => addLabels(mm)); };
        gl.on("add", hook); hook();
        layers = [gl];
      } else {
        const [base, ref] = sat ? RASTER.satellite : RASTER.streets;
        layers = [L.tileLayer(base, { maxZoom: 19, attribution: sat ? "Imagery © Esri, Maxar, Earthstar Geographics" : "Basemap © Esri" }).addTo(map)];
        if (ref) layers.push(L.tileLayer(ref, { maxZoom: 19 }).addTo(map));
      }
      map._style = sat ? "satellite" : "map";
      el.classList.toggle("map--sat", sat);
      el.classList.toggle("map--noir", !sat && variant === "noir");
      el.classList.toggle("map--light", !sat && variant === "light");
    };
    map.setStyle(opts.style === "satellite" ? "satellite" : "map");
    // Keep the view correct when the container is laid out / resized later
    map.fitTo = (bounds, o) => { map._fit = [bounds, o]; map.invalidateSize(false); map.fitBounds(bounds, o); };
    if ("ResizeObserver" in window) {
      let w = 0, h = 0;
      new ResizeObserver(([e]) => {
        const r = e.contentRect; if (!r.width || !r.height || (r.width === w && r.height === h)) return;
        const first = !w; w = r.width; h = r.height; map.invalidateSize(false);
        if (map._fit && first) map.fitBounds(map._fit[0], map._fit[1]);
      }).observe(el);
    }
    (G._maps = G._maps || []).push(map);
    return map;
  };
  // Re-tone live maps when the palette changes; rebuild when the variant changes
  document.addEventListener("gcre:theme", () => (G._maps || []).forEach((m) => { if (m._mm && m._mm.isStyleLoaded()) retone(m._mm, G.mapVariant()); }));
  G.setMapVariant = (v) => { store.set("gcre-map2", v); (G._maps || []).forEach((m) => { if (m._style !== "satellite") m.setStyle("map"); }); };
  // Information markers: compact pills with available SF (lease) or asking price (sale),
  // a photographic preview on hover / selection. Class "pin" keeps list sync working.
  const kfmt = (n) => (n >= 1000 ? (n / 1000).toFixed(n < 10000 ? 1 : 0).replace(/\.0$/, "") + "K" : String(n));
  G.markerValue = function (p) {
    if (p.deal === "Sale") {
      const n = parseFloat(String(p.price).replace(/[^0-9.]/g, ""));
      if (n >= 1e6) return "$" + (n / 1e6).toFixed(n < 1e7 ? 2 : 1).replace(/0$/, "").replace(/\.$/, "") + "M";
      if (n >= 1e3) return "$" + Math.round(n / 1e3) + "K";
      return "Inquire";
    }
    if (p.sfMin && p.sfMax) return (p.sfMin === p.sfMax ? kfmt(p.sfMax) : `${kfmt(p.sfMin)}–${kfmt(p.sfMax)}`) + " SF";
    return p.sfLabel;
  };
  G.pinIcon = function (p) {
    const sale = p.deal === "Sale";
    return L.divIcon({ className: "", iconSize: [0, 0], html: `<div class="pin mk ${sale ? "is-sale" : ""}" data-id="${p.id}"><span class="mk__pill"><span class="mk__k">${sale ? "Sale" : "Lease"}</span><span class="mk__v">${G.markerValue(p)}</span></span><span class="mk__tip"></span><span class="mk__prev" aria-hidden="true">${p.photos[0] ? `<img src="${p.photos[0]}" alt="" loading="lazy">` : ""}<span class="mk__prev-b"><b>${p.name}</b><span>${p.city}, ${p.state}</span></span></span></div>` });
  };
  // Refined clustering (falls back to a plain layer group if the plugin is unavailable)
  G.cluster = function (map) {
    if (!window.L || !L.markerClusterGroup) return L.layerGroup().addTo(map);
    return L.markerClusterGroup({ maxClusterRadius: 72, showCoverageOnHover: false, spiderfyOnMaxZoom: true, disableClusteringAtZoom: 12,
      iconCreateFunction: (c) => L.divIcon({ className: "", iconSize: [0, 0], html: `<div class="mk-cluster"><span>${c.getChildCount()}</span></div>` }) }).addTo(map);
  };
  // Guggenheim office: original symbol with a refined, legible label
  G.officeMarker = function (map) {
    const m = L.marker([41.3898, -81.4412], { zIndexOffset: 2000, keyboard: true, title: "Guggenheim Commercial Real Estate Group, Solon office", alt: "Guggenheim office, Solon", riseOnHover: true,
      icon: L.divIcon({ className: "office-icon", iconSize: [0, 0], html: `<div class="office-mk"><span class="office-mk__card"><img src="assets/brand/logo-mark.png" alt=""><span><b>Guggenheim</b><small>Solon Office</small></span><i class="office-mk__plus" aria-hidden="true"></i></span><span class="office-mk__tip"></span></div>` }) }).addTo(map);
    m.bindPopup(`<div class="office-pop"><img src="assets/brand/mark-circle.png" alt=""><div><strong>Guggenheim Commercial Real Estate Group</strong><address>30775 Bainbridge Road, Suite 210<br>Solon, OH 44139</address><a class="office-pop__l" href="${G.tel("216.765.8000")}">${G.icon.phone}<span>216.765.8000</span></a><a class="office-pop__l" href="mailto:brokerage@guggenheiminc.com">${G.icon.doc}<span>brokerage@guggenheiminc.com</span></a><a class="office-pop__l" href="https://www.google.com/maps/search/?api=1&query=30775+Bainbridge+Rd+Suite+210+Solon+OH+44139" target="_blank" rel="noopener">${G.icon.map}<span>Directions</span></a></div></div>`,
      { maxWidth: 360, minWidth: 330, offset: [0, -46], className: "office-popup", autoPanPadding: [24, 24] });
    // Hover opens it; leaving both the marker and the card closes it after a short pause.
    // Click or tap opens and pins the card (Leaflet's default click would toggle it closed after a hover).
    let t, pinned = false;
    const keep = () => clearTimeout(t), drop = () => { clearTimeout(t); if (!pinned) t = setTimeout(() => m.closePopup(), 450); };
    m.off("click", m._openPopup);
    m.on("click", (e) => { if (e.originalEvent) L.DomEvent.stop(e.originalEvent); keep(); pinned = true; m.openPopup(); });
    m.on("popupclose", () => { pinned = false; });
    m.on("mouseover", () => { keep(); m.openPopup(); });
    m.on("mouseout", drop);
    m.on("popupopen", (e) => { const el = e.popup.getElement(); if (!el || el._wired) return; el._wired = true; el.addEventListener("mouseenter", keep); el.addEventListener("mouseleave", drop); });
    // Keyboard: the marker is focusable; Enter or Space opens the card
    const icon = m.getElement && m.getElement();
    if (icon) { icon.setAttribute("role", "button"); icon.setAttribute("aria-label", "Guggenheim office, Solon. Show address and contact details"); icon.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); m.openPopup(); } }); }
    return m;
  };
  G.streetView = (p) => { const g = p.sv || [p.lat, p.lng]; return `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${g[0]},${g[1]}`; };
  G.quickActions = function (p, cls = "") {
    const d = (p.docs || [])[0];
    const bro = !d ? `<a class="qa__btn" href="#" data-open="inquiry" data-prop="${p.id}" data-topic="brochure">${G.icon.doc}<span class="qa__l">Request Brochure</span><span class="qa__s">Brochure</span></a>`
      : d.gated ? `<a class="qa__btn" href="#" data-open="om">${G.icon.doc}<span class="qa__l">Request ${d.label}</span><span class="qa__s">${d.label === "Offering Memorandum" ? "OM" : "Brochure"}</span></a>`
      : `<a class="qa__btn is-download" href="${d.file}" download>${G.icon.download}<span class="qa__l">Download Brochure</span><span class="qa__s">Brochure</span></a>`;
    return `<div class="qa ${cls}" role="group" aria-label="Actions for ${p.name}">
      <a class="qa__btn" href="#" data-open="inquiry" data-prop="${p.id}" data-topic="tour">${G.icon.calendar}<span class="qa__l">Schedule a Tour</span><span class="qa__s">Tour</span></a>${bro}<a class="qa__btn" href="#" data-open="inquiry" data-prop="${p.id}" data-topic="callback">${G.icon.phone}<span class="qa__l">Request a Callback</span><span class="qa__s">Callback</span></a></div>`;
  };
  // One property card everywhere (homepage rail, broker listings, related properties):
  // photo, deal and type, name, location, key figure, then the same quick actions as search rows.
  G.cardHTML = function (p) {
    return `<article class="pcard">${G.favBtn(p, "fav--card")}
      ${G.coverHTML(p, "photo", { tag: false })}
      <div class="pcard__body">
        <div class="pcard__meta"><span>${G.classLine(p)}</span>${p.offering ? `<span class="pcard__off">${p.offering}</span>` : ""}</div>
        <h3 class="pcard__name"><a class="pcard__link" href="${G.propURL(p)}">${p.name}</a></h3>
        <div class="pcard__loc"><span>${p.subtype}</span><i aria-hidden="true">|</i><span>${p.city}, ${p.state}</span></div>
        <div class="pcard__fig"><span class="pcard__k">${p.deal === "Sale" ? "Price" : "Available"}</span><span class="num">${p.deal === "Sale" ? p.price : p.sfLabel}</span></div>
        ${G.quickActions(p, "qa--card")}
      </div>
    </article>`;
  };
  G.popupHTML = function (p) {
    return `<div class="map-pop">${G.favBtn(p, "fav--pop")}${G.coverHTML(p, "cover")}<div class="map-pop__body"><div class="label muted">For ${p.deal} | ${p.subtype}</div><strong>${p.name}</strong><div class="muted">${p.city}, ${p.state}</div>
      <div class="map-pop__foot"><span class="num" style="font-size:1.05rem">${p.deal === "Sale" ? p.price : p.sfLabel}</span><a class="link-arrow" href="${G.propURL(p)}">View Property ${G.icon.arrow}</a></div><a class="pop-sv" href="${G.streetView(p)}" target="_blank" rel="noopener">${G.icon.map} Street View</a>${G.quickActions(p, "qa--pop")}</div></div>`;
  };
})();
