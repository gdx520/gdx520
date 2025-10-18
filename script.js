// Config
const BINANCE_TICKER_ENDPOINT = 'https://api.binance.com/api/v3/ticker/price';
const BINANCE_KLINES_ENDPOINT = 'https://api.binance.com/api/v3/klines';

// Symbols mapping: adjust to actual Binance symbols for these assets.
// If tokens are not listed, you may need to map to equivalent or pairs on Binance Alpha.
const SYMBOLS = {
  RIVER: 'RIVERUSDT',
  RIVERPTS: 'RIVERPTSUSDT' // placeholder; update if actual symbol differs
};

// Day to ratio mapping (1..180)
const DAY_RATIOS = new Map([
  [1,0.000111],[2,0.000222],[3,0.000333],[4,0.000444],[5,0.000556],
  [6,0.000667],[7,0.000778],[8,0.000889],[9,0.001],[10,0.0011111],
  [11,0.001222],[12,0.001333],[13,0.001444],[14,0.001556],[15,0.001667],
  [16,0.001778],[17,0.001889],[18,0.002],[19,0.002111],[20,0.002222],
  [21,0.002333],[22,0.002444],[23,0.002556],[24,0.002667],[25,0.002778],
  [26,0.002889],[27,0.003],[28,0.003111],[29,0.003222],[30,0.003333],
  [31,0.003444],[32,0.003556],[33,0.003667],[34,0.003778],[35,0.003889],
  [36,0.004],[37,0.004111],[38,0.004222],[39,0.004333],[40,0.004444],
  [41,0.004556],[42,0.004667],[43,0.004778],[44,0.004889],[45,0.005],
  [46,0.005111],[47,0.005222],[48,0.005333],[49,0.005444],[50,0.005556],
  [51,0.005667],[52,0.005778],[53,0.005889],[54,0.006],[55,0.006111],
  [56,0.006222],[57,0.006333],[58,0.006444],[59,0.006556],[60,0.006667],
  [61,0.006778],[62,0.006889],[63,0.007],[64,0.007111],[65,0.007222],
  [66,0.007333],[67,0.007444],[68,0.007556],[69,0.007667],[70,0.007778],
  [71,0.007889],[72,0.008],[73,0.008111],[74,0.008222],[75,0.008333],
  [76,0.008444],[77,0.008556],[78,0.008667],[79,0.008778],[80,0.008889],
  [81,0.009],[82,0.009111],[83,0.009222],[84,0.009333],[85,0.009444],
  [86,0.009556],[87,0.009667],[88,0.009778],[89,0.009889],[90,0.01],
  [91,0.010222],[92,0.010444],[93,0.010667],[94,0.010889],[95,0.011111],
  [96,0.011333],[97,0.011556],[98,0.011778],[99,0.012],[100,0.012222],
  [101,0.012444],[102,0.012667],[103,0.012889],[104,0.013111],[105,0.013333],
  [106,0.013556],[107,0.013778],[108,0.014],[109,0.014222],[110,0.014444],
  [111,0.014667],[112,0.014889],[113,0.015111],[114,0.015333],[115,0.015556],
  [116,0.015778],[117,0.016],[118,0.016222],[119,0.016444],[120,0.016667],
  [121,0.016889],[122,0.017111],[123,0.017333],[124,0.017556],[125,0.017778],
  [126,0.018],[127,0.018222],[128,0.018444],[129,0.018667],[130,0.018889],
  [131,0.019111],[132,0.019333],[133,0.019556],[134,0.019778],[135,0.02],
  [136,0.020222],[137,0.020444],[138,0.020667],[139,0.020889],[140,0.021111],
  [141,0.021333],[142,0.021556],[143,0.021778],[144,0.022],[145,0.022222],
  [146,0.022444],[147,0.022667],[148,0.022889],[149,0.023111],[150,0.023333],
  [151,0.023556],[152,0.023778],[153,0.024],[154,0.024222],[155,0.024444],
  [156,0.024667],[157,0.024889],[158,0.025111],[159,0.025333],[160,0.025556],
  [161,0.025778],[162,0.026],[163,0.026222],[164,0.026444],[165,0.026667],
  [166,0.026889],[167,0.027111],[168,0.027333],[169,0.027556],[170,0.027778],
  [171,0.028],[172,0.028222],[173,0.028444],[174,0.028667],[175,0.028889],
  [176,0.029111],[177,0.029333],[178,0.029556],[179,0.029778],[180,0.03]
]);

