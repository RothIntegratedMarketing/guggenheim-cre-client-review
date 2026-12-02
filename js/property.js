/* Property detail: one template, rendered from the shared data file */
(function () {
  const G = GCRE, $ = G.$, $$ = G.$$;
  const id = window.GCRE_ID || new URLSearchParams(location.search).get("id") || "barrington-town-center-sale";
  const p = G.getProperty(id) || G.properties[0];
  document.title = `${p.name}, ${p.city}, ${p.state} | For ${p.deal} | Guggenheim CRE`;
  document.querySelector('meta[name="description"]').setAttribute("content", `${p.name}, ${p.address}, ${p.city}, ${p.state}. ${p.subtype} for ${p.deal.toLowerCase()}: ${p.sfLabel}. ${p.tagline}.`);
  document.body.classList.add("no-hide"); // keep header pinned so the sticky sub-nav sits under it
  G.mount("properties");

  // structured data for SEO
  const ld = document.createElement("script"); ld.type = "application/ld+json";
  ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "Place", name: p.name, address: { "@type": "PostalAddress", streetAddress: p.address, addressLocality: p.city, addressRegion: p.state, postalCode: p.zip }, geo: { "@type": "GeoCoordinates", latitude: p.lat, longitude: p.lng } });
  document.head.appendChild(ld);

  /* ---------- Hero ---------- */
  const heroImg = p.photos[0] || p.cover;
  $("#pHero").innerHTML = `
    <div class="p-hero__media r12-drift">${heroImg ? `<img src="${heroImg}" alt="${p.name}" fetchpriority="high">` : `<div style="position:absolute;inset:0;background:var(--g-atmos)"></div>`}</div>
    <div class="wrap">
      <div class="crumbs label">${(() => { try { const u = sessionStorage.getItem("gcre-last-search"); return u && /properties\.html\?/.test(u) ? `<a class="crumbs__back" href="${u.replace(/^\//, "")}">${G.icon.arrow}<span>Back to Results</span></a><span>/</span>` : ""; } catch (e) { return ""; } })()}<a href="properties.html">Properties</a><span>/</span><a href="properties.html?deal=${p.deal}">For ${p.deal}</a><span>/</span><a href="properties.html?region=${encodeURIComponent(p.region)}">${p.region}</a></div>
      <div class="label label--accent" style="color:var(--c-accent-on-dark)">For ${p.deal} <span aria-hidden="true">|</span> ${p.type} <span aria-hidden="true">|</span> ${p.subtype}${p.offering ? ` <span aria-hidden="true">|</span> ${p.offering} Offering` : ""}</div>
      ${G.isJustListed(p) ? `<div class="mt-4">${G.statusHTML(p, "status--dark")}</div>` : ""}<h1 class="h1 mt-4">${p.name}</h1>
      <p class="lead mt-4" style="opacity:.85">${p.address}, ${p.city}, ${p.state} ${p.zip}</p>
      <div class="p-hero__meta">
        <div><span class="label muted">${p.deal === "Sale" ? "Price" : "Available"}</span><span class="num">${p.deal === "Sale" ? p.price : p.sfLabel}</span></div>
        <div><span class="label muted">${p.deal === "Sale" ? (p.priceNote ? "Terms" : "Building") : "Lease rate"}</span><span class="num">${p.deal === "Sale" ? (p.priceNote || p.sfLabel) : p.price}</span></div>
        <div class="p-acts">
          <a class="btn btn--lg btn--light btn--pill p-acts__primary" href="#" data-open="inquiry" data-prop="${p.id}">Request Information</a>
          ${p.docs[0] ? (p.docs[0].gated ? `<a class="btn btn--lg btn--outline p-acts__doc" href="#" data-open="om">${G.icon.lock}<span>${p.docs[0].label}</span></a>` : `<a class="btn btn--lg btn--outline p-acts__doc is-download" href="${p.docs[0].file}" target="_blank" rel="noopener" download><span>${p.docs[0].label}</span><svg class="dl-ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 4v12M6.5 11 12 16.5 17.5 11M5 20h14"/></svg></a>`) : ""}
          ${G.favBtn(p, "fav--hero p-acts__save")}
        </div>
      </div>
    </div>`;

  /* ---------- Main sections ---------- */
  const sec = [];
  sec.push(["overview", "Overview", `
    <div class="label label--accent">Overview</div>
    <h2 class="h3 mt-5" style="max-width:24ch">${p.tagline}</h2>
    <p class="lead mt-5">${p.overview}</p>
    ${p.highlights?.length ? `<ul class="highlights">${p.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>` : ""}
    ${p.verify ? `<p class="data-note mt-6">Prototype data transcribed from Guggenheim's 2026 marketing materials for this property. Confirm availability, pricing and figures before launch.</p>` : ""}`]);

  const gallery = [];
  // Photography leads; site plan and brochure / OM cover follow (revision 5)
  p.photos.forEach((src) => gallery.push([src, ""]));
  if (p.sitePlan) gallery.push([p.sitePlan, "Site Plan"]);
  if (p.cover) gallery.push([p.cover, p.deal === "Sale" && p.docs[0]?.gated ? "Offering Memorandum Cover" : "Brochure Cover"]);
  if (gallery.length) sec.push(["gallery", "Gallery", `
    <div class="flex-between"><div class="label label--accent">Gallery</div><span class="muted" style="font-size:var(--fs-sm)">${gallery.length} images <span aria-hidden="true">|</span> select to enlarge</span></div>
    <div class="gallery mt-5">${gallery.slice(0, 7).map(([src, cap], i) => `<button data-i="${i}" aria-label="Open image ${i + 1}"><img src="${src}" alt="${p.name} ${cap || "image"}" loading="lazy">${cap ? `<span class="gal-cap label">${cap}</span>` : ""}</button>`).join("")}</div>`]);

  if (p.suites?.length) sec.push(["availability", "Availability", `
    <div class="label label--accent">Availability</div>
    <h2 class="h3 mt-5">${p.suites.length} space${p.suites.length > 1 ? "s" : ""} <span aria-hidden="true">|</span> ${p.sfLabel}</h2>
    <table class="table mt-6"><thead><tr><th scope="col">Suite</th><th scope="col">Size</th><th scope="col">Notes</th></tr></thead>
      <tbody>${p.suites.map(([s, sf, n]) => `<tr><td>${s}</td><td class="num">${sf}</td><td class="muted">${n}</td></tr>`).join("")}</tbody></table>
    <p class="data-note mt-5">Sizes approximate; availability subject to change.</p>`]);

  if (p.sitePlan) sec.push(["siteplan", "Site Plan", `
    <div class="label label--accent">Site Plan</div>
    <div class="siteplan mt-5"><img src="${p.sitePlan}" alt="${p.name} site plan" loading="lazy"></div>
`]);

  sec.push(["location", "Location", `
    <div class="flex-between"><div><div class="label label--accent">Location</div><h2 class="h3 mt-5">${p.city}, ${p.state}</h2></div>
      <div class="toggle-group" role="group" aria-label="Basemap"><button data-style="light" aria-pressed="true">Standard Map</button><button data-style="satellite" aria-pressed="false">Aerial View</button><a class="tg-link" href="${G.streetView(p)}" target="_blank" rel="noopener">Street View ${G.icon.ext}</a></div></div>
    <div class="p-map map mt-6" id="pMap"></div>
    <p class="data-note mt-4">Pin location approximate for prototype. Production: geocoded parcel, drive-time rings and nearby retailers.</p>`]);

  if (p.demographics) {
    sec.push(["demographics", "Demographics", `
      <div class="label label--accent">Trade Area Demographics</div>
      <table class="table mt-6"><thead><tr><th scope="col"></th><th scope="col">1 mile</th><th scope="col">3 miles</th><th scope="col">5 miles</th></tr></thead>
      <tbody>${Object.entries(p.demographics).map(([k, v]) => `<tr><th scope="row" style="text-transform:none;letter-spacing:0;font-family:var(--font-body);font-size:1rem;color:var(--c-text)">${k}</th>${v.map((x) => `<td class="num">${x}</td>`).join("")}</tr>`).join("")}</tbody></table>
      <p class="data-note mt-4">As stated in the property's 2026 marketing materials.</p>`]);
  }

  // Revision 5: documents as clear, high-contrast download tiles
  const docThumb = (d) => (d.kind === "Image" ? `<img src="${d.file}" alt="" loading="lazy">` : p.cover && /brochure|memorandum|flyer|teaser/i.test(d.label) ? `<img src="${p.cover}" alt="" loading="lazy">` : `<span class="doc__icon">${G.icon.download}</span>`);
  const docTile = (d) => d.gated
    ? `<div class="doc doc--gated"><div class="doc__thumb">${docThumb(d)}<span class="doc__lock">${G.icon.lock}</span></div><div class="doc__body"><div class="label muted">Confidential · Agreement Required</div><strong>${d.label}</strong></div><a class="btn" href="#" data-open="om">${G.icon.lock} Request Access</a></div>`
    : `<div class="doc"><div class="doc__thumb">${docThumb(d)}</div><div class="doc__body"><div class="label muted">${d.kind || "PDF"} Download</div><strong>${d.label}</strong></div><a class="btn" href="${d.file}" target="_blank" rel="noopener">${G.icon.download} Download ${d.kind || "PDF"}</a></div>`;
  sec.push(["documents", "Documents", `
    <div class="label label--accent">Documents</div>
    <h2 class="h3 mt-4">Property Documents</h2>
    <div class="docs mt-6">${p.docs.length ? p.docs.map(docTile).join("")
      : `<div class="doc"><div class="doc__thumb"><span class="doc__icon">${G.icon.download}</span></div><div class="doc__body"><div class="label muted">Available on Request</div><strong>Marketing Brochure</strong></div><a class="btn btn--ghost" href="#" data-open="inquiry" data-prop="${p.id}">Request Brochure</a></div>`}</div>`]);


  const bro = p.brokers.map((id) => G.getBroker(id)).filter(Boolean);
  const faq = [
    [`Where is ${p.name} located?`, `${p.address}, ${p.city}, ${p.state} ${p.zip || ""}, in the ${p.region} market (${p.county} County).`],
    p.deal === "Sale" ? [`What is the asking price for ${p.name}?`, p.price === "Inquire" ? "Pricing is available on request from the listing broker." : `${p.price}${p.priceNote ? `, ${p.priceNote}` : ""}.`] : null,
    p.suites?.length ? [`What space is available at ${p.name}?`, p.suites.map(([s2, sf, n]) => `${s2}: ${sf}${n ? ` (${n})` : ""}`).join("; ") + "."] : null,
    bro.length ? [`Who is the listing broker?`, bro.map((b) => `${b.name}, ${b.title}, ${b.phone}`).join("; ") + "."] : [`Who should I contact about ${p.name}?`, "Call Guggenheim Commercial Real Estate Group at 216.765.8000 or email brokerage@guggenheiminc.com."]
  ].filter(Boolean);
  sec.push(["faq", "FAQ", `<div class="label label--accent">Questions</div><h2 class="h3 mt-4">About ${p.name}</h2><div class="faq mt-6"><div class="faq__group">${faq.map(([q, a]) => `<details class="faq__item"><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></div>`]);
  G.propFAQ = faq;
  // Broker Resources: compact, secondary; only resources that actually exist
  const extLinks = (G.links[p.id] || []);
  const res = [
    ...p.docs.map((d) => d.gated
      ? `<li><span class="br__k">Confidential</span><b>${d.label}</b><a href="#" data-open="om">${G.icon.lock}<span>Request Access</span></a></li>`
      : `<li><span class="br__k">${d.kind || "PDF"}</span><b>${d.label}</b><a class="is-download" href="${d.file}" target="_blank" rel="noopener" download>${G.icon.download}<span>Download</span></a></li>`),
    (p.sitePlan && !p.docs.some((d) => /site plan|site map/i.test(d.label))) ? (p.sitePlanDoc
      ? `<li><span class="br__k">PDF</span><b>Site Plan</b><a class="is-download" href="${p.sitePlanDoc}" target="_blank" rel="noopener" download>${G.icon.download}<span>Download</span></a></li>`
      : `<li><span class="br__k">Image</span><b>Site Plan</b><a class="is-download" href="${p.sitePlan}" download>${G.icon.download}<span>Download</span></a></li>`) : "",
    ...extLinks.map(([n, u]) => `<li><span class="br__k">Public Listing</span><b>${n}</b><a href="${u}" target="_blank" rel="noopener">${G.icon.ext}<span>Open on ${n}</span></a></li>`)
  ].filter(Boolean);
  if (res.length) sec.push(["resources", "Broker Resources", `<div class="label label--accent">For Cooperating Brokers</div><h2 class="h3 mt-4">Broker Resources</h2>
    <ul class="br-list mt-5">${res.join("")}</ul>
    <p class="muted br-note">The Guggenheim listing page is the primary source for this property. Third-party listings are provided for convenience and open in a new tab.</p>`]);
  const broRows = bro.length ? bro.map((b) => `<div class="lb"><a class="lb__ph portrait" href="broker.html?id=${b.id}"><img src="${b.photo}" alt="${b.name}" loading="lazy"></a><div class="lb__id"><a class="lb__n" href="broker.html?id=${b.id}">${b.name}</a><span class="lb__t">${b.title}</span></div><div class="lb__acts"><a href="${G.tel(b.phone)}">${G.icon.phone}<span>${b.phone}</span></a><a href="mailto:${b.email}">${G.icon.doc}<span>Email</span></a></div></div>`).join("")
    : `<div class="lb"><span class="lb__ph lb__ph--office"><img src="assets/brand/mark-circle.png" alt=""></span><div class="lb__id"><span class="lb__n">Guggenheim Commercial Real Estate Group</span><span class="lb__t">Main office</span></div><div class="lb__acts"><a href="tel:+12167658000">${G.icon.phone}<span>216.765.8000</span></a><a href="mailto:brokerage@guggenheiminc.com">${G.icon.doc}<span>Email</span></a></div></div>`;
  sec.push(["brokers", "Listing Brokers", `<div class="label label--accent">${p.deal === "Sale" ? "Investment" : "Leasing"} Contacts</div><h2 class="h3 mt-4">Listing Brokers</h2><div class="lb-list mt-5">${broRows}</div>${p.cobroker ? `<p class="disclosure mt-4">${p.cobroker}</p>` : ""}`]);
  $("#pMain").innerHTML = sec.map(([k, , html]) => `<section id="${k}" data-reveal>${html}</section>`).join("");
  $("#subnav").innerHTML = sec.filter(([k]) => k !== "siteplan").map(([k, l]) => `<a href="#${k}">${l}</a>`).join("");

  /* ---------- Aside ---------- */
  $("#pAside").innerHTML = `
    <div class="factbox on-dark">
      <div class="label muted">${p.deal === "Sale" ? "Offered At" : "For Lease"}</div>
      <div class="price">${p.deal === "Sale" ? p.price : p.sfLabel}</div>
      ${p.priceNote ? `<div class="muted" style="margin-top:.4rem;font-size:var(--fs-sm)">${p.priceNote}</div>` : ""}
      <dl>${p.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}<div><dt>Type</dt><dd>${p.subtype}</dd></div><div><dt>Market</dt><dd>${p.region}</dd></div></dl>
      <a class="btn mt-6" style="width:100%" href="#" data-open="inquiry" data-prop="${p.id}">Request Information</a>
      ${G.quickActions(p, "qa--aside")}
    </div>
    <div class="aside-contacts" style="margin-top:var(--s-6)">
      <div class="label label--accent" style="margin-bottom:var(--s-3)">${p.deal === "Sale" ? "Investment" : "Leasing"} contacts</div>
      ${p.brokers.map((bid) => { const b = G.getBroker(bid); return `
        <div class="broker-mini">
          <a class="portrait" href="broker.html?id=${b.id}"><img src="${b.photo}" alt="${b.name}" loading="lazy"></a>
          <div><a href="broker.html?id=${b.id}"><strong>${b.name}</strong></a><small>${b.title}</small>
            <small><a href="${G.tel(b.phone)}">${b.phone}</a> <span aria-hidden="true">|</span> <a href="mailto:${b.email}">Email</a></small></div>
        </div>`; }).join("")}
      ${p.brokers.length ? "" : `<div class="broker-mini"><span class="portrait"><img src="assets/brand/mark-circle.png" alt=""></span><div><strong>Guggenheim Commercial Real Estate Group</strong><small><a href="tel:+12167658000">216.765.8000</a></small></div></div>`}
    </div>`;
  G.wireOpeners(document);

  /* ---------- Map ---------- */
  const mapEl = $("#pMap");
  const map = G.createMap(mapEl, { style: "light", scroll: false });
  if (map) {
    map.setView([p.lat, p.lng], 14);
    map.panBy([0, -Math.round(mapEl.clientHeight * 0.16)], { animate: false });
    L.marker([p.lat, p.lng], { icon: G.pinIcon(p, p.name) }).addTo(map);
    setTimeout(() => document.querySelector(`.pin[data-id="${p.id}"]`)?.classList.add("is-active"), 300);
    G.properties.filter((o) => o.id !== p.id && Math.abs(o.lat - p.lat) < 0.2 && Math.abs(o.lng - p.lng) < 0.3).forEach((o) => {
      L.marker([o.lat, o.lng], { icon: G.pinIcon(o, o.name) }).addTo(map).bindPopup(G.popupHTML(o), { maxWidth: 240, minWidth: 240, autoPanPaddingTopLeft: [16, 24] });
    });
    $$("#location [data-style]").forEach((b) => b.addEventListener("click", () => { map.setStyle(b.dataset.style); $$("#location [data-style]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); }));
  }

  /* ---------- Lightbox ---------- */
  const lb = $("#lightbox"), lbImg = lb.querySelector("img"); let li = 0;
  const showLb = (i) => { li = (i + gallery.length) % gallery.length; lbImg.src = gallery[li][0]; lbImg.alt = gallery[li][1] || p.name; lb.classList.add("is-open"); };
  $$(".gallery button").forEach((b) => b.addEventListener("click", () => showLb(+b.dataset.i)));
  lb.querySelector(".lb-close").addEventListener("click", () => lb.classList.remove("is-open"));
  lb.querySelector(".lb-prev").addEventListener("click", () => showLb(li - 1));
  lb.querySelector(".lb-next").addEventListener("click", () => showLb(li + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.classList.remove("is-open"); });
  document.addEventListener("keydown", (e) => { if (!lb.classList.contains("is-open")) return; if (e.key === "Escape") lb.classList.remove("is-open"); if (e.key === "ArrowRight") showLb(li + 1); if (e.key === "ArrowLeft") showLb(li - 1); });

  /* ---------- Subnav highlight ---------- */
  const links = $$("#subnav a");
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) links.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-40% 0px -55% 0px" });
  $$("#pMain > section").forEach((s) => io.observe(s));

  /* ---------- Other Properties (no relevance claim) ---------- */
  const near = (a, b) => (a && b ? 1 - Math.min(1, Math.abs(Math.log(a / b)) / 3) : 0);
  const pn = (x) => { const n = +String(x.price || "").replace(/[^0-9.]/g, ""); return n > 1000 ? n : 0; };
  const related = G.properties.filter((o) => o.id !== p.id && (o.site || o.id) !== (p.site || p.id)).map((o) => ({ o, s: (o.deal === p.deal ? 3 : 0) + (o.type === p.type ? 3 : 0) + (o.region === p.region ? 2 : 0) + near(o.sfMax, p.sfMax) + near(pn(o), pn(p)) })).sort((a, b) => b.s - a.s).slice(0, 3).map((x) => x.o);
  $("#related").innerHTML = related.map((o) => G.cardHTML(o)).join("");
  G.wireOpeners($("#related"));

  G.reveal(document);
})();
