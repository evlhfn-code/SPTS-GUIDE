/* The Definitive SPTS Encyclopedia: player tools (checklist and token calculator). No libraries, works offline. */
(function () {
  'use strict';
  const doc = document;
  const root = doc.documentElement;
  const $ = (s, r) => (r || doc).querySelector(s);
  const $$ = (s, r) => Array.from((r || doc).querySelectorAll(s));
  const DATA = JSON.parse($('#tool-data').textContent);

  /* ---------- Theme (shared with the guide) ---------- */
  let theme = root.getAttribute('data-theme') ||
    (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.setAttribute('data-theme', theme);
  $('#theme-btn').addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', theme);
    try { localStorage.setItem('spts-theme', theme); } catch (e) { /* storage blocked */ }
  });

  /* ---------- Saved state ---------- */
  const KEY = 'spts-tools';
  const MAX = DATA.prices.length;
  const STATS = DATA.stats.map(s => s[0]);
  const IDS = new Set($$('.ck-list input[type=checkbox]').map(b => b.dataset.id));
  const clampInt = (v, lo, hi, dflt) => { const n = Math.floor(Number(v)); return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : dflt; };
  function clean(s) {
    const out = { v: 1, ticks: {}, own: {}, goal: {}, have: '', rev: 1 };
    if (!s || typeof s !== 'object') s = {};
    if (s.ticks && typeof s.ticks === 'object') Object.keys(s.ticks).forEach(k => { if (IDS.has(k) && s.ticks[k]) out.ticks[k] = 1; });
    STATS.forEach(k => {
      out.own[k] = clampInt(s.own && s.own[k], 0, MAX, 0);
      out.goal[k] = Math.max(out.own[k], clampInt(s.goal && s.goal[k], 0, MAX, 0));
    });
    if (typeof s.have === 'string') out.have = s.have.slice(0, 40);
    out.rev = clampInt(s.rev, 1, 10, 1);
    return out;
  }
  let canSave = true;
  function load() {
    try { return clean(JSON.parse(localStorage.getItem(KEY) || 'null')); }
    catch (e) { canSave = false; return clean(null); }
  }
  const state = load();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (e) { canSave = false; }
    $('#store-note').hidden = canSave;
  }
  $('#store-note').hidden = canSave;

  /* ---------- Numbers ---------- */
  const SUFFIX = [['No', 1e30], ['Oc', 1e27], ['Sp', 1e24], ['Sx', 1e21], ['Qi', 1e18], ['Qa', 1e15], ['T', 1e12], ['B', 1e9], ['M', 1e6], ['K', 1e3]];
  const fmt = n => Math.round(n).toLocaleString('en-US');
  const short = n => { for (const [s, v] of SUFFIX) if (n >= v) return Number((n / v).toPrecision(3)) + s; return fmt(n); };
  const both = n => (n >= 1e4 ? fmt(n) + ' (' + short(n) + ')' : fmt(n));
  function parse(text) {
    const m = String(text).trim().replace(/,/g, '').match(/^(\d+(?:\.\d+)?)\s*([a-z]{0,2})$/i);
    if (!m) return null;
    if (!m[2]) return parseFloat(m[1]);
    const hit = SUFFIX.find(([s]) => s.toLowerCase() === m[2].toLowerCase());
    return hit ? parseFloat(m[1]) * hit[1] : null;
  }
  /* time to earn `tokens` at the passive rate, played outside the Safe Zone */
  function passive(tokens) {
    const min = tokens / DATA.passive;
    if (tokens <= 0) return '—';
    if (min < 1) return 'under 1 min';
    if (min < 60) return Math.round(min) + ' min';
    if (min < 24 * 60) { const t = Math.round(min); return Math.floor(t / 60) + ' h' + (t % 60 ? ' ' + (t % 60) + ' min' : ''); }
    const days = min / 1440;
    if (days < 365) return (days < 10 ? days.toFixed(1) : fmt(days)) + ' days';
    const years = days / 365;
    return (years < 10 ? years.toFixed(1) : fmt(years)) + ' years';
  }

  /* ---------- Checklist ---------- */
  const boxes = $$('.ck-list input[type=checkbox]');
  function counts() {
    let all = 0;
    let done = 0;
    $$('.ck-group').forEach(g => {
      const bs = $$('input[type=checkbox]', g);
      const d = bs.filter(b => b.checked).length;
      $('.ck-count', g).textContent = d + ' of ' + bs.length;
      all += bs.length;
      done += d;
    });
    $('#ck-total').textContent = done + ' of ' + all + ' ticked';
  }
  boxes.forEach(b => {
    b.checked = !!state.ticks[b.dataset.id];
    b.addEventListener('change', () => {
      if (b.checked) state.ticks[b.dataset.id] = 1; else delete state.ticks[b.dataset.id];
      save();
      counts();
      calc();
    });
  });
  /* Clearing takes two clicks, so one stray click cannot wipe the list (no pop-up needed) */
  const clearBtn = $('#ck-clear');
  let armed = null;
  clearBtn.addEventListener('click', () => {
    if (!armed) {
      clearBtn.textContent = 'Click again to clear every tick';
      armed = setTimeout(() => { armed = null; clearBtn.textContent = 'Clear all ticks'; }, 5000);
      return;
    }
    clearTimeout(armed);
    armed = null;
    clearBtn.textContent = 'Clear all ticks';
    state.ticks = {};
    boxes.forEach(b => { b.checked = false; });
    save();
    counts();
    calc();
  });

  /* ---------- Token multipliers ---------- */
  const cum = [0];
  DATA.prices.forEach((p, i) => cum.push(cum[i] + p));
  const have = $('#have');
  function calc() {
    let total = 0;
    const lines = [];
    STATS.forEach(k => {
      const own = state.own[k];
      const goal = state.goal[k];
      const cost = goal > own ? cum[goal] - cum[own] : 0;
      total += cost;
      $('#cost-' + k).textContent = cost ? both(cost) : '—';
      $('#time-' + k).textContent = passive(cost);
      if (cost) lines.push(k + ' x' + fmt(2 ** own) + ' → x' + fmt(2 ** goal));
    });
    $('#mult-total').textContent = total ? both(total) : '—';
    $('#mult-total-time').textContent = passive(total);
    const h = have.value.trim() ? parse(have.value) : 0;
    $('#have-read').textContent = have.value.trim() ? (h === null ? 'Not a number this page can read' : '= ' + fmt(h) + ' tokens') : '';
    const left = Math.max(0, total - (h || 0));
    let questLeft = 0;
    Object.keys(DATA.quests).forEach(id => { if (!state.ticks[id]) questLeft += DATA.quests[id]; });
    const out = [];
    if (!total) {
      out.push('Pick a goal above the number bought for at least one stat.');
    } else {
      out.push('<strong>' + both(total) + '</strong> tokens for ' + lines.join(', ') + '.');
      if (h) out.push(left ? 'With the ' + fmt(h) + ' you have, <strong>' + both(left) + '</strong> are still to earn: about <strong>' + passive(left) + '</strong> of passive income.'
        : 'The ' + fmt(h) + ' tokens you have cover it, with ' + both(h - total) + ' to spare.');
      else out.push('That is about <strong>' + passive(total) + '</strong> of passive income.');
    }
    out.push('Sath\'s main quests you have not ticked still pay <strong>' + both(questLeft) + '</strong> tokens (' + both(2 * questLeft) + ' with VIP).');
    $('#mult-result').innerHTML = out.map(s => '<p>' + s + ' <span class="lbl lbl-D" title="D: derived in this guide (formula and inputs shown)">D</span></p>').join('');
  }
  STATS.forEach(k => {
    const own = $('#own-' + k);
    const goal = $('#goal-' + k);
    own.value = String(state.own[k]);
    goal.value = String(state.goal[k]);
    own.addEventListener('change', () => {
      state.own[k] = clampInt(own.value, 0, MAX, 0);
      if (state.goal[k] < state.own[k]) { state.goal[k] = state.own[k]; goal.value = String(state.goal[k]); }
      save();
      calc();
    });
    goal.addEventListener('change', () => { state.goal[k] = clampInt(goal.value, 0, MAX, 0); save(); calc(); });
  });
  have.value = state.have;
  have.addEventListener('input', () => { state.have = have.value.slice(0, 40); save(); calc(); });

  /* ---------- Bought revenges ---------- */
  const R = DATA.revenge;
  const revN = $('#rev-n');
  function revenge() {
    const n = state.rev;
    let run = 0;
    const rows = [];
    for (let i = 0; i < n; i++) {
      const price = i < R.length ? R[i] : R[R.length - 1] * 4 ** (i - R.length + 1);
      run += price;
      const lab = i < R.length ? DATA.revengeLabels[i] : 'D';
      rows.push('<tr><th scope="row">' + (i + 1) + ordinal(i + 1) + '</th><td class="num">' + both(price) + '</td><td class="num">' + both(run) +
        '</td><td class="num">' + passive(run) + '</td><td><span class="lbl lbl-' + lab.replace('+', 'plus') + '">' + lab + '</span></td></tr>');
    }
    $('#rev-table tbody').innerHTML = rows.join('');
  }
  const ordinal = n => (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th'));
  revN.value = String(state.rev);
  revN.addEventListener('change', () => { state.rev = clampInt(revN.value, 1, 10, 1); save(); revenge(); });

  /* ---------- Move your progress ---------- */
  const code = $('#code');
  const msg = t => { $('#code-msg').textContent = t; };
  $('#code-make').addEventListener('click', () => {
    const bytes = new TextEncoder().encode(JSON.stringify(state));
    code.value = btoa(String.fromCharCode.apply(null, Array.from(bytes)));
    code.focus();
    code.select();
    msg('Your code is in the box. Copy it, then load it on the other device.');
  });
  $('#code-load').addEventListener('click', () => {
    let s;
    try { s = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(code.value.trim()), c => c.charCodeAt(0)))); }
    catch (e) { msg('That code could not be read. Copy the whole code and try again.'); return; }
    if (!s || typeof s !== 'object' || !s.ticks) { msg('That is not a progress code from this page.'); return; }
    Object.assign(state, clean(s));
    save();
    show();
    msg('Loaded: ' + Object.keys(state.ticks).length + ' ticks and your calculator numbers.');
  });

  function show() {
    boxes.forEach(b => { b.checked = !!state.ticks[b.dataset.id]; });
    STATS.forEach(k => { $('#own-' + k).value = String(state.own[k]); $('#goal-' + k).value = String(state.goal[k]); });
    have.value = state.have;
    revN.value = String(state.rev);
    counts();
    calc();
    revenge();
  }
  show();
})();
