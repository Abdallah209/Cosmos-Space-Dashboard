const NASA_API_KEY = "DEMO_KEY";

// بيانات الكواكب مطابقة للصور والمعطيات الفلكية
const PLANETS_DATA = [
  {
    id: "uranus",
    name: "Uranus",
    distanceAu: "19.19 AU",
    comparisonDistance: "19.19",
    diameterKm: "50,724",
    massEarth: "14.536",
    orbitalPeriodShort: "84.0 years",
    moonsCount: 29,
    type: "Ice Giant",
    badgeClass: "bg-cyan-500/50 text-cyan-200",
    color: "#06b6d4",
    image: "./assets/images/uranus.png",
    description:
      "Uranus is the seventh planet from the Sun. It has the third-largest planetary radius and fourth-largest planetary mass in the Solar System. Uranus is unique in that it rotates on its side.",
    semimajorAxis: "2870.7M km",
    meanRadius: "25362 km",
    mass: "8.68127 × 10^25 kg",
    density: "1.27 g/cm³",
    orbitalPeriod: "30685.40 days",
    rotationPeriod: "-17.24 hours",
    moons: "29",
    gravity: "8.87 m/s²",
    discoveredBy: "William Herschel",
    discoveryDate: "13/03/1781",
    bodyType: "Planet",
    volume: "6.833 × 10^13 km³",
    perihelion: "2735.0M km",
    aphelion: "3006.3M km",
    eccentricity: "0.04570",
    inclination: "0.77°",
    axialTilt: "97.77°",
    avgTemp: "76°C",
    escapeVelocity: "21.38 km/s",
    facts: [
      "Mass: 8.68127 × 10^25 kg",
      "Surface gravity: 8.87 m/s²",
      "Density: 1.27 g/cm³",
      "Axial tilt: 97.77°"
    ]
  },
  {
    id: "neptune",
    name: "Neptune",
    distanceAu: "30.07 AU",
    comparisonDistance: "30.07",
    diameterKm: "49,244",
    massEarth: "17.148",
    orbitalPeriodShort: "164.8 years",
    moonsCount: 16,
    type: "Ice Giant",
    badgeClass: "bg-blue-500/50 text-blue-200",
    color: "#2563eb",
    image: "./assets/images/neptune.png",
    description:
      "Neptune is the eighth and farthest-known Solar planet from the Sun. It is the fourth-largest planet by diameter and the third-largest by mass.",
    semimajorAxis: "4495.1M km",
    meanRadius: "24622 km",
    mass: "1.02413 × 10^26 kg",
    density: "1.64 g/cm³",
    orbitalPeriod: "60195 days",
    rotationPeriod: "16.11 hours",
    moons: "16",
    gravity: "11.15 m/s²",
    discoveredBy: "Urbain Le Verrier & Johann Galle",
    discoveryDate: "23/09/1846",
    bodyType: "Planet",
    volume: "6.254 × 10^13 km³",
    perihelion: "4459.8M km",
    aphelion: "4536.9M km",
    eccentricity: "0.00868",
    inclination: "1.77°",
    axialTilt: "28.32°",
    avgTemp: "-201°C",
    escapeVelocity: "23.5 km/s",
    facts: [
      "Strongest sustained winds in the Solar System",
      "Completed its first orbit since discovery in 2011",
      "Ice giant composed mostly of water, ammonia, and methane ices",
      "Has 16 known moons including Triton"
    ]
  },
  {
    id: "jupiter",
    name: "Jupiter",
    distanceAu: "5.20 AU",
    comparisonDistance: "5.20",
    diameterKm: "139,822",
    massEarth: "317.829",
    orbitalPeriodShort: "11.9 years",
    moonsCount: 115,
    type: "Gas Giant",
    badgeClass: "bg-purple-500/50 text-purple-200",
    color: "#fb923c",
    image: "./assets/images/jupiter.png",
    description:
      "Jupiter is the fifth planet from the Sun and the largest in the Solar System. It is a gas giant with a mass one-thousandth that of the Sun, but two-and-a-half times that of all the other planets combined.",
    semimajorAxis: "778.3M km",
    meanRadius: "69911 km",
    mass: "1.89819 × 10^27 kg",
    density: "1.33 g/cm³",
    orbitalPeriod: "4332.59 days",
    rotationPeriod: "9.93 hours",
    moons: "115",
    gravity: "24.79 m/s²",
    discoveredBy: "Known since antiquity",
    discoveryDate: "Ancient times",
    bodyType: "Planet",
    volume: "1.43128 × 10^15 km³",
    perihelion: "740.4M km",
    aphelion: "816.6M km",
    eccentricity: "0.04890",
    inclination: "1.30°",
    axialTilt: "3.12°",
    avgTemp: "-110°C",
    escapeVelocity: "59.5 km/s",
    facts: [
      "Mass: 1.89819 × 10^27 kg",
      "Surface gravity: 24.79 m/s²",
      "Density: 1.3262 g/cm³",
      "Axial tilt: 3.12°"
    ]
  },
  {
    id: "mars",
    name: "Mars",
    distanceAu: "1.52 AU",
    comparisonDistance: "1.52",
    diameterKm: "6,779",
    massEarth: "0.107",
    orbitalPeriodShort: "1.9 years",
    moonsCount: 2,
    type: "Terrestrial",
    badgeClass: "bg-orange-500/50 text-orange-200",
    color: "#ef4444",
    image: "./assets/images/mars.png",
    description:
      "Mars is the fourth planet from the Sun and the second-smallest planet in the Solar System, being larger than only Mercury.",
    semimajorAxis: "227.9M km",
    meanRadius: "3389.5 km",
    mass: "6.4171 × 10^23 kg",
    density: "3.93 g/cm³",
    orbitalPeriod: "686.98 days",
    rotationPeriod: "24.62 hours",
    moons: "2",
    gravity: "3.72 m/s²",
    discoveredBy: "Known since antiquity",
    discoveryDate: "Ancient times",
    bodyType: "Planet",
    volume: "1.6318 × 10^11 km³",
    perihelion: "206.7M km",
    aphelion: "249.2M km",
    eccentricity: "0.0934",
    inclination: "1.85°",
    axialTilt: "25.19°",
    avgTemp: "-65°C",
    escapeVelocity: "5.03 km/s",
    facts: [
      "Home to Olympus Mons, the tallest volcano in the Solar System",
      "Reddish appearance comes from iron oxide on its surface",
      "Has two small moons: Phobos and Deimos",
      "A day on Mars lasts 24 hours and 37 minutes"
    ]
  },
  {
    id: "mercury",
    name: "Mercury",
    distanceAu: "0.39 AU",
    comparisonDistance: "0.39",
    diameterKm: "4,879",
    massEarth: "0.055",
    orbitalPeriodShort: "88 days",
    moonsCount: 0,
    type: "Terrestrial",
    badgeClass: "bg-orange-500/50 text-orange-200",
    color: "#eab308",
    image: "./assets/images/mercury.png",
    description:
      "Mercury is the smallest planet in the Solar System and the closest to the Sun. Its orbit around the Sun takes 87.97 Earth days.",
    semimajorAxis: "57.9M km",
    meanRadius: "2439.7 km",
    mass: "3.3011 × 10^23 kg",
    density: "5.43 g/cm³",
    orbitalPeriod: "87.97 days",
    rotationPeriod: "1407.6 hours",
    moons: "0",
    gravity: "3.70 m/s²",
    discoveredBy: "Known since antiquity",
    discoveryDate: "Ancient times",
    bodyType: "Planet",
    volume: "6.083 × 10^10 km³",
    perihelion: "46.0M km",
    aphelion: "69.8M km",
    eccentricity: "0.2056",
    inclination: "7.00°",
    axialTilt: "0.03°",
    avgTemp: "167°C",
    escapeVelocity: "4.25 km/s",
    facts: [
      "Closest planet to the Sun with no moons",
      "Extreme temperature swings between day and night",
      "Has a large metallic iron core",
      "Shortest orbital period of all planets"
    ]
  },
  {
    id: "saturn",
    name: "Saturn",
    distanceAu: "9.54 AU",
    comparisonDistance: "9.54",
    diameterKm: "116,464",
    massEarth: "95.161",
    orbitalPeriodShort: "29.5 years",
    moonsCount: 293,
    type: "Gas Giant",
    badgeClass: "bg-purple-500/50 text-purple-200",
    color: "#facc15",
    image: "./assets/images/saturn.png",
    description:
      "Saturn is the sixth planet from the Sun and the second-largest in the Solar System, famous for its extensive ring system.",
    semimajorAxis: "1433.5M km",
    meanRadius: "58232 km",
    mass: "5.6834 × 10^26 kg",
    density: "0.69 g/cm³",
    orbitalPeriod: "10759.22 days",
    rotationPeriod: "10.7 hours",
    moons: "293",
    gravity: "10.44 m/s²",
    discoveredBy: "Known since antiquity",
    discoveryDate: "Ancient times",
    bodyType: "Planet",
    volume: "8.2713 × 10^14 km³",
    perihelion: "1352.6M km",
    aphelion: "1514.5M km",
    eccentricity: "0.0565",
    inclination: "2.49°",
    axialTilt: "26.73°",
    avgTemp: "-140°C",
    escapeVelocity: "35.5 km/s",
    facts: [
      "Average density is lower than liquid water",
      "Features a prominent icy and rocky ring system",
      "Titan is its largest moon with a dense atmosphere",
      "Rotates rapidly in about 10.7 hours"
    ]
  },
  {
    id: "earth",
    name: "Earth",
    distanceAu: "1.00 AU",
    comparisonDistance: "1.00",
    diameterKm: "12,742",
    massEarth: "1.000",
    orbitalPeriodShort: "1.0 years",
    moonsCount: 1,
    type: "Terrestrial",
    badgeClass: "bg-orange-500/50 text-orange-200",
    color: "#3b82f6",
    image: "./assets/images/earth.png",
    description:
      "Earth is the third planet from the Sun and the only astronomical object known to harbor life. About 71% of its surface is covered by water.",
    semimajorAxis: "149.6M km",
    meanRadius: "6371 km",
    mass: "5.9722 × 10^24 kg",
    density: "5.51 g/cm³",
    orbitalPeriod: "365.25 days",
    rotationPeriod: "23.93 hours",
    moons: "1",
    gravity: "9.81 m/s²",
    discoveredBy: "Known since antiquity",
    discoveryDate: "Ancient times",
    bodyType: "Planet",
    volume: "1.08321 × 10^12 km³",
    perihelion: "147.1M km",
    aphelion: "152.1M km",
    eccentricity: "0.0167",
    inclination: "0.00°",
    axialTilt: "23.44°",
    avgTemp: "15°C",
    escapeVelocity: "11.19 km/s",
    facts: [
      "Only known astronomical body with liquid surface oceans",
      "Protective magnetosphere shields against solar radiation",
      "Atmosphere is mostly nitrogen (78%) and oxygen (21%)",
      "Has one natural satellite: the Moon"
    ]
  },
  {
    id: "venus",
    name: "Venus",
    distanceAu: "0.72 AU",
    comparisonDistance: "0.72",
    diameterKm: "12,104",
    massEarth: "0.815",
    orbitalPeriodShort: "225 days",
    moonsCount: 0,
    type: "Terrestrial",
    badgeClass: "bg-orange-500/50 text-orange-200",
    color: "#2dd4bf",
    image: "./assets/images/venus.png",
    description:
      "Venus is the second planet from the Sun and has the densest atmosphere of all terrestrial planets, composed mostly of carbon dioxide.",
    semimajorAxis: "108.2M km",
    meanRadius: "6051.8 km",
    mass: "4.8675 × 10^24 kg",
    density: "5.24 g/cm³",
    orbitalPeriod: "224.70 days",
    rotationPeriod: "-5832.5 hours",
    moons: "0",
    gravity: "8.87 m/s²",
    discoveredBy: "Known since antiquity",
    discoveryDate: "Ancient times",
    bodyType: "Planet",
    volume: "9.2843 × 10^11 km³",
    perihelion: "107.5M km",
    aphelion: "108.9M km",
    eccentricity: "0.0068",
    inclination: "3.39°",
    axialTilt: "177.36°",
    avgTemp: "464°C",
    escapeVelocity: "10.36 km/s",
    facts: [
      "Hottest planet in the Solar System due to runaway greenhouse effect",
      "Rotates backward (retrograde) compared to most planets",
      "Thick sulfuric acid clouds reflect sunlight brightly",
      "Day is longer than its year"
    ]
  }
];

