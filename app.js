// Core constants
const BINANCE_BASE = 'https://api.binance.com';
const PRICE_ENDPOINT = '/api/v3/ticker/price';
const KLINES_ENDPOINT = '/api/v3/klines';
const REFRESH_INTERVAL_MS = 60_000; // 60 seconds

// Default symbols (user can override in settings)
const DEFAULT_RIVER_SYMBOL = 'RIVERUSDT';
const DEFAULT_PTS_SYMBOL = 'RIVERPTSUSDT'; // may be unavailable

// Ratio schedule mapping Day -> ratio
const RATIO_MAP = new Map([
  [1,0.000111],[2,0.000222],[3,0.000333],[4,0.000444],[5,0.000556],[6,0.000667],[7,0.000778],[8,0.000889],[9,0.001],[10,0.0011111],
  [11,0.001222],[12,0.001333],[13,0.001444],[14,0.001556],[15,0.001667],[16,0.001778],[17,0.001889],[18,0.002],[19,0.002111],[20,0.002222],
  [21,0.002333],[22,0.002444],[23,0.002556],[24,0.002667],[25,0.002778],[26,0.002889],[27,0.003],[28,0.003111],[29,0.003222],[30,0.003333],
  [31,0.003444],[32,0.003556],[33,0.003667],[34,0.003778],[35,0.003889],[36,0.004],[37,0.004111],[38,0.004222],[39,0.004333],[40,0.004444],
  [41,0.004556],[42,0.004667],[43,0.004778],[44,0.004889],[45,0.005],[46,0.005111],[47,0.005222],[48,0.005333],[49,0.005444],[50,0.005556],
  [51,0.005667],[52,0.005778],[53,0.005889],[54,0.006],[55,0.006111],[56,0.006222],[57,0.006333],[58,0.006444],[59,0.006556],[60,0.006667],
  [61,0.006778],[62,0.006889],[63,0.007],[64,0.007111],[65,0.007222],[66,0.007333],[67,0.007444],[68,0.007556],[69,0.007667],[70,0.007778],
  [71,0.007889],[72,0.008],[73,0.008111],[74,0.008222],[75,0.008333],[76,0.008444],[77,0.008556],[78,0.008667],[79,0.008778],[80,0.008889],
  [81,0.009],[82,0.009111],[83,0.009222],[84,0.009333],[85,0.009444],[86,0.009556],[87,0.009667],[88,0.009778],[89,0.009889],[90,0.01],
  [91,0.010222],[92,0.010444],[93,0.010667],[94,0.010889],[95,0.011111],[96,0.011333],[97,0.011556],[98,0.011778],[99,0.012],[100,0.012222],
  [101,0.012444],[102,0.012667],[103,0.012889],[104,0.013111],[105,0.013333],[106,0.013556],[107,0.013778],[108,0.014],[109,0.014222],[110,0.014444],
  [111,0.014667],[112,0.014889],[113,0.015111],[114,0.015333],[115,0.015556],[116,0.015778],[117,0.016],[118,0.016222],[119,0.016444],[120,0.016667],
  [121,0.016889],[122,0.017111],[123,0.017333],[124,0.017556],[125,0.017778],[126,0.018],[127,0.018222],[128,0.018444],[129,0.018667],[130,0.018889],
  [131,0.019111],[132,0.019333],[133,0.019556],[134,0.019778],[135,0.02],[136,0.020222],[137,0.020444],[138,0.020667],[139,0.020889],[140,0.021111],
  [141,0.021333],[142,0.021556],[143,0.021778],[144,0.022],[145,0.022222],[146,0.022444],[147,0.022667],[148,0.022889],[149,0.023111],[150,0.023333],
  [151,0.023556],[152,0.023778],[153,0.024],[154,0.024222],[155,0.024444],[156,0.024667],[157,0.024889],[158,0.025111],[159,0.025333],[160,0.025556],
  [161,0.025778],[162,0.026],[163,0.026222],[164,0.026444],[165,0.026667],[166,0.026889],[167,0.027111],[168,0.027333],[169,0.027556],[170,0.027778],
  [171,0.028],[172,0.028222],[173,0.028444],[174,0.028667],[175,0.028889],[176,0.029111],[177,0.029333],[178,0.029556],[179,0.029778],[180,0.03]
]);

