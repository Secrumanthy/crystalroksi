// =========================================================================
// ТОЧЕЧНАЯ КАРТА МИРА (КОМПАКТНАЯ МАСКА + ЧЁТКАЯ ПЛОТНАЯ ОТРИСОВКА 1:1)
// =========================================================================
const MAP_CITIES = [
  {
    id: 'kaliningrad',
    label: 'Калининград и область',
    short: 'Калининград',
    lat: 54.71, lon: 20.45,
    dx: 0, dy: 0,
    match: ['Калининград', 'Гурьевск', 'Светлый', 'Светлогорск', 'Взморье', 'Исаково', 'Ясное'],
    note: 'Родной регион питомника (г. Гурьевск)'
  },
  {
    id: 'tallinn',
    label: 'Таллин (Эстония)',
    short: 'Таллин',
    lat: 59.44, lon: 24.75,
    dx: 0, dy: -2,
    match: ['Таллин'],
    note: 'Европа · Эстония'
  },
  {
    id: 'siauliai',
    label: 'Шауляй (Литва)',
    short: 'Шауляй',
    lat: 55.93, lon: 23.31,
    dx: 2, dy: 0,
    match: ['Шауляй'],
    note: 'Европа · Литва'
  },
  {
    id: 'moscow',
    label: 'Москва',
    short: 'Москва',
    lat: 55.75, lon: 37.62,
    dx: 0, dy: 0,
    match: ['Москва'],
    note: 'Центральная Россия'
  },
  {
    id: 'krasnodar',
    label: 'Краснодарский край',
    short: 'Краснодар',
    lat: 45.03, lon: 38.97,
    dx: 0, dy: 0,
    match: ['Краснодар'],
    note: 'Юг России'
  },
  {
    id: 'sochi',
    label: 'Сочи',
    short: 'Сочи',
    lat: 43.58, lon: 39.72,
    dx: 2, dy: 3,
    match: ['Сочи'],
    note: 'Черноморское побережье'
  },
  {
    id: 'ulanude',
    label: 'Улан-Удэ',
    short: 'Улан-Удэ',
    lat: 51.83, lon: 107.58,
    dx: 0, dy: 0,
    match: ['Улан-Удэ'],
    note: 'Республика Бурятия'
  },
  {
    id: 'kamchatka',
    label: 'Петропавловск-Камчатский',
    short: 'Камчатка',
    lat: 53.04, lon: 158.65,
    dx: 0, dy: 0,
    match: ['Петропавловск'],
    note: 'Дальний Восток'
  }
];

// Резервные полигоны материков (lon, lat) на случай отсутствия сети
const WORLD_POLYGONS = [
  [[-168,66],[-162,70],[-140,70],[-125,70],[-110,68],[-95,68],[-82,63],[-78,54],[-64,59],[-55,52],[-60,46],[-70,42],[-76,35],[-81,25],[-83,30],[-90,29],[-97,26],[-97,19],[-88,16],[-83,10],[-78,8],[-84,11],[-92,15],[-105,20],[-112,28],[-117,32],[-124,40],[-125,49],[-136,58],[-152,60],[-164,55],[-166,61]],
  [[-52,60],[-42,60],[-34,68],[-20,74],[-18,81],[-38,83],[-58,81],[-70,76],[-56,68]],
  [[-78,9],[-72,12],[-62,10],[-50,2],[-35,-6],[-38,-15],[-42,-23],[-52,-33],[-62,-40],[-68,-54],[-74,-52],[-73,-40],[-71,-30],[-71,-18],[-81,-5],[-79,2]],
  [[-6,50],[2,51],[0,58],[-6,58],[-8,54]],
  [[-24,64],[-14,64],[-14,66],[-24,66]],
  [[5,60],[10,58],[16,56],[20,60],[28,65],[31,70],[20,70],[12,65]],
  [[-9,37],[-9,43],[-2,43],[-4,48],[4,52],[9,54],[14,54],[22,55],[28,60],[36,66],[44,68],[60,70],[74,73],[95,75],[115,74],[138,72],[162,69],[178,66],[170,60],[162,56],[158,51],[154,56],[142,54],[136,44],[129,35],[126,38],[120,39],[122,31],[118,24],[108,20],[109,12],[104,10],[100,13],[103,2],[98,8],[94,18],[88,22],[80,14],[77,8],[72,20],[66,25],[56,26],[59,22],[52,16],[44,13],[38,22],[35,31],[36,36],[27,37],[23,37],[19,41],[14,45],[12,41],[8,44],[3,42],[-5,36]],
  [[-17,15],[-12,28],[-6,36],[10,37],[12,33],[25,32],[33,31],[43,12],[51,12],[44,2],[40,-10],[35,-24],[28,-33],[18,-34],[14,-22],[12,-6],[9,4],[0,5],[-8,5],[-15,11]],
  [[44,-25],[47,-25],[50,-14],[47,-13],[44,-19]],
  [[130,32],[136,34],[141,38],[145,44],[141,44],[137,37],[131,34]],
  [[95,5],[105,-6],[115,-8],[114,-7],[104,-2],[98,3]],
  [[109,1],[118,5],[118,-3],[110,-3]],
  [[114,-22],[122,-18],[131,-12],[136,-12],[142,-11],[146,-18],[153,-28],[150,-37],[140,-38],[132,-32],[122,-34],[115,-34],[113,-26]],
  [[167,-46],[172,-43],[178,-37],[174,-35],[170,-42]]
];