// I18n strings
const I18N = {
  zh: {
    subtitle: '实时价格 · 收益计算 · 图表',
    river: 'River',
    riverpts: 'RiverPTS',
    referral: '我的邀请链接：app.river.inc/?ref=xiogdmonng81069',
    refreshIn: '距离刷新：',
    chartsTitle: '价格曲线',
    calcTitle: '收益计算器',
    ptsAmount: 'RiverPTS 数量',
    stakeDays: '质押天数',
    futurePrice: '预测 RIVER 价格',
    ratio: '兑换比例',
    revenue: '收益 (RIVER)',
    revenueFiat: '收益价值',
    intervalTitle: '按区间查看（每20天）',
    intervalNote: '从第25天开始显示，最后不足10天直接显示最后一天',
    day: '天数',
    date: '日期',
    ratioShort: '比例',
    rev: '收益 (RIVER)',
    roi: '收益率'
  },
  en: {
    subtitle: 'Live prices · Calculator · Charts',
    river: 'River',
    riverpts: 'RiverPTS',
    referral: 'My referral: app.river.inc/?ref=xiogdmonng81069',
    refreshIn: 'Refresh in: ',
    chartsTitle: 'Price Charts',
    calcTitle: 'Earnings Calculator',
    ptsAmount: 'RiverPTS Amount',
    stakeDays: 'Staking Days',
    futurePrice: 'Predicted RIVER Price',
    ratio: 'Ratio',
    revenue: 'Revenue (RIVER)',
    revenueFiat: 'Revenue Value',
    intervalTitle: '20-Day Intervals',
    intervalNote: 'Start from day 25; if <10 days remain, show last day',
    day: 'Day',
    date: 'Date',
    ratioShort: 'Ratio',
    rev: 'Revenue (RIVER)',
    roi: 'ROI'
  },
  ko: {
    subtitle: '실시간 가격 · 수익 계산 · 차트',
    river: 'River',
    riverpts: 'RiverPTS',
    referral: '나의 초대 링크: app.river.inc/?ref=xiogdmonng81069',
    refreshIn: '새로 고침까지: ',
    chartsTitle: '가격 차트',
    calcTitle: '수익 계산기',
    ptsAmount: 'RiverPTS 수량',
    stakeDays: '스테이킹 일수',
    futurePrice: '예상 RIVER 가격',
    ratio: '교환 비율',
    revenue: '수익 (RIVER)',
    revenueFiat: '수익 가치',
    intervalTitle: '20일 간격 보기',
    intervalNote: '25일부터 표시, 10일 미만은 마지막 날 표시',
    day: '일수',
    date: '날짜',
    ratioShort: '비율',
    rev: '수익 (RIVER)',
    roi: '수익률'
  }
};

const state = {
  lang: 'zh',
  riverPrice: null,
  riverptsPrice: null,
  countdown: 60,
  klinesRiver: [],
  klinesRiverpts: [],
  startDay: 25
};

function formatNumber(n, digits = 6) {
  if (n === null || n === undefined || Number.isNaN(n)) return '--';
  const fmt = n >= 1 ? 4 : digits;
  return Number(n).toLocaleString(undefined, { maximumFractionDigits: fmt });
}

async function fetchPrice(symbol) {
  const url = `${BINANCE_TICKER_ENDPOINT}?symbol=${encodeURIComponent(symbol)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch price');
  const data = await res.json();
  return Number(data.price);
}

async function fetchKlines(symbol, interval = '1h', limit = 100) {
  const params = new URLSearchParams({ symbol, interval, limit: String(limit) });
  const url = `${BINANCE_KLINES_ENDPOINT}?${params.toString()}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch klines');
  const data = await res.json();
  return data.map(k => ({ time: k[0], open: Number(k[1]), high: Number(k[2]), low: Number(k[3]), close: Number(k[4]) }));
}

async function refreshPricesAndCharts() {
  try {
    const [river, riverpts] = await Promise.all([
      fetchPrice(SYMBOLS.RIVER),
      fetchPrice(SYMBOLS.RIVERPTS)
    ]);
    state.riverPrice = river;
    state.riverptsPrice = riverpts;

    document.getElementById('riverPrice').textContent = `$${formatNumber(river, 8)}`;
    document.getElementById('riverptsPrice').textContent = `$${formatNumber(riverpts, 8)}`;
  } catch (e) {
    console.error(e);
    document.getElementById('riverPrice').innerHTML = `<span class="error">--</span>`;
    document.getElementById('riverptsPrice').innerHTML = `<span class="error">--</span>`;
  }

  try {
    const [klR, klP] = await Promise.all([
      fetchKlines(SYMBOLS.RIVER, '1h', 168), // last 7d hourly
      fetchKlines(SYMBOLS.RIVERPTS, '1h', 168)
    ]);
    state.klinesRiver = klR;
    state.klinesRiverpts = klP;
    drawCharts();
  } catch (e) {
    console.error(e);
  }
}