// Current day provided: 25
const CURRENT_DAY = 25; // per user

function formatNumber(num, fractionDigits = 6) {
  if (num === null || num === undefined || Number.isNaN(num)) return '—';
  try {
    const opt = { maximumFractionDigits: fractionDigits };
    return Number(num).toLocaleString(undefined, opt);
  } catch (e) {
    return String(num);
  }
}

function nowISO(){
  return new Date().toLocaleString();
}

async function fetchBinancePrice(symbol){
  const url = `${BINANCE_BASE}${PRICE_ENDPOINT}?symbol=${encodeURIComponent(symbol)}`;
  const res = await fetch(url);
  if(!res.ok){
    throw new Error(`HTTP ${res.status}`);
  }
  const data = await res.json();
  if(!data || !data.price) throw new Error('No price');
  return Number(data.price);
}

async function fetchKlines(symbol, interval = '1h', limit = 72){
  const url = `${BINANCE_BASE}${KLINES_ENDPOINT}?symbol=${encodeURIComponent(symbol)}&interval=${interval}&limit=${limit}`;
  const res = await fetch(url);
  if(!res.ok){
    throw new Error(`Klines HTTP ${res.status}`);
  }
  const arr = await res.json();
  // Each item: [ openTime, open, high, low, close, volume, closeTime, ... ]
  return arr.map(item => ({ time: item[0], close: Number(item[4]) }));
}

function rememberSymbols(){
  const riverSymbol = (document.getElementById('riverSymbol').value || DEFAULT_RIVER_SYMBOL).toUpperCase();
  const ptsSymbol = (document.getElementById('ptsSymbol').value || DEFAULT_PTS_SYMBOL).toUpperCase();
  localStorage.setItem('riverSymbol', riverSymbol);
  localStorage.setItem('ptsSymbol', ptsSymbol);
  return { riverSymbol, ptsSymbol };
}

function loadSymbols(){
  const riverSymbol = (localStorage.getItem('riverSymbol') || DEFAULT_RIVER_SYMBOL).toUpperCase();
  const ptsSymbol = (localStorage.getItem('ptsSymbol') || DEFAULT_PTS_SYMBOL).toUpperCase();
  document.getElementById('riverSymbol').value = riverSymbol;
  document.getElementById('ptsSymbol').value = ptsSymbol;
  return { riverSymbol, ptsSymbol };
}

let riverCountdown = 60;
let ptsCountdown = 60;
let riverTimerId = null;
let ptsTimerId = null;
let riverPriceCache = null;
let ptsPriceCache = null;

async function updateRiverPrice(){
  const { riverSymbol } = loadSymbols();
  const elPrice = document.getElementById('riverPrice');
  const elUpdated = document.getElementById('riverUpdated');
  try{
    const price = await fetchBinancePrice(riverSymbol);
    riverPriceCache = price;
    elPrice.textContent = `${formatNumber(price, 8)} USDT`;
    elUpdated.textContent = nowISO();
    updateScheduleTable();
    updateCalculatorOutputs();
  }catch(err){
    elPrice.textContent = document.querySelector('[data-i18n="unavailable"]').textContent || 'Unavailable';
    elUpdated.textContent = `Err: ${err.message}`;
  }
}

async function updatePTSPrice(){
  const { ptsSymbol } = loadSymbols();
  const elPrice = document.getElementById('ptsPrice');
  const elUpdated = document.getElementById('ptsUpdated');
  try{
    const price = await fetchBinancePrice(ptsSymbol);
    ptsPriceCache = price;
    elPrice.textContent = `${formatNumber(price, 8)} USDT`;
    elUpdated.textContent = nowISO();
  }catch(err){
    ptsPriceCache = null;
    const fallback = document.querySelector('[data-i18n="unavailable"]').textContent || 'Unavailable';
    elPrice.textContent = fallback;
    elUpdated.textContent = `Err: ${err.message}`;
  }
}

