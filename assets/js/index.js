const NASA_API_KEY = "DEMO_KEY";

const PLANET_META = {
  mercury: { color: "#eab308", badgeClass: "bg-orange-500/50 text-orange-200", image: "./assets/images/mercury.png" },
  venus: { color: "#f97316", badgeClass: "bg-orange-500/50 text-orange-200", image: "./assets/images/venus.png" },
  earth: { color: "#3b82f6", badgeClass: "bg-orange-500/50 text-orange-200", image: "./assets/images/earth.png" },
  mars: { color: "#ef4444", badgeClass: "bg-orange-500/50 text-orange-200", image: "./assets/images/mars.png" },
  jupiter: { color: "#fb923c", badgeClass: "bg-purple-500/50 text-purple-200", image: "./assets/images/jupiter.png" },
  saturn: { color: "#facc15", badgeClass: "bg-purple-500/50 text-purple-200", image: "./assets/images/saturn.png" },
  uranus: { color: "#06b6d4", badgeClass: "bg-cyan-500/50 text-cyan-200", image: "./assets/images/uranus.png" },
  neptune: { color: "#2563eb", badgeClass: "bg-blue-500/50 text-blue-200", image: "./assets/images/neptune.png" }
};

let planetsCache = [];
let launchesCache = [];

// 1) التنقل بين السكاشن (إظهار السكشن المطلوب وإخفاء الباقي بكلاس hidden)
function initNavigation() {
  const sidebar = document.getElementById("sidebar");
  const sidebarToggle = document.getElementById("sidebar-toggle");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(".app-section");

  let overlay = document.querySelector(".sidebar-overlay");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.className = "sidebar-overlay hidden lg:hidden";
    document.body.appendChild(overlay);
  }

  const closeSidebar = () => {
    sidebar?.classList.remove("sidebar-open");
    overlay?.classList.add("hidden");
  };

  sidebarToggle?.addEventListener("click", () => {
    sidebar?.classList.toggle("sidebar-open");
    overlay?.classList.toggle("hidden");
  });

  overlay?.addEventListener("click", closeSidebar);

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = link.getAttribute("data-section");

      navLinks.forEach((nav) => {
        nav.classList.remove("bg-blue-500/10", "text-blue-400");
        nav.classList.add("text-slate-300", "hover:bg-slate-800");
      });

      link.classList.remove("text-slate-300", "hover:bg-slate-800");
      link.classList.add("bg-blue-500/10", "text-blue-400");

      sections.forEach((sec) => {
        sec.classList.toggle("hidden", sec.getAttribute("data-section") !== target);
      });

      closeSidebar();
    });
  });
}