function projectCity(city, width, height) {
  const lonSpan = 360;
  const latSpan = 144;
  const scale = Math.min(width / lonSpan, height / latSpan);
  const offsetX = (width - lonSpan * scale) / 2;
  const offsetY = (height - latSpan * scale) / 2;
  const nudgeScale = Math.min(1, width / 900);
  return {
    x: (city.lon + 180) * scale + offsetX + (city.dx || 0) * nudgeScale,
    y: (84 - city.lat) * scale + offsetY + (city.dy || 0) * nudgeScale
  };
}

let HIGH_RES_WORLD_POLYGONS = null;
let worldAtlasLoading = false;
let mapDrawn = false;
let mapMetrics = { width: 0, height: 0 };

function loadHighResWorldAtlas(redrawIfVisible = false) {
  if (HIGH_RES_WORLD_POLYGONS || worldAtlasLoading || typeof topojson === 'undefined') return;
  worldAtlasLoading = true;
  fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json')
    .then(r => r.json())
    .then(topology => {
      const geo = topojson.feature(topology, topology.objects.countries);
      const polys = [];
      geo.features.forEach(f => {
        const geom = f.geometry;
        if (!geom) return;
        if (geom.type === 'Polygon') {
          if (geom.coordinates[0]) polys.push(geom.coordinates[0]);
        } else if (geom.type === 'MultiPolygon') {
          geom.coordinates.forEach(mp => {
            if (mp[0]) polys.push(mp[0]);
          });
        }
      });
      HIGH_RES_WORLD_POLYGONS = polys.filter(ring => ring.some(pt => pt[1] > -60));
      if (redrawIfVisible || mapDrawn) {
        drawDenseWorldMap();
      }
    })
    .catch(() => {
      worldAtlasLoading = false;
    });
}