function startCountdowns(){
  if(riverTimerId) clearInterval(riverTimerId);
  if(ptsTimerId) clearInterval(ptsTimerId);
  riverCountdown = 60; ptsCountdown = 60;
  document.getElementById('riverCountdown').textContent = String(riverCountdown);
  document.getElementById('ptsCountdown').textContent = String(ptsCountdown);
  riverTimerId = setInterval(() => {
    riverCountdown -= 1;
    if (riverCountdown <= 0){
      riverCountdown = 60;
      updateRiverPrice();
    }
    document.getElementById('riverCountdown').textContent = String(riverCountdown);
  }, 1000);
  ptsTimerId = setInterval(() => {
    ptsCountdown -= 1;
    if (ptsCountdown <= 0){
      ptsCountdown = 60;
      updatePTSPrice();
    }
    document.getElementById('ptsCountdown').textContent = String(ptsCountdown);
  }, 1000);
}

let riverChart = null;
let ptsChart = null;

function buildLineChart(ctx, label, points){
  const labels = points.map(p => new Date(p.time).toLocaleString());
  const data = points.map(p => p.close);
  return new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label,
        data,
        borderColor: '#5aa7ff',
        backgroundColor: 'rgba(90,167,255,0.15)',
        fill: true,
        tension: 0.25,
        pointRadius: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { x: { ticks: { color: '#9aa7bd' } }, y: { ticks: { color: '#9aa7bd' } } },
      plugins: { legend: { labels: { color: '#e8ecf3' } } }
    }
  });
}

async function refreshCharts(){
  const { riverSymbol, ptsSymbol } = loadSymbols();
  try{
    const [riverPts, ptsPts] = await Promise.all([
      fetchKlines(riverSymbol, '1h', 168), // last 7 days hourly
      fetchKlines(ptsSymbol, '1h', 168).catch(() => [])
    ]);
    const rctx = document.getElementById('riverChart').getContext('2d');
    const pctx = document.getElementById('ptsChart').getContext('2d');
    if(riverChart){ riverChart.destroy(); }
    riverChart = buildLineChart(rctx, riverSymbol, riverPts);
    if(ptsChart){ ptsChart.destroy(); }
    if(ptsPts.length > 0){
      ptsChart = buildLineChart(pctx, ptsSymbol, ptsPts);
    } else {
      // Render empty chart with message
      ptsChart = new Chart(pctx, {
        type: 'line', data: { labels: [], datasets: [] }, options: { plugins: { legend: { display: false } } }
      });
      const el = document.getElementById('ptsUpdated');
      el.textContent = (document.querySelector('[data-i18n="unavailable"]').textContent || 'Unavailable') + ' (no klines)';
    }
  }catch(err){
    const el = document.getElementById('riverUpdated');
    el.textContent = `Chart err: ${err.message}`;
  }
}

function populateStakeDays(){
  const sel = document.getElementById('stakeDay');
  sel.innerHTML = '';
  const today = new Date();
  for(let day = 1; day <= 180; day++){
    const ratio = RATIO_MAP.get(day);
    const date = new Date(today.getTime());
    // Map day to calendar date: Day N -> today + (N - CURRENT_DAY) days
    const offset = day - CURRENT_DAY;
    date.setDate(today.getDate() + offset);
    const label = `Day ${day} — ${date.toLocaleDateString()} — ratio ${ratio}`;
    const opt = document.createElement('option');
    opt.value = String(day);
    opt.textContent = label;
    if(day === CURRENT_DAY) opt.selected = true;
    sel.appendChild(opt);
  }
}

function updateCalculatorOutputs(){
  const qty = Number(document.getElementById('ptsQty').value || '0');
  const day = Number(document.getElementById('stakeDay').value || CURRENT_DAY);
  const predicted = Number(document.getElementById('predictedRiverPrice').value || '0');
  const ratio = RATIO_MAP.get(day) || 0;
  document.getElementById('selectedRatio').textContent = String(ratio);
  const earnings = qty * ratio * predicted;
  document.getElementById('predictedEarnings').textContent = formatNumber(earnings, 8);
}

function scheduleDisplayDays(){
  // Start at current day (25). Show every 20 days, e.g., 25,45,65,... up to 180
  // If the final gap to 180 is < 10 days, ensure 180 is included directly.
  const days = [];
  let day = CURRENT_DAY;
  while (day <= 180){
    days.push(day);
    day += 20;
  }
  if(days[days.length-1] !== 180){
    const last = days[days.length-1];
    if(180 - last < 10){
      days[days.length-1] = 180; // replace last with 180
    } else {
      days.push(180);
    }
  }
  return days;
}

