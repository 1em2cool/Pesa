(() => {
  'use strict';

  const STORAGE_KEY = 'pesa.daily.v1';
  const SESSION_KEY = 'pesa.session.v7';
  const LEGACY_SESSION_KEY = 'pesa.session.v6';
  const DEFAULT_PRESETS = {
    daily: [500, 1000, 2000, 5000],
    nondaily: [10000, 20000, 35000, 50000],
    invest: [50000, 100000, 120000, 150000],
    income: [10000, 25000, 50000, 100000]
  };
  const VALID_TYPES = ['daily', 'nondaily', 'invest', 'income'];
  const DEFAULT_DAY_CAP = 8000;
  const DEFAULT_MONTH_CAP = 280000;
  const DEFAULT_INVEST_TARGET = 450000;
  const RECORDS_PAGE_SIZE = 60;
  const MONTH_SHORT = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const MONTH_LETTER = ['J','F','M','A','M','J','J','A','S','O','N','D'];
  const THEME_BG = { forest: '#f4efe5', brave: '#f4eee4', terracotta: '#f5efe6' };

  const ICONS = {
    food: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11h14v2a6 6 0 0 1-6 6h-2a6 6 0 0 1-6-6v-2z"/><path d="M18 12h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M8 7c0-1.2 1-1.8 1-3M12 7c0-1.2 1-1.8 1-3"/></svg>',
    transport: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="12" rx="3"/><path d="M4 11h16"/><circle cx="8" cy="19.5" r="1.5"/><circle cx="16" cy="19.5" r="1.5"/><path d="M7.5 14h.01M16.5 14h.01"/></svg>',
    data: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 17.5h2"/></svg>',
    voucher: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8z"/><path d="M14 6v12" stroke-dasharray="2 2.5"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10.5L12 4l8 6.5"/><path d="M6.5 9.5V19.5h11V9.5"/></svg>',
    bills: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/></svg>',
    rent: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/></svg>',
    travel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-5.3 7-11a7 7 0 1 0-14 0c0 5.7 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    social: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M16 19v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1"/><circle cx="9.5" cy="7.5" r="3"/><path d="M21 19v-1a3.5 3.5 0 0 0-2.5-3.3M16.5 4.7a3 3 0 0 1 0 5.6"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l-1 13H7L6 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>',
    utt_umoja: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18l5-5 4 3 7-8"/><path d="M15 8h5v5"/></svg>',
    dse: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16"/><path d="M6 16v-5M11 16V8M16 16v-3M20 16V5"/></svg>',
    kikundi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M12 8v8M9 11h6"/></svg>',
    utt_liquid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3s6 6.4 6 11a6 6 0 1 1-12 0c0-4.6 6-11 6-11z"/></svg>',
    btc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M9.5 8h4a2 2 0 0 1 0 4h-4m0 0h4.5a2 2 0 0 1 0 4H9.5V8z"/></svg>',
    sales: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l2-4h14l2 4"/><path d="M4 9v10h16V9"/><path d="M9 14h6"/></svg>',
    freelance: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="2.5"/><path d="M8 6V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1"/><path d="M3 12h18"/></svg>',
    salary: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.5"/><path d="M7 10v4M17 10v4"/></svg>',
    dividend: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V6"/><path d="M7 11l5-5 5 5"/><path d="M5 20h14"/></svg>',
    gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M12 10v10M3 10h18V7H3v3z"/><path d="M12 7c-1.5-2.5-4-2.5-4-.5S10.5 7 12 7zm0 0c1.5-2.5 4-2.5 4-.5S13.5 7 12 7z"/></svg>',
    other: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h12v16l-3-2-3 2-3-2-3 2V4z"/><path d="M9 9h6M9 13h4"/></svg>',
    other_bill: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h12v16l-3-2-3 2-3-2-3 2V4z"/><path d="M9 9h6M9 13h4"/></svg>',
    other_asset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M8.5 14.5l2.5-2.5 2 2 3-3.5"/></svg>',
    other_income: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M12 8v8M8 12h8"/></svg>',
    plus: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    close: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18"/><path d="M10.6 10.6a2.5 2.5 0 0 0 3.4 3.4"/><path d="M9.9 5.2A10.7 10.7 0 0 1 12 5c6.5 0 10 7 10 7a16.8 16.8 0 0 1-3.1 4.1"/><path d="M6.6 6.6C4 8.3 2 12 2 12s3.5 6.5 10 6.5a10.4 10.4 0 0 0 3.7-.7"/></svg>'
  };

  const CAT_GROUPS = {
    daily: [
      { id: 'food', name: 'Food & drink', short: 'Food' },
      { id: 'transport', name: 'Transport', short: 'Transport' },
      { id: 'data', name: 'Airtime & data', short: 'Airtime' },
      { id: 'voucher', name: 'Voucher', short: 'Voucher' },
      { id: 'home', name: 'Home', short: 'Home' },
      { id: 'other', name: 'Other', short: 'Other' }
    ],
    nondaily: [
      { id: 'bills', name: 'Bills & LUKU', short: 'Bills' },
      { id: 'rent', name: 'Rent & housing', short: 'Rent' },
      { id: 'travel', name: 'Travel & trips', short: 'Travel' },
      { id: 'social', name: 'Family & social', short: 'Social' },
      { id: 'gear', name: 'Gear & clothing', short: 'Gear' },
      { id: 'other_bill', name: 'Other bill', short: 'Other bill' }
    ],
    invest: [
      { id: 'utt_umoja', name: 'UTT Umoja', short: 'Umoja' },
      { id: 'dse', name: 'DSE Stocks', short: 'DSE' },
      { id: 'kikundi', name: 'Investors Kikundi', short: 'Kikundi' },
      { id: 'utt_liquid', name: 'UTT Liquid', short: 'Liquid' },
      { id: 'btc', name: 'Bitcoin (BTC)', short: 'BTC' },
      { id: 'other_asset', name: 'Other asset', short: 'Other asset' }
    ],
    income: [
      { id: 'sales', name: 'Daily sales / hustle', short: 'Sales' },
      { id: 'freelance', name: 'Freelance / gig', short: 'Freelance' },
      { id: 'salary', name: 'Salary / wage', short: 'Salary' },
      { id: 'dividend', name: 'Dividends / profit', short: 'Dividends' },
      { id: 'gift', name: 'Gift / support', short: 'Gift' },
      { id: 'other_income', name: 'Other income', short: 'Other' }
    ]
  };

  const ALL_CATS = [...CAT_GROUPS.daily, ...CAT_GROUPS.nondaily, ...CAT_GROUPS.invest, ...CAT_GROUPS.income];

  const TYPE_META = {
    daily: { label: 'Daily', hint: 'Counts toward your Daily Cap & Monthly spending.' },
    nondaily: { label: 'Non-Daily', hint: 'Excluded from Daily Cap so lump-sum bills never distort daily pace.' },
    invest: { label: 'Invest', hint: 'Tracked separately as wealth built — feeds Monthly & Annual Invest Pace.' },
    income: { label: 'Income', hint: 'Daily earnings or payouts — adds directly to this month’s available balance.' }
  };

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const fmtNum = n => Math.round(Number(n) || 0).toLocaleString('en-US');
  const fmtShort = n => {
    const abs = Math.abs(Math.round(Number(n) || 0));
    const sign = Number(n) < 0 ? '−' : '';
    if (abs >= 1000000) return sign + (abs / 1000000).toFixed(abs >= 10000000 ? 1 : 2).replace(/\.00$/, '') + 'M';
    if (abs >= 10000) return sign + Math.round(abs / 1000) + 'k';
    return sign + fmtNum(abs);
  };
  const money = n => (Number(n) < 0 ? '−TSh ' + fmtNum(Math.abs(n)) : 'TSh ' + fmtNum(n));
  const moneyCompact = n => {
    const abs = Math.abs(Math.round(Number(n) || 0));
    return abs >= 100000 ? (Number(n) < 0 ? '−TSh ' : 'TSh ') + fmtShort(abs) : money(n);
  };
  const pad = n => String(n).padStart(2, '0');
  const localDate = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = () => localDate(new Date());
  const makeId = () => (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const safeNumber = v => Number.isFinite(Number(v)) && Number(v) > 0 ? Math.round(Number(v)) : 0;
  const safeSignedInt = v => Number.isFinite(Number(v)) ? Math.round(Number(v)) : 0;
  const buzz = () => { if (navigator.vibrate) navigator.vibrate(8); };
  const entryType = e => (e && VALID_TYPES.includes(e.type)) ? e.type : 'daily';
  const isSpend = e => { const t = entryType(e); return t === 'daily' || t === 'nondaily'; };
  const entryDateStr = e => {
    const d = new Date(e.at);
    return Number.isNaN(d.getTime()) ? today() : localDate(d);
  };
  const normalizeCategoryForType = (catId, type) => {
    if (type === 'nondaily' && catId === 'other') return 'other_bill';
    if (type === 'invest' && catId === 'other') return 'other_asset';
    if (type === 'income' && catId === 'other') return 'other_income';
    return catId || (type === 'nondaily' ? 'other_bill' : type === 'invest' ? 'other_asset' : type === 'income' ? 'other_income' : 'other');
  };
  const catLookup = (id, type = 'daily') => {
    const normId = normalizeCategoryForType(id, type);
    const group = CAT_GROUPS[type] || CAT_GROUPS.daily;
    return group.find(c => c.id === normId) || ALL_CATS.find(c => c.id === normId) || { id: 'other', name: 'Other', short: 'Other' };
  };
  const catIcon = id => ICONS[id] || ICONS.other;
  const escapeHTML = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const csvSafe = v => {
    const s = String(v ?? '');
    const neutralized = /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
    return '"' + neutralized.replace(/"/g, '""') + '"';
  };
  const sum = rows => rows.reduce((s, e) => s + safeNumber(e.amount), 0);
  const fmtTime = iso => {
    const d = new Date(iso);
    return Number.isNaN(d.getTime()) ? '' : d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  };

  function parseDateParts(dateStr) {
    const parts = (dateStr || today()).split('-').map(Number);
    return { y: parts[0] || new Date().getFullYear(), m: parts[1] || 1, d: parts[2] || 1 };
  }
  function monthKey(y, m) { return `${y}-${pad(m)}`; }
  function daysInMonth(y, m) { return new Date(y, m, 0).getDate(); }
  function dateISOForDay(dateStr) {
    const now = new Date();
    if (dateStr === today()) return now.toISOString();
    const { y, m, d } = parseDateParts(dateStr);
    return new Date(y, m - 1, d, now.getHours(), now.getMinutes(), now.getSeconds()).toISOString();
  }
  function shiftDate(dateStr, delta, scope) {
    const { y, m, d } = parseDateParts(dateStr);
    if (scope === 'year') {
      const ny = y + delta;
      const nd = Math.min(d, daysInMonth(ny, m));
      return `${ny}-${pad(m)}-${pad(nd)}`;
    }
    if (scope === 'month') {
      const dt = new Date(y, m - 1 + delta, 1);
      const ny = dt.getFullYear(), nm = dt.getMonth() + 1;
      const nd = Math.min(d, daysInMonth(ny, nm));
      return `${ny}-${pad(nm)}-${pad(nd)}`;
    }
    const dt = new Date(y, m - 1, d + delta);
    return localDate(dt);
  }
  function fmtDateShort(dateStr) {
    if (dateStr === today()) return 'Today';
    const yest = shiftDate(today(), -1, 'day');
    if (dateStr === yest) return 'Yesterday';
    const { m, d } = parseDateParts(dateStr);
    return `${d} ${MONTH_SHORT[m - 1]}`;
  }
  function fmtDateLong(dateStr) {
    return new Date(dateStr + 'T12:00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  }
  function fmtMonthYear(dateStr) {
    const { y, m } = parseDateParts(dateStr);
    return `${MONTH_SHORT[m - 1]} ${y}`;
  }
  function fmtRelativeTime(iso) {
    if (!iso) return 'Never';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return 'Unknown';
    const diffSec = Math.round((Date.now() - d.getTime()) / 1000);
    if (diffSec < 45) return 'Just now';
    if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
    if (localDate(d) === today()) return `Today, ${fmtTime(iso)}`;
    return `${d.getDate()} ${MONTH_SHORT[d.getMonth()]}, ${fmtTime(iso)}`;
  }

  // Persistent State & Session State
  let state = loadState();
  let session = loadSession();
  let activeScreen = session.activeScreen;
  let activeScope = session.activeScope;
  let activeDate = session.activeDate;
  let privacyOn = session.privacyOn;
  let lastKnownToday = today();

  let addType = 'daily';
  let addCategory = 'food';
  let tallyCategory = 'food';
  let editType = 'daily';
  let editCategory = 'other';
  let editingId = null;
  let pendingConfirm = null;
  let toastActionFn = null;
  let toastTimer = null;
  let tallyEditingId = null;
  let editingPresets = false;
  let yearFilter = 'all_spend';
  let yearInvestMode = 'cumulative';
  let yearInvestSelectedMonth = null;
  let computedSafePace = 0;
  let recordsLimit = RECORDS_PAGE_SIZE;
  let historySearch = '';

  function effectiveScope() {
    return activeScreen === 'tally' ? 'day' : activeScope;
  }

  function defaultState() {
    return {
      version: 1,
      entries: [],
      tallyItems: [
        { id: 'default-soda', name: 'Soft drink', price: 500, emoji: '🥤', category: 'food' },
        { id: 'default-water', name: 'Water bottle', price: 500, emoji: '💧', category: 'food' },
        { id: 'default-voucher', name: 'Send voucher', price: 1000, emoji: '🎟️', category: 'voucher' }
      ],
      quickAmounts: [...DEFAULT_PRESETS.daily],
      nonDailyAmounts: [...DEFAULT_PRESETS.nondaily],
      investAmounts: [...DEFAULT_PRESETS.invest],
      incomeAmounts: [...DEFAULT_PRESETS.income],
      dailyCap: DEFAULT_DAY_CAP,
      monthlyCap: DEFAULT_MONTH_CAP,
      monthlyCapIncludesNonDaily: false,
      monthlyInvestTarget: DEFAULT_INVEST_TARGET,
      monthlyIncome: 0,
      monthlyIncomeOverrides: {},
      theme: 'forest'
    };
  }

  function normalizeState(parsed) {
    const base = defaultState();
    const seenIds = new Set();
    const entries = [];

    if (Array.isArray(parsed.entries)) {
      parsed.entries.forEach(raw => {
        if (!raw || typeof raw !== 'object') return;
        const amount = safeNumber(raw.amount);
        if (!amount) return;
        const dt = new Date(raw.at);
        if (Number.isNaN(dt.getTime())) return;
        const t = entryType(raw);
        let id = (typeof raw.id === 'string' && raw.id.trim()) ? raw.id.trim() : makeId();
        if (seenIds.has(id)) id = makeId();
        seenIds.add(id);
        entries.push({
          id,
          amount,
          type: t,
          category: normalizeCategoryForType(typeof raw.category === 'string' ? raw.category : 'other', t),
          note: typeof raw.note === 'string' ? raw.note.trim().slice(0, 80) : '',
          at: dt.toISOString(),
          tallyItemId: typeof raw.tallyItemId === 'string' ? raw.tallyItemId : null
        });
      });
    }

    const tallyItems = Array.isArray(parsed.tallyItems)
      ? parsed.tallyItems
          .filter(x => x && typeof x === 'object' && typeof x.name === 'string' && x.name.trim() && safeNumber(x.price))
          .map(x => ({
            id: (typeof x.id === 'string' && x.id.trim()) ? x.id.trim() : makeId(),
            name: x.name.trim().slice(0, 35),
            price: safeNumber(x.price),
            emoji: (typeof x.emoji === 'string' && x.emoji.trim()) ? x.emoji.trim().slice(0, 4) : '🥤',
            category: typeof x.category === 'string' ? x.category : 'food'
          }))
      : base.tallyItems;

    const baseMonthly = Number.isFinite(Number(parsed.monthlyIncome)) && Number(parsed.monthlyIncome) >= 0 ? Math.round(Number(parsed.monthlyIncome)) : 0;
    const overrides = {};
    if (parsed.monthlyIncomeOverrides && typeof parsed.monthlyIncomeOverrides === 'object' && !Array.isArray(parsed.monthlyIncomeOverrides)) {
      Object.entries(parsed.monthlyIncomeOverrides).forEach(([k, v]) => {
        if (/^\d{4}-\d{2}$/.test(k) && Number.isFinite(Number(v)) && Number(v) >= 0) {
          overrides[k] = Math.round(Number(v));
        }
      });
    }
    // Backwards-compatible migration from v7.0 monthlyIncomeExtras
    if (parsed.monthlyIncomeExtras && typeof parsed.monthlyIncomeExtras === 'object' && !Array.isArray(parsed.monthlyIncomeExtras)) {
      Object.entries(parsed.monthlyIncomeExtras).forEach(([k, v]) => {
        if (/^\d{4}-\d{2}$/.test(k) && !Object.prototype.hasOwnProperty.call(overrides, k)) {
          const delta = safeSignedInt(v);
          if (delta !== 0) overrides[k] = Math.max(0, baseMonthly + delta);
        }
      });
    }

    return {
      version: 1,
      entries,
      tallyItems,
      quickAmounts: Array.isArray(parsed.quickAmounts) ? parsed.quickAmounts.map(safeNumber).filter(Boolean) : [...DEFAULT_PRESETS.daily],
      nonDailyAmounts: Array.isArray(parsed.nonDailyAmounts) ? parsed.nonDailyAmounts.map(safeNumber).filter(Boolean) : [...DEFAULT_PRESETS.nondaily],
      investAmounts: Array.isArray(parsed.investAmounts) ? parsed.investAmounts.map(safeNumber).filter(Boolean) : [...DEFAULT_PRESETS.invest],
      incomeAmounts: Array.isArray(parsed.incomeAmounts) ? parsed.incomeAmounts.map(safeNumber).filter(Boolean) : [...DEFAULT_PRESETS.income],
      dailyCap: Number.isFinite(Number(parsed.dailyCap)) && Number(parsed.dailyCap) >= 0 ? Math.round(Number(parsed.dailyCap)) : DEFAULT_DAY_CAP,
      monthlyCap: Number.isFinite(Number(parsed.monthlyCap)) && Number(parsed.monthlyCap) >= 0 ? Math.round(Number(parsed.monthlyCap)) : DEFAULT_MONTH_CAP,
      monthlyCapIncludesNonDaily: Boolean(parsed.monthlyCapIncludesNonDaily),
      monthlyInvestTarget: Number.isFinite(Number(parsed.monthlyInvestTarget)) && Number(parsed.monthlyInvestTarget) >= 0 ? Math.round(Number(parsed.monthlyInvestTarget)) : DEFAULT_INVEST_TARGET,
      monthlyIncome: baseMonthly,
      monthlyIncomeOverrides: overrides,
      theme: ['forest', 'brave', 'terracotta'].includes(parsed.theme) ? parsed.theme : 'forest'
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.entries)) throw new Error('Invalid data');
      return normalizeState(parsed);
    } catch (err) {
      console.warn('Could not read saved data:', err);
      return defaultState();
    }
  }

  function buildBackupPayload() {
    return { ...state, exportedAt: new Date().toISOString(), app: 'Pesa v7' };
  }

  function saveState({ skipDriveDirty = false } = {}) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      $('#storage-dot').classList.remove('warn');
      if (!skipDriveDirty && window.PesaDrive) {
        window.PesaDrive.markDirty();
      }
    } catch (err) {
      console.error(err);
      $('#storage-dot').classList.add('warn');
      showToast('Storage issue — export backup');
    }
  }

  function loadSession() {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY) || sessionStorage.getItem(LEGACY_SESSION_KEY);
      if (!raw) return { activeScreen: 'home', activeScope: 'day', activeDate: today(), privacyOn: false };
      const s = JSON.parse(raw);
      return {
        activeScreen: ['home', 'tally', 'history'].includes(s.activeScreen) ? s.activeScreen : 'home',
        activeScope: ['day', 'month', 'year'].includes(s.activeScope) ? s.activeScope : 'day',
        activeDate: /^\d{4}-\d{2}-\d{2}$/.test(s.activeDate || '') ? s.activeDate : today(),
        privacyOn: Boolean(s.privacyOn)
      };
    } catch {
      return { activeScreen: 'home', activeScope: 'day', activeDate: today(), privacyOn: false };
    }
  }

  function saveSession() {
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify({ activeScreen, activeScope, activeDate, privacyOn }));
    } catch {}
  }

  function presetsKeyFor(type) {
    if (type === 'nondaily') return 'nonDailyAmounts';
    if (type === 'invest') return 'investAmounts';
    if (type === 'income') return 'incomeAmounts';
    return 'quickAmounts';
  }

  function applyTheme(theme) {
    const t = ['forest', 'brave', 'terracotta'].includes(theme) ? theme : 'forest';
    document.documentElement.setAttribute('data-theme', t);
    const metaTheme = $('#meta-theme-color');
    if (metaTheme) metaTheme.setAttribute('content', THEME_BG[t] || THEME_BG.forest);
    $$('[data-set-theme]').forEach(btn => btn.classList.toggle('active', btn.dataset.setTheme === t));
  }

  function applyPrivacy() {
    document.documentElement.setAttribute('data-privacy', privacyOn ? 'on' : 'off');
    const btn = $('#privacy-toggle');
    if (btn) {
      btn.classList.toggle('active', privacyOn);
      btn.setAttribute('aria-pressed', String(privacyOn));
      btn.setAttribute('aria-label', privacyOn ? 'Show amounts' : 'Hide amounts');
      btn.title = privacyOn ? 'Show amounts' : 'Hide amounts';
      btn.innerHTML = privacyOn ? ICONS.eyeOff : ICONS.eye;
    }
  }

  function dismissToast() {
    clearTimeout(toastTimer);
    toastActionFn = null;
    $('#toast').classList.remove('show');
  }

  function showToast(message, actionLabel = '', actionFn = null) {
    clearTimeout(toastTimer);
    $('#toast-message').textContent = message;
    const btn = $('#toast-action');
    toastActionFn = actionFn;
    if (actionLabel && actionFn) {
      btn.textContent = actionLabel;
      btn.style.display = 'inline';
    } else {
      btn.style.display = 'none';
    }
    $('#toast').classList.add('show');
    toastTimer = setTimeout(() => $('#toast').classList.remove('show'), 4000);
  }

  // Flexible Income helpers (Recurring base / per-month override + logged daily/freelance income entries)
  function hasMonthIncomeOverride(y, m) {
    return Object.prototype.hasOwnProperty.call(state.monthlyIncomeOverrides, monthKey(y, m));
  }
  function monthBaseIncome(y, m) {
    const mk = monthKey(y, m);
    if (Object.prototype.hasOwnProperty.call(state.monthlyIncomeOverrides, mk)) {
      return Math.max(0, safeSignedInt(state.monthlyIncomeOverrides[mk]));
    }
    return Math.max(0, state.monthlyIncome || 0);
  }
  function monthLoggedIncomeRows(y, m) {
    return entriesForMonth(y, m).filter(e => entryType(e) === 'income');
  }
  function monthLoggedIncome(y, m) {
    return sum(monthLoggedIncomeRows(y, m));
  }
  function effectiveMonthIncome(y, m) {
    return monthBaseIncome(y, m) + monthLoggedIncome(y, m);
  }
  function annualIncomeSummary(y) {
    const nowP = parseDateParts(today());
    let total = 0;
    let loggedTotal = 0;
    let baseTotal = 0;
    let monthsCounted = 0;
    const isYTD = y === nowP.y;

    for (let m = 1; m <= 12; m++) {
      const logged = monthLoggedIncome(y, m);
      const hasOv = hasMonthIncomeOverride(y, m);
      let base = 0;
      if (y < nowP.y || (y === nowP.y && m <= nowP.m)) {
        base = monthBaseIncome(y, m);
      } else if (hasOv) {
        base = monthBaseIncome(y, m);
      }
      const inc = base + logged;
      if (inc > 0) {
        total += inc;
        baseTotal += base;
        loggedTotal += logged;
        monthsCounted++;
      }
    }
    return { total, baseTotal, loggedTotal, monthsCounted, isYTD };
  }

  // Queries by scope
  function entriesForDay(dateStr) {
    return state.entries.filter(e => entryDateStr(e) === dateStr).sort((a, b) => new Date(b.at) - new Date(a.at));
  }
  function entriesForMonth(y, m) {
    const prefix = `${y}-${pad(m)}-`;
    return state.entries.filter(e => entryDateStr(e).startsWith(prefix)).sort((a, b) => new Date(b.at) - new Date(a.at));
  }
  function entriesForYear(y) {
    const prefix = `${y}-`;
    return state.entries.filter(e => entryDateStr(e).startsWith(prefix)).sort((a, b) => new Date(b.at) - new Date(a.at));
  }
  function entriesForCurrentScope() {
    const scope = effectiveScope();
    const { y, m } = parseDateParts(activeDate);
    if (scope === 'year') return entriesForYear(y);
    if (scope === 'month') return entriesForMonth(y, m);
    return entriesForDay(activeDate);
  }

  function addEntry({ amount, type = 'daily', categoryId, note = '', tallyItemId = null, dateStr = null }) {
    const value = safeNumber(amount);
    if (!value) return null;
    const t = VALID_TYPES.includes(type) ? type : 'daily';
    const targetDate = dateStr || activeDate || today();
    const entry = {
      id: makeId(),
      amount: value,
      type: t,
      category: normalizeCategoryForType(categoryId, t),
      note: (note || '').trim().slice(0, 80),
      at: dateISOForDay(targetDate),
      tallyItemId
    };
    state.entries.push(entry);
    saveState();
    buzz();
    render();
    const c = catLookup(entry.category, entry.type);
    const prefix = (entry.type === 'invest' || entry.type === 'income') ? '+' : '';
    showToast(`${prefix}${money(value)} · ${c.short}`, 'UNDO', () => removeEntryById(entry.id, true));
    return entry;
  }

  function removeEntryById(id, quietUndo = false) {
    const idx = state.entries.findIndex(e => e.id === id);
    if (idx < 0) return;
    const removed = state.entries.splice(idx, 1)[0];
    saveState();
    buzz();
    render();
    if (quietUndo) {
      showToast('Last entry undone');
    } else {
      showToast(`Removed ${money(removed.amount)}`, 'RESTORE', () => {
        state.entries.splice(Math.min(idx, state.entries.length), 0, removed);
        saveState();
        render();
        showToast('Entry restored');
      });
    }
  }

  // Shared Cap Bar Renderer
  function paintCapBar({ titleEl, statusEl, fillEl, markerEl, overflowEl, pctEl, label, cap, spent, emptyStatus = 'Set limit', compactCap = false }) {
    fillEl.className = 'cap-fill';
    statusEl.className = 'cap-status sensitive';
    if (markerEl) markerEl.style.display = 'none';
    if (overflowEl) overflowEl.style.display = 'none';

    if (!cap || cap <= 0) {
      titleEl.innerHTML = `${label} · Off ${ICONS.edit}`;
      statusEl.textContent = emptyStatus;
      fillEl.style.width = '0%';
      pctEl.textContent = 'No cap active';
      return;
    }

    const capText = compactCap ? moneyCompact(cap) : money(cap);
    titleEl.innerHTML = `${label} · <span class="sensitive">${capText}</span> ${ICONS.edit}`;
    const ratio = spent / cap;
    const pct = Math.round(ratio * 100);

    if (spent <= cap) {
      const left = cap - spent;
      fillEl.style.width = `${Math.min(100, ratio * 100)}%`;
      if (ratio >= 0.8) {
        fillEl.classList.add('warn');
        statusEl.classList.add('warn');
      }
      statusEl.textContent = left === 0 ? 'At cap' : `${money(left)} left`;
      pctEl.textContent = `${pct}% of cap`;
    } else {
      const over = spent - cap;
      const capPos = Math.max(12, Math.min(88, (cap / spent) * 100));
      fillEl.classList.add('over-base');
      fillEl.style.width = `${capPos}%`;
      if (markerEl) { markerEl.style.display = 'block'; markerEl.style.left = `${capPos}%`; }
      if (overflowEl) { overflowEl.style.display = 'block'; overflowEl.style.left = `${capPos}%`; overflowEl.style.width = `${100 - capPos}%`; }
      statusEl.classList.add('over');
      statusEl.textContent = `+${money(over)} over`;
      pctEl.textContent = `${pct}% · exceeded cap`;
    }
  }

  // Top Bar & Scope UI Sync
  function renderTopBar() {
    const scope = effectiveScope();
    const { y, m } = parseDateParts(activeDate);
    const nowP = parseDateParts(today());
    $('#global-date').value = activeDate;

    let label = fmtDateShort(activeDate);
    let isCurrent = activeDate === today();
    if (scope === 'month') {
      label = fmtMonthYear(activeDate);
      isCurrent = (y === nowP.y && m === nowP.m);
    } else if (scope === 'year') {
      label = String(y);
      isCurrent = (y === nowP.y);
    }
    $('#date-pill-text').textContent = label;
    $('#today-jump').classList.toggle('show', !isCurrent);

    $$('[data-scope]').forEach(b => {
      const active = b.dataset.scope === activeScope;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    $('#scope-bar').classList.toggle('hidden', activeScreen === 'tally');

    // Sync floating thumb controls
    const thumbBar = $('.thumb-bar');
    thumbBar.classList.toggle('tally-mode', activeScreen === 'tally');
    const scopeRows = entriesForCurrentScope();
    $('#fab-remove').classList.toggle('empty-state', !scopeRows.length);
  }

  function makeEntryRow(e, withDelete = false, showDate = false, omitTag = false) {
    const t = entryType(e);
    const c = catLookup(e.category, t);
    const row = document.createElement('div');
    row.className = withDelete ? 'record-entry' : 'entry';
    const title = e.note || c.name;
    const isTally = !!e.tallyItemId;
    const tagHTML = omitTag
      ? ''
      : t === 'nondaily'
        ? '<span class="type-tag nondaily">Non-daily</span>'
        : t === 'invest'
          ? '<span class="type-tag invest">Invest</span>'
          : t === 'income'
            ? '<span class="type-tag income">Income</span>'
            : '';
    const timePart = showDate ? `${fmtDateShort(entryDateStr(e))} · ${fmtTime(e.at)}` : fmtTime(e.at);
    const catHint = e.note ? ` · ${escapeHTML(c.short)}` : '';
    const amtPrefix = (t === 'invest' || t === 'income') ? '+' : '−';
    const amtClass = t === 'invest'
      ? 'entry-amount invest-amt sensitive'
      : t === 'income'
        ? 'entry-amount income-amt sensitive'
        : 'entry-amount sensitive';
    const iconCls = t === 'nondaily'
      ? 'entry-icon type-nondaily'
      : t === 'invest'
        ? 'entry-icon type-invest'
        : t === 'income'
          ? 'entry-icon type-income'
          : 'entry-icon';

    // Put type badge in metadata line on Records so long titles never truncate early on 360-390px screens
    const titleLine = withDelete
      ? `<div class="entry-title">${escapeHTML(title)}</div>`
      : `<div class="entry-title-row"><div class="entry-title">${escapeHTML(title)}</div>${tagHTML}</div>`;
    const metaLine = withDelete
      ? `<span>${timePart}${catHint}${isTally ? ' · tally' : ''}</span>${tagHTML}`
      : `<span>${timePart}${isTally ? ' · tally' : ''}</span>`;

    row.innerHTML = `<div class="${iconCls}">${catIcon(c.id)}</div><div class="entry-main" role="button" tabindex="0" aria-label="Edit ${escapeHTML(title)}">${titleLine}<div class="entry-meta">${metaLine}</div></div><div class="${amtClass}">${amtPrefix}${fmtNum(e.amount)}</div>${withDelete ? `<button type="button" class="delete-btn" aria-label="Delete entry" title="Delete">${ICONS.close}</button>` : ''}`;

    const mainEl = row.querySelector('.entry-main');
    mainEl.addEventListener('click', () => openEdit(e.id));
    mainEl.addEventListener('keydown', ev => {
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openEdit(e.id); }
    });
    if (withDelete) {
      row.querySelector('.delete-btn').addEventListener('click', () => removeEntryById(e.id));
    }
    return row;
  }

  function renderCategoryBars(containerEl, rows, { investMode = false, limit = null, emptyText = 'No activity yet.' } = {}) {
    const total = sum(rows);
    const map = new Map();
    rows.forEach(e => {
      const t = entryType(e);
      const c = catLookup(e.category, t);
      const key = `${t}:${c.id}`;
      if (!map.has(key)) map.set(key, { id: c.id, short: c.short, type: t, total: 0 });
      map.get(key).total += safeNumber(e.amount);
    });
    const sorted = [...map.values()].sort((a, b) => b.total - a.total);
    const list = limit ? sorted.slice(0, limit) : sorted;

    containerEl.innerHTML = '';
    if (!list.length) {
      containerEl.innerHTML = `<div class="empty">${emptyText}</div>`;
      return sorted;
    }
    list.forEach(item => {
      const row = document.createElement('div');
      row.className = 'break-row';
      const fillCls = (investMode || item.type === 'invest') ? 'break-fill invest-fill' : 'break-fill';
      row.innerHTML = `<div class="break-name">${catIcon(item.id)}<span>${escapeHTML(item.short)}</span></div><div class="break-track"><div class="${fillCls}" style="width:${total ? (item.total / total) * 100 : 0}%"></div></div><div class="break-value sensitive">${money(item.total)}</div>`;
      containerEl.appendChild(row);
    });
    return sorted;
  }

  // ==================== DAY VIEW ====================
  function renderDayView() {
    const { y, m } = parseDateParts(activeDate);
    const allRows = entriesForDay(activeDate);
    const dailyRows = allRows.filter(e => entryType(e) === 'daily');
    const nonDailyRows = allRows.filter(e => entryType(e) === 'nondaily');
    const investRows = allRows.filter(e => entryType(e) === 'invest');
    const incomeRows = allRows.filter(e => entryType(e) === 'income');
    const dailyTotal = sum(dailyRows);
    const dayIncomeTotal = sum(incomeRows);

    $('#hero-date-caption').textContent = activeDate === today() ? 'today' : fmtDateShort(activeDate);
    $('#day-total').textContent = fmtNum(dailyTotal);
    const extraCount = nonDailyRows.length + investRows.length + incomeRows.length;
    $('#day-entries-pill').textContent = `${dailyRows.length} ${dailyRows.length === 1 ? 'entry' : 'entries'}${extraCount ? ` · +${extraCount}` : ''}`;

    const dailyByCat = CAT_GROUPS.daily
      .map(c => ({ ...c, total: sum(dailyRows.filter(e => e.category === c.id)) }))
      .filter(c => c.total > 0)
      .sort((a, b) => b.total - a.total);

    const topPill = $('#top-spend-pill');
    if (!dailyByCat.length) {
      topPill.className = 'top-spend-pill empty-pill';
      topPill.textContent = 'No daily spend';
    } else {
      const top = dailyByCat[0];
      topPill.className = 'top-spend-pill';
      topPill.innerHTML = `${catIcon(top.id)}<span>Top: ${escapeHTML(top.short)} · <span class="sensitive">${fmtNum(top.total)}</span></span>`;
    }

    const recent = $('#recent-list');
    recent.innerHTML = '';
    if (!allRows.length) {
      recent.innerHTML = '<div class="empty" style="padding:13px 4px">Tap <strong>+</strong> below to log an expense, investment, or income.</div>';
    } else {
      allRows.slice(0, 3).forEach(e => recent.appendChild(makeEntryRow(e, false)));
    }

    const extrasStrip = $('#day-extras-strip');
    if (nonDailyRows.length || investRows.length || incomeRows.length) {
      const parts = [];
      if (nonDailyRows.length) parts.push(`<span>Non-daily: <strong class="sensitive">${money(sum(nonDailyRows))}</strong></span>`);
      if (investRows.length) parts.push(`<span style="color:var(--invest)">Invested: <strong class="sensitive" style="color:var(--invest)">${money(sum(investRows))}</strong></span>`);
      if (incomeRows.length) parts.push(`<span style="color:var(--income)">Income: <strong class="sensitive" style="color:var(--income)">+${money(dayIncomeTotal)}</strong></span>`);
      extrasStrip.innerHTML = parts.join('');
      extrasStrip.style.display = 'flex';
    } else {
      extrasStrip.style.display = 'none';
    }

    paintCapBar({
      titleEl: $('#day-cap-title'),
      statusEl: $('#day-cap-status'),
      fillEl: $('#day-cap-fill'),
      markerEl: $('#day-cap-marker'),
      overflowEl: $('#day-cap-overflow'),
      pctEl: $('#day-cap-percent'),
      label: 'Daily cap',
      cap: state.dailyCap,
      spent: dailyTotal
    });

    const sortedCats = renderCategoryBars($('#category-breakdown'), dailyRows, { emptyText: 'No daily spending recorded.' });
    $('#category-total-label').textContent = `${sortedCats.length} active`;

    const hours = Array(24).fill(0);
    dailyRows.forEach(e => { hours[new Date(e.at).getHours()] += safeNumber(e.amount); });
    const maxH = Math.max(1, ...hours);
    const chartEl = $('#hourly-chart');
    chartEl.innerHTML = '';
    hours.forEach((v, h) => {
      const bar = document.createElement('div');
      bar.className = 'hour-bar' + (h === new Date().getHours() && activeDate === today() ? ' active' : '');
      bar.title = `${pad(h)}:00 — ${money(v)}`;
      const inner = document.createElement('span');
      inner.style.height = `${v ? Math.max(7, (v / maxH) * 66) : 3}px`;
      inner.style.opacity = v ? 1 : .35;
      bar.appendChild(inner);
      chartEl.appendChild(bar);
    });

    // Daily Income Card (right below Hourly pace — directly feeds variable monthly income)
    const mBase = monthBaseIncome(y, m);
    const mLogged = monthLoggedIncome(y, m);
    const mTotalInc = mBase + mLogged;
    $('#day-income-total').textContent = dayIncomeTotal > 0 ? `+${money(dayIncomeTotal)}` : money(0);
    const monthSubEl = $('#day-income-month-sub');
    if (mTotalInc > 0) {
      const tag = mBase === 0 ? ' (variable)' : mLogged > 0 ? ` · ${fmtShort(mLogged)} logged` : '';
      monthSubEl.innerHTML = `${MONTH_SHORT[m - 1]} income: <span class="sensitive">${moneyCompact(mTotalInc)}</span>${tag}`;
    } else {
      monthSubEl.textContent = `${MONTH_SHORT[m - 1]} income: TSh 0 · feeds monthly balance`;
    }

    const incList = $('#day-income-list');
    incList.innerHTML = '';
    if (!incomeRows.length) {
      incList.innerHTML = '<div class="empty" style="padding:10px 4px 2px">Log daily earnings, freelance payouts, or hustle cash to update your variable monthly available balance.</div>';
    } else {
      incomeRows.forEach(e => incList.appendChild(makeEntryRow(e, false, false, true)));
    }
  }

  // ==================== CASH FLOW RENDERER (SHARED FOR MONTH & YEAR) ====================
  function renderCashFlowCard(containerEl, { income, spent, invested, periodLabel, extraNote = '', sourceNote = '' }) {
    if (!income || income <= 0) {
      containerEl.innerHTML = `
        <div class="income-cta">
          <div>
            <strong>Variable income &amp; available cash</strong>
            Set a monthly base or log daily/weekly income to see what remains after spending &amp; investing.
          </div>
          <span class="income-cta-chip">Set income</span>
        </div>`;
      return;
    }

    const deployed = spent + invested;
    const available = income - deployed;
    const spentPct = Math.round((spent / income) * 100);
    const invPct = Math.round((invested / income) * 100);
    const availPct = Math.round((available / income) * 100);

    const isNeg = available < 0;
    const isTight = !isNeg && availPct <= 15;
    const valCls = isNeg ? 'cashflow-val negative sensitive' : 'cashflow-val positive sensitive';
    const pctCls = isNeg ? 'cashflow-pct negative' : isTight ? 'cashflow-pct warn' : 'cashflow-pct';
    const badgeText = isNeg ? `Over by ${Math.abs(availPct)}%` : `${availPct}% left`;

    let barHTML = '';
    if (!isNeg) {
      const sW = Math.min(100, (spent / income) * 100);
      const iW = Math.min(100 - sW, (invested / income) * 100);
      barHTML = `<div class="alloc-seg spent" style="width:${sW}%"></div><div class="alloc-seg invest" style="width:${iW}%"></div>`;
    } else {
      const sW = (spent / deployed) * 100;
      const iW = (invested / deployed) * 100;
      barHTML = `<div class="alloc-seg spent" style="width:${sW}%"></div><div class="alloc-seg invest" style="width:${iW}%"></div>`;
    }

    const sourceHTML = sourceNote
      ? `<div class="cashflow-source-note">${sourceNote}</div>`
      : '';

    containerEl.innerHTML = `
      <div class="block-head" style="margin-bottom:8px">
        <h2 class="block-title">${escapeHTML(periodLabel)} ${ICONS.edit}</h2>
        <span class="block-meta">Income · <span class="sensitive">${moneyCompact(income)}</span>${extraNote ? ` ${escapeHTML(extraNote)}` : ''}</span>
      </div>
      <div class="cashflow-hero">
        <div class="${valCls}">${money(available)}</div>
        <span class="${pctCls}">${badgeText}</span>
      </div>
      <div class="alloc-bar" aria-label="Income allocation bar">${barHTML}</div>
      <div class="cashflow-legend">
        <div class="cf-pill">
          <div class="cf-pill-k"><i class="cf-dot spent"></i>Spent</div>
          <div class="cf-pill-v sensitive">${fmtShort(spent)}</div>
          <div class="cf-pill-p">${spentPct}%</div>
        </div>
        <div class="cf-pill">
          <div class="cf-pill-k"><i class="cf-dot invest"></i>Invested</div>
          <div class="cf-pill-v sensitive">${fmtShort(invested)}</div>
          <div class="cf-pill-p">${invPct}%</div>
        </div>
        <div class="cf-pill">
          <div class="cf-pill-k"><i class="cf-dot ${isNeg ? 'over' : 'avail'}"></i>${isNeg ? 'Over' : 'Available'}</div>
          <div class="cf-pill-v sensitive">${fmtShort(Math.abs(available))}</div>
          <div class="cf-pill-p">${isNeg ? `−${Math.abs(availPct)}%` : `${availPct}%`}</div>
        </div>
      </div>
      ${sourceHTML}
    `;
  }

  // ==================== MONTH VIEW ====================
  function renderMonthView() {
    const { y, m } = parseDateParts(activeDate);
    const rows = entriesForMonth(y, m);
    const dailyRows = rows.filter(e => entryType(e) === 'daily');
    const nonDailyRows = rows.filter(e => entryType(e) === 'nondaily');
    const spendRows = rows.filter(isSpend);
    const investRows = rows.filter(e => entryType(e) === 'invest');
    const incomeRows = rows.filter(e => entryType(e) === 'income');

    const dailyTotal = sum(dailyRows);
    const nonDailyTotal = sum(nonDailyRows);
    const spendTotal = dailyTotal + nonDailyTotal;
    const investTotal = sum(investRows);
    const baseIncome = monthBaseIncome(y, m);
    const loggedIncome = sum(incomeRows);
    const monthIncome = baseIncome + loggedIncome;

    $('#month-hero-caption').textContent = `${MONTH_SHORT[m - 1]} ${y}`;
    $('#month-total').textContent = fmtNum(spendTotal);
    $('#month-invest-pill').innerHTML = investTotal ? `Invested · <span class="sensitive">${fmtShort(investTotal)}</span>` : '0 invested';

    const heroSub = $('#month-hero-sub');
    if (monthIncome > 0) {
      const avail = monthIncome - spendTotal - investTotal;
      heroSub.innerHTML = avail >= 0
        ? `<span>Available: <strong class="sensitive">${money(avail)}</strong></span><span>of <span class="sensitive">${moneyCompact(monthIncome)}</span></span>`
        : `<span class="neg">Over income by <strong class="sensitive">${money(Math.abs(avail))}</strong></span><span>of <span class="sensitive">${moneyCompact(monthIncome)}</span></span>`;
      heroSub.style.display = 'flex';
    } else {
      heroSub.style.display = 'none';
    }

    const sortedCats = renderCategoryBars($('#month-cat-breakdown'), spendRows, { limit: 4, emptyText: 'No spending logged this month.' });
    const mTopPill = $('#month-top-pill');
    if (!sortedCats.length) {
      mTopPill.className = 'top-spend-pill empty-pill';
      mTopPill.textContent = 'No spend yet';
    } else {
      const top = sortedCats[0];
      mTopPill.className = 'top-spend-pill';
      mTopPill.innerHTML = `${catIcon(top.id)}<span>Top: ${escapeHTML(top.short)}</span>`;
    }

    $('#month-daily-sub').textContent = money(dailyTotal);
    $('#month-nondaily-sub').textContent = money(nonDailyTotal);

    const capBase = state.monthlyCapIncludesNonDaily ? spendTotal : dailyTotal;
    const capLabel = state.monthlyCapIncludesNonDaily ? 'Monthly cap' : 'Living cap';
    paintCapBar({
      titleEl: $('#month-cap-title'),
      statusEl: $('#month-cap-status'),
      fillEl: $('#month-cap-fill'),
      markerEl: $('#month-cap-marker'),
      overflowEl: $('#month-cap-overflow'),
      pctEl: $('#month-cap-percent'),
      label: capLabel,
      cap: state.monthlyCap,
      spent: capBase,
      compactCap: true
    });

    // Monthly Cash Flow / Available Panel (shows variable income composition clearly)
    let sourceNote = '';
    if (loggedIncome > 0 && baseIncome > 0) {
      sourceNote = `<span>Base <span class="sensitive">${fmtShort(baseIncome)}</span> + <strong class="sensitive">${fmtShort(loggedIncome)}</strong> logged (${incomeRows.length})</span><span>Adjust</span>`;
    } else if (loggedIncome > 0) {
      sourceNote = `<span>Variable · <strong class="sensitive">${moneyCompact(loggedIncome)}</strong> (${incomeRows.length} ${incomeRows.length === 1 ? 'payout' : 'payouts'})</span><span>Adjust</span>`;
    } else if (hasMonthIncomeOverride(y, m)) {
      sourceNote = `<span>Custom base for ${MONTH_SHORT[m - 1]} ${y}</span><span>Adjust</span>`;
    }

    renderCashFlowCard($('#month-cashflow-card'), {
      income: monthIncome,
      spent: spendTotal,
      invested: investTotal,
      periodLabel: 'Available',
      sourceNote
    });

    // Investment Pace Card
    const invTarget = state.monthlyInvestTarget;
    $('#month-invest-target-lbl').innerHTML = invTarget > 0 ? `Target · <span class="sensitive">${money(invTarget)}</span>` : 'Tap to set target';
    $('#month-invest-val').textContent = money(investTotal);
    const invPct = invTarget > 0 ? Math.round((investTotal / invTarget) * 100) : 0;
    $('#month-invest-pct').textContent = invTarget > 0 ? `${invPct}% of target` : 'No target set';
    $('#month-invest-fill').style.width = `${Math.min(100, invTarget > 0 ? (investTotal / invTarget) * 100 : 0)}%`;
    renderCategoryBars($('#month-invest-breakdown'), investRows, { investMode: true, emptyText: 'No investments logged this month yet.' });

    // Daily Spend Rhythm across Month (1..daysInMonth)
    const numDays = daysInMonth(y, m);
    const dayTotals = Array(numDays).fill(0);
    dailyRows.forEach(e => {
      const dd = parseDateParts(entryDateStr(e)).d;
      if (dd >= 1 && dd <= numDays) dayTotals[dd - 1] += safeNumber(e.amount);
    });
    const maxDay = Math.max(state.dailyCap || 0, ...dayTotals, 1);
    const chartEl = $('#month-daily-chart');
    chartEl.innerHTML = '';
    let loggedDays = 0, underDays = 0;
    const todayStr = today();

    dayTotals.forEach((v, idx) => {
      const dayNum = idx + 1;
      const dStr = `${y}-${pad(m)}-${pad(dayNum)}`;
      const isOver = state.dailyCap > 0 && v > state.dailyCap;
      if (v > 0) {
        loggedDays++;
        if (!isOver) underDays++;
      }
      const col = document.createElement('button');
      col.type = 'button';
      col.className = 'day-col' + (v === 0 ? ' zero' : '') + (isOver ? ' over' : '') + (dStr === todayStr ? ' today-col' : '');
      col.title = `${dayNum} ${MONTH_SHORT[m - 1]} — ${money(v)}`;
      const bar = document.createElement('span');
      bar.style.height = `${v ? Math.max(8, (v / maxDay) * 80) : 4}px`;
      col.appendChild(bar);
      col.addEventListener('click', () => {
        activeDate = dStr;
        activeScope = 'day';
        saveSession();
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      chartEl.appendChild(col);
    });

    const refLine = $('#month-cap-ref-line');
    if (state.dailyCap > 0) {
      const pxFromBottom = Math.round((state.dailyCap / maxDay) * 80);
      refLine.style.display = 'block';
      refLine.style.bottom = `${pxFromBottom + 1}px`;
    } else {
      refLine.style.display = 'none';
    }
    $('#month-days-under-lbl').textContent = loggedDays
      ? `${underDays}/${loggedDays} days under cap`
      : 'Tap a day to inspect';
    $('#month-day-labels').innerHTML = `<span>1</span><span>${Math.round(numDays / 3)}</span><span>${Math.round((numDays * 2) / 3)}</span><span>${numDays}</span>`;
  }

  // ==================== YEAR VIEW (YEAR IN REVIEW) ====================
  function computeYearStats(y) {
    const rows = entriesForYear(y);
    const spendRows = rows.filter(isSpend);
    const dailyRows = rows.filter(e => entryType(e) === 'daily');
    const nonDailyRows = rows.filter(e => entryType(e) === 'nondaily');
    const investRows = rows.filter(e => entryType(e) === 'invest');
    const incomeRows = rows.filter(e => entryType(e) === 'income');

    const spendTotal = sum(spendRows);
    const dailyTotal = sum(dailyRows);
    const nonDailyTotal = sum(nonDailyRows);
    const investTotal = sum(investRows);

    const incInfo = annualIncomeSummary(y);
    const annualIncome = incInfo.total;
    const retained = annualIncome > 0 ? annualIncome - spendTotal - investTotal : 0;
    const investRate = annualIncome > 0
      ? Math.round((investTotal / annualIncome) * 100)
      : (spendTotal + investTotal) > 0
        ? Math.round((investTotal / (spendTotal + investTotal)) * 100)
        : 0;

    const dailyByDate = new Map();
    dailyRows.forEach(e => {
      const d = entryDateStr(e);
      dailyByDate.set(d, (dailyByDate.get(d) || 0) + safeNumber(e.amount));
    });
    let loggedDays = dailyByDate.size, underCapDays = 0;
    dailyByDate.forEach(val => {
      if (!state.dailyCap || val <= state.dailyCap) underCapDays++;
    });

    const catMap = new Map();
    spendRows.forEach(e => {
      const t = entryType(e);
      const c = catLookup(e.category, t);
      const k = `${t}:${c.id}`;
      if (!catMap.has(k)) catMap.set(k, { id: c.id, short: c.short, name: c.name, total: 0 });
      catMap.get(k).total += safeNumber(e.amount);
    });
    const topCat = [...catMap.values()].sort((a, b) => b.total - a.total)[0] || null;

    const monthSpend = Array(12).fill(0);
    spendRows.forEach(e => {
      const mm = parseDateParts(entryDateStr(e)).m;
      monthSpend[mm - 1] += safeNumber(e.amount);
    });
    const activeMonths = monthSpend.map((v, i) => ({ m: i, v })).filter(x => x.v > 0);
    const leanest = activeMonths.length ? activeMonths.reduce((a, b) => a.v <= b.v ? a : b) : null;
    const peak = activeMonths.length ? activeMonths.reduce((a, b) => a.v >= b.v ? a : b) : null;

    return {
      y, rows, spendRows, dailyRows, nonDailyRows, investRows, incomeRows,
      spendTotal, dailyTotal, nonDailyTotal, investTotal,
      annualIncome, baseIncomeTotal: incInfo.baseTotal, loggedIncomeTotal: incInfo.loggedTotal,
      isIncomeYTD: incInfo.isYTD, retained, investRate,
      loggedDays, underCapDays, topCat, leanest, peak
    };
  }

  function renderYearView() {
    const { y } = parseDateParts(activeDate);
    const st = computeYearStats(y);

    $('#year-hero-caption').textContent = String(y);
    $('#year-total').textContent = fmtNum(st.spendTotal);
    $('#year-invest-pill').innerHTML = st.investTotal ? `Invested · <span class="sensitive">${fmtShort(st.investTotal)}</span>` : '0 invested';

    const yearSub = $('#year-hero-sub');
    if (st.annualIncome > 0) {
      yearSub.innerHTML = st.retained >= 0
        ? `<span>Available${st.isIncomeYTD ? ' YTD' : ''}: <strong class="sensitive">${money(st.retained)}</strong></span><span>of <span class="sensitive">${moneyCompact(st.annualIncome)}</span></span>`
        : `<span class="neg">Over income by <strong class="sensitive">${money(Math.abs(st.retained))}</strong></span><span>of <span class="sensitive">${moneyCompact(st.annualIncome)}</span></span>`;
      yearSub.style.display = 'flex';
    } else {
      yearSub.style.display = 'none';
    }

    // Filter matching for Jan-Dec Trend (supports Daily, Non-Daily, Invest, and Income categories)
    const isInvestFilter = yearFilter === 'invest_only' || yearFilter.startsWith('cat:invest:');
    const isIncomeFilter = yearFilter === 'income_only' || yearFilter.startsWith('cat:income:');
    const filtered = st.rows.filter(e => {
      const t = entryType(e);
      if (yearFilter === 'all_spend') return isSpend(e);
      if (yearFilter === 'daily_only') return t === 'daily';
      if (yearFilter === 'nondaily_only') return t === 'nondaily';
      if (yearFilter === 'invest_only') return t === 'invest';
      if (yearFilter === 'income_only') return t === 'income';
      if (yearFilter.startsWith('cat:')) {
        const [, fType, cid] = yearFilter.split(':');
        return t === fType && normalizeCategoryForType(e.category, t) === cid;
      }
      return true;
    });

    const monthlyVals = Array(12).fill(0);
    filtered.forEach(e => {
      const mm = parseDateParts(entryDateStr(e)).m;
      monthlyVals[mm - 1] += safeNumber(e.amount);
    });
    const maxM = Math.max(1, ...monthlyVals);
    const nowP = parseDateParts(today());
    const chartEl = $('#year-chart');
    chartEl.innerHTML = '';

    monthlyVals.forEach((v, idx) => {
      const col = document.createElement('button');
      col.type = 'button';
      const isCurrent = (y === nowP.y && idx + 1 === nowP.m);
      col.className = 'month-col'
        + (v === 0 ? ' zero' : '')
        + (isInvestFilter ? ' invest-mode' : '')
        + (isIncomeFilter ? ' income-mode' : '')
        + (isCurrent ? ' current-m' : '');
      col.title = `${MONTH_SHORT[idx]} ${y} — ${money(v)}`;
      const hPx = v ? Math.max(10, Math.round((v / maxM) * 76)) : 5;
      col.innerHTML = `<div class="month-bar-track"><div class="month-bar" style="height:${hPx}px"></div></div><span class="month-lbl">${MONTH_LETTER[idx]}</span>`;
      col.addEventListener('click', () => {
        activeDate = `${y}-${pad(idx + 1)}-01`;
        activeScope = 'month';
        saveSession();
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      chartEl.appendChild(col);
    });

    const filterOpt = $('#year-trend-filter').selectedOptions[0]?.textContent || 'All spend';
    $('#year-filter-summary').innerHTML = `${escapeHTML(filterOpt)} · <strong class="sensitive">${money(sum(filtered))}</strong>`;

    // Annual Investment Pace (Layer 3)
    const annualTarget = state.monthlyInvestTarget * 12;
    const annPct = annualTarget > 0 ? Math.round((st.investTotal / annualTarget) * 100) : 0;
    $('#year-pace-title').innerHTML = annualTarget > 0
      ? `Annual invest goal · <span class="sensitive">${fmtShort(annualTarget)}</span> ${ICONS.edit}`
      : `Annual invest goal · Off ${ICONS.edit}`;
    $('#year-pace-status').textContent = annualTarget > 0 ? `${annPct}%` : 'Set goal';
    $('#year-pace-fill').style.width = `${Math.min(100, annualTarget > 0 ? (st.investTotal / annualTarget) * 100 : 0)}%`;
    $('#year-pace-sub').innerHTML = `<span class="sensitive">${money(st.investTotal)}</span> invested in ${y}`;

    // Annual Cash Flow Panel
    let yearSourceNote = '';
    if (st.loggedIncomeTotal > 0 && st.baseIncomeTotal > 0) {
      yearSourceNote = `<span>Base <span class="sensitive">${fmtShort(st.baseIncomeTotal)}</span> + <strong class="sensitive">${fmtShort(st.loggedIncomeTotal)}</strong> logged</span><span>Adjust</span>`;
    } else if (st.loggedIncomeTotal > 0) {
      yearSourceNote = `<span>Variable · <strong class="sensitive">${moneyCompact(st.loggedIncomeTotal)}</strong> (${st.incomeRows.length} entries)</span><span>Adjust</span>`;
    }
    renderCashFlowCard($('#year-cashflow-card'), {
      income: st.annualIncome,
      spent: st.spendTotal,
      invested: st.investTotal,
      periodLabel: st.isIncomeYTD ? 'Available (YTD)' : 'Available',
      sourceNote: yearSourceNote
    });

    // Yearly Smoothed Investment Growth Line Chart
    renderYearInvestChart(y, st.investRows);

    // Year in Review Highlights Grid
    const investSub = st.annualIncome > 0
      ? `<span class="sensitive">${fmtShort(st.investTotal)}</span> of <span class="sensitive">${fmtShort(st.annualIncome)}</span> income`
      : `<span class="sensitive">${fmtShort(st.investTotal)}</span> of <span class="sensitive">${fmtShort(st.spendTotal + st.investTotal)}</span> outflow`;

    const hl = $('#year-highlights');
    hl.innerHTML = `
      <div class="hl-tile">
        <div class="hl-kicker">Invest rate</div>
        <div class="hl-val">${st.investRate}%</div>
        <div class="hl-sub">${investSub}</div>
      </div>
      <div class="hl-tile">
        <div class="hl-kicker">Days under cap</div>
        <div class="hl-val">${st.loggedDays ? `${st.underCapDays} / ${st.loggedDays}` : '—'}</div>
        <div class="hl-sub">${st.loggedDays ? `${Math.round((st.underCapDays / st.loggedDays) * 100)}% disciplined` : 'Log daily to track'}</div>
      </div>
      <div class="hl-tile">
        <div class="hl-kicker">Top category</div>
        <div class="hl-val">${st.topCat ? escapeHTML(st.topCat.short) : '—'}</div>
        <div class="hl-sub sensitive">${st.topCat ? money(st.topCat.total) : 'No spending yet'}</div>
      </div>
      <div class="hl-tile">
        <div class="hl-kicker">Leanest month</div>
        <div class="hl-val">${st.leanest ? MONTH_SHORT[st.leanest.m] : '—'}</div>
        <div class="hl-sub sensitive">${st.leanest ? money(st.leanest.v) : 'Needs 1+ month'}</div>
      </div>
    `;

    const annualCombined = [...st.spendRows, ...st.investRows];
    renderCategoryBars($('#year-cat-breakdown'), annualCombined, { emptyText: `No entries logged in ${y} yet.` });
    $('#year-breakdown-meta').textContent = `${st.rows.length} entries`;
  }

  // Monotone cubic Hermite spline (Fritsch-Carlson) for smooth curves without overshoot below 0
  function smoothMonotonePath(pts) {
    const n = pts.length;
    if (!n) return '';
    if (n === 1) return `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    if (n === 2) return `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)} L ${pts[1].x.toFixed(1)} ${pts[1].y.toFixed(1)}`;

    const dx = [];
    const d = [];
    for (let i = 0; i < n - 1; i++) {
      const h = pts[i + 1].x - pts[i].x || 1;
      dx.push(h);
      d.push((pts[i + 1].y - pts[i].y) / h);
    }

    const m = Array(n).fill(0);
    m[0] = d[0];
    m[n - 1] = d[n - 2];
    for (let i = 1; i < n - 1; i++) {
      if (d[i - 1] * d[i] <= 0) m[i] = 0;
      else m[i] = (d[i - 1] + d[i]) / 2;
    }

    for (let i = 0; i < n - 1; i++) {
      if (Math.abs(d[i]) < 1e-9) {
        m[i] = 0;
        m[i + 1] = 0;
      } else {
        const a = m[i] / d[i];
        const b = m[i + 1] / d[i];
        const s = a * a + b * b;
        if (s > 9) {
          const tau = 3 / Math.sqrt(s);
          m[i] = tau * a * d[i];
          m[i + 1] = tau * b * d[i];
        }
      }
    }

    let path = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 0; i < n - 1; i++) {
      const h = dx[i];
      const cp1x = pts[i].x + h / 3;
      const cp1y = pts[i].y + (m[i] * h) / 3;
      const cp2x = pts[i + 1].x - h / 3;
      const cp2y = pts[i + 1].y - (m[i + 1] * h) / 3;
      path += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${pts[i + 1].x.toFixed(1)} ${pts[i + 1].y.toFixed(1)}`;
    }
    return path;
  }

  function renderYearInvestChart(y, investRows) {
    const svgWrap = $('#year-invest-svg-wrap');
    const axisEl = $('#year-invest-month-axis');
    const readoutVal = $('#year-invest-readout-val');
    const readoutSub = $('#year-invest-readout-sub');
    if (!svgWrap || !axisEl) return;

    $$('[data-inv-chart]').forEach(b => {
      const active = b.dataset.invChart === yearInvestMode;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });

    const monthly = Array(12).fill(0);
    investRows.forEach(e => {
      const mm = parseDateParts(entryDateStr(e)).m;
      if (mm >= 1 && mm <= 12) monthly[mm - 1] += safeNumber(e.amount);
    });
    const cumulative = [];
    let running = 0;
    for (let i = 0; i < 12; i++) {
      running += monthly[i];
      cumulative.push(running);
    }

    const totalInvested = running;
    if (totalInvested <= 0) {
      readoutVal.textContent = money(0);
      readoutSub.textContent = `${y} · No investments yet`;
      svgWrap.innerHTML = `<div class="empty" style="padding:18px 8px">Log investments to see your smoothed ${y} wealth curve here.</div>`;
      axisEl.innerHTML = '';
      return;
    }

    const nowP = parseDateParts(today());
    let lastInvestIdx = -1;
    for (let i = 11; i >= 0; i--) {
      if (monthly[i] > 0) { lastInvestIdx = i; break; }
    }
    const endIdx = y === nowP.y
      ? Math.max(nowP.m - 1, lastInvestIdx)
      : y > nowP.y
        ? Math.max(0, lastInvestIdx)
        : 11;

    const isCum = yearInvestMode === 'cumulative';
    const series = isCum ? cumulative : monthly;
    const activeIdx = (yearInvestSelectedMonth !== null && yearInvestSelectedMonth <= endIdx)
      ? yearInvestSelectedMonth
      : endIdx;

    // Update top readout for selected/active month
    if (isCum) {
      readoutVal.textContent = money(cumulative[activeIdx]);
      const deltaTxt = monthly[activeIdx] > 0 ? `+${fmtShort(monthly[activeIdx])} in ${MONTH_SHORT[activeIdx]}` : `No deposit in ${MONTH_SHORT[activeIdx]}`;
      readoutSub.textContent = `${MONTH_SHORT[activeIdx]} ${y} · ${deltaTxt}`;
    } else {
      readoutVal.textContent = money(monthly[activeIdx]);
      readoutSub.textContent = `${MONTH_SHORT[activeIdx]} ${y} · ${fmtShort(cumulative[activeIdx])} YTD`;
    }

    // SVG geometry (viewBox 360 x 142)
    const W = 360, H = 142;
    const padL = 8, padR = 40, padT = 14, padB = 14;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const baseY = padT + plotH;

    const drawnVals = series.slice(0, endIdx + 1);
    const targetRef = isCum ? (state.monthlyInvestTarget * (endIdx + 1)) : state.monthlyInvestTarget;
    const rawMax = Math.max(...drawnVals, 1);
    const maxVal = (targetRef > 0 && targetRef <= rawMax * 1.45) ? Math.max(rawMax, targetRef) : rawMax;

    const xFor = i => padL + (i / 11) * plotW;
    const yFor = v => baseY - (Math.max(0, v) / maxVal) * plotH;

    const pts = [];
    for (let i = 0; i <= endIdx; i++) {
      pts.push({ x: xFor(i), y: yFor(series[i]), idx: i, val: series[i] });
    }

    const lineD = smoothMonotonePath(pts);
    const areaD = pts.length > 1
      ? `${lineD} L ${pts[pts.length - 1].x.toFixed(1)} ${baseY.toFixed(1)} L ${pts[0].x.toFixed(1)} ${baseY.toFixed(1)} Z`
      : '';

    const midVal = Math.round(maxVal / 2);
    let targetHTML = '';
    if (targetRef > 0 && targetRef <= maxVal) {
      if (isCum) {
        const ty0 = yFor(state.monthlyInvestTarget);
        const tyEnd = yFor(state.monthlyInvestTarget * (endIdx + 1));
        targetHTML = `<line class="invest-target-line" x1="${xFor(0).toFixed(1)}" y1="${ty0.toFixed(1)}" x2="${xFor(endIdx).toFixed(1)}" y2="${tyEnd.toFixed(1)}" />`;
      } else {
        const ty = yFor(state.monthlyInvestTarget);
        targetHTML = `<line class="invest-target-line" x1="${padL}" y1="${ty.toFixed(1)}" x2="${(W - padR).toFixed(1)}" y2="${ty.toFixed(1)}" />`;
      }
    }

    const dotsHTML = pts.map(p => {
      const isAct = p.idx === activeIdx;
      const showDot = isAct || monthly[p.idx] > 0 || p.idx === endIdx;
      const r = isAct ? 4.4 : 2.8;
      return `
        ${showDot ? `<circle class="invest-dot${isAct ? ' active' : ''}" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${r}" />` : ''}
        <rect class="invest-hit" data-inv-month="${p.idx}" x="${(p.x - plotW / 22).toFixed(1)}" y="${padT - 6}" width="${(plotW / 11).toFixed(1)}" height="${plotH + 14}"><title>${MONTH_SHORT[p.idx]} ${y}: ${money(p.val)}</title></rect>
      `;
    }).join('');

    const gradId = `invAreaGrad-${y}`;
    svgWrap.innerHTML = `
      <svg class="invest-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Smoothed ${isCum ? 'cumulative' : 'monthly'} investment chart for ${y}">
        <defs>
          <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--invest)" stop-opacity="0.24" />
            <stop offset="100%" stop-color="var(--invest)" stop-opacity="0.01" />
          </linearGradient>
        </defs>
        <line class="invest-grid-line" x1="${padL}" y1="${padT}" x2="${W - padR}" y2="${padT}" />
        <line class="invest-grid-line" x1="${padL}" y1="${(padT + plotH / 2).toFixed(1)}" x2="${W - padR}" y2="${(padT + plotH / 2).toFixed(1)}" />
        <line class="invest-grid-line" x1="${padL}" y1="${baseY}" x2="${W - padR}" y2="${baseY}" />
        <text class="invest-grid-lbl sensitive" x="${W - padR + 5}" y="${padT + 3}">${fmtShort(maxVal)}</text>
        <text class="invest-grid-lbl sensitive" x="${W - padR + 5}" y="${(padT + plotH / 2 + 3).toFixed(1)}">${fmtShort(midVal)}</text>
        <text class="invest-grid-lbl" x="${W - padR + 5}" y="${baseY + 3}">0</text>
        ${targetHTML}
        ${areaD ? `<path d="${areaD}" fill="url(#${gradId})" />` : ''}
        <path class="invest-line-path" d="${lineD}" />
        ${dotsHTML}
      </svg>
    `;

    // Wire SVG month hit zones
    $$('[data-inv-month]', svgWrap).forEach(el => {
      el.addEventListener('click', () => {
        yearInvestSelectedMonth = Number(el.dataset.invMonth);
        renderYearInvestChart(y, investRows);
      });
    });

    // Month letter buttons aligned with the 12 columns (slightly right-padded to match plot area)
    axisEl.style.paddingRight = `${Math.round((padR / W) * 100)}%`;
    axisEl.innerHTML = MONTH_LETTER.map((ltr, i) => {
      const disabled = i > endIdx;
      const isAct = i === activeIdx;
      return `<button type="button" class="invest-month-btn${isAct ? ' active' : ''}" data-inv-axis="${i}" ${disabled ? 'disabled style="opacity:.35;cursor:default"' : ''}>${ltr}</button>`;
    }).join('');
    $$('[data-inv-axis]', axisEl).forEach(btn => {
      btn.addEventListener('click', () => {
        yearInvestSelectedMonth = Number(btn.dataset.invAxis);
        renderYearInvestChart(y, investRows);
      });
    });
  }

  function openRecapModal() {
    const { y } = parseDateParts(activeDate);
    const st = computeYearStats(y);
    $('#recap-year-badge').textContent = String(y);
    $('#recap-invested').textContent = money(st.investTotal);

    const incomeTile = st.annualIncome > 0
      ? `<div class="recap-stat"><div class="recap-stat-k">Available${st.isIncomeYTD ? ' (YTD)' : ''}</div><div class="recap-stat-v sensitive">${money(st.retained)}</div></div>`
      : `<div class="recap-stat"><div class="recap-stat-k">Peak month</div><div class="recap-stat-v">${st.peak ? `${MONTH_SHORT[st.peak.m]} · <span class="sensitive">${fmtShort(st.peak.v)}</span>` : '—'}</div></div>`;

    $('#recap-grid').innerHTML = `
      <div class="recap-stat"><div class="recap-stat-k">Total spent</div><div class="recap-stat-v sensitive">${money(st.spendTotal)}</div></div>
      <div class="recap-stat"><div class="recap-stat-k">Invest rate</div><div class="recap-stat-v">${st.investRate}%${st.annualIncome > 0 ? ' of inc' : ''}</div></div>
      <div class="recap-stat"><div class="recap-stat-k">Days under cap</div><div class="recap-stat-v">${st.loggedDays ? `${st.underCapDays} / ${st.loggedDays}` : '—'}</div></div>
      <div class="recap-stat"><div class="recap-stat-k">Top category</div><div class="recap-stat-v">${st.topCat ? escapeHTML(st.topCat.short) : '—'}</div></div>
      <div class="recap-stat"><div class="recap-stat-k">Leanest month</div><div class="recap-stat-v">${st.leanest ? `${MONTH_SHORT[st.leanest.m]} · <span class="sensitive">${fmtShort(st.leanest.v)}</span>` : '—'}</div></div>
      ${incomeTile}
    `;
    $('#recap-foot-note').textContent = `${st.rows.length} entries · Daily ${fmtShort(st.dailyTotal)} · Bills ${fmtShort(st.nonDailyTotal)}`;
    openOverlay('#recap-overlay');
  }

  // ==================== HOME ORCHESTRATOR ====================
  function renderHome() {
    $('#view-day').style.display = activeScope === 'day' ? 'block' : 'none';
    $('#view-month').style.display = activeScope === 'month' ? 'block' : 'none';
    $('#view-year').style.display = activeScope === 'year' ? 'block' : 'none';

    if (activeScope === 'day') renderDayView();
    else if (activeScope === 'month') renderMonthView();
    else renderYearView();
  }

  // ==================== TALLY SCREEN ====================
  function renderTally() {
    const rows = entriesForDay(activeDate);
    const tallyRows = rows.filter(e => e.tallyItemId);
    $('#tally-date-caption').textContent = activeDate === today() ? 'today' : fmtDateShort(activeDate);
    $('#tally-total').textContent = fmtNum(sum(tallyRows));
    $('#tally-units-pill').textContent = `${tallyRows.length} ${tallyRows.length === 1 ? 'item' : 'items'}`;

    const grid = $('#tally-grid');
    grid.innerHTML = '';
    state.tallyItems.forEach(item => {
      const itemRows = tallyRows.filter(e => e.tallyItemId === item.id);
      const card = document.createElement('article');
      card.className = 'tally-card';
      card.innerHTML = `<div class="tally-card-top"><span class="tally-emoji">${escapeHTML(item.emoji || '🥤')}</span><span class="tally-today">${itemRows.length} logged</span></div><div class="tally-name" title="${escapeHTML(item.name)}">${escapeHTML(item.name)}</div><div class="tally-price sensitive">${money(item.price)}</div><div class="tally-bottom"><div class="tally-count">${itemRows.length}</div><button type="button" class="tally-plus" aria-label="Add one ${escapeHTML(item.name)}">${ICONS.plus}</button></div><div class="tally-links"><button type="button" class="edit-tally">Edit</button><button type="button" class="remove-tally danger">Remove</button></div>`;
      card.querySelector('.tally-plus').addEventListener('click', () => addEntry({
        amount: item.price, type: 'daily', categoryId: item.category, note: item.name, tallyItemId: item.id, dateStr: activeDate
      }));
      card.querySelector('.edit-tally').addEventListener('click', () => openTallyEditor(item.id));
      card.querySelector('.remove-tally').addEventListener('click', () => confirmRemoveTally(item.id));
      grid.appendChild(card);
    });
    const add = document.createElement('button');
    add.type = 'button';
    add.className = 'add-tally-card';
    add.innerHTML = `${ICONS.plus}<span>New button</span>`;
    add.addEventListener('click', () => openTallyEditor(null));
    grid.appendChild(add);
  }

  // ==================== RECORDS SCREEN ====================
  function renderHistory() {
    const typeF = $('#history-type-filter').value || 'all';
    const catF = $('#history-cat-filter').value || 'all';
    const q = historySearch.trim().toLowerCase();
    const baseRows = entriesForCurrentScope();

    const rows = baseRows.filter(e => {
      const t = entryType(e);
      if (typeF !== 'all' && t !== typeF) return false;
      if (catF !== 'all' && normalizeCategoryForType(e.category, t) !== catF) return false;
      if (q) {
        const c = catLookup(e.category, t);
        const hay = `${e.note || ''} ${c.name} ${c.short} ${e.amount} ${TYPE_META[t].label}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const { y } = parseDateParts(activeDate);
    const periodTitle = activeScope === 'day'
      ? fmtDateLong(activeDate)
      : activeScope === 'month'
        ? fmtMonthYear(activeDate)
        : `Year ${y}`;
    $('#history-period-title').textContent = periodTitle;

    // Separate Spent, Invested, and Income in header summary so inflows & outflows are never mixed
    const spentTotal = sum(rows.filter(isSpend));
    const investTotal = sum(rows.filter(e => entryType(e) === 'invest'));
    const incomeTotal = sum(rows.filter(e => entryType(e) === 'income'));
    const countEl = $('#history-count');
    const summaryParts = [];
    if (spentTotal > 0) summaryParts.push(`<span class="sensitive">Spent ${fmtShort(spentTotal)}</span>`);
    if (investTotal > 0) summaryParts.push(`<span class="sensitive" style="color:var(--invest)">Inv ${fmtShort(investTotal)}</span>`);
    if (incomeTotal > 0) summaryParts.push(`<span class="sensitive" style="color:var(--income)">+${fmtShort(incomeTotal)}</span>`);
    if (summaryParts.length > 1) {
      countEl.innerHTML = `${rows.length} · ${summaryParts.join(' · ')}`;
    } else if (incomeTotal > 0) {
      countEl.innerHTML = `${rows.length} · <span class="sensitive" style="color:var(--income)">+${money(incomeTotal)}</span>`;
    } else if (investTotal > 0) {
      countEl.innerHTML = `${rows.length} · <span class="sensitive" style="color:var(--invest)">+${money(investTotal)}</span>`;
    } else {
      countEl.innerHTML = `${rows.length} · <span class="sensitive">${money(spentTotal)}</span>`;
    }

    const list = $('#history-list');
    list.innerHTML = '';
    if (!rows.length) {
      list.innerHTML = `<div class="empty">${q ? 'No entries match your search.' : 'No entries for this period &amp; filter.'}</div>`;
      return;
    }

    const visible = rows.slice(0, recordsLimit);
    if (activeScope === 'day') {
      visible.forEach(e => list.appendChild(makeEntryRow(e, true, false)));
    } else {
      let lastDay = '';
      visible.forEach(e => {
        const dStr = entryDateStr(e);
        if (dStr !== lastDay) {
          lastDay = dStr;
          const h = document.createElement('div');
          h.className = 'record-group-head';
          h.textContent = fmtDateLong(dStr);
          list.appendChild(h);
        }
        list.appendChild(makeEntryRow(e, true, false));
      });
    }

    if (rows.length > visible.length) {
      const moreBtn = document.createElement('button');
      moreBtn.type = 'button';
      moreBtn.className = 'load-more-btn';
      moreBtn.textContent = `Show more (${rows.length - visible.length} remaining)`;
      moreBtn.addEventListener('click', () => {
        recordsLimit += RECORDS_PAGE_SIZE;
        renderHistory();
      });
      list.appendChild(moreBtn);
    }
  }

  function populateHistoryCategoryOptions() {
    const typeF = $('#history-type-filter').value || 'all';
    const prev = $('#history-cat-filter').value || 'all';
    const seen = new Map();
    const pool = typeF === 'all' ? ALL_CATS : (CAT_GROUPS[typeF] || CAT_GROUPS.daily);
    pool.forEach(c => { if (!seen.has(c.id)) seen.set(c.id, c.name); });
    $('#history-cat-filter').innerHTML = '<option value="all">All categories</option>' +
      [...seen.entries()].map(([id, name]) => `<option value="${id}">${escapeHTML(name)}</option>`).join('');
    if (seen.has(prev)) $('#history-cat-filter').value = prev;
  }

  // Performance: only render the active screen
  function render() {
    renderTopBar();
    if (activeScreen === 'home') renderHome();
    else if (activeScreen === 'tally') renderTally();
    else renderHistory();
  }

  // ==================== GOOGLE DRIVE STATUS UI ====================
  function renderDriveStatus(st) {
    const statusEl = $('#drive-status-text');
    const backupBtn = $('#drive-backup-btn');
    const restoreBtn = $('#drive-restore-btn');
    const setupBtn = $('#drive-setup-btn');
    const dot = $('#storage-dot');
    if (!statusEl) return;

    dot.classList.toggle('syncing', st.syncing);
    statusEl.className = 'drive-status';

    if (!st.configured) {
      statusEl.textContent = 'Not set up · save & restore directly to your Google Drive';
      backupBtn.textContent = 'Set up Drive';
      backupBtn.disabled = false;
      restoreBtn.style.display = 'none';
      setupBtn.style.display = 'none';
      return;
    }

    restoreBtn.style.display = 'inline-flex';
    setupBtn.style.display = 'inline-flex';
    backupBtn.disabled = st.syncing;
    restoreBtn.disabled = st.syncing;

    if (st.syncing) {
      statusEl.textContent = 'Syncing with Google Drive…';
      backupBtn.textContent = 'Syncing…';
    } else if (st.lastError) {
      statusEl.classList.add('err');
      statusEl.textContent = st.lastError;
      backupBtn.textContent = 'Retry backup';
    } else if (st.dirty) {
      statusEl.classList.add('pending');
      const last = st.lastBackupAt ? `Last: ${fmtRelativeTime(st.lastBackupAt)}` : 'Never backed up';
      statusEl.textContent = `Changes pending · ${last}`;
      backupBtn.textContent = st.connected ? 'Sync now' : 'Backup to Drive';
    } else if (st.lastBackupAt) {
      statusEl.classList.add('ok');
      const autoLbl = st.connected && st.autoBackup ? ' · Auto-sync on' : '';
      statusEl.textContent = `Backed up ${fmtRelativeTime(st.lastBackupAt)}${autoLbl}`;
      backupBtn.textContent = 'Backup now';
    } else {
      statusEl.textContent = 'Ready · tap Backup to save pesa-backup.json';
      backupBtn.textContent = 'Backup to Drive';
    }
  }

  // ==================== SHEETS & MODALS ====================
  function openOverlay(id) {
    dismissToast();
    $(id).classList.add('show');
    document.body.style.overflow = 'hidden';
  }
  function closeOverlay(id) {
    $(id).classList.remove('show');
    if (!$('.overlay.show')) document.body.style.overflow = '';
  }

  function syncChipActive(selector, attr, currentVal) {
    const num = Number(currentVal);
    $$(selector).forEach(b => {
      b.classList.toggle('active', Number(b.dataset[attr]) === num);
    });
  }

  function renderCategoryChips(containerId, type, selected, onSelect) {
    const el = $(containerId);
    el.innerHTML = '';
    const group = CAT_GROUPS[type] || CAT_GROUPS.daily;
    group.forEach(c => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'cat-chip' + (selected === c.id ? ' selected' : '');
      b.innerHTML = `${catIcon(c.id)}<span>${escapeHTML(c.short)}</span>`;
      b.addEventListener('click', () => onSelect(c.id));
      el.appendChild(b);
    });
  }

  function renderAddPresets() {
    const key = presetsKeyFor(addType);
    const list = state[key];
    const grid = $('#preset-grid');
    grid.innerHTML = '';
    if (!list.length) {
      grid.innerHTML = '<div class="empty" style="grid-column:1/-1;padding:8px">No quick buttons. Tap Edit buttons to add.</div>';
    } else {
      list.forEach((amt, idx) => {
        const wrap = document.createElement('div');
        wrap.className = 'preset-wrap';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'preset-btn';
        btn.innerHTML = `${fmtShort(amt)}<small>TSh</small>`;
        btn.addEventListener('click', () => {
          if (editingPresets) return;
          addEntry({
            amount: amt,
            type: addType,
            categoryId: addCategory,
            note: $('#expense-note').value,
            dateStr: $('#expense-date').value || activeDate
          });
          closeOverlay('#add-overlay');
        });
        wrap.appendChild(btn);
        if (editingPresets) {
          const del = document.createElement('button');
          del.type = 'button';
          del.className = 'preset-del';
          del.setAttribute('aria-label', `Remove ${fmtNum(amt)}`);
          del.textContent = '×';
          del.addEventListener('click', e => {
            e.stopPropagation();
            state[key].splice(idx, 1);
            saveState();
            renderAddPresets();
          });
          wrap.appendChild(del);
        }
        grid.appendChild(wrap);
      });
    }
    $('#toggle-edit-presets').textContent = editingPresets ? 'Done' : 'Edit buttons';
    $('#preset-editor').classList.toggle('show', editingPresets);
  }

  function renderAddCategories() {
    renderCategoryChips('#expense-categories', addType, addCategory, id => {
      addCategory = id;
      renderAddCategories();
    });
  }

  function setAddType(t) {
    addType = VALID_TYPES.includes(t) ? t : 'daily';
    const group = CAT_GROUPS[addType];
    if (!group.some(c => c.id === addCategory)) addCategory = group[0].id;
    $$('#add-type-switch .type-tab').forEach(b => b.classList.toggle('active', b.dataset.type === addType));
    $('#add-type-hint').textContent = TYPE_META[addType].hint;
    $('#save-entry-btn').textContent = addType === 'invest'
      ? 'Save investment'
      : addType === 'nondaily'
        ? 'Save non-daily'
        : addType === 'income'
          ? 'Save income'
          : 'Save expense';
    renderAddCategories();
    renderAddPresets();
  }

  function openAddSheet(initialType = null) {
    editingPresets = false;
    $('#expense-amount').value = '';
    $('#expense-note').value = '';
    $('#expense-date').value = activeDate || today();
    setAddType(initialType || addType);
    openOverlay('#add-overlay');
  }

  function renderRemoveSheet() {
    const scope = effectiveScope();
    const rows = entriesForCurrentScope();
    const { y } = parseDateParts(activeDate);
    const label = scope === 'day' ? fmtDateShort(activeDate) : scope === 'month' ? fmtMonthYear(activeDate) : String(y);
    $('#remove-period-label').textContent = `Entries · ${label}`;
    $('#remove-period-total').textContent = `${rows.length} ${rows.length === 1 ? 'entry' : 'entries'}`;

    const undoSlot = $('#remove-undo-slot');
    undoSlot.innerHTML = '';
    if (rows.length) {
      const latest = rows[0];
      const t = entryType(latest);
      const c = catLookup(latest.category, t);
      const banner = document.createElement('div');
      banner.className = 'undo-banner';
      banner.innerHTML = `<div class="undo-banner-meta"><div class="undo-banner-kicker">Latest entry</div><div class="undo-banner-val">${escapeHTML(latest.note || c.name)} · <span class="sensitive">${money(latest.amount)}</span></div></div><button type="button" class="remove-pill">Undo last</button>`;
      banner.querySelector('button').addEventListener('click', () => {
        removeEntryById(latest.id);
        renderRemoveSheet();
      });
      undoSlot.appendChild(banner);
    }

    const list = $('#remove-list');
    list.innerHTML = '';
    if (!rows.length) {
      list.innerHTML = '<div class="empty">Nothing to remove in this view.</div>';
      return;
    }
    const maxShow = 25;
    rows.slice(0, maxShow).forEach(e => {
      const t = entryType(e);
      const c = catLookup(e.category, t);
      const row = document.createElement('div');
      row.className = 'entry';
      const iconCls = t === 'nondaily'
        ? 'entry-icon type-nondaily'
        : t === 'invest'
          ? 'entry-icon type-invest'
          : t === 'income'
            ? 'entry-icon type-income'
            : 'entry-icon';
      row.innerHTML = `<div class="${iconCls}">${catIcon(c.id)}</div><div class="entry-main"><div class="entry-title">${escapeHTML(e.note || c.name)}</div><div class="entry-meta">${fmtDateShort(entryDateStr(e))} · ${fmtTime(e.at)} · <span class="sensitive">${money(e.amount)}</span></div></div><button type="button" class="remove-pill">Remove</button>`;
      row.querySelector('.remove-pill').addEventListener('click', () => {
        removeEntryById(e.id);
        renderRemoveSheet();
      });
      list.appendChild(row);
    });
    if (rows.length > maxShow) {
      const note = document.createElement('div');
      note.className = 'empty';
      note.style.padding = '10px 4px 2px';
      note.textContent = `Showing latest ${maxShow} of ${rows.length} entries. Open Records to manage older items.`;
      list.appendChild(note);
    }
  }

  function openDayCapSheet() {
    $('#day-cap-input').value = state.dailyCap || 0;
    syncChipActive('[data-day-cap]', 'dayCap', state.dailyCap || 0);

    const box = $('#safe-pace-box');
    const applyBtn = $('#apply-safe-pace');
    const { y, m, d } = parseDateParts(activeDate);
    const nowP = parseDateParts(today());
    const isPastMonth = y < nowP.y || (y === nowP.y && m < nowP.m);

    if (state.monthlyCap > 0 && !isPastMonth) {
      const totalDays = daysInMonth(y, m);
      const mRows = entriesForMonth(y, m);
      // Include prior days' spend AND today's non-daily bills (if counted in monthly cap); exclude invest & income
      const spentSoFar = sum(mRows.filter(e => {
        const t = entryType(e);
        if (t === 'invest' || t === 'income') return false;
        if (t === 'nondaily') {
          return state.monthlyCapIncludesNonDaily && entryDateStr(e) <= activeDate;
        }
        return entryDateStr(e) < activeDate;
      }));
      const daysLeft = Math.max(1, totalDays - d + 1);
      const remPool = Math.max(0, state.monthlyCap - spentSoFar);

      if (remPool <= 0) {
        computedSafePace = 0;
        box.classList.add('over-budget');
        $('#safe-pace-val').textContent = 'Monthly cap reached';
        $('#safe-pace-desc').textContent = `TSh 0 remaining for ${daysLeft} ${daysLeft === 1 ? 'day' : 'days'} in ${MONTH_SHORT[m - 1]}`;
        applyBtn.style.display = 'none';
      } else {
        const rawPace = Math.floor(remPool / daysLeft);
        computedSafePace = rawPace >= 100 ? Math.floor(rawPace / 100) * 100 : rawPace;
        box.classList.remove('over-budget');
        $('#safe-pace-val').textContent = `${money(computedSafePace)} / day`;
        $('#safe-pace-desc').textContent = `${money(remPool)} left ÷ ${daysLeft} ${daysLeft === 1 ? 'day' : 'days'} in ${MONTH_SHORT[m - 1]}`;
        applyBtn.style.display = 'inline-flex';
      }
      box.style.display = 'flex';
    } else {
      box.style.display = 'none';
    }
    openOverlay('#day-cap-overlay');
    setTimeout(() => $('#day-cap-input').focus(), 80);
  }

  function openMonthCapSheet() {
    $('#month-cap-input').value = state.monthlyCap || 0;
    $('#month-cap-incl-nondaily').checked = state.monthlyCapIncludesNonDaily;
    syncChipActive('[data-month-cap]', 'monthCap', state.monthlyCap || 0);
    openOverlay('#month-cap-overlay');
    setTimeout(() => $('#month-cap-input').focus(), 80);
  }

  function openInvestTargetSheet() {
    $('#invest-target-input').value = state.monthlyInvestTarget || 0;
    syncChipActive('[data-inv-target]', 'invTarget', state.monthlyInvestTarget || 0);
    openOverlay('#invest-target-overlay');
    setTimeout(() => $('#invest-target-input').focus(), 80);
  }

  function updateIncomePreview() {
    const { y, m } = parseDateParts(activeDate);
    const mName = `${MONTH_SHORT[m - 1]} ${y}`;
    const loggedRows = monthLoggedIncomeRows(y, m);
    const logged = sum(loggedRows);
    const baseInput = Math.max(0, safeSignedInt($('#income-base-input').value));
    const overrideStr = $('#income-override-input').value.trim();
    const hasOv = overrideStr !== '';
    const effectiveBase = hasOv ? Math.max(0, safeSignedInt(overrideStr)) : baseInput;
    const total = effectiveBase + logged;

    $('#income-logged-val').textContent = logged > 0 ? `+${money(logged)}` : money(0);
    $('#income-logged-desc').textContent = loggedRows.length
      ? `${loggedRows.length} logged ${loggedRows.length === 1 ? 'entry' : 'entries'} in ${mName}`
      : `Logged daily / freelance income in ${mName}`;
    $('#income-override-label').textContent = `Custom base for ${mName} only (optional)`;
    $('#income-override-clear').style.display = hasOv ? 'inline' : 'none';
    $('#income-preview-val').textContent = total > 0 ? money(total) : 'Off (no income yet)';
    $('#income-preview-sub').textContent = total > 0
      ? `Base ${moneyCompact(effectiveBase)} + ${moneyCompact(logged)} logged in ${mName}`
      : `Set a base or log daily income in ${mName}`;
    syncChipActive('[data-income-chip]', 'incomeChip', baseInput);
  }

  function openIncomeSheet() {
    const { y, m } = parseDateParts(activeDate);
    const mk = monthKey(y, m);
    $('#income-base-input').value = state.monthlyIncome || 0;
    $('#income-override-input').value = Object.prototype.hasOwnProperty.call(state.monthlyIncomeOverrides, mk)
      ? state.monthlyIncomeOverrides[mk]
      : '';
    updateIncomePreview();
    openOverlay('#income-overlay');
  }

  function openDriveSheet() {
    const st = window.PesaDrive ? window.PesaDrive.getStatus() : { clientId: '', autoBackup: true, connected: false };
    $('#drive-client-id').value = st.clientId || '';
    $('#drive-auto-toggle').checked = Boolean(st.autoBackup);
    $('#drive-origin-code').textContent = window.location.origin;
    $('#drive-disconnect-btn').style.display = st.connected ? 'inline-flex' : 'none';
    openOverlay('#drive-overlay');
  }

  function openTallyEditor(id) {
    tallyEditingId = id;
    const item = state.tallyItems.find(x => x.id === id);
    $('#tally-sheet-title').textContent = item ? 'Edit button' : 'New tally button';
    $('#tally-name').value = item?.name || '';
    $('#tally-price').value = item?.price || '';
    $('#tally-emoji').value = item?.emoji || '🥤';
    tallyCategory = item?.category || 'food';
    const reRender = () => renderCategoryChips('#tally-categories', 'daily', tallyCategory, cid => { tallyCategory = cid; reRender(); });
    reRender();
    openOverlay('#tally-overlay');
    setTimeout(() => $('#tally-name').focus(), 90);
  }

  function setEditType(t) {
    editType = VALID_TYPES.includes(t) ? t : 'daily';
    editCategory = normalizeCategoryForType(editCategory, editType);
    const group = CAT_GROUPS[editType];
    if (!group.some(c => c.id === editCategory)) editCategory = group[0].id;
    $$('#edit-type-switch .type-tab').forEach(b => b.classList.toggle('active', b.dataset.type === editType));
    const reRender = () => renderCategoryChips('#edit-categories', editType, editCategory, cid => { editCategory = cid; reRender(); });
    reRender();
  }

  function openEdit(id) {
    const e = state.entries.find(x => x.id === id);
    if (!e) return;
    editingId = id;
    editCategory = e.category;
    $('#edit-amount').value = e.amount;
    $('#edit-date').value = entryDateStr(e);
    $('#edit-note').value = e.note || '';
    setEditType(entryType(e));
    openOverlay('#edit-overlay');
  }

  function askConfirm(title, message, fn, actionLabel = 'Confirm') {
    $('#confirm-title').textContent = title;
    $('#confirm-message').textContent = message;
    $('#confirm-action').textContent = actionLabel;
    pendingConfirm = fn;
    openOverlay('#confirm-overlay');
  }

  function confirmRemoveTally(id) {
    const item = state.tallyItems.find(x => x.id === id);
    askConfirm('Remove button?', `Remove “${item?.name || 'this button'}”? Past logged entries stay in Records.`, () => {
      state.tallyItems = state.tallyItems.filter(x => x.id !== id);
      saveState();
      render();
      showToast('Button removed');
    }, 'Remove');
  }

  function showScreen(name) {
    activeScreen = ['home', 'tally', 'history'].includes(name) ? name : 'home';
    recordsLimit = RECORDS_PAGE_SIZE;
    saveSession();
    $$('.screen').forEach(s => s.classList.toggle('active', s.id === `screen-${activeScreen}`));
    $$('.nav-btn[data-screen]').forEach(b => b.classList.toggle('active', b.dataset.screen === activeScreen));
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== WIRE EVENTS ====================
  $$('[data-screen]').forEach(b => b.addEventListener('click', () => showScreen(b.dataset.screen)));
  $$('[data-scope]').forEach(b => b.addEventListener('click', () => {
    activeScope = b.dataset.scope;
    recordsLimit = RECORDS_PAGE_SIZE;
    saveSession();
    render();
  }));

  $('#privacy-toggle').addEventListener('click', () => {
    privacyOn = !privacyOn;
    saveSession();
    applyPrivacy();
  });

  $('#today-jump').addEventListener('click', () => {
    activeDate = today();
    recordsLimit = RECORDS_PAGE_SIZE;
    saveSession();
    render();
  });
  $('#global-date').addEventListener('change', e => {
    if (e.target.value) {
      activeDate = e.target.value;
      recordsLimit = RECORDS_PAGE_SIZE;
      saveSession();
      render();
    }
  });
  $('#prev-period').addEventListener('click', () => {
    activeDate = shiftDate(activeDate, -1, effectiveScope());
    recordsLimit = RECORDS_PAGE_SIZE;
    saveSession();
    render();
  });
  $('#next-period').addEventListener('click', () => {
    activeDate = shiftDate(activeDate, 1, effectiveScope());
    recordsLimit = RECORDS_PAGE_SIZE;
    saveSession();
    render();
  });

  $('#fab-add').addEventListener('click', () => openAddSheet());
  $('#fab-remove').addEventListener('click', () => { renderRemoveSheet(); openOverlay('#remove-overlay'); });
  $('#day-log-income-btn').addEventListener('click', () => openAddSheet('income'));
  $('#day-income-month-link').addEventListener('click', () => {
    activeScope = 'month';
    saveSession();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  $('#see-history').addEventListener('click', () => showScreen('history'));
  $('#month-see-records').addEventListener('click', () => showScreen('history'));
  $('#open-recap-btn').addEventListener('click', openRecapModal);

  const wireCardOpen = (sel, fn) => {
    const el = $(sel);
    if (!el) return;
    el.addEventListener('click', fn);
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } });
  };
  wireCardOpen('#day-cap-card', openDayCapSheet);
  wireCardOpen('#month-cap-card', openMonthCapSheet);
  wireCardOpen('#month-cashflow-card', openIncomeSheet);
  wireCardOpen('#year-cashflow-card', openIncomeSheet);
  wireCardOpen('#month-invest-card', openInvestTargetSheet);
  wireCardOpen('#year-invest-card', openInvestTargetSheet);

  // Add & Edit Type Switches
  $$('#add-type-switch .type-tab').forEach(b => b.addEventListener('click', () => setAddType(b.dataset.type)));
  $$('#edit-type-switch .type-tab').forEach(b => b.addEventListener('click', () => setEditType(b.dataset.type)));

  // Preset Manager
  $('#toggle-edit-presets').addEventListener('click', () => {
    editingPresets = !editingPresets;
    renderAddPresets();
    if (editingPresets) setTimeout(() => $('#new-preset-input').focus(), 60);
  });
  $('#add-preset-btn').addEventListener('click', () => {
    const val = safeNumber($('#new-preset-input').value);
    if (!val) { $('#new-preset-input').focus(); return; }
    const key = presetsKeyFor(addType);
    if (!state[key].includes(val)) {
      state[key].push(val);
      state[key].sort((a, b) => a - b);
      saveState();
    }
    $('#new-preset-input').value = '';
    renderAddPresets();
  });
  $('#reset-presets-btn').addEventListener('click', () => {
    state[presetsKeyFor(addType)] = [...DEFAULT_PRESETS[addType]];
    saveState();
    renderAddPresets();
  });

  // Cap, Income & Target Forms
  $$('[data-day-cap]').forEach(b => b.addEventListener('click', () => {
    $('#day-cap-input').value = b.dataset.dayCap;
    syncChipActive('[data-day-cap]', 'dayCap', b.dataset.dayCap);
  }));
  $('#day-cap-input').addEventListener('input', e => syncChipActive('[data-day-cap]', 'dayCap', e.target.value));
  $('#apply-safe-pace').addEventListener('click', () => {
    if (computedSafePace > 0) {
      $('#day-cap-input').value = computedSafePace;
      syncChipActive('[data-day-cap]', 'dayCap', computedSafePace);
    }
  });
  $('#day-cap-form').addEventListener('submit', e => {
    e.preventDefault();
    const raw = Number($('#day-cap-input').value);
    state.dailyCap = Number.isFinite(raw) && raw >= 0 ? Math.round(raw) : DEFAULT_DAY_CAP;
    saveState();
    render();
    closeOverlay('#day-cap-overlay');
    showToast(state.dailyCap > 0 ? `Daily cap: ${money(state.dailyCap)}` : 'Daily cap off');
  });

  $$('[data-month-cap]').forEach(b => b.addEventListener('click', () => {
    $('#month-cap-input').value = b.dataset.monthCap;
    syncChipActive('[data-month-cap]', 'monthCap', b.dataset.monthCap);
  }));
  $('#month-cap-input').addEventListener('input', e => syncChipActive('[data-month-cap]', 'monthCap', e.target.value));
  $('#month-cap-form').addEventListener('submit', e => {
    e.preventDefault();
    const raw = Number($('#month-cap-input').value);
    state.monthlyCap = Number.isFinite(raw) && raw >= 0 ? Math.round(raw) : DEFAULT_MONTH_CAP;
    state.monthlyCapIncludesNonDaily = $('#month-cap-incl-nondaily').checked;
    saveState();
    render();
    closeOverlay('#month-cap-overlay');
    showToast(state.monthlyCap > 0 ? `Monthly cap: ${money(state.monthlyCap)}` : 'Monthly cap off');
  });

  $$('[data-inv-target]').forEach(b => b.addEventListener('click', () => {
    $('#invest-target-input').value = b.dataset.invTarget;
    syncChipActive('[data-inv-target]', 'invTarget', b.dataset.invTarget);
  }));
  $('#invest-target-input').addEventListener('input', e => syncChipActive('[data-inv-target]', 'invTarget', e.target.value));
  $('#invest-target-form').addEventListener('submit', e => {
    e.preventDefault();
    const raw = Number($('#invest-target-input').value);
    state.monthlyInvestTarget = Number.isFinite(raw) && raw >= 0 ? Math.round(raw) : DEFAULT_INVEST_TARGET;
    saveState();
    render();
    closeOverlay('#invest-target-overlay');
    showToast(`Monthly invest goal: ${money(state.monthlyInvestTarget)}`);
  });

  $$('[data-income-chip]').forEach(b => b.addEventListener('click', () => {
    $('#income-base-input').value = b.dataset.incomeChip;
    updateIncomePreview();
  }));
  $('#income-base-input').addEventListener('input', updateIncomePreview);
  $('#income-override-input').addEventListener('input', updateIncomePreview);
  $('#income-override-clear').addEventListener('click', () => {
    $('#income-override-input').value = '';
    updateIncomePreview();
  });
  $('#income-sheet-log-btn').addEventListener('click', () => {
    closeOverlay('#income-overlay');
    openAddSheet('income');
  });
  $('#income-form').addEventListener('submit', e => {
    e.preventDefault();
    const { y, m } = parseDateParts(activeDate);
    const baseRaw = Number($('#income-base-input').value);
    state.monthlyIncome = Number.isFinite(baseRaw) && baseRaw >= 0 ? Math.round(baseRaw) : 0;
    const mk = monthKey(y, m);
    const ovStr = $('#income-override-input').value.trim();
    if (ovStr !== '' && Number.isFinite(Number(ovStr)) && Number(ovStr) >= 0) {
      state.monthlyIncomeOverrides[mk] = Math.round(Number(ovStr));
    } else {
      delete state.monthlyIncomeOverrides[mk];
    }
    saveState();
    render();
    closeOverlay('#income-overlay');
    const eff = effectiveMonthIncome(y, m);
    showToast(eff > 0 ? `${MONTH_SHORT[m - 1]} income: ${money(eff)}` : 'Variable income mode');
  });

  // Theme Switcher
  $$('[data-set-theme]').forEach(btn => btn.addEventListener('click', () => {
    state.theme = btn.dataset.setTheme;
    saveState();
    applyTheme(state.theme);
  }));

  // Forms & Overlays
  $('#toast-action').addEventListener('click', () => {
    const fn = toastActionFn;
    toastActionFn = null;
    $('#toast').classList.remove('show');
    if (fn) fn();
  });
  $$('[data-close]').forEach(b => b.addEventListener('click', () => closeOverlay('#' + b.dataset.close)));
  $$('.overlay').forEach(o => o.addEventListener('click', e => { if (e.target === o) closeOverlay('#' + o.id); }));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') $$('.overlay.show').forEach(o => closeOverlay('#' + o.id)); });

  $('#expense-form').addEventListener('submit', e => {
    e.preventDefault();
    const amount = safeNumber($('#expense-amount').value);
    if (!amount) { $('#expense-amount').focus(); return; }
    addEntry({
      amount,
      type: addType,
      categoryId: addCategory,
      note: $('#expense-note').value,
      dateStr: $('#expense-date').value || activeDate
    });
    closeOverlay('#add-overlay');
  });

  $('#tally-form').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#tally-name').value.trim(), price = safeNumber($('#tally-price').value);
    if (!name || !price) return;
    if (tallyEditingId) {
      const item = state.tallyItems.find(x => x.id === tallyEditingId);
      if (item) Object.assign(item, { name, price, emoji: $('#tally-emoji').value, category: tallyCategory });
    } else {
      state.tallyItems.push({ id: makeId(), name, price, emoji: $('#tally-emoji').value, category: tallyCategory });
    }
    saveState();
    render();
    closeOverlay('#tally-overlay');
    showToast(tallyEditingId ? 'Button updated' : 'Button added');
    tallyEditingId = null;
  });

  $('#edit-form').addEventListener('submit', e => {
    e.preventDefault();
    const entry = state.entries.find(x => x.id === editingId);
    const amount = safeNumber($('#edit-amount').value);
    if (!entry || !amount) return;
    entry.amount = amount;
    entry.type = editType;
    entry.category = normalizeCategoryForType(editCategory, editType);
    entry.note = $('#edit-note').value.trim().slice(0, 80);
    const newDate = $('#edit-date').value;
    if (newDate && newDate !== entryDateStr(entry)) {
      entry.at = dateISOForDay(newDate);
    }
    saveState();
    render();
    closeOverlay('#edit-overlay');
    showToast('Entry updated');
  });

  $('#confirm-action').addEventListener('click', () => {
    const fn = pendingConfirm;
    pendingConfirm = null;
    closeOverlay('#confirm-overlay');
    if (fn) fn();
  });

  // Records Search & Filters
  $('#history-search').addEventListener('input', e => {
    historySearch = e.target.value;
    recordsLimit = RECORDS_PAGE_SIZE;
    $('#history-search-clear').classList.toggle('show', Boolean(historySearch));
    renderHistory();
  });
  $('#history-search-clear').addEventListener('click', () => {
    historySearch = '';
    $('#history-search').value = '';
    $('#history-search-clear').classList.remove('show');
    recordsLimit = RECORDS_PAGE_SIZE;
    renderHistory();
  });
  $('#history-type-filter').addEventListener('change', () => {
    recordsLimit = RECORDS_PAGE_SIZE;
    populateHistoryCategoryOptions();
    renderHistory();
  });
  $('#history-cat-filter').addEventListener('change', () => {
    recordsLimit = RECORDS_PAGE_SIZE;
    renderHistory();
  });

  // Year trend filter options (grouped by Overview, Daily, Non-Daily, Investments, Income)
  $('#year-trend-filter').innerHTML = `
    <optgroup label="Overview">
      <option value="all_spend">All spend</option>
      <option value="daily_only">Daily only</option>
      <option value="nondaily_only">Non-Daily</option>
      <option value="invest_only">Invested</option>
      <option value="income_only">Income (logged)</option>
    </optgroup>
    <optgroup label="Daily">
      ${CAT_GROUPS.daily.map(c => `<option value="cat:daily:${c.id}">${escapeHTML(c.name)}</option>`).join('')}
    </optgroup>
    <optgroup label="Non-Daily">
      ${CAT_GROUPS.nondaily.map(c => `<option value="cat:nondaily:${c.id}">${escapeHTML(c.name)}</option>`).join('')}
    </optgroup>
    <optgroup label="Investments">
      ${CAT_GROUPS.invest.map(c => `<option value="cat:invest:${c.id}">${escapeHTML(c.name)}</option>`).join('')}
    </optgroup>
    <optgroup label="Income">
      ${CAT_GROUPS.income.map(c => `<option value="cat:income:${c.id}">${escapeHTML(c.name)}</option>`).join('')}
    </optgroup>
  `;
  $('#year-trend-filter').addEventListener('change', e => {
    yearFilter = e.target.value;
    renderYearView();
  });
  $$('[data-inv-chart]').forEach(btn => btn.addEventListener('click', () => {
    yearInvestMode = btn.dataset.invChart === 'monthly' ? 'monthly' : 'cumulative';
    renderYearView();
  }));

  // Google Drive Sync Actions
  if (window.PesaDrive) {
    window.PesaDrive.setPayloadProvider(buildBackupPayload);
    window.PesaDrive.subscribe(renderDriveStatus);

    $('#drive-backup-btn').addEventListener('click', async () => {
      const st = window.PesaDrive.getStatus();
      if (!st.configured) {
        openDriveSheet();
        return;
      }
      try {
        await window.PesaDrive.backupNow(buildBackupPayload(), { interactive: true });
        showToast('Backed up to Google Drive');
      } catch (err) {
        showToast(err.message || 'Drive backup failed');
      }
    });

    $('#drive-restore-btn').addEventListener('click', async () => {
      try {
        const res = await window.PesaDrive.restoreNow();
        if (!res?.data || !Array.isArray(res.data.entries)) {
          throw new Error('Drive backup file is invalid.');
        }
        const normalized = normalizeState(res.data);
        const when = res.modifiedTime ? ` (${fmtRelativeTime(res.modifiedTime)})` : '';
        askConfirm(
          'Restore from Google Drive?',
          `Replace ${state.entries.length} local entries with ${normalized.entries.length} entries from Drive${when}?`,
          () => {
            state = normalized;
            saveState({ skipDriveDirty: true });
            applyTheme(state.theme);
            render();
            showToast('Restored from Google Drive');
          },
          'Restore'
        );
      } catch (err) {
        showToast(err.message || 'Drive restore failed');
      }
    });

    $('#drive-setup-btn').addEventListener('click', openDriveSheet);

    $('#copy-origin-btn').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(window.location.origin);
        showToast('Origin URL copied');
      } catch {
        showToast('Select and copy the origin URL');
      }
    });

    $('#drive-disconnect-btn').addEventListener('click', () => {
      window.PesaDrive.disconnect();
      closeOverlay('#drive-overlay');
      showToast('Disconnected Google Drive session');
    });

    $('#drive-form').addEventListener('submit', e => {
      e.preventDefault();
      const cid = $('#drive-client-id').value.trim();
      if (cid && !cid.endsWith('.apps.googleusercontent.com')) {
        showToast('Client ID should end with .apps.googleusercontent.com');
        $('#drive-client-id').focus();
        return;
      }
      window.PesaDrive.configure({
        clientId: cid,
        autoBackup: $('#drive-auto-toggle').checked
      });
      closeOverlay('#drive-overlay');
      showToast(cid ? 'Google Drive settings saved' : 'Google Drive cleared');
    });

    // Quick Share button (Android Web Share API zero-setup fallback)
    const shareBtn = $('#share-backup');
    if (shareBtn && window.PesaDrive.canWebShare()) {
      shareBtn.style.display = 'block';
      shareBtn.addEventListener('click', async () => {
        try {
          await window.PesaDrive.shareBackupFile(`pesa-backup-${today()}.json`, JSON.stringify(buildBackupPayload(), null, 2));
        } catch (err) {
          if (err?.name !== 'AbortError') showToast('Could not share backup');
        }
      });
    }
  }

  // Local Backup / Export
  function download(name, content, type) {
    const blob = new Blob([content], { type }), url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  $('#export-json').addEventListener('click', () => {
    download(`pesa-backup-${today()}.json`, JSON.stringify(buildBackupPayload(), null, 2), 'application/json');
    showToast('JSON backup saved');
  });
  $('#export-csv').addEventListener('click', () => {
    const lines = [['Date', 'Time', 'Type', 'Amount TSh', 'Category', 'Note', 'Tally item'].join(',')];
    [...state.entries].sort((a, b) => new Date(a.at) - new Date(b.at)).forEach(e => {
      const t = entryType(e);
      const item = state.tallyItems.find(i => i.id === e.tallyItemId);
      const vals = [entryDateStr(e), fmtTime(e.at), TYPE_META[t].label, e.amount, catLookup(e.category, t).name, e.note || '', item?.name || ''];
      lines.push(vals.map(csvSafe).join(','));
    });
    download(`pesa-expenses-${today()}.csv`, lines.join('\r\n'), 'text/csv;charset=utf-8');
    showToast('All-time CSV exported');
  });
  $('#import-backup').addEventListener('click', () => $('#backup-file').click());
  $('#backup-file').addEventListener('change', async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (!parsed || !Array.isArray(parsed.entries)) throw new Error('Invalid Pesa backup file.');
      const normalized = normalizeState(parsed);
      askConfirm('Restore backup?', `Replace ${state.entries.length} current entries with ${normalized.entries.length} valid entries from this backup?`, () => {
        state = normalized;
        saveState();
        applyTheme(state.theme);
        render();
        showToast('Backup restored');
      }, 'Restore');
    } catch (err) {
      showToast(err.message || 'Could not read backup');
    }
    e.target.value = '';
  });
  $('#clear-data').addEventListener('click', () => askConfirm('Clear all data?', 'Permanently delete all entries, caps, income, and tally buttons from this browser?', () => {
    state = defaultState();
    saveState();
    applyTheme(state.theme);
    render();
    showToast('All data cleared');
  }, 'Clear all'));

  // Midnight rollover check when PWA returns to foreground
  function checkDateRollover() {
    const nowStr = today();
    if (nowStr !== lastKnownToday) {
      if (activeDate === lastKnownToday) {
        activeDate = nowStr;
        saveSession();
      }
      lastKnownToday = nowStr;
      render();
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') checkDateRollover();
  });
  window.addEventListener('focus', checkDateRollover);

  // Boot
  applyTheme(state.theme);
  applyPrivacy();
  populateHistoryCategoryOptions();
  $$('.screen').forEach(s => s.classList.toggle('active', s.id === `screen-${activeScreen}`));
  $$('.nav-btn[data-screen]').forEach(b => b.classList.toggle('active', b.dataset.screen === activeScreen));
  render();
})();