// 2) Today in Space - NASA APOD API
function initTodayInSpace() {
  const dateInput = document.getElementById("apod-date-input");
  const dateWrapper = document.querySelector(".date-input-wrapper");
  const loadBtn = document.getElementById("load-date-btn");
  const todayBtn = document.getElementById("today-apod-btn");
  const loadingEl = document.getElementById("apod-loading");
  const imgEl = document.getElementById("apod-image");
  const containerEl = document.getElementById("apod-image-container");

  const todayStr = new Date().toISOString().split("T")[0];
  if (dateInput) {
    dateInput.max = todayStr;
    if (!dateInput.value) dateInput.value = todayStr;
  }

  const formatDate = (iso) => {
    const [y, m, d] = iso.split("-");
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return `${months[Number(m) - 1] || m} ${Number(d)}, ${y}`;
  };

  const syncDateLabel = (iso) => {
    if (dateWrapper) dateWrapper.setAttribute("data-date", formatDate(iso));
    const span = dateWrapper?.querySelector("span");
    if (span) span.textContent = formatDate(iso);
    const sub = document.getElementById("apod-date");
    if (sub) sub.textContent = `Astronomy Picture of the Day - ${formatDate(iso)}`;
  };

  async function loadApod(dateStr) {
    syncDateLabel(dateStr);
    loadingEl?.classList.remove("hidden");
    imgEl?.classList.add("hidden");

    try {
      const res = await fetch(
        `https://api.nasa.gov/planetary/apod?api_key=${NASA_API_KEY}&date=${dateStr}`
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();

      document.getElementById("apod-title").textContent = data.title || "Astronomy Picture";
      document.getElementById("apod-date-detail").innerHTML = `<i class="far fa-calendar mr-2"></i>${data.date || dateStr}`;
      document.getElementById("apod-explanation").textContent = data.explanation || "";
      document.getElementById("apod-copyright").textContent = data.copyright ? `© ${data.copyright}` : "© NASA APOD";
      document.getElementById("apod-date-info").textContent = data.date || dateStr;
      document.getElementById("apod-media-type").textContent = data.media_type === "video" ? "Video" : "Image";

      if (imgEl && data.url) {
        imgEl.src = data.url;
        imgEl.alt = data.title || "NASA APOD";
        imgEl.classList.remove("hidden");
      }
    } catch (err) {
      if (containerEl) {
        containerEl.innerHTML = `
          <div class="text-center p-6">
            <i class="fas fa-exclamation-triangle text-4xl text-yellow-400 mb-3"></i>
            <p class="text-slate-300 font-semibold">Failed to load today's image</p>
            <p class="text-slate-400 text-sm mt-1">Please try again later</p>
          </div>
        `;
      }
    } finally {
      loadingEl?.classList.add("hidden");
    }
  }

  dateInput?.addEventListener("change", () => dateInput.value && syncDateLabel(dateInput.value));
  loadBtn?.addEventListener("click", () => dateInput?.value && loadApod(dateInput.value));
  todayBtn?.addEventListener("click", () => {
    if (dateInput) dateInput.value = todayStr;
    loadApod(todayStr);
  });

  const initialDate = dateInput?.value || todayStr;
  syncDateLabel(initialDate);
  loadApod(initialDate);
}

// 3) Launches - SpaceDevs Launches API
async function loadLaunches() {
  const featuredEl = document.getElementById("featured-launch");
  const gridEl = document.getElementById("launches-grid");

  try {
    const res = await fetch("https://ll.thespacedevs.com/2.2.0/launch/upcoming/?limit=11");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    launchesCache = Array.isArray(json.results) ? json.results : [];
  } catch (err) {
    console.warn("SpaceDevs fetch failed:", err);
    return;
  }

  if (!launchesCache.length) return;

  const countDesktop = document.getElementById("launches-count");
  const countMobile = document.getElementById("launches-count-mobile");
  if (countDesktop) countDesktop.textContent = `${launchesCache.length} Launches`;
  if (countMobile) countMobile.textContent = `${launchesCache.length}`;

  const [first, ...rest] = launchesCache;

  const formatUtc = (netStr) => {
    if (!netStr) return { date: "TBD", time: "TBD", days: "TBD" };
    const d = new Date(netStr);
    const diffDays = Math.max(0, Math.ceil((d - new Date()) / (1000 * 60 * 60 * 24)));
    return {
      date: d.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }),
      shortDate: d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" }),
      time: d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", timeZone: "UTC" }) + " UTC",
      days: diffDays
    };
  };

  if (featuredEl && first) {
    const dt = formatUtc(first.net);
    const statusAbbrev = first.status?.abbrev || "TBD";
    const provider = first.launch_service_provider?.name || "Space Agency";
    const rocket = first.rocket?.configuration?.name || "Launch Vehicle";
    const padLocation = first.pad?.location?.name || first.pad?.name || "Launch Pad";
    const country = first.pad?.location?.country_code || "Earth";
    const img = first.image || "";

    featuredEl.innerHTML = `
      <div class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all">
        <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
          <div class="flex flex-col justify-between">
            <div>
              <div class="flex items-center gap-3 mb-4">
                <span class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2">
                  <i class="fas fa-star"></i> Featured Launch
                </span>
                <span class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold">
                  ${statusAbbrev}
                </span>
              </div>
              <h3 class="text-3xl font-bold mb-3 leading-tight">${first.name}</h3>
              <div class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400">
                <div class="flex items-center gap-2"><i class="fas fa-building"></i><span>${provider}</span></div>
                <div class="flex items-center gap-2"><i class="fas fa-rocket"></i><span>${rocket}</span></div>
              </div>
              <div class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6">
                <i class="fas fa-clock text-2xl text-blue-400"></i>
                <div>
                  <p class="text-2xl font-bold text-blue-400">${dt.days}</p>
                  <p class="text-xs text-slate-400">Days Until Launch</p>
                </div>
              </div>
              <div class="grid xl:grid-cols-2 gap-4 mb-6">
                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2"><i class="fas fa-calendar"></i> Launch Date</p>
                  <p class="font-semibold">${dt.date}</p>
                </div>
                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2"><i class="fas fa-clock"></i> Launch Time</p>
                  <p class="font-semibold">${dt.time}</p>
                </div>
                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2"><i class="fas fa-map-marker-alt"></i> Location</p>
                  <p class="font-semibold text-sm">${padLocation}</p>
                </div>
                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2"><i class="fas fa-globe"></i> Country</p>
                  <p class="font-semibold">${country}</p>
                </div>
              </div>
              <p class="text-slate-300 leading-relaxed mb-6">
                ${first.mission?.description || "Upcoming space mission details provided by SpaceDevs."}
              </p>
            </div>
            <div class="flex flex-col md:flex-row gap-3">
              <button class="flex-1 px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2">
                <i class="fas fa-info-circle"></i> View Full Details
              </button>
              <div class="flex gap-2">
                <button class="fav-btn px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"><i class="far fa-heart"></i></button>
                <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"><i class="fas fa-bell"></i></button>
              </div>
            </div>
          </div>
          <div class="relative min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50 flex items-center justify-center">
            ${
              img
                ? `<img src="${img}" alt="${first.name}" class="w-full h-full object-cover" />`
                : `<i class="fas fa-rocket text-9xl text-slate-700/50"></i>`
            }
          </div>
        </div>
      </div>
    `;
  }

  if (gridEl && rest.length) {
    gridEl.innerHTML = rest
      .map((item) => {
        const dt = formatUtc(item.net);
        const st = item.status?.abbrev || "TBD";
        const badgeColor =
          st === "Go"
            ? "bg-green-500/90 text-white"
            : st === "TBC"
            ? "bg-yellow-500/90 text-white"
            : "bg-blue-500/90 text-white";

        return `
          <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
            <div class="relative h-48 bg-slate-900/50 flex items-center justify-center overflow-hidden">
              ${
                item.image
                  ? `<img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform" />`
                  : `<i class="fas fa-rocket text-5xl text-slate-700"></i>`
              }
              <div class="absolute top-3 right-3">
                <span class="px-3 py-1 ${badgeColor} backdrop-blur-sm rounded-full text-xs font-semibold">${st}</span>
              </div>
            </div>
            <div class="p-5">
              <div class="mb-3">
                <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">${item.name}</h4>
                <p class="text-sm text-slate-400 flex items-center gap-2">
                  <i class="fas fa-building text-xs"></i>${item.launch_service_provider?.name || "Space Agency"}
                </p>
              </div>
              <div class="space-y-2 mb-4">
                <div class="flex items-center gap-2 text-sm"><i class="fas fa-calendar text-slate-500 w-4"></i><span class="text-slate-300">${dt.shortDate}</span></div>
                <div class="flex items-center gap-2 text-sm"><i class="fas fa-clock text-slate-500 w-4"></i><span class="text-slate-300">${dt.time}</span></div>
                <div class="flex items-center gap-2 text-sm"><i class="fas fa-rocket text-slate-500 w-4"></i><span class="text-slate-300">${item.rocket?.configuration?.name || "Rocket"}</span></div>
                <div class="flex items-center gap-2 text-sm"><i class="fas fa-map-marker-alt text-slate-500 w-4"></i><span class="text-slate-300 line-clamp-1">${item.pad?.location?.name || item.pad?.name || "TBD"}</span></div>
              </div>
              <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
                <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">Details</button>
                <button class="fav-btn px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"><i class="far fa-heart"></i></button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  document.querySelectorAll(".fav-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const icon = btn.querySelector("i");
      icon?.classList.toggle("far");
      icon?.classList.toggle("fas");
      icon?.classList.toggle("text-red-400");
    });
  });
}