function updateScheduleTable(){
  const tbody = document.querySelector('#scheduleTable tbody');
  tbody.innerHTML = '';
  const days = scheduleDisplayDays();
  const today = new Date();
  for(const d of days){
    const tr = document.createElement('tr');
    const ratio = RATIO_MAP.get(d) || 0;
    const date = new Date(today.getTime());
    const offset = d - CURRENT_DAY; // relative to current day
    date.setDate(today.getDate() + offset);

    const tDay = document.createElement('td');
    tDay.textContent = String(d);
    const tDate = document.createElement('td');
    tDate.textContent = date.toLocaleDateString();
    const tRatio = document.createElement('td');
    tRatio.textContent = String(ratio);

    const tDerived = document.createElement('td');
    let derived = null;
    if(riverPriceCache != null){
      // PTS implied price today given day d ratio: 1 PTS -> ratio * RIVER price
      derived = ratio * riverPriceCache;
    }
    tDerived.textContent = derived == null ? '—' : `${formatNumber(derived, 8)} USDT`;

    const tEarnings = document.createElement('td');
    const qty = Number(document.getElementById('ptsQty').value || '0');
    let earnVal = null;
    if(riverPriceCache != null){
      earnVal = qty * ratio * riverPriceCache;
    }
    tEarnings.textContent = earnVal == null ? '—' : `${formatNumber(earnVal, 8)} USDT`;

    const tROI = document.createElement('td');
    // ROI relative to current PTS market price if available
    if(ptsPriceCache != null && derived != null && ptsPriceCache > 0){
      const roi = (derived - ptsPriceCache) / ptsPriceCache; // per unit PTS
      tROI.textContent = `${formatNumber(roi * 100, 2)}%`;
    } else {
      tROI.textContent = '—';
    }

    tr.appendChild(tDay);
    tr.appendChild(tDate);
    tr.appendChild(tRatio);
    tr.appendChild(tDerived);
    tr.appendChild(tEarnings);
    tr.appendChild(tROI);
    tbody.appendChild(tr);
  }
}

function setupCopyButtons(){
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const selector = btn.getAttribute('data-copy');
      const target = document.querySelector(selector);
      if(!target) return;
      const text = target.textContent.trim();
      try{
        await navigator.clipboard.writeText(text);
        btn.textContent = (document.querySelector('[data-i18n="copied"]').textContent || 'Copied');
        setTimeout(() => {
          btn.textContent = (document.querySelector('[data-i18n="copy"]').textContent || 'Copy');
        }, 1200);
      }catch(e){ /* no-op */ }
    });
  });
}

function bindInputs(){
  ['ptsQty','stakeDay','predictedRiverPrice'].forEach(id => {
    document.getElementById(id).addEventListener('input', () => {
      updateCalculatorOutputs();
      updateScheduleTable();
    });
    document.getElementById(id).addEventListener('change', () => {
      updateCalculatorOutputs();
      updateScheduleTable();
    });
  });
  document.getElementById('saveSymbols').addEventListener('click', async () => {
    rememberSymbols();
    await Promise.all([updateRiverPrice(), updatePTSPrice(), refreshCharts()]);
    startCountdowns();
  });
  document.getElementById('refreshNow').addEventListener('click', async () => {
    await Promise.all([updateRiverPrice(), updatePTSPrice(), refreshCharts()]);
    riverCountdown = 60; ptsCountdown = 60;
  });
}

function init(){
  loadSymbols();
  setupCopyButtons();
  populateStakeDays();
  bindInputs();
  Promise.all([updateRiverPrice(), updatePTSPrice(), refreshCharts()]).then(() => {
    startCountdowns();
  });
  // Re-apply language to dynamic elements whenever language changes
  const langSelect = document.getElementById('langSelect');
  langSelect.addEventListener('change', () => {
    // Allow i18n.js to update static strings, then refresh dynamic ones
    setTimeout(() => {
      updateRiverPrice();
      updatePTSPrice();
      updateScheduleTable();
    }, 50);
  });
}

document.addEventListener('DOMContentLoaded', init);
