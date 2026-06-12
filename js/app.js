// ── MODES ─────────────────────────────────────────────────────────────────────
const MODES = {
  nivel: {
    title: 'Nivel de AbE',
    color: p => {
      const n = p.nivel_2025 ?? p.nivel_2024 ?? -1;
      if (n === 0) return '#cccccc';
      if (n === 1) return '#f5a623';
      if (n === 2) return '#4a90d9';
      if (n === 3) return '#2ecc71';
      return '#cccccc';
    },
    weight: p => 3,
    opacity: p => p.nivel_2025 == null ? 0.3 : 0.9,
    legend: [
      {c:'#2ecc71', l:'Nivel 3 — Acción integral'},
      {c:'#4a90d9', l:'Nivel 2 — Dos o más acciones'},
      {c:'#f5a623', l:'Nivel 1 — Una acción'},
      {c:'#cccccc', l:'Nivel 0 — Sin acciones'},
    ]
  },
  viejo: {
    title: 'Cambio 2024→2025',
    color: p => {
      const v4 = p.fmt_viejo_2024 || '';
      const v5 = p.fmt_viejo_2025 || '';
      if (v4 === v5) return '#aaaaaa';
      const ord = ['Sin acciones','Una acción','Dos acciones','Acción integral'];
      const d = ord.indexOf(v5) - ord.indexOf(v4);
      if (d > 0) return '#27ae60';
      if (d < 0) return '#e74c3c';
      return '#aaaaaa';
    },
    weight: p => 3,
    opacity: p => 0.85,
    legend: [
      {c:'#27ae60', l:'Mejora de nivel'},
      {c:'#aaaaaa', l:'Sin cambio'},
      {c:'#e74c3c', l:'Descenso de nivel'},
    ]
  },
  cambio: {
    title: 'Cambio neto de criterios',
    color: p => {
      const d = (p.n_crit_2025 ?? 0) - (p.n_crit_2024 ?? 0);
      if (d > 0) return '#27ae60';
      if (d < 0) return '#e74c3c';
      return '#aaaaaa';
    },
    weight: p => {
      const d = Math.abs((p.n_crit_2025 ?? 0) - (p.n_crit_2024 ?? 0));
      return 2 + d * 1.5;
    },
    opacity: p => 0.85,
    legend: [
      {c:'#27ae60', l:'Ganó criterios'},
      {c:'#aaaaaa', l:'Sin cambio'},
      {c:'#e74c3c', l:'Perdió criterios'},
    ]
  },
  ndvi: {
    title: 'Tendencia vegetación (NDVI)',
    color: p => {
      const t = p.Tendencia || '';
      if (t === 'Mejora')   return '#1b7c45';
      if (t === 'Estable')  return '#4a9cc9';
      if (t === 'Pérdida')  return '#c0392b';
      return '#cccccc';
    },
    weight: p => 3,
    opacity: p => (!p.Tendencia || p.Tendencia === '') ? 0.2 : 0.85,
    legend: [
      {c:'#1b7c45', l:'Mejora'},
      {c:'#4a9cc9', l:'Estable'},
      {c:'#c0392b', l:'Pérdida'},
      {c:'#cccccc', l:'Sin dato'},
    ]
  },
  erosion: {
    title: 'Tendencia erosiva IMFIA (LRR m/año)',
    color: p => {
      const t = p.tend_imfia;
      if (t === 'Retroceso') return '#c0392b';
      if (t === 'Avance')    return '#1b7c45';
      if (t === 'Estable')   return '#4a9cc9';
      return '#cccccc';
    },
    weight: p => {
      if (!p.tend_imfia || p.tend_imfia === 'Sin dato') return 2;
      return p.tend_imfia === 'Estable' ? 3 : 4;
    },
    opacity: p => (!p.tend_imfia || p.tend_imfia === 'Sin dato') ? 0.2 : 0.9,
    legend: [
      {c:'#c0392b', l:'Retroceso (erosión)'},
      {c:'#4a9cc9', l:'Estable'},
      {c:'#1b7c45', l:'Avance (acreción)'},
      {c:'#cccccc', l:'Sin dato IMFIA'},
    ]
  },
  urb2018: {
    title: 'Urbanización 2018 (% buffer 500m)',
    color: p => {
      const v = p.urb_buffer500_2018;
      if (v == null) return '#dddddd';
      if (v === 0)   return '#e8f4e8';
      if (v < 10)    return '#f7dc6f';
      if (v < 40)    return '#f0a500';
      if (v < 80)    return '#e07020';
      return '#b03010';
    },
    weight: p => 3,
    opacity: p => p.urb_buffer500_2018 == null ? 0.2 : 0.88,
    legend: [
      {c:'#b03010', l:'> 80 % urbanizado'},
      {c:'#e07020', l:'40 – 80 %'},
      {c:'#f0a500', l:'10 – 40 %'},
      {c:'#f7dc6f', l:'< 10 % (algo)'},
      {c:'#e8f4e8', l:'0 % (sin urbanizar)'},
      {c:'#dddddd', l:'Sin dato'},
    ]
  },
  urb_delta: {
    title: 'Avance urbanización 1985→2018 (Δ%)',
    color: p => {
      const v = p.urb_delta_8518;
      if (v == null) return '#dddddd';
      if (v <= 0)    return '#e8f4e8';
      if (v < 5)     return '#f7dc6f';
      if (v < 30)    return '#f0a500';
      if (v < 70)    return '#e07020';
      return '#b03010';
    },
    weight: p => 3,
    opacity: p => p.urb_delta_8518 == null ? 0.2 : 0.88,
    legend: [
      {c:'#b03010', l:'Δ > 70 % (fuerte avance)'},
      {c:'#e07020', l:'Δ 30 – 70 %'},
      {c:'#f0a500', l:'Δ 5 – 30 %'},
      {c:'#f7dc6f', l:'Δ 0 – 5 %'},
      {c:'#e8f4e8', l:'Sin cambio'},
      {c:'#dddddd', l:'Sin dato'},
    ]
  },
  impermeab: {
    title: 'Impermeabilización 2023 (% buffer 500m)',
    color: p => {
      const v = p.imp_buffer500_2023;
      if (v == null) return '#dddddd';
      if (v < 2)     return '#e8f4e8';
      if (v < 8)     return '#f7dc6f';
      if (v < 20)    return '#f0a500';
      if (v < 35)    return '#e07020';
      return '#b03010';
    },
    weight: p => 3,
    opacity: p => p.imp_buffer500_2023 == null ? 0.2 : 0.88,
    legend: [
      {c:'#b03010', l:'> 35 % impermeable'},
      {c:'#e07020', l:'20 – 35 %'},
      {c:'#f0a500', l:'8 – 20 %'},
      {c:'#f7dc6f', l:'2 – 8 %'},
      {c:'#e8f4e8', l:'< 2 %'},
      {c:'#dddddd', l:'Sin dato'},
    ]
  }
};