// 4) Planets - Solar System OpenData API
async function loadPlanets() {
  const order = ["mercury", "venus", "earth", "mars", "jupiter", "saturn", "uranus", "neptune"];

  try {
    const res = await fetch(
      "https://api.le-systeme-solaire.net/rest/bodies/?filter[]=isPlanet,eq,true"
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const bodies = Array.isArray(data.bodies) ? data.bodies : [];

    planetsCache = bodies
      .map((b) => {
        const key = (b.englishName || b.id || "").toLowerCase();
        const meta = PLANET_META[key] || {
          color: "#3b82f6",
          badgeClass: "bg-blue-500/50 text-blue-200",
          image: `./assets/images/${key}.png`
        };
        const au = b.semimajorAxis ? (b.semimajorAxis / 149597870.7).toFixed(2) : "0.00";
        const massStr = b.mass
          ? `${b.mass.massValue.toFixed(2)} × 10^${b.mass.massExponent} kg`
          : "N/A";
        const volStr = b.vol
          ? `${b.vol.volValue.toFixed(2)} × 10^${b.vol.volExponent} km³`
          : "N/A";

        return {
          id: key,
          name: b.englishName || b.name,
          au,
          diameterKm: b.meanRadius ? (b.meanRadius * 2).toLocaleString("en-US", { maximumFractionDigits: 0 }) : "N/A",
          semimajorAxis: b.semimajorAxis ? `${(b.semimajorAxis / 1e6).toFixed(1)}M km` : "N/A",
          meanRadius: b.meanRadius ? `${b.meanRadius.toLocaleString("en-US")} km` : "N/A",
          mass: massStr,
          massEarth: b.mass ? ((b.mass.massValue * Math.pow(10, b.mass.massExponent)) / 5.972e24).toFixed(2) : "N/A",
          density: b.density ? `${b.density.toFixed(2)} g/cm³` : "N/A",
          orbitalPeriod: b.sideralOrbit ? `${b.sideralOrbit.toFixed(2)} days` : "N/A",
          orbitalPeriodShort: b.sideralOrbit ? `${(b.sideralOrbit / 365.25).toFixed(1)} years` : "N/A",
          rotationPeriod: b.sideralRotation ? `${b.sideralRotation} hours` : "N/A",
          moons: Array.isArray(b.moons) ? `${b.moons.length}` : "0",
          moonsCount: Array.isArray(b.moons) ? b.moons.length : 0,
          gravity: b.gravity ? `${b.gravity} m/s²` : "N/A",
          discoveredBy: b.discoveredBy || "Known since antiquity",
          discoveryDate: b.discoveryDate || "Ancient",
          bodyType: b.bodyType || "Planet",
          volume: volStr,
          perihelion: b.perihelion ? `${(b.perihelion / 1e6).toFixed(1)}M km` : "N/A",
          aphelion: b.aphelion ? `${(b.aphelion / 1e6).toFixed(1)}M km` : "N/A",
          eccentricity: b.eccentricity ?? "N/A",
          inclination: b.inclination != null ? `${b.inclination}°` : "N/A",
          axialTilt: b.axialTilt != null ? `${b.axialTilt}°` : "N/A",
          avgTemp: b.avgTemp ? `${(b.avgTemp - 273.15).toFixed(0)}°C` : "N/A",
          escapeVelocity: b.escape ? `${(b.escape / 1000).toFixed(2)} km/s` : "N/A",
          type: (b.meanRadius || 0) > 15000 ? "Giant" : "Terrestrial",
          ...meta
        };
      })
      .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));

    renderPlanetsUI("earth");
  } catch (err) {
    console.warn("Planets fetch failed:", err);
    bindStaticPlanetCards();
  }
}

