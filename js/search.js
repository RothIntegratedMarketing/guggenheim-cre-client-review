/* Property search: filters + list + map, kept in sync and reflected in the URL */
(function () {
  const G = GCRE, $ = G.$, $$ = G.$$;
  G.mount("properties", { footer: false });

  // Filters reflect only what the verified inventory actually contains
  const uniq = (k) => [...new Set(G.properties.map((p) => p[k]).filter(Boolean))];
  const TYPES = ["Retail", "Office", "Industrial", "Land", "Multifamily", "Mixed-Use"].filter((t) => G.properties.some((p) => p.type === t));
  const SUBTYPES = uniq("subtype").sort();
  const OFFERINGS = uniq("offering");
  const priceNum = (p) => { const n = +String(p.price || "").replace(/[^0-9.]/g, ""); return p.deal === "Sale" && n > 1000 ? n : null; };
  const BROKERS = G.roster.map((id) => G.getBroker(id)).filter((b) => b && G.properties.some((p) => p.brokers.includes(b.id)));
  const REGIONS = [...new Set(G.properties.map((p) => p.region))];
  const params = new URLSearchParams(location.search);
  const S = {
    q: params.get("q") || "",
    deal: params.get("deal") || "",
    types: params.get("type") ? params.get("type").split(",") : [],
    regions: params.get("region") ? params.get("region").split(",") : [],
    min: params.get("min") || "", max: params.get("max") || "",
    sort: params.get("sort") || "featured",
    thumb: "photo",
    view: params.get("view") || "split",
    subtypes: params.get("subtype") ? params.get("subtype").split("|") : [],
    offering: params.get("offering") || "",
    pmin: params.get("pmin") || "", pmax: params.get("pmax") || "",
    acres: params.get("acres") || "",
    broker: params.get("broker") || "",
    bounds: false,
    saved: params.get("saved") === "1"
  };

  // Older links used "Investment" as a type; it is now the Offering filter
  if (S.types.includes("Investment")) { S.types = S.types.filter((t) => t !== "Investment"); S.offering = "Investment"; }

  /* Guided search: show the request and how it was interpreted */
  const ask = params.get("ask");
  if (ask) {
    const q = G.parseQuery(ask);
    document.querySelector(".results-bar")?.insertAdjacentHTML("beforebegin", `<div class="ask-banner"><div><span class="label muted">You asked</span><p>“${ask.replace(/</g, "&lt;")}”</p></div><div class="chips">${G.queryChips(q).map((c) => `<span class="chip">${c}</span>`).join("") || '<span class="muted">Showing all properties</span>'}</div><button class="link-arrow" type="button" data-open="describe">Refine</button></div>`);
  }

  /* ---------- Filtering ---------- */
  function matches(p, ignoreBounds) {
    if (S.saved && !G.isSaved(p.id)) return false;
    if (S.deal && p.deal !== S.deal) return false;
    if (S.types.length && !S.types.includes(p.type)) return false;
    if (S.regions.length && !S.regions.includes(p.region)) return false;
    if (S.subtypes.length && !S.subtypes.includes(p.subtype)) return false;
    if (S.offering && p.offering !== S.offering) return false;
    if (S.broker && !p.brokers.includes(S.broker)) return false;
    if (S.acres && !(p.acres >= +S.acres)) return false;
    if (S.pmin || S.pmax) { const n = priceNum(p); if (n == null || n < (+S.pmin || 0) || n > (+S.pmax || Infinity)) return false; }
    const min = +S.min || 0, max = +S.max || Infinity;
    if ((S.min || S.max)) {
      if (p.sfMin == null) return false;
      if (p.sfMax < min || p.sfMin > max) return false;
    }
    if (S.bounds && !ignoreBounds && map && !map.getBounds().contains([p.lat, p.lng])) return false;
    return true;
  }
  function results(ignoreBounds) {
    let list = G.search(S.q).filter((p) => matches(p, ignoreBounds));
    const sorters = {
      featured: (a, b) => b.featured - a.featured,
      "sf-desc": (a, b) => (b.sfMax || 0) - (a.sfMax || 0),
      "sf-asc": (a, b) => (a.sfMin ?? 1e9) - (b.sfMin ?? 1e9),
      name: (a, b) => a.name.localeCompare(b.name),
      new: (a, b) => (G.isJustListed(b) - G.isJustListed(a)) || (b.featured - a.featured),
      "price-desc": (a, b) => (priceNum(b) ?? -1) - (priceNum(a) ?? -1),
      "price-asc": (a, b) => (priceNum(a) ?? 1e12) - (priceNum(b) ?? 1e12)
    };
    return list.sort(sorters[S.sort] || sorters.featured);
  }

  /* ---------- URL sync ---------- */
  function syncURL() {
    const u = new URLSearchParams();
    if (S.q) u.set("q", S.q); if (S.deal) u.set("deal", S.deal);
    if (S.types.length) u.set("type", S.types.join(",")); if (S.regions.length) u.set("region", S.regions.join(","));
    if (S.min) u.set("min", S.min); if (S.max) u.set("max", S.max);
    if (S.subtypes.length) u.set("subtype", S.subtypes.join("|")); if (S.offering) u.set("offering", S.offering);
    if (S.pmin) u.set("pmin", S.pmin); if (S.pmax) u.set("pmax", S.pmax); if (S.acres) u.set("acres", S.acres); if (S.broker) u.set("broker", S.broker);
    if (S.saved) u.set("saved", "1"); if (S.sort !== "featured") u.set("sort", S.sort); if (S.view !== "split") u.set("view", S.view);
    history.replaceState(null, "", location.pathname + (u.toString() ? "?" + u : ""));
    // Returning from a property page restores these exact results
    try { sessionStorage.setItem("gcre-last-search", (location.pathname.split("/").pop() || "properties.html") + location.search); } catch (e) {}
  }

  /* ---------- List ---------- */
  const rowsEl = $("#rows");
  function brokerDots(p) {
    return p.brokers.slice(0, 4).map((id) => { const b = G.getBroker(id); return `<a href="broker.html?id=${b.id}" title="${b.name}"><img src="${b.photo}" alt="${b.name}"></a>`; }).join("");
  }
  function render(opts = {}) {
    const list = results();
    $("#count").textContent = `${list.length} of ${G.properties.length} ${G.properties.length === 1 ? "listing" : "listings"}`;
    rowsEl.innerHTML = list.length ? list.map((p) => `
      <article class="row ${S.thumb === "photo" ? "thumb-photo" : ""}" data-id="${p.id}">
        ${G.coverHTML(p, S.thumb)}
        <div class="row__body">
          <div class="row__type label"><span class="deal">For ${p.deal}</span><i aria-hidden="true">|</i><span>${p.type}</span><i aria-hidden="true">|</i><span>${p.subtype}</span>${G.isJustListed(p) ? G.statusHTML(p, "status--row") : ""}</div>
          <h3><a href="${G.propURL(p)}">${p.name}</a></h3>
          <div class="addr">${p.address}, ${p.city}, ${p.state} ${p.zip}</div>
          <div class="row__stats">
            <div><span class="label muted">${p.deal === "Sale" ? "Building" : "Available"}</span><span class="num">${p.sfLabel}</span></div>
            <div><span class="label muted">${p.deal === "Sale" ? "Price" : "Rate"}</span><span class="num">${p.price}</span></div>
          </div>
          <div class="row__brokers">${brokerDots(p)}</div>
          ${G.quickActions(p, "qa--row")}
        </div>
        ${G.favBtn(p, "fav--row")}
      </article>`).join("") : S.saved ? `<div class="empty"><p class="h3">No Saved Properties Yet</p><p class="muted">Select Save on any listing to keep it here for comparison.</p><button class="link-arrow" id="clearAll">View All Properties</button></div>` : `<div class="empty"><p class="h3">No Properties Match</p><p class="muted">Try widening the size range or clearing filters.</p><button class="link-arrow" id="clearAll">Clear All Filters</button></div>`;
    G.wireOpeners(rowsEl);
    const ca = $("#clearAll"); if (ca) ca.addEventListener("click", clearAll);
    $$(".row", rowsEl).forEach((r) => {
      r.addEventListener("mouseenter", () => setActive(r.dataset.id, false));
      r.addEventListener("mouseleave", () => setActive(null));
      r.addEventListener("focusin", () => setActive(r.dataset.id, false));
    });
    updateMarkers(opts.fit !== false && !S.bounds);
    renderChips(); syncControls(); syncURL();
  }

  /* ---------- Chips ---------- */
  function renderChips() {
    const chips = [];
    if (S.saved) chips.push(["Saved Properties", () => (S.saved = false)]);
    if (S.q) chips.push([`“${S.q}”`, () => { S.q = ""; $("#q").value = ""; }]);
    if (S.deal) chips.push([`For ${S.deal}`, () => (S.deal = "")]);
    S.types.forEach((t) => chips.push([t, () => (S.types = S.types.filter((x) => x !== t))]));
    S.regions.forEach((r) => chips.push([r, () => (S.regions = S.regions.filter((x) => x !== r))]));
    if (S.min || S.max) chips.push([`${S.min ? G.fmt(+S.min) : "0"}–${S.max ? G.fmt(+S.max) : "∞"} SF`, () => { S.min = S.max = ""; }]);
    S.subtypes.forEach((t) => chips.push([t, () => (S.subtypes = S.subtypes.filter((x) => x !== t))]));
    if (S.offering) chips.push([`${S.offering} Offering`, () => (S.offering = "")]);
    if (S.pmin || S.pmax) chips.push([`$${S.pmin ? G.fmt(+S.pmin) : "0"}–${S.pmax ? "$" + G.fmt(+S.pmax) : "any"}`, () => { S.pmin = S.pmax = ""; }]);
    if (S.acres) chips.push([`${S.acres}+ acres`, () => (S.acres = "")]);
    if (S.broker) chips.push([G.getBroker(S.broker).name, () => (S.broker = "")]);
    if (S.bounds) chips.push(["Map area", () => { S.bounds = false; $("#boundsToggle").checked = false; }]);
    const el = $("#chips");
    el.innerHTML = chips.map(([l], i) => `<button class="chip" data-i="${i}" aria-label="Remove filter ${l}">${l} <span aria-hidden="true">×</span></button>`).join("") + (chips.length ? `<button class="chip chip--reset" data-clear>Reset Filters</button>` : "");
    $$("[data-i]", el).forEach((b) => b.addEventListener("click", () => { chips[+b.dataset.i][1](); render(); }));
    const c = el.querySelector("[data-clear]"); if (c) c.addEventListener("click", clearAll);
  }
  function clearAll() { Object.assign(S, { q: "", deal: "", types: [], regions: [], min: "", max: "", bounds: false, saved: false, subtypes: [], offering: "", pmin: "", pmax: "", acres: "", broker: "" }); $("#q").value = ""; $("#boundsToggle").checked = false; render(); }

  /* ---------- Controls ---------- */
  function syncControls() {
    $$("#dealSeg button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.deal === S.deal)));
    $$("#typePanel input").forEach((i) => (i.checked = S.types.includes(i.value)));
    $$("#regionPanel input").forEach((i) => (i.checked = S.regions.includes(i.value)));
    const tb = $("#ddType .badge"); tb.hidden = !S.types.length; tb.textContent = S.types.length;
    const rb = $("#ddRegion .badge"); rb.hidden = !S.regions.length; rb.textContent = S.regions.length;
    $("#ddSize .badge").hidden = !(S.min || S.max);
    const nMore = S.subtypes.length + (S.offering ? 1 : 0) + (S.pmin || S.pmax ? 1 : 0) + (S.acres ? 1 : 0) + (S.broker ? 1 : 0);
    const mb = $("#ddMore .badge"); mb.hidden = !nMore; mb.textContent = nMore;
    $$("#morePanel [data-sub]").forEach((i) => (i.checked = S.subtypes.includes(i.value)));
    $$("#morePanel [name=offering]").forEach((i) => (i.checked = i.value === S.offering));
    $("#pMin").value = S.pmin; $("#pMax").value = S.pmax; $("#acMin").value = S.acres; $("#brSel").value = S.broker;
    $("#sfMin").value = S.min; $("#sfMax").value = S.max;
    $$('#sortPanel input').forEach((i) => (i.checked = i.value === S.sort));
    $$("[data-thumb]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.thumb === S.thumb)));
    $$("[data-view]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === S.view)));
    const body = $("#searchBody"); body.classList.toggle("list-only", S.view === "list"); body.classList.toggle("map-only", S.view === "map");
  }
  const countBy = (k, v) => G.properties.filter((p) => p[k] === v).length;
  $("#typePanel").innerHTML = `<div class="label muted" style="margin-bottom:.5rem">Property Type</div>` + TYPES.map((t) => `<label class="check"><input type="checkbox" value="${t}"> ${t}<span class="ct">${countBy("type", t)}</span></label>`).join("");
  $("#regionPanel").innerHTML = `<div class="label muted" style="margin-bottom:.5rem">Market</div>` + REGIONS.map((r) => `<label class="check"><input type="checkbox" value="${r}"> ${r}<span class="ct">${countBy("region", r)}</span></label>`).join("");
  const countSub = (v) => G.properties.filter((p) => p.subtype === v).length;
  $("#morePanel").innerHTML = `
    <div class="more-grid">
      <fieldset><legend class="label muted">Property Subtype</legend>${SUBTYPES.map((t) => `<label class="check"><input type="checkbox" data-sub value="${t}"> ${t}<span class="ct">${countSub(t)}</span></label>`).join("")}</fieldset>
      <div class="more-col">
        ${OFFERINGS.length ? `<fieldset><legend class="label muted">Offering</legend><label class="check"><input type="radio" name="offering" value=""> Any</label>${OFFERINGS.map((o) => `<label class="check"><input type="radio" name="offering" value="${o}"> ${o}<span class="ct">${G.properties.filter((p) => p.offering === o).length}</span></label>`).join("")}</fieldset>` : ""}
        <fieldset><legend class="label muted">Asking Price (for sale)</legend><div class="range"><input id="pMin" inputmode="numeric" placeholder="Min $" aria-label="Minimum asking price"><span class="muted">to</span><input id="pMax" inputmode="numeric" placeholder="Max $" aria-label="Maximum asking price"></div></fieldset>
        <fieldset><legend class="label muted">Land Area</legend><div class="range"><input id="acMin" inputmode="decimal" placeholder="Min acres" aria-label="Minimum acres"></div></fieldset>
        <fieldset><legend class="label muted">Listing Broker</legend><select id="brSel" aria-label="Listing broker"><option value="">Any broker</option>${BROKERS.map((b) => `<option value="${b.id}">${b.name}</option>`).join("")}</select></fieldset>
        <p class="more-note">Rental rates are shown as published by each listing (most are negotiable), so they are not filterable yet.</p>
      </div>
    </div>`;
  $$("#morePanel [data-sub]").forEach((i) => i.addEventListener("change", () => { S.subtypes = $$("#morePanel [data-sub]:checked").map((x) => x.value); render(); }));
  $$("#morePanel [name=offering]").forEach((i) => i.addEventListener("change", () => { S.offering = i.value; render(); }));
  let pT; ["#pMin", "#pMax", "#acMin"].forEach((sel) => $(sel).addEventListener("input", () => { clearTimeout(pT); pT = setTimeout(() => { S.pmin = $("#pMin").value.replace(/\D/g, ""); S.pmax = $("#pMax").value.replace(/\D/g, ""); S.acres = $("#acMin").value.replace(/[^0-9.]/g, ""); render(); }, 350); }));
  $("#brSel").addEventListener("change", (e) => { S.broker = e.target.value; render(); });
  $$("#typePanel input").forEach((i) => i.addEventListener("change", () => { S.types = $$("#typePanel input:checked").map((x) => x.value); render(); }));
  $$("#regionPanel input").forEach((i) => i.addEventListener("change", () => { S.regions = $$("#regionPanel input:checked").map((x) => x.value); render(); }));
  $$("#dealSeg button").forEach((b) => b.addEventListener("click", () => { S.deal = b.dataset.deal; render(); }));
  let sfT; ["#sfMin", "#sfMax"].forEach((s) => $(s).addEventListener("input", () => { clearTimeout(sfT); sfT = setTimeout(() => { S.min = $("#sfMin").value.replace(/\D/g, ""); S.max = $("#sfMax").value.replace(/\D/g, ""); render(); }, 350); }));
  $$("#sfPresets button").forEach((b) => b.addEventListener("click", () => { S.min = b.dataset.min; S.max = b.dataset.max; render(); }));
  $$('#sortPanel input').forEach((i) => i.addEventListener("change", () => { S.sort = i.value; render({ fit: false }); }));
  $$("[data-thumb]").forEach((b) => b.addEventListener("click", () => { S.thumb = b.dataset.thumb; render({ fit: false }); }));
  $$("[data-view]").forEach((b) => b.addEventListener("click", () => { S.view = b.dataset.view; syncControls(); syncURL(); setTimeout(() => map && map.invalidateSize(), 50); }));
  // dropdowns
  $$(".dd").forEach((dd) => {
    const btn = dd.querySelector(":scope > button");
    btn.addEventListener("click", (e) => { e.stopPropagation(); const open = !dd.classList.contains("is-open"); $$(".dd").forEach((x) => { x.classList.remove("is-open"); x.querySelector(":scope > button").setAttribute("aria-expanded", "false"); }); dd.classList.toggle("is-open", open); btn.setAttribute("aria-expanded", String(open)); });
    dd.querySelector(".dd__panel").addEventListener("click", (e) => e.stopPropagation());
  });
  document.addEventListener("click", () => $$(".dd").forEach((x) => x.classList.remove("is-open")));

  /* ---------- Search box with suggestions ---------- */
  const q = $("#q"), sug = $("#suggest");
  q.value = S.q;
  let hl = -1, items = [];
  function suggest() {
    const t = q.value.trim().toLowerCase();
    if (!t) { sug.classList.remove("is-open"); q.setAttribute("aria-expanded", "false"); return; }
    const props = G.properties.filter((p) => (p.name + " " + p.address).toLowerCase().includes(t)).slice(0, 5).map((p) => ({ label: p.name, meta: `${p.city}, ${p.state}`, go: G.propURL(p) }));
    const cities = [...new Set(G.properties.map((p) => `${p.city}, ${p.state}`))].filter((c) => c.toLowerCase().includes(t)).slice(0, 3).map((c) => ({ label: c, meta: "City", term: c.split(",")[0] }));
    items = [...cities, ...props];
    sug.innerHTML = items.map((it, i) => `<button role="option" data-i="${i}" class="${i === hl ? "is-hl" : ""}"><span>${it.label}</span><span class="label muted">${it.meta}</span></button>`).join("") || `<button disabled><span class="muted">Press Enter to search “${q.value}”</span></button>`;
    sug.classList.add("is-open"); q.setAttribute("aria-expanded", "true");
    $$("button[data-i]", sug).forEach((b) => b.addEventListener("mousedown", (e) => { e.preventDefault(); pick(items[+b.dataset.i]); }));
  }
  function pick(it) { if (it.go) { location.href = it.go; return; } q.value = it.term; S.q = it.term; sug.classList.remove("is-open"); render(); }
  let qT;
  q.addEventListener("input", () => { hl = -1; suggest(); clearTimeout(qT); qT = setTimeout(() => { S.q = q.value.trim(); render(); }, 220); });
  q.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { hl = Math.min(hl + 1, items.length - 1); suggest(); e.preventDefault(); }
    else if (e.key === "ArrowUp") { hl = Math.max(hl - 1, -1); suggest(); e.preventDefault(); }
    else if (e.key === "Enter") { if (hl >= 0 && items[hl]) pick(items[hl]); else { S.q = q.value.trim(); sug.classList.remove("is-open"); render(); } }
    else if (e.key === "Escape") sug.classList.remove("is-open");
  });
  q.addEventListener("blur", () => setTimeout(() => sug.classList.remove("is-open"), 120));

  /* ---------- Map ---------- */
  const map = G.createMap($("#map"), { scroll: true });
  if (map) G.officeMarker(map);
  const markers = {};
  let svMode = false;
  const layer = map ? G.cluster(map) : null;
  if (map) {
    G.properties.forEach((p) => {
      const m = L.marker([p.lat, p.lng], { icon: G.pinIcon(p), riseOnHover: true, keyboard: true, title: p.name });
      m.bindPopup(G.popupHTML(p), { maxWidth: 280, minWidth: 280, offset: [0, -6], autoPanPadding: [40, 40] });
      // Street View mode: open free Google Street View at the property (no API key, no cost)
      m.on("click", () => { if (svMode) { m.closePopup(); window.open(G.streetView(p), "_blank", "noopener"); } });
      m.on("mouseover", () => setActive(p.id, true));
      m.on("mouseout", () => setActive(null));
      m.on("click", () => { setActive(p.id, true); });
      markers[p.id] = m;
    });
    map.on("moveend", () => { if (S.bounds) render({ fit: false }); });
    $("#boundsToggle").addEventListener("change", (e) => { S.bounds = e.target.checked; render({ fit: false }); });
    const svBtn = $("[data-sv]"), svHint = $("#svHint");
    let base = "dark";
    const setSV = (on) => { svMode = on; svBtn.setAttribute("aria-pressed", String(on)); svHint.hidden = false; svHint.classList.toggle("is-on", on); $("#map").classList.toggle("map--svmode", on); $$("[data-style]").forEach((x) => x.setAttribute("aria-pressed", String(!on && x.dataset.style === base))); };
    $$("[data-style]").forEach((b) => b.addEventListener("click", () => { base = b.dataset.style; map.setStyle(base); setSV(false); }));
    if (svBtn) svBtn.addEventListener("click", () => setSV(!svMode));
  }
  function updateMarkers(fit) {
    if (!map) return;
    const ids = new Set(results(true).map((p) => p.id));
    Object.entries(markers).forEach(([id, m]) => { if (ids.has(id)) { if (!layer.hasLayer(m)) layer.addLayer(m); } else layer.removeLayer(m); });
    if (fit && ids.size) {
      const pts = [...ids].map((id) => markers[id].getLatLng());
      // Focus on Northeast Ohio by default; include outliers only when they are the only results
      const neo = pts.filter((ll) => ll.lng > -82.3 && ll.lat > 40.9);
      const use = neo.length ? neo : pts;
      if (use.length === 1) map.setView(use[0], 13); else map.fitTo(L.latLngBounds(use).pad(0.15), { maxZoom: 13 });
    }
  }
  function setActive(id, fromMap) {
    $$(".row.is-active", rowsEl).forEach((r) => r.classList.remove("is-active"));
    $$(".pin.is-active").forEach((p) => p.classList.remove("is-active"));
    Object.values(markers).forEach((m) => m.setZIndexOffset(0));
    if (!id) return;
    if (markers[id]) markers[id].setZIndexOffset(1500);
    const row = rowsEl.querySelector(`[data-id="${id}"]`);
    if (row) { row.classList.add("is-active"); if (fromMap) row.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
    const pin = document.querySelector(`.pin[data-id="${id}"]`); if (pin) pin.classList.add("is-active");
  }

  /* ---------- Mobile map/list toggle ---------- */
  const mt = $("#mobileToggle");
  mt.addEventListener("click", () => { const on = $("#searchBody").classList.toggle("show-map"); mt.textContent = on ? "List" : "Map"; setTimeout(() => map && map.invalidateSize(), 60); });
  if (S.view === "map" && matchMedia("(max-width: 999px)").matches) mt.click();

  render();
  /* Saved properties: toggle + live refresh */
  const sv = $("#savedToggle");
  if (sv) { sv.setAttribute("aria-pressed", String(S.saved)); sv.addEventListener("click", () => { S.saved = !S.saved; sv.setAttribute("aria-pressed", String(S.saved)); render(); }); }
  document.addEventListener("gcre:saved", () => { if (S.saved) render(); });
})();