// ── STATE ─────────────────────────────────────────────────────────────────────
let curMode = 'nivel';
let curCrit = null;    // e.g. 'A1_RevNat_computa'
let curDept = null;

// ── MAP INIT ──────────────────────────────────────────────────────────────────
const lmap = L.map('map', {zoomControl: true}).setView([-34.2, -56.5], 8);
// ── TILE PROVIDERS ────────────────────────────────────────────────────────────
const TILES = {
  'Carto (claro)': L.tileLayer(
    'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
    {attribution:'© CartoDB',subdomains:'abcd',maxZoom:19,opacity:0.7}),
  'Esri (satélite)': L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    {attribution:'© Esri',maxZoom:19,opacity:0.65}),
  'Esri (calles)': L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
    {attribution:'© Esri',maxZoom:19,opacity:0.6}),
  'OSM': L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    {attribution:'© OpenStreetMap',maxZoom:19,opacity:0.55}),
  'Sin fondo': null
};

let curTileKey = 'Carto (claro)';
let curTileLayer = TILES[curTileKey];
if (curTileLayer) curTileLayer.addTo(lmap);

// Try next provider if tiles fail to load
let tileErrors = 0;
function tryNextProvider() {
  if (tileErrors > 4) {
    tileErrors = 0;
    const keys = Object.keys(TILES);
    const idx = keys.indexOf(curTileKey);
    const next = keys[(idx + 1) % keys.length];
    if (next !== 'Sin fondo') {
      switchTiles(next);
    }
  }
}