function renderPlanetsUI(selectedId = "earth") {
  const gridEl = document.getElementById("planets-grid");
  const tbodyEl = document.getElementById("planet-comparison-tbody");

  if (gridEl && planetsCache.length) {
    gridEl.innerHTML = planetsCache
      .map(
        (p) => `
        <div
          class="planet-card bg-slate-800/50 border ${
            p.id === selectedId ? "border-blue-500" : "border-slate-700"
          } rounded-2xl p-4 transition-all cursor-pointer group"
          data-planet-id="${p.id}"
          onmouseover="this.style.borderColor='${p.color}80'"
          onmouseout="this.style.borderColor='${p.id === selectedId ? "#3b82f6" : "#334155"}'"
        >
          <div class="relative mb-3 h-24 flex items-center justify-center">
            <img class="w-20 h-20 object-contain group-hover:scale-110 transition-transform" src="${p.image}" alt="${p.name}" />
          </div>
          <h4 class="font-semibold text-center text-sm">${p.name}</h4>
          <p class="text-xs text-slate-400 text-center">${p.au} AU</p>
        </div>
      `
      )
      .join("");

    gridEl.querySelectorAll(".planet-card").forEach((card) => {
      card.addEventListener("click", () => renderPlanetsUI(card.getAttribute("data-planet-id")));
    });
  }

  if (tbodyEl && planetsCache.length) {
    tbodyEl.innerHTML = planetsCache
      .map(
        (p) => `
        <tr class="hover:bg-slate-800/30 transition-colors cursor-pointer ${p.id === selectedId ? "bg-blue-500/5" : ""}" data-planet-id="${p.id}">
          <td class="px-4 md:px-6 py-3 md:py-4 sticky left-0 bg-slate-800 z-10">
            <div class="flex items-center space-x-2 md:space-x-3">
              <div class="w-6 h-6 md:w-8 md:h-8 rounded-full flex-shrink-0" style="background-color: ${p.color}"></div>
              <span class="font-semibold text-sm md:text-base whitespace-nowrap">${p.name}</span>
            </div>
          </td>
          <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">${p.au}</td>
          <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">${p.diameterKm}</td>
          <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">${p.massEarth}</td>
          <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">${p.orbitalPeriodShort}</td>
          <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">${p.moonsCount}</td>
          <td class="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
            <span class="px-2 py-1 rounded text-xs ${p.badgeClass}">${p.type}</span>
          </td>
        </tr>
      `
      )
      .join("");

    tbodyEl.querySelectorAll("tr").forEach((row) => {
      row.addEventListener("click", () => renderPlanetsUI(row.getAttribute("data-planet-id")));
    });
  }

  const chosen = planetsCache.find((p) => p.id === selectedId) || planetsCache[0];
  if (!chosen) return;

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  const detailImg = document.getElementById("planet-detail-image");
  if (detailImg) {
    detailImg.src = chosen.image;
    detailImg.alt = chosen.name;
  }

  setText("planet-detail-name", chosen.name);
  setText("planet-distance", chosen.semimajorAxis);
  setText("planet-radius", chosen.meanRadius);
  setText("planet-mass", chosen.mass);
  setText("planet-density", chosen.density);
  setText("planet-orbital-period", chosen.orbitalPeriod);
  setText("planet-rotation", chosen.rotationPeriod);
  setText("planet-moons", chosen.moons);
  setText("planet-gravity", chosen.gravity);
  setText("planet-discoverer", chosen.discoveredBy);
  setText("planet-discovery-date", chosen.discoveryDate);
  setText("planet-body-type", chosen.bodyType);
  setText("planet-volume", chosen.volume);
  setText("planet-perihelion", chosen.perihelion);
  setText("planet-aphelion", chosen.aphelion);
  setText("planet-eccentricity", chosen.eccentricity);
  setText("planet-inclination", chosen.inclination);
  setText("planet-axial-tilt", chosen.axialTilt);
  setText("planet-temp", chosen.avgTemp);
  setText("planet-escape", chosen.escapeVelocity);
}

function bindStaticPlanetCards() {
  document.querySelectorAll("#planets-grid .planet-card").forEach((card) => {
    card.addEventListener("click", () => {
      const id = card.getAttribute("data-planet-id");
      const name = card.querySelector("h4")?.textContent || id;
      const img = card.querySelector("img")?.getAttribute("src");
      const detailName = document.getElementById("planet-detail-name");
      const detailImg = document.getElementById("planet-detail-image");
      if (detailName && name) detailName.textContent = name;
      if (detailImg && img) detailImg.src = img;
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initTodayInSpace();
  loadLaunches();
  loadPlanets();
});