function drawDenseWorldMap() {
  const canvas = document.getElementById('worldMapCanvas');
  const svg = document.getElementById('worldMapOverlay');
  if (!canvas || !svg) return;

  mapDrawn = true;
  if (!HIGH_RES_WORLD_POLYGONS) loadHighResWorldAtlas(true);
  const activePolygons = HIGH_RES_WORLD_POLYGONS || WORLD_POLYGONS;

  const stage = canvas.parentElement;
  const cssWidth = Math.max(320, Math.round((stage && stage.clientWidth) || window.innerWidth || 1440));
  const cssHeight = Math.max(160, Math.round(cssWidth / 2.5));
  mapMetrics = { width: cssWidth, height: cssHeight };

  // Рисуем видимый холст 1:1 по ширине экрана без замыливания растяжкой
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(cssWidth * dpr);
  canvas.height = Math.round(cssHeight * dpr);
  canvas.style.width = cssWidth + 'px';
  canvas.style.height = cssHeight + 'px';

  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, cssWidth, cssHeight);

  // Маску материков считаем в компактном буфере с ТОЧНО ТЕМИ ЖЕ пропорциями и проекцией,
  // что и видимый холст (иначе на узких экранах материки растягиваются и города съезжают)
  const maskFactor = Math.min(1, 720 / cssWidth);
  const maskWidth = Math.max(1, Math.round(cssWidth * maskFactor));
  const maskHeight = Math.max(1, Math.round(cssHeight * maskFactor));
  const lonSpan = 360;
  const latSpan = 144;
  const cssScale = Math.min(cssWidth / lonSpan, cssHeight / latSpan);
  const cssOffsetX = (cssWidth - lonSpan * cssScale) / 2;
  const cssOffsetY = (cssHeight - latSpan * cssScale) / 2;
  const ratioX = maskWidth / cssWidth;
  const ratioY = maskHeight / cssHeight;

  const maskCanvas = document.createElement('canvas');
  maskCanvas.width = maskWidth;
  maskCanvas.height = maskHeight;
  const mctx = maskCanvas.getContext('2d', { willReadFrequently: true });
  if (!mctx) return;
  mctx.fillStyle = '#000000';

  for (let p = 0; p < activePolygons.length; p++) {
    const ring = activePolygons[p];
    if (!ring || ring.length < 3) continue;

    mctx.beginPath();
    for (let i = 0; i < ring.length; i++) {
      const lon = ring[i][0];
      const lat = ring[i][1];
      const x = ((lon + 180) * cssScale + cssOffsetX) * ratioX;
      const y = ((84 - lat) * cssScale + cssOffsetY) * ratioY;

      if (i === 0) {
        mctx.moveTo(x, y);
      } else {
        const prevLon = ring[i - 1][0];
        if (Math.abs(lon - prevLon) > 180) {
          mctx.moveTo(x, y);
        } else {
          mctx.lineTo(x, y);
        }
      }
    }
    mctx.closePath();
    mctx.fill();
  }

  const maskData = mctx.getImageData(0, 0, maskWidth, maskHeight).data;
  // Сразу освобождаем временный буфер (важно для iOS Safari и экономии памяти)
  maskCanvas.width = 0;
  maskCanvas.height = 0;

  // Плотная и чёткая сетка точек за ОДИН вызов ctx.fill()
  const step = cssWidth < 640 ? 4.4 : 5.8;
  const radius = cssWidth < 640 ? 1.25 : 1.72;
  const fullCircle = Math.PI * 2;

  ctx.fillStyle = 'rgba(47, 72, 62, 0.36)';
  ctx.beginPath();

  for (let py = step / 2; py < cssHeight; py += step) {
    const my = Math.min(maskHeight - 1, Math.round(py * ratioY));
    const rowOffset = my * maskWidth;
    for (let px = step / 2; px < cssWidth; px += step) {
      const mx = Math.min(maskWidth - 1, Math.round(px * ratioX));
      if (maskData[(rowOffset + mx) * 4 + 3] > 128) {
        ctx.moveTo(px + radius, py);
        ctx.arc(px, py, radius, 0, fullCircle);
      }
    }
  }
  ctx.fill();

  renderWorldMapOverlay();
}

