/* The Definitive SPTS Encyclopedia: HTML edition behaviour. No libraries, works offline. */
(function () {
  'use strict';
  const doc = document;
  const root = doc.documentElement;
  const $ = (s, r) => (r || doc).querySelector(s);
  const $$ = (s, r) => Array.from((r || doc).querySelectorAll(s));
  const store = (k, v) => {
    try {
      if (v === undefined) return localStorage.getItem(k);
      localStorage.setItem(k, v);
    } catch (e) { /* storage blocked (sandboxed frame, private mode) */ }
    return null;
  };
  const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- Theme ---------- */
  let theme = root.getAttribute('data-theme') ||
    (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.setAttribute('data-theme', theme);
  $('#theme-btn').addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', theme);
    store('spts-theme', theme);
  });

  /* ---------- Sidebar drawer (narrow screens) ---------- */
  const side = $('#side');
  const scrim = $('#scrim');
  const menuBtn = $('#menu-btn');
  const main = $('#main');
  const navOpen = () => doc.body.classList.contains('nav-open');
  function openNav() {
    doc.body.classList.add('nav-open');
    scrim.hidden = false;
    menuBtn.setAttribute('aria-expanded', 'true');
    main.inert = true;  /* keyboard focus stays in the drawer while it covers the page */
    const first = $('a.active', side) || $('a', side);
    if (first) first.focus();
  }
  function closeNav(restoreFocus) {
    if (!navOpen()) return;
    const inside = side.contains(doc.activeElement);
    doc.body.classList.remove('nav-open');
    scrim.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
    main.inert = false;
    if (inside && restoreFocus !== false) menuBtn.focus();
  }
  menuBtn.addEventListener('click', () => (navOpen() ? closeNav() : openNav()));
  scrim.addEventListener('click', () => closeNav());
  doc.addEventListener('keydown', e => { if (e.key === 'Escape') closeNav(); });
  if (window.matchMedia) {
    const narrow = matchMedia('(max-width: 1080px)');
    const wide = e => { if (!e.matches) closeNav(false); };
    if (narrow.addEventListener) narrow.addEventListener('change', wide); else if (narrow.addListener) narrow.addListener(wide);
  }

  /* ---------- Boxes that scroll sideways can be reached and scrolled from the keyboard ---------- */
  const FOCUSABLE = 'a[href], button, input, select, textarea, summary, [tabindex]:not([tabindex="-1"])';
  let markQueued = false;
  function markScrollable() {
    markQueued = false;
    $$('.doc pre, .doc .table-wrap, .doc figure.diagram, .doc .wide-scroll').forEach(el => {
      const ours = el.dataset.scrollTab === '1';
      if (!ours && el.hasAttribute('tabindex')) return;
      const scrolls = el.offsetParent !== null && el.scrollWidth > el.clientWidth + 1 && !el.querySelector(FOCUSABLE);
      if (scrolls && !ours) { el.tabIndex = 0; el.dataset.scrollTab = '1'; }
      else if (!scrolls && ours) { el.removeAttribute('tabindex'); delete el.dataset.scrollTab; }
    });
  }
  const queueMark = () => { if (!markQueued) { markQueued = true; requestAnimationFrame(markScrollable); } };
  window.addEventListener('resize', queueMark, { passive: true });

  /* ---------- Collapsible sections ---------- */
  const CHEVRON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  const sections = $$('.sec');
  function setCollapsed(sec, collapsed) {
    sec.classList.toggle('collapsed', collapsed);
    queueMark();
    const b = sec.firstElementChild.querySelector('.sec-toggle');
    if (b) {
      b.setAttribute('aria-expanded', String(!collapsed));
      b.setAttribute('aria-label', (collapsed ? 'Expand' : 'Collapse') + ' this section');
    }
  }
  sections.forEach(sec => {
    const h = sec.firstElementChild;
    const b = doc.createElement('button');
    b.type = 'button';
    b.className = 'sec-toggle';
    b.innerHTML = CHEVRON;
    b.addEventListener('click', e => { e.preventDefault(); setCollapsed(sec, !sec.classList.contains('collapsed')); });
    h.insertBefore(b, h.firstChild);
    setCollapsed(sec, false);
  });
  $$('.doc[data-collapsed] .sec').forEach(s => setCollapsed(s, true));
  $('#expand-all').addEventListener('click', () => sections.forEach(s => setCollapsed(s, false)));
  $('#collapse-all').addEventListener('click', () => sections.forEach(s => setCollapsed(s, true)));

  /* ---------- Heading links ---------- */
  $$('.doc h1[id], .doc h2[id], .doc h3[id], .doc h4[id]').forEach(h => {
    const a = doc.createElement('a');
    a.className = 'anchor';
    a.href = '#' + h.id;
    a.textContent = '#';
    a.setAttribute('aria-label', 'Link to this section');
    h.appendChild(a);
  });

  /* ---------- Navigation that opens collapsed sections ---------- */
  function reveal(id, flash) {
    const el = id && doc.getElementById(id);
    if (!el) return false;
    for (let s = el.closest('.sec'); s; s = s.parentElement && s.parentElement.closest('.sec')) setCollapsed(s, false);
    el.scrollIntoView({ block: 'start' });
    const mark = el.matches('article') ? (el.querySelector('h1') || el) : el;
    if (flash) { mark.classList.remove('flash'); void mark.offsetWidth; mark.classList.add('flash'); }
    return true;
  }
  function go(id, push) {
    if (!reveal(id, true)) return false;
    if (push) { try { history.pushState(null, '', '#' + id); } catch (e) { /* sandboxed */ } }
    closeNav(false);
    /* Keyboard focus follows the link, so Tab carries on from the place it leads to */
    const el = doc.getElementById(id);
    const t = el.matches('article') ? (el.querySelector('h1') || el) : el;
    if (!t.matches(FOCUSABLE)) t.setAttribute('tabindex', '-1');
    t.focus({ preventScroll: true });
    return true;
  }
  const hashId = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch (e) { return location.hash.slice(1); } };
  doc.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    let id = a.getAttribute('href').slice(1);
    try { id = decodeURIComponent(id); } catch (err) { /* keep raw */ }
    if (id && id !== 'main' && go(id, true)) e.preventDefault();
  });
  window.addEventListener('hashchange', () => reveal(hashId(), true));
  window.addEventListener('popstate', () => reveal(hashId(), false));

  /* ---------- Tables: sort, filter, confidence badges ---------- */
  const SUFFIX = { k: 1e3, m: 1e6, b: 1e9, t: 1e12, qa: 1e15, qi: 1e18, sx: 1e21, sp: 1e24, oc: 1e27, no: 1e30, dc: 1e33 };
  const NUM = /(-?\d+(?:\.\d+)?)\s*(qa|qi|sx|sp|oc|no|dc|k|m|b|t)?(?![a-z])/i;
  const numeric = text => {
    const m = text.replace(/(\d),(?=\d{3})/g, '$1').match(NUM);
    return m ? parseFloat(m[1]) * (m[2] ? SUFFIX[m[2].toLowerCase()] : 1) : null;
  };
  function sortBy(table, col, th) {
    const tbody = table.tBodies[0];
    const rows = Array.from(tbody.rows);
    if (!table._order) table._order = rows.slice();
    const was = th.getAttribute('aria-sort');
    const dir = was === 'ascending' ? 'descending' : was === 'descending' ? 'none' : 'ascending';
    $$('th', table.tHead).forEach(x => x.removeAttribute('aria-sort'));
    let order;
    if (dir === 'none') {
      order = table._order.slice();
    } else {
      th.setAttribute('aria-sort', dir);
      const sign = dir === 'ascending' ? 1 : -1;
      const text = rows.map(r => (r.cells[col] ? r.cells[col].textContent.trim() : ''));
      const nums = text.map(numeric);
      const filled = text.filter(t => t && !/^[—–-]$/.test(t)).length;
      const isNum = filled > 0 && nums.filter(n => n !== null).length >= filled * 0.6;
      const idx = rows.map((r, i) => i);
      idx.sort((a, b) => {
        if (isNum) {
          const x = nums[a], y = nums[b];
          if (x === null || y === null) return x === y ? a - b : x === null ? 1 : -1;
          return sign * (x - y) || a - b;
        }
        if (!text[a] || !text[b]) return text[a] === text[b] ? a - b : text[a] ? -1 : 1;
        return sign * text[a].localeCompare(text[b], undefined, { numeric: true, sensitivity: 'base' }) || a - b;
      });
      order = idx.map(i => rows[i]);
    }
    order.forEach(r => tbody.appendChild(r));
  }

  const LABEL_HEAD = /^(conf\.?|confidence|label|labels)$/i;
  const LABEL_TOKEN = /(^|[\s/(,;])(T1-mirror|T1|R\+|C|P|R|D|U)(?=$|[\s/),;.:¹²³])/g;
  const LABEL_NAMES = {
    'T1': 'T1: official (Roblox data, store text, developer patch notes)',
    'T1-mirror': 'T1-mirror: developer patch notes, read from the wiki\'s copy',
    'C': 'C: confirmed (tested twice, or legible on screen)',
    'P': 'P: partly tested (one tester)',
    'R': 'R: reported by players, not yet tested by a second person',
    'R+': 'R+: reported, and checked independently on a second site',
    'D': 'D: derived in this guide (formula and inputs shown)',
    'U': 'U: unverified, conflicting or carried over from Classic',
  };
  function badge(cell) {
    const walker = doc.createTreeWalker(cell, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      const text = node.nodeValue;
      LABEL_TOKEN.lastIndex = 0;
      if (!LABEL_TOKEN.test(text)) return;
      LABEL_TOKEN.lastIndex = 0;
      const frag = doc.createDocumentFragment();
      let last = 0, m;
      while ((m = LABEL_TOKEN.exec(text))) {
        const start = m.index + m[1].length;
        frag.append(text.slice(last, start));
        const span = doc.createElement('span');
        span.className = 'lbl lbl-' + m[2].replace('+', 'plus');
        span.textContent = m[2];
        span.title = LABEL_NAMES[m[2]];
        frag.append(span);
        last = start + m[2].length;
      }
      frag.append(text.slice(last));
      node.replaceWith(frag);
    });
  }

  $$('.doc table').forEach(table => {
    const head = table.tHead;
    const tbody = table.tBodies[0];
    if (!head || !tbody) return;
    const ths = $$('th', head);
    ths.forEach((th, i) => {
      if (LABEL_HEAD.test(th.textContent.trim())) Array.from(tbody.rows).forEach(r => r.cells[i] && badge(r.cells[i]));
    });
    const n = tbody.rows.length;
    if (n >= 4 && !table.closest('#doc-home')) {
      ths.forEach((th, i) => {
        th.classList.add('sortable');
        th.tabIndex = 0;
        th.title = 'Sort by this column (click again to reverse, a third time to reset)';
        th.addEventListener('click', e => { if (!e.target.closest('a')) sortBy(table, i, th); });
        th.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sortBy(table, i, th); } });
      });
    }
    if (n >= 12) {
      const wrap = table.closest('.table-wrap') || table;
      const tools = doc.createElement('div');
      tools.className = 'table-tools';
      const input = doc.createElement('input');
      input.type = 'search';
      input.placeholder = 'Filter ' + n + ' rows…';
      input.setAttribute('aria-label', 'Filter the rows of this table');
      const count = doc.createElement('span');
      count.setAttribute('aria-live', 'polite');
      input.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();
        let shown = 0;
        Array.from(tbody.rows).forEach(r => {
          const hit = !q || r.textContent.toLowerCase().includes(q);
          r.classList.toggle('filtered-out', !hit);
          if (hit) shown++;
        });
        count.textContent = q ? shown + ' of ' + n + ' rows' : '';
      });
      tools.append(input, count);
      wrap.parentNode.insertBefore(tools, wrap);
    }
  });

  /* ---------- Search ---------- */
  const index = [];
  const headingText = h => Array.from(h.childNodes)
    .filter(n => !(n.nodeType === 1 && (n.classList.contains('anchor') || n.classList.contains('sec-toggle'))))
    .map(n => n.textContent).join('').replace(/\s+/g, ' ').trim();
  function buildIndex() {
    $$('.doc').forEach(art => {
      const docTitle = art.dataset.title;
      const group = art.dataset.group;
      const walker = doc.createTreeWalker(art, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
        acceptNode(n) {
          if (n.nodeType === 1) {
            const t = n.nodeName.toLowerCase();
            if (t === 'svg' || t === 'button' || t === 'input' || n.classList.contains('anchor') || n.classList.contains('table-tools')) {
              return NodeFilter.FILTER_REJECT;
            }
          }
          return NodeFilter.FILTER_ACCEPT;
        },
      });
      let cur = null;
      let curHeading = null;
      let buf = [];
      const flush = () => {
        if (cur) {
          cur.text = buf.join(' ').replace(/\s+/g, ' ').trim();
          cur.lc = cur.text.toLowerCase();
          index.push(cur);
        }
        buf = [];
      };
      let n;
      while ((n = walker.nextNode())) {
        if (n.nodeType === 1) {
          if (/^H[1-4]$/.test(n.nodeName) && n.id) {
            flush();
            const title = headingText(n);
            cur = { id: n.id, title, tl: title.toLowerCase(), doc: docTitle, group };
            curHeading = n;
          }
        } else if (cur && !(curHeading && curHeading.contains(n))) {
          buf.push(n.nodeValue);
        }
      }
      flush();
    });
  }
  function search(query) {
    const q = query.toLowerCase().trim();
    const terms = q.split(/\s+/).filter(Boolean);
    const out = [];
    for (const c of index) {
      let score = 0;
      let ok = true;
      for (const t of terms) {
        const inTitle = c.tl.includes(t);
        let i = c.lc.indexOf(t);
        if (i < 0 && !inTitle) { ok = false; break; }
        let k = 0;
        while (i >= 0 && k < 12) { k++; i = c.lc.indexOf(t, i + t.length); }
        score += k + (inTitle ? 25 : 0);
      }
      if (!ok) continue;
      if (terms.length > 1 && (c.lc.includes(q) || c.tl.includes(q))) score += 15;
      if (c.group === 'note') score *= 0.55;
      else if (c.group === 'deliverable') score *= 0.8;
      out.push({ c, score });
    }
    return out.sort((a, b) => b.score - a.score);
  }
  function marked(s, terms) {
    const lc = s.toLowerCase();
    const ranges = [];
    terms.forEach(t => { for (let i = lc.indexOf(t); i >= 0; i = lc.indexOf(t, i + t.length)) ranges.push([i, i + t.length]); });
    ranges.sort((a, b) => a[0] - b[0]);
    let out = '';
    let pos = 0;
    ranges.forEach(([a, b]) => {
      if (a < pos) return;
      out += esc(s.slice(pos, a)) + '<mark>' + esc(s.slice(a, b)) + '</mark>';
      pos = b;
    });
    return out + esc(s.slice(pos));
  }
  function snippet(c, terms) {
    let i = -1;
    terms.forEach(t => { const j = c.lc.indexOf(t); if (j >= 0 && (i < 0 || j < i)) i = j; });
    const start = Math.max(0, i - 70);
    const end = Math.min(c.text.length, Math.max(i, 0) + 160);
    return (start > 0 ? '…' : '') + marked(c.text.slice(start, end), terms) + (end < c.text.length ? '…' : '');
  }

  const input = $('#q');
  const box = $('#results');
  const list = $('#results-list');
  const status = $('#search-status');
  let hits = [];
  let active = -1;
  function setActive(i) {
    active = i;
    $$('.result', list).forEach((r, k) => { r.classList.toggle('active', k === i); r.setAttribute('aria-selected', String(k === i)); });
    if (i >= 0) input.setAttribute('aria-activedescendant', 'sr-' + i); else input.removeAttribute('aria-activedescendant');
  }
  function closeResults() {
    box.classList.remove('open');
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
  }
  function render() {
    const q = input.value.trim();
    if (q.length < 2) { closeResults(); return; }
    if (!index.length) buildIndex();
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    const all = search(q);
    hits = all.slice(0, 50);
    active = hits.length ? 0 : -1;
    const count = all.length
      ? all.length + (all.length === 1 ? ' section matches' : ' sections match') + (all.length > hits.length ? ' · best ' + hits.length + ' shown' : '')
      : 'No matches. Try fewer or shorter words.';
    $('.count', box).textContent = count;
    list.innerHTML = hits.map((h, i) =>
      '<a class="result" id="sr-' + i + '" role="option" aria-selected="false" href="#' + esc(h.c.id) + '" data-i="' + i + '">' +
      '<span class="where">' + esc(h.c.doc) + '</span>' +
      '<span class="title">' + marked(h.c.title, terms) + '</span>' +
      '<span class="snip">' + snippet(h.c, terms) + '</span></a>').join('');
    list.hidden = !hits.length;
    box.classList.add('open');
    input.setAttribute('aria-expanded', 'true');
    setActive(active);
    status.textContent = count;
  }
  function choose(i) { closeResults(); go(hits[i].c.id, true); }
  let timer;
  input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(render, 120); });
  input.addEventListener('focus', () => { if (input.value.trim().length >= 2) render(); });
  input.addEventListener('keydown', e => {
    if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && hits.length) {
      e.preventDefault();
      setActive((active + (e.key === 'ArrowDown' ? 1 : -1) + hits.length) % hits.length);
      const el = $$('.result', list)[active];
      if (el) el.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter' && active >= 0) {
      e.preventDefault();
      choose(active);
    } else if (e.key === 'Escape') {
      /* first press closes the results, a second clears the box; focus stays put */
      if (box.classList.contains('open')) closeResults(); else input.value = '';
    }
  });
  $('.search').addEventListener('focusout', e => { if (!e.currentTarget.contains(e.relatedTarget)) closeResults(); });
  box.addEventListener('click', e => {
    const a = e.target.closest('.result');
    if (!a) return;
    e.preventDefault();
    choose(+a.dataset.i);
  });
  doc.addEventListener('click', e => { if (!e.target.closest('.search')) closeResults(); });
  doc.addEventListener('keydown', e => {
    if (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test((doc.activeElement || {}).tagName || '')) {
      e.preventDefault();
      input.focus();
      input.select();
    }
  });

  /* ---------- Sidebar highlight while scrolling; back-to-top ---------- */
  const header = $('header.top');
  const navLinks = new Map();
  $$('#side a[href^="#"]').forEach(a => navLinks.set(a.getAttribute('href').slice(1), a));
  const spyTargets = $$('.doc h1[id], .doc h2[id]').filter(h => navLinks.has(h.id));
  let current = null;
  let autoOpened = null;
  function spy() {
    const line = header.offsetHeight + 24;
    let best = null;
    for (const h of spyTargets) {
      if (h.getBoundingClientRect().top - line <= 0) best = h; else break;
    }
    if (best === current) return;
    current = best;
    navLinks.forEach(a => a.classList.remove('active'));
    if (!best) return;
    const a = navLinks.get(best.id);
    a.classList.add('active');
    const part = a.closest('li.has-sub');
    const det = part && part.querySelector(':scope > details');
    if (det !== autoOpened && autoOpened) { autoOpened.open = false; autoOpened = null; }
    if (det && !det.open) { det.open = true; autoOpened = det; }
    if (window.innerWidth > 1080) {
      const sr = side.getBoundingClientRect();
      const ar = a.getBoundingClientRect();
      if (ar.top < sr.top + 40 || ar.bottom > sr.bottom - 40) side.scrollTop += ar.top - sr.top - sr.height / 3;
    }
  }
  const topBtn = $('#to-top');
  topBtn.addEventListener('click', () => window.scrollTo({ top: 0 }));
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      spy();
      topBtn.hidden = window.scrollY < 900;
    });
  }, { passive: true });

  if (location.hash) requestAnimationFrame(() => reveal(hashId(), false));
  spy();
})();