function switchTiles(key) {
  if (curTileLayer) lmap.removeLayer(curTileLayer);
  curTileKey = key;
  document.querySelectorAll('.tilebtn').forEach(b => {
    b.classList.toggle('active', b.dataset.key === key);
  });
  curTileLayer = TILES[key];
  if (curTileLayer) {
    curTileLayer.on('tileerror', () => { tileErrors++; tryNextProvider(); });
    curTileLayer.addTo(lmap);
    curTileLayer.bringToBack();
  }
  // Background color of map container
  document.getElementById('map').style.background = curTileLayer ? '#e8eff5' : '#f0f0ee';
}
if (curTileLayer) curTileLayer.on('tileerror', () => { tileErrors++; tryNextProvider(); });
document.getElementById('map').style.background = '#e8eff5';

// ── POPUP ─────────────────────────────────────────────────────────────────────
const CRIT_DEF = [
  {key:'A1_RevNat_computa',   obs:'A1_RevNat_obs',   code:'A1', name:'Regeneración natural',     tipo:'ab'},
  {key:'A2_RecEstruc_computa',obs:'A2_RecEstruc_obs', code:'A2', name:'Restauración estructural', tipo:'ab'},
  {key:'B1_RetExot_computa',  obs:'B1_RetExot_obs',  code:'B1', name:'Retiro de exóticas',        tipo:'ab'},
  {key:'B2_Pisoteo_computa',  obs:'B2_Pisoteo_obs',  code:'B2', name:'Control de pisoteo',        tipo:'ab'},
  {key:'B3_Napa_computa',     obs:'B3_Napa_obs',     code:'B3', name:'Napa / drenaje',            tipo:'ab'},
  {key:'C_Lineam_computa',    obs:'C_Lineam_obs',    code:'C',  name:'Marco normativo',           tipo:'cd'},
  {key:'D_Social_computa',    obs:'D_Social_obs',    code:'D',  name:'Participación social',      tipo:'cd'},
];

const N_COLOR = {0:'#b0b0b0', 1:'#74c69d', 2:'#1b4332'};
const N_LABEL = {0:'N0 Sin AbE', 1:'N1 Básico', 2:'N2 Integral'};