// بيانات الإطلاقات الظاهرة في الصور
const LAUNCHES_DATA = [
  {
    id: "oneweb-21",
    featured: true,
    name: "Falcon 9 Block 5 | OneWeb 21",
    provider: "SpaceX",
    rocket: "Falcon 9",
    status: "Go",
    statusClass: "text-green-400 bg-green-500/20",
    cardBadgeClass: "bg-green-500/90 text-white",
    dateFull: "Monday, December 7, 2026",
    dateShort: "Dec 7, 2026",
    time: "03:50 PM UTC",
    location: "Vandenberg SFB, CA, USA",
    country: "United States of America",
    daysUntil: "Today",
    description:
      "A batch of 32 satellites for the OneWeb satellite constellation, which is intended to provide global Internet broadband service for individual consumers. The constellation is planned to have around 648 microsatellites (of which 60 are spares), around 150 kg each, operating in Ku-band from low Earth orbit.",
    image: "./assets/images/oneweb-21.jpg"
  },
  {
    id: "long-march-4b",
    name: "Long March 4B | Unknown Payload",
    provider: "China Aerospace Science and Technology Corporation",
    rocket: "Long March 4B",
    status: "Go",
    cardBadgeClass: "bg-green-500/90 text-white",
    dateShort: "Dec 10, 2026",
    time: "11:25 PM UTC",
    location: "Jiuquan Satellite Launch Center, People's Republic of China",
    image: "./assets/images/lm4b.jpg"
  },
  {
    id: "long-march-12",
    name: "Long March 12 | SatNet LEO Group TBD?",
    provider: "China Aerospace Science and Technology Corporation",
    rocket: "Long March 12",
    status: "TBC",
    cardBadgeClass: "bg-yellow-500/90 text-white",
    dateShort: "Dec 10, 2026",
    time: "07:00 AM UTC",
    location: "Wenchang Space Launch Site, People's Republic of China",
    image: "./assets/images/lm12.jpg"
  },
  {
    id: "nrol-53",
    name: "Falcon 9 Block 5 | NROL-53",
    provider: "SpaceX",
    rocket: "Falcon 9",
    status: "Go",
    cardBadgeClass: "bg-green-500/90 text-white",
    dateShort: "Dec 10, 2026",
    time: "02:01 PM UTC",
    location: "Vandenberg SFB, CA, USA",
    image: "./assets/images/nrol-53.jpg"
  },
  {
    id: "ussf-th4",
    name: 'Falcon 9 Block 5 | USSF-xxx ("TH-4")',
    provider: "SpaceX",
    rocket: "Falcon 9",
    status: "TBC",
    cardBadgeClass: "bg-yellow-500/90 text-white",
    dateShort: "Dec 13, 2026",
    time: "12:20 AM UTC",
    location: "Vandenberg SFB, CA, USA",
    image: "./assets/images/ussf-th4.jpg"
  },
  {
    id: "ariane-62-metop",
    name: "Ariane 62 | Metop-SG B1",
    provider: "Arianespace",
    rocket: "Ariane 62",
    status: "Go",
    cardBadgeClass: "bg-green-500/90 text-white",
    dateShort: "Dec 18, 2026",
    time: "12:36 AM UTC",
    location: "Guiana Space Centre, French Guiana",
    image: "./assets/images/ariane62.jpg"
  },
  {
    id: "amazon-leo-lf04",
    name: "Falcon 9 Block 5 | Amazon Leo (LF-04)",
    provider: "SpaceX",
    rocket: "Falcon 9",
    status: "TBD",
    cardBadgeClass: "bg-blue-500/90 text-white",
    dateShort: "Dec 31, 2026",
    time: "12:00 AM UTC",
    location: "Cape Canaveral SFS, FL, USA",
    image: "./assets/images/amazon-leo.jpg"
  },
  {
    id: "globalstar-2r",
    name: "Falcon 9 Block 5 | Globalstar 2-R Mission 2 (x 9)",
    provider: "SpaceX",
    rocket: "Falcon 9",
    status: "TBD",
    cardBadgeClass: "bg-blue-500/90 text-white",
    dateShort: "Dec 31, 2026",
    time: "12:00 AM UTC",
    location: "Cape Canaveral SFS, FL, USA",
    image: "./assets/images/globalstar.jpg"
  },
  {
    id: "nrol-195",
    name: "Falcon 9 Block 5 | NROL-195",
    provider: "SpaceX",
    rocket: "Falcon 9",
    status: "TBD",
    cardBadgeClass: "bg-blue-500/90 text-white",
    dateShort: "Dec 31, 2026",
    time: "12:00 AM UTC",
    location: "Vandenberg SFB, CA, USA",
    image: "./assets/images/nrol-195.jpg"
  },
  {
    id: "starlink-15-21",
    name: "Falcon 9 Block 5 | Starlink Group 15-21",
    provider: "SpaceX",
    rocket: "Falcon 9",
    status: "TBD",
    cardBadgeClass: "bg-blue-500/90 text-white",
    dateShort: "Dec 31, 2026",
    time: "12:00 AM UTC",
    location: "Vandenberg SFB, CA, USA",
    image: "./assets/images/starlink-15-21.jpg"
  }
];

