(function(){
  const strings = {
    zh: {
      title: "RIVER & RIVERPTS 实时价格与收益计算器",
      invite: "我的邀请链接",
      language: "语言",
      contracts: "合约地址",
      copy: "复制",
      view: "查看",
      explorerNote: "注：区块链网络未指定，以上链接为 Etherscan 占位，若非以太坊主网请自行更换链上浏览器。",
      settings: "币安行情设置",
      riverSymbol: "RIVER 币安交易对",
      ptsSymbol: "RIVERPTS 币安交易对",
      binanceHint: "示例：RIVERUSDT（价格来源：api.binance.com）",
      save: "保存",
      refreshNow: "立即刷新",
      livePrices: "实时价格（60 秒自动更新）",
      countdown: "倒计时",
      sourceNote: "价格源：币安官方 API api.binance.com/api/v3/ticker/price",
      charts: "价格曲线",
      calculator: "收益计算器",
      ptsQty: "RIVERPTS 数量",
      stakeDay: "质押天数（带日期）",
      predictedPrice: "预测 RIVER 价格（USDT）",
      dayRatio: "当日兑换比例",
      earnings: "预测收益（USDT）",
      earningsFormula: "收益 = PTS 数量 × 该日兑换比例 × 预测 RIVER 价格",
      schedule: "分日兑换比例与估值（从第 25 天开始，每 20 天一行）",
      day: "天数",
      date: "日期",
      ratio: "兑换比例",
      derivedPrice: "对应 PTS 单价（USDT）",
      earningsNow: "以当前 RIVER 价格的收益（USDT）",
      roi: "收益率",
      scheduleRules: "规则：不显示第 25 天之前；按 20 天间隔；末尾若距最后一天不足 10 天则直接显示第 180 天。",
      footerNote: "本页面仅做数据展示，不构成投资建议。",
      unavailable: "不可用",
      copied: "已复制"
    },
    en: {
      title: "RIVER & RIVERPTS Live Prices and Earnings Calculator",
      invite: "My invite link",
      language: "Language",
      contracts: "Contract Addresses",
      copy: "Copy",
      view: "View",
      explorerNote: "Note: Explorer links use Etherscan as placeholder. Replace if not on Ethereum.",
      settings: "Binance Market Settings",
      riverSymbol: "RIVER Binance Symbol",
      ptsSymbol: "RIVERPTS Binance Symbol",
      binanceHint: "Example: RIVERUSDT (Source: api.binance.com)",
      save: "Save",
      refreshNow: "Refresh Now",
      livePrices: "Live Prices (auto refresh every 60s)",
      countdown: "Countdown",
      sourceNote: "Source: Binance API api.binance.com/api/v3/ticker/price",
      charts: "Price Charts",
      calculator: "Calculator",
      ptsQty: "RIVERPTS Quantity",
      stakeDay: "Staking Day (with date)",
      predictedPrice: "Predicted RIVER Price (USDT)",
      dayRatio: "Day Ratio",
      earnings: "Predicted Earnings (USDT)",
      earningsFormula: "Earnings = PTS × Day Ratio × Predicted RIVER Price",
      schedule: "Day Ratios & Valuation (from Day 25, every 20 days)",
      day: "Day",
      date: "Date",
      ratio: "Ratio",
      derivedPrice: "PTS Unit Price (USDT)",
      earningsNow: "Earnings at current RIVER price (USDT)",
      roi: "ROI",
      scheduleRules: "Rules: Hide before Day 25; 20-day intervals; if <10 days to end show Day 180.",
      footerNote: "This page is for information only, not financial advice.",
      unavailable: "Unavailable",
      copied: "Copied"
    },
    ko: {
      title: "RIVER & RIVERPTS 실시간 가격 및 수익 계산기",
      invite: "초대 링크",
      language: "언어",
      contracts: "컨트랙트 주소",
      copy: "복사",
      view: "보기",
      explorerNote: "참고: Etherscan 링크는 자리표시자입니다. 이더리움이 아닐 경우 교체하세요.",
      settings: "바이낸스 시세 설정",
      riverSymbol: "RIVER 바이낸스 심볼",
      ptsSymbol: "RIVERPTS 바이낸스 심볼",
      binanceHint: "예: RIVERUSDT (출처: api.binance.com)",
      save: "저장",
      refreshNow: "새로고침",
      livePrices: "실시간 가격 (60초 자동 업데이트)",
      countdown: "카운트다운",
      sourceNote: "출처: 바이낸스 API api.binance.com/api/v3/ticker/price",
      charts: "가격 차트",
      calculator: "계산기",
      ptsQty: "RIVERPTS 수량",
      stakeDay: "스테이킹 일수(날짜 포함)",
      predictedPrice: "예상 RIVER 가격 (USDT)",
      dayRatio: "해당일 교환 비율",
      earnings: "예상 수익 (USDT)",
      earningsFormula: "수익 = PTS × 해당일 비율 × 예상 RIVER 가격",
      schedule: "일자별 비율 및 평가 (25일차부터, 20일 간격)",
      day: "일",
      date: "날짜",
      ratio: "비율",
      derivedPrice: "PTS 단가 (USDT)",
      earningsNow: "현재 RIVER 가격 수익 (USDT)",
      roi: "수익률",
      scheduleRules: "규칙: 25일 이전 숨김; 20일 간격; 마지막 10일 미만이면 180일 표시.",
      footerNote: "본 페이지는 정보 제공용이며 투자 조언이 아닙니다.",
      unavailable: "이용 불가",
      copied: "복사됨"
    }
  };

  function applyLang(lang){
    const dict = strings[lang] || strings.zh;
    document.querySelectorAll("[data-i18n]").forEach(node => {
      const key = node.getAttribute("data-i18n");
      if(dict[key]) node.textContent = dict[key];
    });
    document.title = dict.title;
  }

  function initLang(){
    const select = document.getElementById('langSelect');
    const saved = localStorage.getItem('lang') || 'zh';
    select.value = saved;
    applyLang(saved);
    select.addEventListener('change', () => {
      const lang = select.value;
      localStorage.setItem('lang', lang);
      applyLang(lang);
    });
  }

  window.__i18n__ = { applyLang };

  document.addEventListener('DOMContentLoaded', initLang);
})();