function buildPopup(p) {
  const niv = p.nivel_2025;
  const nc  = N_COLOR[niv];
  const nl  = N_LABEL[niv];
  const textClr = niv === 2 ? 'white' : '#222';

  const critRows = CRIT_DEF.map(def => {
    const active = p[def.key] == 1;
    const obs    = (p[def.obs] || '').toString().trim();
    const bgRow  = active ? (def.tipo==='ab' ? '#eef6fc' : '#edfaed') : '#fafafa';
    const badgeBg = active ? (def.tipo==='ab' ? '#2e5f8a' : '#2d6a4f') : '#e0e0e0';
    const badgeColor = active ? 'white' : '#aaa';
    return `
    <div class="crit-row" style="background:${bgRow}">
      <div class="crit-badge" style="background:${badgeBg};color:${badgeColor}">${def.code}</div>
      <div class="crit-content">
        <div class="crit-name" style="color:${active?(def.tipo==='ab'?'#1e3a5f':'#1b4332'):'#bbb'}">${def.name}</div>
        ${active && obs
          ? `<div class="crit-obs">${obs}</div>`
          : (active ? `<div class="crit-obs empty">Sin observaciones registradas</div>` : '')}
      </div>
    </div>`;
  }).join('');

  const tendencia = p.Tendencia || '—';
  const tc = tendencia.toLowerCase().includes('positiv')||tendencia.toLowerCase().includes('crec') ? '#2d6a4f'
           : tendencia.toLowerCase().includes('negativ')||tendencia.toLowerCase().includes('decr') ? '#c0392b' : '#888';

  const tend_i = p.tend_imfia || '';
  const lrr_v  = p.lrr_imfia != null ? ` (${p.lrr_imfia > 0 ? '+' : ''}${p.lrr_imfia.toFixed(2)} m/a)` : '';
  const erosBg  = {'Retroceso':'#fde8e8','Avance':'#e8f5e9','Estable':'#e8f0fb','Sin dato':'#f5f5f5'}[tend_i] || '#f5f5f5';
  const erosClr = {'Retroceso':'#922b21','Avance':'#1b5e20','Estable':'#1a4a8a','Sin dato':'#999'}[tend_i] || '#999';
  const erosLabel = tend_i ? `Línea de costa: ${tend_i}${lrr_v}` : 'Línea de costa: sin dato IMFIA';
  const urb18  = p.urb_buffer500_2018 != null ? p.urb_buffer500_2018.toFixed(1)+'%' : '—';
  const dUrb   = p.urb_delta_8518 != null ? (p.urb_delta_8518>0?'+':'')+p.urb_delta_8518.toFixed(1)+'%' : '—';
  const imp23  = p.imp_buffer500_2023 != null ? p.imp_buffer500_2023.toFixed(1)+'%' : '—';
  const fmtBg = {'Sin acciones':'#f0f0f0','Una acción':'#fff3cd','Dos acciones':'#cce5ff','Acción integral':'#d4edda'}[p.fmt_viejo_2025]||'#f0f0f0';

  return `<div class="kpi-popup">
    <div class="popup-header" style="background:${nc};color:${textClr}">
      <div class="loc">${p.localidad_nombre || '—'}</div>
      <div class="meta">${p.dept} · ${(p.longitud/1000).toFixed(2)} km · <b>${nl}</b></div>
    </div>
    <div class="popup-tags">
      <span class="tag" style="background:${fmtBg};color:#333">${p.fmt_viejo_2025}</span>
      <span class="tag" style="background:#f5f5f5;color:${tc}">NDVI: ${tendencia}</span>
      <span class="tag" style="background:${erosBg};color:${erosClr}">${erosLabel}</span>
      <span class="tag" style="background:#f0f0f0;color:#888">ID ${p.id} · n_crit: ${p.n_crit_2025}</span>
      <span class="tag" style="background:#f0f4ff;color:#445;font-size:10.5px">🏙 Urb.2018: ${urb18} · Δ85→18: ${dUrb} · Impermeab.: ${imp23}</span>
    </div>
    <div class="crit-section-label">Criterios y evidencia documental</div>
    ${critRows}
  </div>`;
}

// ── GEOJSON LAYER ─────────────────────────────────────────────────────────────
let gjLayer = null;
let GJ = null;

fetch('data/tramos_2025.geojson')
  .then(r => r.json())
  .then(data => {
    GJ = data;
    gjLayer = L.geoJSON(GJ, {
      style: f => styleFeature(f.properties),
      onEachFeature: (f, layer) => {
        const p = f.properties;
        layer.bindPopup(buildPopup(p), {maxWidth: 400, minWidth: 310, maxHeight: 480});
        layer.on('mouseover', function() {
          this.setStyle({weight: Math.min(this.options.weight + 2, 8), opacity: 1});
          this.bringToFront();
        });
        layer.on('mouseout', function() { gjLayer.resetStyle(this); });
      }
    }).addTo(lmap);
    lmap.fitBounds(gjLayer.getBounds(), {padding:[10,10]});
    updateStats();
    updateLegend();
  })
  .catch(err => {
    console.error('Error cargando tramos_2025.geojson:', err);
    document.getElementById('map').insertAdjacentHTML('afterbegin',
      '<div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);background:#fff;padding:20px;border-radius:8px;box-shadow:0 2px 10px rgba(0,0,0,.3);z-index:9999">No se pudo cargar el GeoJSON. Verificar que el servidor esté activo.</div>');
  });