let riverChart, riverptsChart;
function drawCharts() {
  const ctx1 = document.getElementById('riverChart').getContext('2d');
  const ctx2 = document.getElementById('riverptsChart').getContext('2d');

  const labelsR = state.klinesRiver.map(k => new Date(k.time).toLocaleString());
  const dataR = state.klinesRiver.map(k => k.close);
  const labelsP = state.klinesRiverpts.map(k => new Date(k.time).toLocaleString());
  const dataP = state.klinesRiverpts.map(k => k.close);

  if (riverChart) riverChart.destroy();
  if (riverptsChart) riverptsChart.destroy();

  riverChart = new Chart(ctx1, {
    type: 'line',
    data: { labels: labelsR, datasets: [{ label: 'RIVER', data: dataR, borderColor: '#60a5fa', backgroundColor: 'rgba(96,165,250,0.2)', tension: 0.2, pointRadius: 0 }] },
    options: { responsive: true, plugins: { legend: { display: true } }, scales: { x: { ticks: { display: false } }, y: { beginAtZero: false } } }
  });

  riverptsChart = new Chart(ctx2, {
    type: 'line',
    data: { labels: labelsP, datasets: [{ label: 'RIVERPTS', data: dataP, borderColor: '#34d399', backgroundColor: 'rgba(52,211,153,0.2)', tension: 0.2, pointRadius: 0 }] },
    options: { responsive: true, plugins: { legend: { display: true } }, scales: { x: { ticks: { display: false } }, y: { beginAtZero: false } } }
  });
}

function populateDayOptions() {
  const sel = document.getElementById('inputDays');
  sel.innerHTML = '';
  const today = new Date();
  for (let day = state.startDay; day <= 180; day++) {
    const ratio = DAY_RATIOS.get(day);
    const start = new Date(today);
    const end = new Date(today);
    end.setDate(end.getDate() + (day - state.startDay));
    const label = `Day ${day} (${ratio})`;
    const opt = document.createElement('option');
    opt.value = String(day);
    opt.textContent = label;
    sel.appendChild(opt);
  }
  updateDateRange();
}

function updateDateRange() {
  const day = Number(document.getElementById('inputDays').value || state.startDay);
  const today = new Date();
  const start = new Date(today);
  const end = new Date(today);
  end.setDate(end.getDate() + (day - state.startDay));
  document.getElementById('dateRange').textContent = `${formatDate(start)} - ${formatDate(end)}`;
  updateCalculator();
}

function formatDate(d) {
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

function updateCalculator() {
  const pts = Number(document.getElementById('inputPts').value || 0);
  const day = Number(document.getElementById('inputDays').value || state.startDay);
  const predicted = Number(document.getElementById('inputFuturePrice').value || 0);

  const ratio = DAY_RATIOS.get(day) ?? 0;
  const revenue = pts * ratio; // in RIVER
  const revenueValue = revenue * predicted; // in USDT equivalent if predicted is in USDT

  document.getElementById('ratio').textContent = String(ratio);
  document.getElementById('revenue').textContent = formatNumber(revenue, 8);
  document.getElementById('revenueValue').textContent = `$${formatNumber(revenueValue, 8)}`;

  renderIntervalTable(pts, predicted);
}

function renderIntervalTable(pts, predicted) {
  const tbody = document.querySelector('#intervalTable tbody');
  tbody.innerHTML = '';
  const today = new Date();

  // show every 20-day step starting at day 25; include last day if remaining < 10 days
  const entries = [];
  for (let day = 25; day <= 180; day += 20) {
    entries.push(day);
  }
  if (entries[entries.length - 1] !== 180) {
    const last = 180;
    if (last - entries[entries.length - 1] < 10) {
      entries[entries.length - 1] = last; // replace last with final day
    } else {
      entries.push(last);
    }
  }

  for (const day of entries) {
    const ratio = DAY_RATIOS.get(day) ?? 0;
    const rev = pts * ratio; // in RIVER
    const value = rev * predicted;
    const end = new Date(today);
    end.setDate(end.getDate() + (day - state.startDay));

    // ROI: assume cost is purchasing RiverPTS at current RIVERPTS price denominated in USDT; value is revenue * current RIVER price (or predicted?)
    const cost = pts * (state.riverptsPrice ?? 0);
    const valueAtCurrent = rev * (state.riverPrice ?? 0);
    const roi = cost > 0 ? (valueAtCurrent - cost) / cost : 0;

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${day}</td>
      <td>${formatDate(end)}</td>
      <td>${ratio}</td>
      <td>${formatNumber(rev, 8)}</td>
      <td>${(roi*100).toFixed(2)}%</td>
    `;
    tbody.appendChild(tr);
  }
}

function startCountdown() {
  const el = document.getElementById('countdown');
  function tick() {
    state.countdown -= 1;
    if (state.countdown <= 0) {
      state.countdown = 60;
      refreshPricesAndCharts();
    }
    el.textContent = String(state.countdown);
  }
  setInterval(tick, 1000);
}

function attachEvents() {
  document.getElementById('inputPts').addEventListener('input', updateCalculator);
  document.getElementById('inputDays').addEventListener('change', updateDateRange);
  document.getElementById('inputFuturePrice').addEventListener('input', updateCalculator);

  document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.lang-switch button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      setLanguage(btn.dataset.lang);
    });
  });
}

function setLanguage(lang) {
  state.lang = lang;
  const dict = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
}

function initDay25Default() {
  // Set default selected day to 25 as requested
  const sel = document.getElementById('inputDays');
  sel.value = String(state.startDay);
}

async function init() {
  populateDayOptions();
  initDay25Default();
  attachEvents();
  setLanguage('zh');
  await refreshPricesAndCharts();
  startCountdown();
  updateCalculator();
}

window.addEventListener('DOMContentLoaded', init);