function renderWorldMapOverlay() {
  const svg = document.getElementById('worldMapOverlay');
  if (!svg) return;
  const { width, height } = mapMetrics;
  if (!width || !height) return;

  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.style.width = width + 'px';
  svg.style.height = height + 'px';

  const origin = MAP_CITIES[0];
  const activeCity = MAP_CITIES.find(c => c.id === state.activeMapCity) || origin;
  const pOrigin = projectCity(origin, width, height);
  const pActive = projectCity(activeCity, width, height);

  let arcMarkup = '';
  if (activeCity.id !== 'kaliningrad') {
    const mx = (pOrigin.x + pActive.x) / 2;
    const dist = Math.hypot(pActive.x - pOrigin.x, pActive.y - pOrigin.y);
    const my = Math.min(pOrigin.y, pActive.y) - Math.min(100, dist * 0.28);
    arcMarkup = `
      <path d="M ${pOrigin.x.toFixed(1)} ${pOrigin.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${pActive.x.toFixed(1)} ${pActive.y.toFixed(1)}"
        fill="none" stroke="#A8643B" stroke-width="2" stroke-linecap="round" opacity="0.9" />
    `;
  }

  const isCompact = width < 640;
  const markersMarkup = MAP_CITIES.map(c => {
    const pt = projectCity(c, width, height);
    const isActive = c.id === activeCity.id;
    const rDot = isActive ? (isCompact ? 4.8 : 5.8) : (isCompact ? 3.0 : 3.6);
    const rGlow = isCompact ? 8.5 : 10.5;
    return `
      <g class="cursor-pointer"
        onclick="selectMapCity('${c.id}')"
        onmouseenter="hoverMapCity('${c.id}')"
        onmouseleave="hoverMapCity(null)">
        <circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="12" fill="transparent" />
        ${isActive ? `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="${rGlow}" fill="#A8643B" fill-opacity="0.22" />` : ''}
        <circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="${rDot}"
          fill="#A8643B" stroke="#F7F4EF" stroke-width="${isActive ? 2.0 : 1.3}" />
      </g>
    `;
  }).join('');

  svg.innerHTML = arcMarkup + markersMarkup;

  const tooltip = document.getElementById('worldMapTooltip');
  if (tooltip) {
    const hoveredCity = state.hoveredMapCity ? MAP_CITIES.find(c => c.id === state.hoveredMapCity) : null;
    if (!hoveredCity) {
      tooltip.style.opacity = '0';
      tooltip.style.pointerEvents = 'none';
    } else {
      const pHover = projectCity(hoveredCity, width, height);
      const count = state.archive.filter(a => hoveredCity.match.some(m => a.city.toLowerCase().includes(m.toLowerCase()))).length;
      const word = count === 1 ? 'выпускник' : (count >= 2 && count <= 4 ? 'выпускника' : 'выпускников');
      tooltip.innerHTML = `
        <div class="font-semibold text-ink text-xs leading-tight">${escapeHtml(hoveredCity.label)}</div>
        <div class="font-mono-code text-[10px] text-copper mt-0.5">${count} ${word}</div>
      `;
      const leftPct = Math.min(86, Math.max(14, (pHover.x / width) * 100));
      const topPx = Math.max(12, pHover.y - 54);
      tooltip.style.left = `${leftPct.toFixed(1)}%`;
      tooltip.style.top = `${topPx.toFixed(0)}px`;
      tooltip.style.opacity = '1';
    }
  }
}

function renderMapSummaryMarkup(region) {
  const matchedKittens = state.archive.filter(a =>
    region.match.some(m => a.city.toLowerCase().includes(m.toLowerCase()))
  );
  const gradWord = matchedKittens.length === 1 ? 'выпускник' : (matchedKittens.length >= 2 && matchedKittens.length <= 4 ? 'выпускника' : 'выпускников');
  return `
    <div class="min-w-0">
      <div class="flex flex-wrap items-center gap-2">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-copperSoft text-copper font-mono-code text-xs font-semibold">
          <i class="ph ph-map-pin"></i>
          <span>${escapeHtml(region.label)}</span>
        </span>
        <span class="text-xs text-muted">${escapeHtml(region.note)}</span>
      </div>
      <div class="text-sm text-ink mt-2">
        <strong>${matchedKittens.length} ${gradWord}:</strong>
        <span class="text-muted">${escapeHtml(matchedKittens.map(k => k.name).join(', ') || 'выпускники питомника')}</span>
      </div>
    </div>

    <button onclick="navigate('archive')" class="px-5 py-2.5 rounded-xl bg-emeraldDeep text-cream text-xs font-semibold hover:bg-emeraldHover border border-copper/40 transition shrink-0 inline-flex items-center justify-center gap-2">
      <span>Открыть весь архив</span>
      <i class="ph ph-arrow-right text-copperSoft"></i>
    </button>
  `;
}