// التنقل بين الأقسام والقائمة الجانبية للموبايل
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

  function closeSidebar() {
    sidebar?.classList.remove("sidebar-open");
    overlay?.classList.add("hidden");
  }

  function openSidebar() {
    sidebar?.classList.add("sidebar-open");
    overlay?.classList.remove("hidden");
  }

  sidebarToggle?.addEventListener("click", () => {
    if (sidebar?.classList.contains("sidebar-open")) {
      closeSidebar();
    } else {
      openSidebar();
    }
  });

  overlay?.addEventListener("click", closeSidebar);

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetSection = link.getAttribute("data-section");

      navLinks.forEach((nav) => {
        nav.classList.remove("bg-blue-500/10", "text-blue-400");
        nav.classList.add("text-slate-300", "hover:bg-slate-800");
      });

      link.classList.remove("text-slate-300", "hover:bg-slate-800");
      link.classList.add("bg-blue-500/10", "text-blue-400");

      sections.forEach((sec) => {
        const secId = sec.getAttribute("data-section");
        if (secId === targetSection) {
          sec.classList.remove("hidden");
        } else {
          sec.classList.add("hidden");
        }
      });

      closeSidebar();
    });
  });
}

// تحديث الكواكب وجدول المقارنة
function renderPlanetsSection(selectedId = "jupiter") {
  const planetsGrid = document.getElementById("planets-grid");
  const comparisonTbody = document.getElementById("planet-comparison-tbody");

  if (planetsGrid) {
    planetsGrid.innerHTML = PLANETS_DATA.map((planet) => {
      const isSelected = planet.id === selectedId;
      return `
        <div
          class="planet-card bg-slate-800/50 border ${
            isSelected ? "border-blue-500 bg-slate-800/80" : "border-slate-700"
          } rounded-2xl p-4 transition-all cursor-pointer group"
          data-planet-id="${planet.id}"
          style="--planet-color: ${planet.color}"
          onmouseover="this.style.borderColor='${planet.color}80'"
          onmouseout="this.style.borderColor='${isSelected ? "#3b82f6" : "#334155"}'"
        >
          <div class="relative mb-3 h-24 flex items-center justify-center">
            <img
              class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
              src="${planet.image}"
              alt="${planet.name}"
              onerror="this.style.display='none'"
            />
          </div>
          <h4 class="font-semibold text-center text-sm">${planet.name}</h4>
          <p class="text-xs text-slate-400 text-center">${planet.distanceAu}</p>
        </div>
      `;
    }).join("");

    planetsGrid.querySelectorAll(".planet-card").forEach((card) => {
      card.addEventListener("click", () => {
        const id = card.getAttribute("data-planet-id");
        selectPlanet(id);
      });
    });
  }

  if (comparisonTbody) {
    comparisonTbody.innerHTML = PLANETS_DATA.map((planet) => {
      const isSelected = planet.id === selectedId;
      return `
        <tr
          class="hover:bg-slate-800/30 transition-colors cursor-pointer ${
            isSelected ? "bg-blue-500/5" : ""
          }"
          data-planet-id="${planet.id}"
        >
          <td class="px-4 md:px-6 py-3 md:py-4 sticky left-0 bg-slate-800 z-10">
            <div class="flex items-center space-x-2 md:space-x-3">
              <div
                class="w-6 h-6 md:w-8 md:h-8 rounded-full flex-shrink-0"
                style="background-color: ${planet.color}"
              ></div>
              <span class="font-semibold text-sm md:text-base whitespace-nowrap">${planet.name}</span>
            </div>
          </td>
          <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">${planet.comparisonDistance}</td>
          <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">${planet.diameterKm}</td>
          <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">${planet.massEarth}</td>
          <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">${planet.orbitalPeriodShort}</td>
          <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">${planet.moonsCount}</td>
          <td class="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
            <span class="px-2 py-1 rounded text-xs ${planet.badgeClass}">${planet.type}</span>
          </td>
        </tr>
      `;
    }).join("");

    comparisonTbody.querySelectorAll("tr").forEach((row) => {
      row.addEventListener("click", () => {
        const id = row.getAttribute("data-planet-id");
        selectPlanet(id);
      });
    });
  }

  selectPlanet(selectedId, false);
}

