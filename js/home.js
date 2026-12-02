/* Homepage behaviour (revision 6) */
(function () {
  const G = GCRE, $ = G.$, $$ = G.$$;
  G.mount("home");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Hero headline options (internal preview: ?headline=1…5) ---------- */
  const HEADLINES = [
    ["Local Expertise", "Exceptional Perspective"],
    ["Real Estate", "With Perspective"],
    ["Market Knowledge", "Meaningful Opportunities"],
    ["Expertise That Moves", "Business Forward"],
    ["A Better Perspective on", "Commercial Real Estate"]
  ];
  const hv = parseInt(new URLSearchParams(location.search).get("headline"), 10);
  if (hv >= 1 && hv <= HEADLINES.length) {
    const [a, b] = HEADLINES[hv - 1];
    $("#hxTitle").innerHTML = `<span>${a}</span><span class="hx__accent">${b}</span>`;
  }

  /* ---------- Hero layout: cinematic (default) or split (?hero=split) ---------- */
  const heroEl = $("#hero");
  if (new URLSearchParams(location.search).get("hero") === "split") heroEl.dataset.layout = "split";
  requestAnimationFrame(() => heroEl.classList.add("is-ready"));


  /* ---------- Featured properties (verified listing data only) ---------- */
  // Background = licensed editorial architecture (never presented as a listing).
  // The featured-property card carries the actual listing photograph.
  const slides = [
    { id: "barrington-town-center-sale", img: G.getProperty("barrington-town-center-sale").photos[0], env: "mono-tower" },
    { id: "mentor-paige-place", img: G.getProperty("mentor-paige-place").photos[0] },
    { id: "artesian-square", img: G.getProperty("artesian-square").photos[0], env: "modern-blue" },
    { id: "forest-hills-shopping-center", img: G.getProperty("forest-hills-shopping-center").photos[0], env: "white-modern" },
    { id: "eastwood-square", img: G.getProperty("eastwood-square").photos[0], env: "dark-concrete" },
    { id: "ten60-bolivar", img: G.getProperty("ten60-bolivar").photos[0], env: "mono-curve" }
  ].filter((s) => G.getProperty(s.id));
  const media = $("#heroMedia"), dots = $("#heroDots");
  // One architectural photograph (supplied stock, editorial only) under a continuous navy-to-blue treatment
  media.innerHTML = `<div class="hx__slide is-active">${G.stockImg("ed-hero", { w: 2600, eager: true, decorative: true, sizes: "100vw" })}</div>`;
  dots.innerHTML = slides.map((s, i) => `<button role="tab" aria-label="Show ${G.getProperty(s.id).name}" class="${i === 0 ? "is-active" : ""}"><span></span></button>`).join("");
  $("#heroTotal").textContent = String(slides.length).padStart(2, "0");
  let cur = 0, timer;
  function show(i) {
    const prev = cur;
    cur = (i + slides.length) % slides.length;

    $$("button", dots).forEach((el, k) => { el.classList.remove("is-active"); void el.offsetWidth; el.classList.toggle("is-active", k === cur); el.setAttribute("aria-selected", String(k === cur)); });
    const p = G.getProperty(slides[cur].id);
    const card = $(".hx__card"); card.classList.remove("is-swap"); void card.offsetWidth; card.classList.add("is-swap");
    $("#heroCapMeta").textContent = `Featured | For ${p.deal}`;
    $("#heroStatus").hidden = !G.isJustListed(p);
    const a = $("#heroCapLink"); a.textContent = p.name; a.href = G.propURL(p);
    const ci = $("#heroCapImg"); ci.src = slides[cur].img; ci.alt = `${p.name}, listing photo`;
    $("#heroCapLoc").textContent = `${p.city}, ${p.state}`;
    $("#heroNum").textContent = String(cur + 1).padStart(2, "0");
    $("#heroFacts").innerHTML = `<div><dt>${p.deal === "Sale" ? "Price" : "Available"}</dt><dd>${p.deal === "Sale" ? p.price : p.sfLabel}</dd></div><div><dt>Type</dt><dd>${p.subtype}</dd></div>`;
    clearTimeout(timer); if (!reduce) timer = setTimeout(() => show(cur + 1), 8000);
  }
  $$("button", dots).forEach((b, i) => b.addEventListener("click", () => show(i)));
  $("#heroPrev").addEventListener("click", () => show(cur - 1));
  $("#heroNext").addEventListener("click", () => show(cur + 1));
  show(0);

  /* ---------- Hero search: Property Search / Find Your Fit ---------- */
  const hs = $("#heroSearch"), fit = $("#heroFit");
  $$(".hx-find__modes button").forEach((b) => b.addEventListener("click", () => {
    $$(".hx-find__modes button").forEach((x) => x.setAttribute("aria-selected", String(x === b)));
    const f = b.dataset.mode === "fit"; hs.hidden = f; fit.hidden = !f; (f ? $("#fitQ") : hs.q).focus();
  }));
  $$(".hx-search__tabs button", hs).forEach((b) => b.addEventListener("click", () => {
    $$(".hx-search__tabs button", hs).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    hs.deal.value = b.dataset.deal;
  }));
  hs.addEventListener("submit", () => { $$("input,select", hs).forEach((el) => { if (!el.value) el.disabled = true; }); setTimeout(() => $$("input,select", hs).forEach((el) => (el.disabled = false)), 50); });
  const fq = $("#fitQ"), fc = $("#fitChips");
  fq.addEventListener("input", () => { const c = G.queryChips(G.parseQuery(fq.value)); fc.innerHTML = c.length ? `<span>We'll search for</span>${c.map((x) => `<b>${x}</b>`).join("")}` : `<span>Describe location, size and use in your own words</span>`; });
  fit.addEventListener("submit", (e) => { e.preventDefault(); if (!fq.value.trim()) { fq.focus(); return; } location.href = G.queryURL(G.parseQuery(fq.value), fq.value.trim()); });

  /* ---------- Statistics: smooth count-up from live listing data ---------- */
  const c = G.counts();
  const stats = [[c.total, "Active Properties", "Retail, office, land and investment", "properties.html"], [c.lease, "For Lease", "Available space today", "properties.html?deal=Lease"], [c.sale, "For Sale", "Investment offerings", "properties.html?deal=Sale"], [c.markets, "Markets", "Ohio and beyond", "about.html#markets"]];
  $("#indexStrip").innerHTML = stats.map(([n, l, d, h]) => `<a class="stat" href="${h}"><span class="stat__num" style="min-width:${String(n).length}ch"><span data-count="${n}">0</span></span><span class="stat__meta"><span class="stat__label">${l}</span><span class="stat__sub">${d}</span></span></a>`).join("");
  G.countUp($("#indexStrip"));

  /* ---------- Available Now: tabs + aligned cards ---------- */
  const rail = $("#rail"), rf = $("#railFilter");
  const tabs = [["All Properties", ""], ["For Lease", "Lease"], ["For Sale", "Sale"]];
  rf.innerHTML = tabs.map(([l, v], i) => `<button role="tab" aria-selected="${i === 0}" data-v="${v}">${l}</button>`).join("");
  const order = G.properties.slice().sort((a, b) => (b.featured - a.featured));
  function renderRail(deal) {
    const list = order.filter((p) => !deal || p.deal === deal);
    rail.innerHTML = list.map((p) => G.cardHTML(p)).join("");
    G.wireOpeners(rail);
    rail.scrollTo({ left: 0 });
    $("#viewAllLink").href = "properties.html" + (deal ? `?deal=${deal}` : "");
  }
  $$("button", rf).forEach((b) => b.addEventListener("click", () => { $$("button", rf).forEach((x) => x.setAttribute("aria-selected", String(x === b))); renderRail(b.dataset.v); }));
  renderRail("");
  const step = () => (rail.querySelector(".pcard")?.getBoundingClientRect().width || 360) + 24;
  $("#railPrev").addEventListener("click", () => rail.scrollBy({ left: -step(), behavior: "smooth" }));
  $("#railNext").addEventListener("click", () => rail.scrollBy({ left: step(), behavior: "smooth" }));

  /* ---------- Market coverage map ---------- */
  const regions = {};
  G.properties.forEach((p) => (regions[p.region] = (regions[p.region] || 0) + 1));
  $("#regionList").innerHTML = Object.entries(regions).sort((a, b) => b[1] - a[1]).map(([r, n]) => `<a href="properties.html?region=${encodeURIComponent(r)}&view=map" data-region="${r}"><span>${r}</span><span class="num">${String(n).padStart(2, "0")}</span></a>`).join("");
  const map = G.createMap($("#homeMap"), { scroll: false });
  if (map) {
    const ohio = G.properties.filter((p) => p.region === "Greater Cleveland" || p.region === "Akron / Canton");
    map.fitTo(L.latLngBounds(ohio.map((p) => [p.lat, p.lng])).pad(0.12));
    const layer = G.cluster(map);
    G.properties.forEach((p) => {
      L.marker([p.lat, p.lng], { icon: G.pinIcon(p), riseOnHover: true }).addTo(layer).bindPopup(G.popupHTML(p), { maxWidth: 280, minWidth: 280, offset: [0, -6] });
    });
    G.officeMarker(map);
    $$("#regionList a").forEach((a) => a.addEventListener("mouseenter", () => {
      const pts = G.properties.filter((p) => p.region === a.dataset.region).map((p) => [p.lat, p.lng]);
      if (pts.length === 1) map.flyTo(pts[0], 12, { duration: 1.2 }); else map.flyToBounds(L.latLngBounds(pts).pad(0.25), { duration: 1.2 });
    }));
  }

  /* ---------- Featured offering: editorial composition ---------- */
  const sp = G.getProperty("barrington-town-center-sale");
  const PLAN = sp.sitePlanBrand || sp.sitePlan, PLAN_FULL = sp.sitePlan, PLAN_PDF = sp.sitePlanDoc || sp.sitePlan;
  $("#spotlight").innerHTML = `
    <div class="fo__text" data-reveal>
      <div class="fo__tags"><span class="fo__tag">Featured Offering</span><span class="fo__tag fo__tag--deal">For ${sp.deal}</span></div>
      <h2 class="fo__title">${sp.name}</h2>
      <p class="fo__addr">${sp.address}, ${sp.city}, ${sp.state}</p>
      <dl class="fo__facts">
        <div><dt>Price</dt><dd>${sp.price}</dd></div>
        <div><dt>Cap Rate</dt><dd>8.10%</dd></div>
        <div><dt>Building</dt><dd>${sp.sfLabel}</dd></div>
        <div><dt>Land</dt><dd>${sp.acres} Acres</dd></div>
      </dl>
      <p class="fo__desc">${sp.overview}</p>
      <div class="btn-row">
        <a class="btn btn--lg btn--light" href="${G.propURL(sp)}">View Property Details</a>
        <a class="btn btn--lg btn--outline" href="#" data-open="om">${G.icon.lock} Request Offering Memorandum</a>
      </div>
      <p class="data-note">Figures transcribed from the April 2026 offering memorandum cover; verify before public launch.</p>
    </div>
    <div class="fo__media">
      <span class="fo__frame" aria-hidden="true"></span>
      <figure class="fo__photo" data-reveal="clip">
        <button type="button" class="fo__zoom" data-lightbox="${sp.photos[0]}" data-caption="${sp.name} | Listing photo" aria-label="Enlarge listing photo"><img src="${sp.photos[0]}" alt="${sp.name} storefronts and parking field" loading="lazy"></button>
        
      </figure>
      <figure class="fo__plan" data-reveal="clip" data-reveal-delay="2">
        <button type="button" class="fo__zoom fo__zoom--plan" data-lightbox="${PLAN_FULL}" data-caption="${sp.name} | Site Map (original)" data-download="${PLAN_PDF}" data-dlname="Barrington-Town-Center-Site-Map.pdf" aria-label="Enlarge the ${sp.name} site map">
          <img src="${PLAN}" alt="${sp.name} site plan with tenant directory" loading="lazy"><span class="fo__zoom-i" aria-hidden="true">${G.icon.search}</span>
        </button>
              </figure>
      <a class="fo__dl is-download" href="${PLAN_PDF}" target="_blank" rel="noopener" download="Barrington-Town-Center-Site-Map.pdf">${G.icon.download}<span>Download Site Plan</span></a>
    </div>`;

  /* ---------- Services (editorial index) ---------- */
  const SERVICES = [
    ["Retail Leasing", "Connecting businesses with commercial locations that support their operations, growth and long-term objectives.", "properties.html?deal=Lease"],
    ["Investment Sales", "Commercial investment property representation supported by market analysis, strategic positioning and experienced transaction guidance.", "properties.html?deal=Sale"],
    ["Landlord Representation", "Strategic property positioning, marketing and leasing support to help owners connect with qualified tenants.", "service.html?s=landlord"],
    ["Tenant Representation", "Guidance throughout the site selection and leasing process, informed by market knowledge and an understanding of individual business requirements.", "service.html?s=tenant"],
    ["Commercial Property Management", "Property management focused on supporting property operations, tenant relationships and long-term asset objectives.", "property-managers.html"],
    ["Market Advisory", "Market and trade-area perspective to inform pricing, positioning and the timing of a leasing or sale decision.", "services.html"]
  ];
  $("#svcIndex").innerHTML = SERVICES.map(([t, d, h], i) => `
    <a class="svc-row" href="${h}" data-reveal>
      <span class="svc-row__n">${String(i + 1).padStart(2, "0")}</span>
      <h3 class="svc-row__t">${t}</h3>
      <p class="svc-row__d">${d}</p>
      <span class="svc-row__go" aria-hidden="true">${G.icon.arrow}</span>
    </a>`).join("");

  /* ---------- Brokers ---------- */
  const HOME_BROKERS = ["steven-roth", "barry-rothschild", "dean-august", "steve-hagen"];
  $("#people-grid").innerHTML = HOME_BROKERS.map((id) => G.getBroker(id)).filter(Boolean).map((b, i) => `
    <article class="person person--card" data-reveal data-reveal-delay="${i % 4}">
      <a class="portrait" href="broker.html?id=${b.id}" tabindex="-1" aria-hidden="true"><img src="${b.photo}" alt="" loading="lazy"></a>
      <h3><a href="broker.html?id=${b.id}">${b.name}</a></h3><div class="person__title">${b.title}</div>
      <div class="person__acts">
        <a href="${G.tel(b.phone)}" aria-label="Call ${b.name}, ${b.phone}">${G.icon.phone}<span>Call</span></a>
        <a href="mailto:${b.email}" aria-label="Email ${b.name}">${G.icon.doc}<span>Email</span></a>
        ${b.linkedin ? `<a href="${b.linkedin}" target="_blank" rel="noopener" aria-label="${b.name} on LinkedIn">${G.icon.ext}<span>LinkedIn</span></a>` : ""}
      </div>
      <a class="person__cta" href="broker.html?id=${b.id}">Learn More ${G.icon.arrow}</a>
    </article>`).join("");
  const oc = $("#ocSocial"); if (oc) oc.innerHTML = G.socialHTML("social--inline");

  /* ---------- Market Insights: publication layout (internal preview) ---------- */
  const [lead, ...rest] = G.insights;
  const ph = (x, w) => `<div class="pub__img">${G.stockImg(x.img, { w, sizes: w > 900 ? "(min-width: 1000px) 55vw, 100vw" : "160px" })}</div>`;
  $("#insights-grid").innerHTML = `
    <a class="pub__lead" href="insights.html" data-reveal>${ph(lead, 1400)}<div class="pub__body"><div class="eyebrow">${lead.cat}</div><h3 class="pub__title">${lead.title}</h3><p class="muted">${lead.dek}</p><span class="pub__more">Read Article ${G.icon.arrow}</span></div></a>
    <div class="pub__side">${rest.slice(0, 2).map((x, i) => `<a class="pub__item" href="insights.html" data-reveal data-reveal-delay="${i + 1}">${ph(x, 400)}<div class="eyebrow">${x.cat}</div><h4 class="pub__subtitle">${x.title}</h4></a>`).join("")}</div>
    <p class="data-note pub__note">Sample articles for layout review only. They stay in internal preview (hidden in client mode) until content is written and approved.</p>`;

  /* ---------- Subtle parallax ---------- */
  if (!reduce) {
    const pars = $$("[data-parallax]");
    const tick = () => {
      const vh = innerHeight;
      pars.forEach((el) => { const r = el.parentElement.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return; const k = parseFloat(el.dataset.parallax); el.style.transform = `translate3d(0, ${((r.top + r.height / 2 - vh / 2) * -k).toFixed(1)}px, 0) scale(1.08)`; });
    };
    addEventListener("scroll", () => requestAnimationFrame(tick), { passive: true }); tick();
  }

  G.wireOpeners(document);
  G.reveal(document);
})();