function renderGraduatesMapSection(uniqueCities) {
  const region = MAP_CITIES.find(r => r.id === state.activeMapCity) || MAP_CITIES[0];

  return `
    <section id="graduatesMapSection" class="w-full pt-12 pb-6 reveal">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 mb-8">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div class="font-mono-code text-xs uppercase tracking-[0.2em] text-copper">География питомника</div>
            <h2 class="text-3xl sm:text-4xl font-bold text-ink mt-1">Наши выпускники на карте</h2>
            <p class="text-sm text-muted mt-2 max-w-xl">
              От Калининграда и Прибалтики до Камчатки. Наведите на медную точку на карте или выберите город ниже, чтобы увидеть выпускников в этом регионе.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-8 shrink-0">
            <div>
              <div class="text-3xl sm:text-4xl font-bold text-ink">${state.archive.length}+</div>
              <div class="font-mono-code text-[11px] uppercase tracking-wider text-copper">Выпускников</div>
            </div>
            <div>
              <div class="text-3xl sm:text-4xl font-bold text-emeraldDeep">${uniqueCities.length}</div>
              <div class="font-mono-code text-[11px] uppercase tracking-wider text-muted">Городов</div>
            </div>
            <div>
              <div class="text-3xl sm:text-4xl font-bold text-copper">3</div>
              <div class="font-mono-code text-[11px] uppercase tracking-wider text-muted">Страны</div>
            </div>
          </div>
        </div>
      </div>

      <!-- ПОЛНОШИРИННАЯ КАРТА МИРА БЕЗ РАМОК (EDGE-TO-EDGE) -->
      <div class="relative w-full overflow-hidden min-h-[160px] sm:min-h-[240px]">
        <canvas id="worldMapCanvas" class="block w-full"></canvas>
        <svg id="worldMapOverlay" class="absolute top-0 left-0 pointer-events-auto" role="img" aria-label="Точечная карта мира выпускников питомника Emerald Roksi"></svg>
        <div id="worldMapTooltip"
          style="opacity: 0;"
          class="hidden sm:block absolute -translate-x-1/2 pointer-events-none liquid-glass bg-cream/65 backdrop-blur-xl rounded-2xl px-3.5 py-2 border border-copper/30 shadow-xl transition-all duration-200 z-10">
        </div>
      </div>

      <!-- Чипы городов и сводка под картой -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 mt-6">
        <div id="mapCityButtons" class="flex flex-wrap gap-2 mb-5">
          ${MAP_CITIES.map(r => {
            const isActive = r.id === region.id;
            const count = state.archive.filter(a => r.match.some(m => a.city.toLowerCase().includes(m.toLowerCase()))).length;
            return `
              <button data-map-city="${r.id}" onclick="selectMapCity('${r.id}')"
                onmouseenter="hoverMapCity('${r.id}')"
                onmouseleave="hoverMapCity(null)"
                class="px-3.5 py-2 rounded-full text-xs font-semibold transition inline-flex items-center gap-1.5 border ${
                  isActive
                    ? 'bg-emeraldDeep text-cream border-copper/60 shadow-sm'
                    : 'bg-surface text-ink border-ink/10 hover:border-copper/40'
                }">
                <span data-map-dot class="w-1.5 h-1.5 rounded-full ${isActive ? 'bg-copperSoft' : 'bg-copper'}"></span>
                <span>${escapeHtml(r.short)}</span>
                <span class="font-mono-code text-[10px] opacity-75">${count}</span>
              </button>
            `;
          }).join('')}
        </div>

        <div id="mapCitySummary" class="pt-4 border-t border-ink/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          ${renderMapSummaryMarkup(region)}
        </div>
      </div>
    </section>
  `;
}

function selectMapCity(cityId) {
  if (state.activeMapCity === cityId) return;
  state.activeMapCity = cityId;
  const region = MAP_CITIES.find(r => r.id === cityId) || MAP_CITIES[0];

  document.querySelectorAll('[data-map-city]').forEach(btn => {
    const isActive = btn.dataset.mapCity === cityId;
    btn.className = `px-3.5 py-2 rounded-full text-xs font-semibold transition inline-flex items-center gap-1.5 border ${
      isActive
        ? 'bg-emeraldDeep text-cream border-copper/60 shadow-sm'
        : 'bg-surface text-ink border-ink/10 hover:border-copper/40'
    }`;
    const dot = btn.querySelector('[data-map-dot]');
    if (dot) dot.className = `w-1.5 h-1.5 rounded-full ${isActive ? 'bg-copperSoft' : 'bg-copper'}`;
  });

  const summary = document.getElementById('mapCitySummary');
  if (summary) summary.innerHTML = renderMapSummaryMarkup(region);

  if (!mapDrawn) drawDenseWorldMap();
  else renderWorldMapOverlay();
}

function hoverMapCity(cityId) {
  if (state.hoveredMapCity === cityId) return;
  state.hoveredMapCity = cityId;
  if (mapDrawn) renderWorldMapOverlay();
}