function selectPlanet(planetId, rerenderCards = true) {
  const planet = PLANETS_DATA.find((p) => p.id === planetId) || PLANETS_DATA[0];

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  const detailImg = document.getElementById("planet-detail-image");
  if (detailImg) {
    detailImg.src = planet.image;
    detailImg.alt = planet.name;
  }

  setText("planet-detail-name", planet.name);
  setText("planet-detail-description", planet.description);
  setText("planet-distance", planet.semimajorAxis);
  setText("planet-radius", planet.meanRadius);
  setText("planet-mass", planet.mass);
  setText("planet-density", planet.density);
  setText("planet-orbital-period", planet.orbitalPeriod);
  setText("planet-rotation", planet.rotationPeriod);
  setText("planet-moons", planet.moons);
  setText("planet-gravity", planet.gravity);
  setText("planet-discoverer", planet.discoveredBy);
  setText("planet-discovery-date", planet.discoveryDate);
  setText("planet-body-type", planet.bodyType);
  setText("planet-volume", planet.volume);
  setText("planet-perihelion", planet.perihelion);
  setText("planet-aphelion", planet.aphelion);
  setText("planet-eccentricity", planet.eccentricity);
  setText("planet-inclination", planet.inclination);
  setText("planet-axial-tilt", planet.axialTilt);
  setText("planet-temp", planet.avgTemp);
  setText("planet-escape", planet.escapeVelocity);

  const factsUl = document.getElementById("planet-facts");
  if (factsUl) {
    factsUl.innerHTML = planet.facts
      .map(
        (fact) => `
        <li class="flex items-start">
          <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
          <span class="text-slate-300">${fact}</span>
        </li>
      `
      )
      .join("");
  }

  if (rerenderCards) {
    renderPlanetsSection(planet.id);
  }
}

