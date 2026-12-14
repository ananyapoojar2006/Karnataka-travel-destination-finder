const params = new URLSearchParams(location.search);
const destId = Number(params.get("id"));
const place = destinations.find(d => d.id === destId);
const root = document.getElementById("guide");
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const mapOpen = q => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const mapEmbed = q => `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;

if (!place) {
  root.innerHTML = `<section class="d-sec d-end"><h2>Destination not found</h2><p class="lead">Go back and pick a place from the list.</p><div class="d-cta"><a class="primary-button" href="index.html">Back to destinations</a></div></section>`;
} else {
  document.title = `${place.name} — Karnataka Explorer`;
  const map = guideMap[destId];
  const g = map && guides[map.guide];
  render(g ? fromGuide(g, map.focus) : fromData(), map && map.focus);
}

/* ---- two sources of content, one layout ---- */
function fromGuide(g, focus) {
  return {
    title: g.title, tagline: g.tagline, folder: g.folder, gallery: g.gallery,
    facts: g.quickFacts, about: g.overview,
    places: g.places.map(p => ({ id: p.id, name: p.name, loc: p.dist, text: p.text,
      rows: [["Entry", p.entry], ["Access", p.access], ["Best time", p.best], ["Timings", p.timings], ["Things to do", p.activity]].filter(r => r[1]) })),
    visitor: [...g.visitor, ...g.reach.map(([k, v]) => [k, v])],
    nearby: g.nearby, sources: g.sources, mapQ: g.title + ", Karnataka", complete: true,
  };
}
function fromData() {
  const same = destinations.filter(d => d.id !== place.id && d.district === place.district);
  const reg = destinations.filter(d => d.id !== place.id && d.district !== place.district && d.region === place.region);
  const near = [...same, ...reg].slice(0, 8);
  const q = `${place.name}, ${place.district}, Karnataka`;
  return {
    title: place.name, tagline: place.short, folder: `images/${slug(place.name)}`, gallery: [],
    facts: [["Category", place.category], ["Best time", place.bestTime], ["District", place.district], ["Region", place.region]],
    about: [place.short],
    places: [{ id: "main", name: place.name, loc: `${place.district} district · ${place.region}`, text: place.short,
      rows: [["Entry", "Not yet verified — check locally"], ["Access", "Not yet verified — see the map"], ["Best time", place.bestTime]] }],
    visitor: [["Location", `${place.district} district, ${place.region}, Karnataka`], ["Best time", place.bestTime],
      ["Before you go", "Check opening hours, entry fees and access rules locally; they change with season."]],
    nearby: near.map(n => [n.name, `${n.district}`, n.short, n.id]),
    sources: [["Karnataka Tourism (official)", "https://www.karnatakatourism.org/"], ["Find on Google Maps", mapOpen(q)]],
    mapQ: q, complete: false,
  };
}

function render(c, focus) {
  const nav = [["gallery","Photos"],["map","Map"],["places","Places"],["visitor","Visitor info"],["nearby","Nearby"],["sources","Sources"]];
  root.innerHTML = `
  <section class="d-hero" style="background-image:url('${place.image}')"><div class="d-hero-in">
    <p class="eyebrow light-eyebrow">${esc(place.category.toUpperCase())} · ${esc(place.district.toUpperCase())} · KARNATAKA</p>
    <h1>${esc(c.title)}</h1><p>${esc(c.tagline)}</p></div></section>
  <div class="d-facts">${c.facts.map(([k,v]) => `<div><span>${esc(k)}</span><strong>${esc(v)}</strong></div>`).join("")}</div>
  <nav class="d-nav">${nav.map(([id,l]) => `<a href="#${id}">${l}</a>`).join("")}</nav>

  <section class="d-sec" id="gallery"><h2>Photo <em>gallery</em></h2>
    <p class="lead">${c.about.map(esc).join("<br><br>")}</p>
    <div class="gallery" id="galleryGrid"></div><div id="galleryNote"></div></section>

  <section class="d-sec" id="map"><h2>On the <em>map</em></h2>
    <p class="lead" id="mapLabel">${esc(c.title)}</p>
    <div class="mapbox"><iframe id="mapFrame" title="Map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${mapEmbed(c.mapQ)}"></iframe></div>
    <div class="d-cta"><a class="primary-button" id="mapOpen" href="${mapOpen(c.mapQ)}" target="_blank" rel="noopener">Open in Google Maps <span>↗</span></a></div></section>

  <section class="d-sec" id="places"><h2>Places in <em>${esc(c.title)}</em></h2>
    ${c.complete ? "" : `<p class="note">Detailed sub-places, entry fees and access for this destination are still being verified. The map, location and nearby places below are ready.</p>`}
    <div class="cards">${c.places.map(p => `
      <article class="card ${p.id === focus ? "focus" : ""}" id="p-${p.id}"><h3>${esc(p.name)}</h3><p class="dist">${esc(p.loc)}</p><p>${esc(p.text)}</p>
        <dl>${p.rows.map(([k,v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
        <div class="d-cta"><button class="book" data-map="${esc(p.name + ", " + c.mapQ)}">Show on map</button><a class="book alt" href="${mapOpen(p.name + ", " + c.mapQ)}" target="_blank" rel="noopener">Google Maps ↗</a></div></article>`).join("")}</div></section>

  <section class="d-sec" id="visitor"><h2>Visitor <em>information</em></h2>
    <div class="kv">${c.visitor.map(([k,v]) => `<div><span>${esc(k)}</span><strong>${esc(v)}</strong></div>`).join("")}</div></section>

  <section class="d-sec" id="nearby"><h2>Nearby places <em>worth visiting</em></h2>
    <div class="tbl-wrap"><table><thead><tr><th>Place</th><th>Where</th><th>Why go</th></tr></thead><tbody>
    ${c.nearby.map(n => `<tr><td>${n[3] ? `<a href="detail.html?id=${n[3]}">${esc(n[0])}</a>` : esc(n[0])}</td><td>${esc(n[1])}</td><td>${esc(n[2])}</td></tr>`).join("")}</tbody></table></div></section>

  <section class="d-sec d-end src" id="sources"><h2>Sources</h2><p class="lead">Always confirm timings, fees and access locally.</p>
    <ul class="list">${c.sources.map(([t,u]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join("")}</ul></section>`;

  // make nearby names link to their own page when they exist in the list (guide data has plain names)
  document.querySelectorAll("#nearby tbody tr td:first-child").forEach(td => {
    if (td.querySelector("a")) return;
    const hit = destinations.find(d => d.name.toLowerCase() === td.textContent.trim().toLowerCase());
    if (hit && hit.id !== place.id) td.innerHTML = `<a href="detail.html?id=${hit.id}">${esc(td.textContent)}</a>`;
  });

  root.addEventListener("click", e => {
    const b = e.target.closest("[data-map]");
    if (!b) return;
    document.getElementById("mapFrame").src = mapEmbed(b.dataset.map);
    document.getElementById("mapOpen").href = mapOpen(b.dataset.map);
    document.getElementById("mapLabel").textContent = b.dataset.map.split(",")[0];
    document.getElementById("map").scrollIntoView({ behavior: "smooth" });
  });
  buildGallery(c);
  if (focus) setTimeout(() => document.getElementById("p-" + focus)?.scrollIntoView({ behavior: "smooth", block: "center" }), 500);
}

/* Gallery: loads <folder>/01.jpg … 20.jpg. Missing ones are skipped. */
function buildGallery(c) {
  const grid = document.getElementById("galleryGrid");
  const shown = [];
  let pending = 20;
  for (let i = 1; i <= 20; i++) {
    const src = `${c.folder}/${String(i).padStart(2, "0")}.jpg`;
    const img = new Image();
    img.onload = () => { shown[i] = { src, cap: c.gallery[i-1] || c.title }; done(); };
    img.onerror = done;
    img.src = src;
  }
  function done() {
    if (--pending) return;
    let items = shown.filter(Boolean);
    if (!items.length) {
      items = [{ src: place.image, cap: c.title + " (illustrative image)" }];
      document.getElementById("galleryNote").innerHTML = `<p class="note">Add your own photos to <code>${c.folder}/</code> as <code>01.jpg … 20.jpg</code> and they appear here automatically.</p>`;
    }
    grid.innerHTML = items.map((it, k) => `<figure data-k="${k}"><img src="${it.src}" alt="${esc(it.cap)}" loading="lazy" onerror="this.closest('figure').style.display='none'"><figcaption>${esc(it.cap)}</figcaption></figure>`).join("");
    setupLightbox(items);
  }
}

function setupLightbox(items) {
  const lb = document.getElementById("lightbox"), img = document.getElementById("lbImg"), cap = document.getElementById("lbCap");
  let k = 0;
  const show = n => { k = (n + items.length) % items.length; img.src = items[k].src; cap.textContent = items[k].cap; lb.classList.remove("hidden"); };
  document.getElementById("galleryGrid").addEventListener("click", e => { const f = e.target.closest("figure"); if (f) show(+f.dataset.k); });
  document.getElementById("lbClose").onclick = () => lb.classList.add("hidden");
  document.getElementById("lbPrev").onclick = () => show(k - 1);
  document.getElementById("lbNext").onclick = () => show(k + 1);
  document.addEventListener("keydown", e => { if (lb.classList.contains("hidden")) return; if (e.key === "Escape") lb.classList.add("hidden"); if (e.key === "ArrowLeft") show(k-1); if (e.key === "ArrowRight") show(k+1); });
}