// ── STYLE FUNCTION ────────────────────────────────────────────────────────────
function styleFeature(p) {
  const m = MODES[curMode];
  // Dimming logic: dim if criterion filter active and tramo doesn't have it
  const hasCrit = !curCrit || p[curCrit] == 1;
  // Dept filter
  const hasDept = !curDept || p.dept === curDept;
  const visible = hasCrit && hasDept;
  return {
    color:   visible ? m.color(p) : '#e0e0e0',
    weight:  visible ? m.weight(p) : 1,
    opacity: visible ? m.opacity(p) : 0.12,
  };
}

function refreshLayer() {
  gjLayer.setStyle(f => styleFeature(f.properties));
  updateStats();
}

// ── LEGEND ────────────────────────────────────────────────────────────────────
function updateLegend() {
  const items = MODES[curMode].legend;
  document.getElementById('legend').innerHTML =
    `<div class="leg-title">${MODES[curMode].title}</div>` +
    items.map(i => `<div class="leg-row"><div class="leg-line" style="background:${i.c}"></div><span>${i.l}</span></div>`).join('');
}

// ── STATS ─────────────────────────────────────────────────────────────────────
function updateStats() {
  let nT=0, kmT=0, n1T=0;
  if (!GJ) return;
  GJ.features.forEach(f => {
    const p = f.properties;
    const hasCrit = !curCrit || p[curCrit] == 1;
    const hasDept = !curDept || p.dept === curDept;
    if (hasCrit && hasDept) {
      nT++;
      kmT += (p.longitud||0)/1000;
      if (p.nivel_2025 >= 1) n1T += (p.longitud||0)/1000;
    }
  });
  document.getElementById('stTramos').textContent = nT;
  document.getElementById('stKm').textContent     = kmT.toFixed(1) + ' km';
  document.getElementById('stN1').textContent     = n1T.toFixed(1) + ' km';
}

// ── CONTROLS ─────────────────────────────────────────────────────────────────
function setMode(mode, btn) {
  curMode = mode;
  document.querySelectorAll('.mbtn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  refreshLayer();
  updateLegend();
}

function setCrit(crit, btn) {
  curCrit = crit;
  document.querySelectorAll('.cbtn, .cbtn-all').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  refreshLayer();
  // Zoom to visible features if a criterion is selected
  if (crit) {
    const pts = [];
    gjLayer.eachLayer(layer => {
      const p = layer.feature.properties;
      if (p[crit] == 1 && (!curDept || p.dept === curDept)) {
        try { pts.push(...layer.getLatLngs().flat(Infinity)); } catch(e){}
      }
    });
    if (pts.length) lmap.fitBounds(L.latLngBounds(pts), {padding:[30,30], maxZoom:12});
  } else {
    lmap.fitBounds(gjLayer.getBounds(), {padding:[10,10]});
  }
}

function setDept(dept, btn) {
  curDept = dept;
  document.querySelectorAll('.dbtn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  refreshLayer();
  if (dept) {
    const pts = [];
    gjLayer.eachLayer(layer => {
      const p = layer.feature.properties;
      if (p.dept === dept) {
        try { pts.push(...layer.getLatLngs().flat(Infinity)); } catch(e){}
      }
    });
    if (pts.length) lmap.fitBounds(L.latLngBounds(pts), {padding:[30,30]});
  } else {
    lmap.fitBounds(gjLayer.getBounds(), {padding:[10,10]});
  }
}