// تحديث قسم الإطلاقات
function renderLaunchesSection() {
  const featuredContainer = document.getElementById("featured-launch");
  const launchesGrid = document.getElementById("launches-grid");

  const featured = LAUNCHES_DATA.find((l) => l.featured) || LAUNCHES_DATA[0];
  const upcoming = LAUNCHES_DATA.filter((l) => !l.featured);

  if (featuredContainer && featured) {
    featuredContainer.innerHTML = `
      <div class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all">
        <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
          <div class="flex flex-col justify-between">
            <div>
              <div class="flex items-center gap-3 mb-4">
                <span class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2">
                  <i class="fas fa-star"></i>
                  Featured Launch
                </span>
                <span class="px-3 py-1 rounded-full text-xs font-semibold ${featured.statusClass}">
                  ${featured.status}
                </span>
              </div>
              <h3 class="text-3xl font-bold mb-3 leading-tight">${featured.name}</h3>
              <div class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400">
                <div class="flex items-center gap-2">
                  <i class="fas fa-building"></i>
                  <span>${featured.provider}</span>
                </div>
                <div class="flex items-center gap-2">
                  <i class="fas fa-rocket"></i>
                  <span>${featured.rocket}</span>
                </div>
              </div>
              <div class="grid xl:grid-cols-2 gap-4 mb-6">
                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                    <i class="fas fa-calendar"></i>
                    Launch Date
                  </p>
                  <p class="font-semibold">${featured.dateFull}</p>
                </div>
                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                    <i class="fas fa-clock"></i>
                    Launch Time
                  </p>
                  <p class="font-semibold">${featured.time}</p>
                </div>
                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                    <i class="fas fa-map-marker-alt"></i>
                    Location
                  </p>
                  <p class="font-semibold text-sm">${featured.location}</p>
                </div>
                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                    <i class="fas fa-globe"></i>
                    Country
                  </p>
                  <p class="font-semibold">${featured.country}</p>
                </div>
              </div>
              <p class="text-slate-300 leading-relaxed mb-6">${featured.description}</p>
            </div>
            <div class="flex flex-col md:flex-row gap-3">
              <button class="flex-1 px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2">
                <i class="fas fa-info-circle"></i>
                View Full Details
              </button>
              <div class="flex gap-2">
                <button class="fav-btn px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                  <i class="far fa-heart"></i>
                </button>
                <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                  <i class="fas fa-bell"></i>
                </button>
              </div>
            </div>
          </div>
          <div class="relative">
            <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50 flex items-center justify-center">
              <img
                src="${featured.image}"
                alt="${featured.name}"
                class="w-full h-full object-cover"
                onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
              />
              <div class="hidden items-center justify-center w-full h-full bg-slate-800">
                <i class="fas fa-rocket text-8xl text-slate-700"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (launchesGrid) {
    launchesGrid.innerHTML = upcoming
      .map(
        (launch) => `
        <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
          <div class="relative h-48 bg-slate-900/50 flex items-center justify-center overflow-hidden">
            <img
              src="${launch.image}"
              alt="${launch.name}"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
            />
            <div class="hidden items-center justify-center w-full h-full">
              <i class="fas fa-rocket text-5xl text-slate-700"></i>
            </div>
            <div class="absolute top-3 right-3">
              <span class="px-3 py-1 ${launch.cardBadgeClass} backdrop-blur-sm rounded-full text-xs font-semibold">
                ${launch.status}
              </span>
            </div>
          </div>
          <div class="p-5">
            <div class="mb-3">
              <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                ${launch.name}
              </h4>
              <p class="text-sm text-slate-400 flex items-center gap-2">
                <i class="fas fa-building text-xs"></i>
                ${launch.provider}
              </p>
            </div>
            <div class="space-y-2 mb-4">
              <div class="flex items-center gap-2 text-sm">
                <i class="fas fa-calendar text-slate-500 w-4"></i>
                <span class="text-slate-300">${launch.dateShort}</span>
              </div>
              <div class="flex items-center gap-2 text-sm">
                <i class="fas fa-clock text-slate-500 w-4"></i>
                <span class="text-slate-300">${launch.time}</span>
              </div>
              <div class="flex items-center gap-2 text-sm">
                <i class="fas fa-rocket text-slate-500 w-4"></i>
                <span class="text-slate-300">${launch.rocket}</span>
              </div>
              <div class="flex items-center gap-2 text-sm">
                <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                <span class="text-slate-300 line-clamp-1">${launch.location}</span>
              </div>
            </div>
            <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
              <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
                Details
              </button>
              <button class="fav-btn px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                <i class="far fa-heart"></i>
              </button>
            </div>
          </div>
        </div>
      `
      )
      .join("");
  }

  document.querySelectorAll(".fav-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const icon = btn.querySelector("i");
      if (!icon) return;
      icon.classList.toggle("far");
      icon.classList.toggle("fas");
      icon.classList.toggle("text-red-400");
    });
  });

  const countDesktop = document.getElementById("launches-count");
  const countMobile = document.getElementById("launches-count-mobile");
  if (countDesktop) countDesktop.textContent = `${LAUNCHES_DATA.length} Launches`;
  if (countMobile) countMobile.textContent = `${LAUNCHES_DATA.length}`;
}

// جلب بيانات NASA APOD لقسم Today in Space
function initApodSection() {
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

  function formatDisplayDate(isoDate) {
    const [y, m, d] = isoDate.split("-");
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const monthName = months[Number(m) - 1] || m;
    return `${monthName} ${Number(d)}, ${y}`;
  }

  function setDateLabel(isoDate) {
    if (dateWrapper) {
      dateWrapper.setAttribute("data-date", formatDisplayDate(isoDate));
    }
    const spanInside = dateWrapper?.querySelector("span");
    if (spanInside) {
      spanInside.textContent = formatDisplayDate(isoDate);
    }
  }

  async function fetchApod(dateStr) {
    setDateLabel(dateStr);
    const dateSub = document.getElementById("apod-date");
    if (dateSub) {
      dateSub.textContent = `Astronomy Picture of the Day - ${formatDisplayDate(dateStr)}`;
    }
    if (loadingEl) loadingEl.classList.remove("hidden");
    if (imgEl) imgEl.classList.add("hidden");

    try {
      const res = await fetch(
        `https://api.nasa.gov/planetary/apod?api_key=${NASA_API_KEY}&date=${dateStr}`
      );
      if (!res.ok) throw new Error("APOD request failed");
      const data = await res.json();

      document.getElementById("apod-title").textContent = data.title || "Astronomy Picture";
      document.getElementById("apod-date-detail").innerHTML = `<i class="far fa-calendar mr-2"></i>${data.date}`;
      document.getElementById("apod-explanation").textContent = data.explanation || "";
      document.getElementById("apod-copyright").textContent = data.copyright ? `© ${data.copyright}` : "© NASA APOD";
      document.getElementById("apod-date-info").textContent = data.date || dateStr;
      document.getElementById("apod-media-type").textContent = data.media_type === "video" ? "Video" : "Image";

      if (data.media_type === "image" && data.url && imgEl) {
        imgEl.src = data.url;
        imgEl.alt = data.title;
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
      if (loadingEl) loadingEl.classList.add("hidden");
    }
  }

  dateInput?.addEventListener("change", () => {
    if (dateInput.value) setDateLabel(dateInput.value);
  });

  loadBtn?.addEventListener("click", () => {
    if (dateInput?.value) fetchApod(dateInput.value);
  });

  todayBtn?.addEventListener("click", () => {
    if (dateInput) dateInput.value = todayStr;
    fetchApod(todayStr);
  });

  setDateLabel(dateInput?.value || todayStr);
  fetchApod(dateInput?.value || todayStr);
}

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  renderPlanetsSection("jupiter");
  renderLaunchesSection();
  initApodSection();
});