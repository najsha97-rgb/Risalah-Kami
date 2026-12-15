/**
 * ==========================================================================
 * RISALAH KAMI: TETRALOGI FIKRAH AL-IMAM HASAN AL-BANNA
 * Client-Side JavaScript Logic (Al-Raqā'iq & Tanẓīr Inspired Engine)
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Baca URL Hash atau LocalStorage bagi memulihkan paparan terakhir pembaca
  const savedRisalahId = localStorage.getItem('risalah_active_id');
  const savedSectionIdx = parseInt(localStorage.getItem('risalah_active_section_idx'), 10);
  const hash = window.location.hash.replace('#', '').trim();

  let initialRisalah = 'dawatuna';
  let initialSecIdx = 0;

  if (typeof RISALAH_DATA !== 'undefined' && Array.isArray(RISALAH_DATA)) {
    if (hash) {
      const matchR = RISALAH_DATA.find(r => r.id === hash);
      if (matchR) {
        initialRisalah = matchR.id;
      } else {
        for (const r of RISALAH_DATA) {
          const sIdx = r.sections.findIndex(s => s.id === hash);
          if (sIdx !== -1) {
            initialRisalah = r.id;
            initialSecIdx = sIdx;
            break;
          }
        }
      }
    } else if (savedRisalahId && RISALAH_DATA.some(r => r.id === savedRisalahId)) {
      initialRisalah = savedRisalahId;
      if (!isNaN(savedSectionIdx) && savedSectionIdx >= 0) {
        initialSecIdx = savedSectionIdx;
      }
    }
  }

  // State
  const state = {
    currentRisalahId: initialRisalah,
    currentSectionIndex: initialSecIdx,
    currentViewMode: 'full', // 'full', 'summary', 'quotes'
    quoteFontMode: localStorage.getItem('risalah_quote_font_mode') || 'amiri', // 'amiri' (default), 'compare', 'almarai'
    fontSize: parseFloat(localStorage.getItem('risalah_reader_font_size')) || 1.06,
    theme: localStorage.getItem('risalah_reader_theme') || 'dark',
    lastRead: (() => { try { return JSON.parse(localStorage.getItem('risalah_last_read') || 'null'); } catch (e) { return null; } })(),
    arVoice: localStorage.getItem('risalah_ar_voice') || '',
    ttsRate: parseFloat(localStorage.getItem('risalah_tts_rate') || '0.95') || 0.95,
    ttsSessionId: 0,
    speakingQuoteIdx: null,
    langMode: localStorage.getItem('risalah_lang_mode') || 'bilingual', // 'bilingual', 'melayu', 'arab'
    showTasykil: localStorage.getItem('risalah_show_tasykil') !== 'false'
  };
  let currentArabicUtterance = null;
  const quotePlaylist = { active: false, list: [], index: 0, timer: null };
  const arSectionPlaylist = { active: false, items: [], index: 0, timer: null };
  let currentModalSummaryContext = null;

  // DOM Elements
  const readingProgress = document.getElementById('readingProgress');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const fontDecBtn = document.getElementById('fontDecBtn');
  const fontIncBtn = document.getElementById('fontIncBtn');

  const searchOpenBtn = document.getElementById('searchOpenBtn');
  const searchModal = document.getElementById('searchModal');
  const searchCloseBtn = document.getElementById('searchCloseBtn');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  const searchClearBtn = document.getElementById('searchClearBtn');

  const btnPrintSection = document.getElementById('btnPrintSection');
  const btnQuickSummary = document.getElementById('btnQuickSummary');
  const modalCopySummaryBtn = document.getElementById('modalCopySummaryBtn');
  const summaryModal = document.getElementById('summaryModal');
  const modalSummaryBadge = document.getElementById('modalSummaryBadge');
  const modalSummaryCloseBtn = document.getElementById('modalSummaryCloseBtn');
  const modalSummaryTitle = document.getElementById('modalSummaryTitle');
  const modalSummaryBrief = document.getElementById('modalSummaryBrief');
  const modalViewAllBtn = document.getElementById('modalViewAllBtn');
  const modalCloseActionBtn = document.getElementById('modalCloseActionBtn');

  const downloadModalBtn = document.getElementById('downloadModalBtn');
  const downloadModal = document.getElementById('downloadModal');
  const downloadCloseBtn = document.getElementById('downloadCloseBtn');

  const sidebarToggle = document.getElementById('sidebarToggle');
  const chapterSidebar = document.getElementById('chapterSidebar');
  const sidebarCloseBtn = document.getElementById('sidebarCloseBtn');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  const chapterList = document.getElementById('chapterList');
  const sidebarSearchInput = document.getElementById('sidebarSearchInput');
  const sidebarRisalahBadge = document.getElementById('sidebarRisalahBadge');
  const sidebarRisalahName = document.getElementById('sidebarRisalahName');

  const featRandomQuoteBtn = document.getElementById('featRandomQuoteBtn');
  const featSummaryBtn = document.getElementById('featSummaryBtn');
  const featDocsBtn = document.getElementById('featDocsBtn');

  const risalahTabs = document.querySelectorAll('.risalah-tab');
  const headerTabBtns = document.querySelectorAll('.header-tab-btn');

  // Hero Card Elements
  const heroTitle = document.getElementById('heroTitle');
  const heroArabic = document.getElementById('heroArabic');
  const heroDesc = document.getElementById('heroDesc');
  const metaFasalCount = document.getElementById('metaFasalCount');
  const metaSubCount = document.getElementById('metaSubCount');
  const metaQuoteCount = document.getElementById('metaQuoteCount');
  const resumeReadingPill = document.getElementById('resumeReadingPill');
  const resumeReadingText = document.getElementById('resumeReadingText');

  // Subheading Banner Elements
  const bannerSectionNumber = document.getElementById('bannerSectionNumber');
  const bannerReadingTime = document.getElementById('bannerReadingTime');
  const bannerArabicGold = document.getElementById('bannerArabicGold');
  const activeSectionHeading = document.getElementById('activeSectionHeading');

  // Views Containers
  const fullTextView = document.getElementById('fullTextView');
  const summaryView = document.getElementById('summaryView');
  const quotesView = document.getElementById('quotesView');
  const ummahPbiView = document.getElementById('ummahPbiView');
  const modulView = document.getElementById('modulView');
  const glosariView = document.getElementById('glosariView');
  const arkibView = document.getElementById('arkibView');
  const quizView = document.getElementById('quizView');
  const activeChapterContent = document.getElementById('activeChapterContent');
  const summaryGrid = document.getElementById('summaryGrid');
  const quotesGrid = document.getElementById('quotesGrid');
  const modulGrid = document.getElementById('modulGrid');
  const glosariGrid = document.getElementById('glosariGrid');
  const arkibGrid = document.getElementById('arkibGrid');
  const featUmmahPbiBtn = document.getElementById('featUmmahPbiBtn');
  const featModulBtn = document.getElementById('featModulBtn');
  const featGlosariBtn = document.getElementById('featGlosariBtn');
  const featArkibBtn = document.getElementById('featArkibBtn');
  let extrasState = { modRisalah: 'all', glosCat: 'all', glosQuery: '', arkibTab: 'all' };

  // Pager Elements
  const prevChapterBtn = document.getElementById('prevChapterBtn');
  const nextChapterBtn = document.getElementById('nextChapterBtn');
  const prevChapterTitle = document.getElementById('prevChapterTitle');
  const nextChapterTitle = document.getElementById('nextChapterTitle');
  const toast = document.getElementById('toast');

  // Initialize App
  // ===== 5-TYPE INTERACTIVE QUIZ & LOCKED SKEMA ENGINE =====
  const QUIZ_GROUPS = Array.isArray(window.RISALAH_QUIZ_GROUPS) ? window.RISALAH_QUIZ_GROUPS : [];
  const QUIZ_ITEMS = Array.isArray(window.RISALAH_QUIZ) ? window.RISALAH_QUIZ : [];
  const QUIZ_STORAGE_KEY = 'risalah_quiz_v2';
  const QUIZ_TYPE_LABELS = {
    single: 'MCQ Tunggal',
    multi: 'MCQ Multi Jawapan',
    match: 'Padanan A - B',
    tf: 'Betul / Salah',
    fill: 'Isi Tempat Kosong'
  };

  let quizState = loadQuizState();
  let readerQuizExpanded = {};
  let readerSchemaOpen = {};
  let quizDragItem = null;

  function defaultQuizState() {
    return {
      groupId: (QUIZ_GROUPS[0] && QUIZ_GROUPS[0].id) || 'dawatuna',
      answers: {},
      multiDraft: {},
      matchDraft: {},
      fillDraft: {},
      schemaOpen: false
    };
  }

  function loadQuizState() {
    const def = defaultQuizState();
    try {
      const raw = localStorage.getItem(QUIZ_STORAGE_KEY);
      if (!raw) return def;
      const p = JSON.parse(raw);
      return {
        ...def,
        ...p,
        answers: p.answers || {},
        multiDraft: p.multiDraft || {},
        matchDraft: p.matchDraft || {},
        fillDraft: p.fillDraft || {}
      };
    } catch {
      return def;
    }
  }

  function saveQuizState() {
    try { localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(quizState)); } catch {}
  }

  function escHtml(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getQuizItem(qi) {
    const raw = QUIZ_ITEMS[qi];
    return raw ? { ...raw, qi } : null;
  }

  function getGroupMeta(groupId) {
    return QUIZ_GROUPS.find(g => g.id === groupId) || { id: groupId, short: groupId, title: groupId };
  }

  function getGroupItems(groupId) {
    return QUIZ_ITEMS.map((item, qi) => ({ ...item, qi })).filter(item => item.groupId === groupId);
  }

  function isSameIntSet(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b)) return false;
    const sa = [...new Set(a.map(Number))].sort((x, y) => x - y);
    const sb = [...new Set(b.map(Number))].sort((x, y) => x - y);
    return sa.length === sb.length && sa.every((v, i) => v === sb[i]);
  }

  function hashMatchShuffle(pairs, qi) {
    const indices = pairs.map((_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = (i * 7 + qi * 13 + 3) % (i + 1);
      const tmp = indices[i];
      indices[i] = indices[j];
      indices[j] = tmp;
    }
    if (indices.length > 1 && indices.every((v, i) => v === i)) {
      const tmp = indices[0];
      indices[0] = indices[1];
      indices[1] = tmp;
    }
    return indices;
  }

  function isQuizAnswered(item) {
    const ans = quizState.answers[item.qi];
    return ans !== undefined && ans !== null;
  }

  function isQuizCorrect(item) {
    const ans = quizState.answers[item.qi];
    if (ans === undefined || ans === null) return false;
    if (item.type === 'single') return ans === item.ans;
    if (item.type === 'multi') return isSameIntSet(ans, item.ans);
    if (item.type === 'match') {
      return Array.isArray(ans) && item.pairs.length === ans.length && item.pairs.every((_, i) => ans[i] === i);
    }
    if (item.type === 'tf') return ans === item.ans;
    if (item.type === 'fill') {
      return Array.isArray(ans) && item.blanks.every((b, bi) => ans[bi] === b.ans);
    }
    return false;
  }

  function computeGroupStats(groupId) {
    const items = getGroupItems(groupId);
    let answered = 0;
    let correct = 0;
    items.forEach(item => {
      if (isQuizAnswered(item)) answered++;
      if (isQuizCorrect(item)) correct++;
    });
    const total = items.length;
    const pct = total ? Math.round((correct / total) * 100) : 0;
    const allDone = total > 0 && answered >= total;
    return { total, answered, correct, pct, allDone, remaining: Math.max(0, total - answered) };
  }

  function computeOverallQuizStats() {
    const total = QUIZ_ITEMS.length;
    let answered = 0;
    let correct = 0;
    QUIZ_ITEMS.forEach((raw, qi) => {
      const item = { ...raw, qi };
      if (isQuizAnswered(item)) answered++;
      if (isQuizCorrect(item)) correct++;
    });
    const pct = total ? Math.round((correct / total) * 100) : 0;
    return { total, answered, correct, pct };
  }

  function getMultiDraft(item) {
    const cur = quizState.multiDraft[item.qi];
    if (Array.isArray(cur)) return [...cur];
    const sub = quizState.answers[item.qi];
    return Array.isArray(sub) ? [...sub] : [];
  }

  function getMatchDraft(item) {
    const cur = quizState.matchDraft[item.qi];
    if (cur && Array.isArray(cur.slots) && cur.slots.length === item.pairs.length) {
      return { slots: [...cur.slots], activeChip: cur.activeChip ?? null };
    }
    const sub = quizState.answers[item.qi];
    if (Array.isArray(sub) && sub.length === item.pairs.length) {
      return { slots: [...sub], activeChip: null };
    }
    return { slots: item.pairs.map(() => null), activeChip: null };
  }

  function getFillDraft(item) {
    const cur = quizState.fillDraft[item.qi];
    if (Array.isArray(cur) && cur.length === item.blanks.length) return [...cur];
    const sub = quizState.answers[item.qi];
    if (Array.isArray(sub) && sub.length === item.blanks.length) return [...sub];
    return item.blanks.map(() => '');
  }

  function renderFillSentence(item, draft, isSubmitted) {
    const text = String((item.parts && item.parts[0]) || '');
    return text.split(/(\[\d+\])/g).map(tok => {
      const m = tok.match(/^\[(\d+)\]$/);
      if (!m) return escHtml(tok);
      const bi = Number(m[1]);
      const blank = item.blanks[bi];
      if (!blank) return '';
      const selVal = draft[bi] !== '' && draft[bi] !== undefined ? Number(draft[bi]) : '';
      let cls = 'quiz-fill-select';
      if (isSubmitted) cls += selVal === blank.ans ? ' is-correct' : ' is-wrong';
      const optsHtml = [`<option value="">-- Pilih --</option>`]
        .concat(blank.opts.map((opt, oi) => `<option value="${oi}" ${selVal === oi ? 'selected' : ''}>${escHtml(opt)}</option>`))
        .join('');
      return `<select class="${cls}" data-fill-q="${item.qi}" data-blank="${bi}" aria-label="Isian ${bi + 1}">${optsHtml}</select>`;
    }).join('');
  }

  function formatSchemaAns(item) {
    if (item.type === 'single') return `<strong>${String.fromCharCode(65 + item.ans)}. ${escHtml(item.opts[item.ans])}</strong>`;
    if (item.type === 'multi') return item.ans.map(i => `<strong>[${String.fromCharCode(65 + i)}] ${escHtml(item.opts[i])}</strong>`).join(', ');
    if (item.type === 'match') return item.pairs.map(p => `<span><strong>${escHtml(p.a)}</strong> → ${escHtml(p.b)}</span>`).join(' • ');
    if (item.type === 'tf') return `<strong>${item.ans ? 'BETUL' : 'SALAH'}</strong>`;
    if (item.type === 'fill') return item.blanks.map((b, bi) => `<span>(${bi + 1}) <strong>${escHtml(b.opts[b.ans])}</strong></span>`).join(' • ');
    return '';
  }

  function renderSchemaCardHtml(groupId, context) {
    const meta = getGroupMeta(groupId);
    const items = getGroupItems(groupId);
    const closeAttr = context === 'tab' ? 'data-quiz-close-tab-schema="1"' : `data-quiz-close-reader-schema="${groupId}"`;
    return `
      <div class="fq-schema-card" role="region" aria-label="Skema Jawapan">
        <div class="fq-schema-head">
          <strong>🔓 Skema Jawapan Rasmi — ${escHtml(meta.title)} (${items.length} Soalan)</strong>
          <button type="button" class="fq-btn" ${closeAttr}>Tutup Skema</button>
        </div>
        ${items.map((item, idx) => `
          <div class="fq-schema-item">
            <div><strong>${idx + 1}. [${escHtml(QUIZ_TYPE_LABELS[item.type] || item.type)}]</strong> ${escHtml(item.q)}</div>
            <div style="margin-top:4px;">Jawapan: ${formatSchemaAns(item)}</div>
            <div style="margin-top:3px;color:var(--text-muted);"><em>Huraian:</em> ${escHtml(item.exp)}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderQuizCardsHtml(items) {
    return items.map((item, idx) => {
      const answered = isQuizAnswered(item);
      const correct = isQuizCorrect(item);
      const submitted = quizState.answers[item.qi];
      let bodyHtml = '';

      if (item.type === 'single') {
        bodyHtml = `<div class="quiz-opts">` + item.opts.map((o, oi) => {
          let cls = 'quiz-opt';
          if (answered) {
            if (oi === item.ans) cls += ' correct';
            else if (oi === submitted) cls += ' wrong';
          }
          return `<button type="button" class="${cls}" data-single-q="${item.qi}" data-opt="${oi}">${String.fromCharCode(65 + oi)}. ${escHtml(o)}</button>`;
        }).join('') + `</div>`;
      } else if (item.type === 'multi') {
        const draft = getMultiDraft(item);
        const rowsHtml = item.opts.map((o, oi) => {
          const checked = draft.includes(oi);
          let cls = 'quiz-multi-row';
          if (answered) {
            if (item.ans.includes(oi)) cls += ' is-correct';
            else if (checked) cls += ' is-wrong';
          }
          return `
            <label class="${cls}">
              <input type="checkbox" data-multi-q="${item.qi}" data-opt="${oi}" ${checked ? 'checked' : ''} />
              <span>${String.fromCharCode(65 + oi)}. ${escHtml(o)}</span>
            </label>
          `;
        }).join('');
        bodyHtml = `
          <div class="quiz-multi-list">${rowsHtml}</div>
          <div class="quiz-actions-row">
            <button type="button" class="fq-btn primary" data-check-multi="${item.qi}">✓ Semak Pilihan</button>
          </div>
        `;
      } else if (item.type === 'match') {
        const draft = getMatchDraft(item);
        const usedSet = new Set(draft.slots.filter(v => v !== null));
        const poolOrder = hashMatchShuffle(item.pairs, item.qi);
        const rowsHtml = item.pairs.map((pair, ai) => {
          const chosenBi = draft.slots[ai];
          let slotCls = 'quiz-match-slot';
          if (answered) slotCls += chosenBi === ai ? ' is-correct' : ' is-wrong';
          const slotInner = chosenBi !== null
            ? `<span><strong>${escHtml(item.pairs[chosenBi].b)}</strong></span>
               <button type="button" class="fq-btn" data-match-clear="${item.qi}" data-slot="${ai}" title="Kosongkan padanan">✕</button>`
            : `<span style="color:var(--text-muted);">Klik atau seret jawapan B ke sini</span>`;
          const fixHint = answered && chosenBi !== ai
            ? `<div class="quiz-match-fix">✔ Padanan tepat: ${escHtml(pair.b)}</div>`
            : '';
          return `
            <div class="quiz-match-row">
              <div class="quiz-match-a">${ai + 1}. ${escHtml(pair.a)}</div>
              <div class="${slotCls}" data-match-slot="${item.qi}" data-slot="${ai}">
                ${slotInner}
                ${fixHint}
              </div>
            </div>
          `;
        }).join('');
        const chipsHtml = poolOrder.map(bi => {
          const isUsed = usedSet.has(bi);
          const isActive = draft.activeChip === bi;
          return `
            <button type="button" draggable="true" class="quiz-match-chip ${isActive ? 'active' : ''}" data-match-chip="${item.qi}" data-chip="${bi}" ${isUsed ? 'disabled style="opacity:0.45;"' : ''}>
              ${escHtml(item.pairs[bi].b)}
            </button>
          `;
        }).join('');
        bodyHtml = `
          <div class="quiz-match-board">
            ${rowsHtml}
            <div class="quiz-match-pool" aria-label="Pilihan B">${chipsHtml}</div>
          </div>
          <div class="quiz-actions-row">
            <button type="button" class="fq-btn primary" data-check-match="${item.qi}">✓ Semak Padanan</button>
            <button type="button" class="fq-btn" data-reset-match="${item.qi}">↺ Kosongkan</button>
          </div>
        `;
      } else if (item.type === 'tf') {
        const bCls = answered ? (item.ans === true ? 'quiz-tf-btn is-correct' : (submitted === true ? 'quiz-tf-btn is-wrong' : 'quiz-tf-btn')) : 'quiz-tf-btn';
        const sCls = answered ? (item.ans === false ? 'quiz-tf-btn is-correct' : (submitted === false ? 'quiz-tf-btn is-wrong' : 'quiz-tf-btn')) : 'quiz-tf-btn';
        bodyHtml = `
          <div class="quiz-tf-group">
            <button type="button" class="${bCls}" data-tf-q="${item.qi}" data-val="true">✓ BETUL</button>
            <button type="button" class="${sCls}" data-tf-q="${item.qi}" data-val="false">✕ SALAH</button>
          </div>
        `;
      } else if (item.type === 'fill') {
        const draft = getFillDraft(item);
        bodyHtml = `
          <div class="quiz-fill-box">${renderFillSentence(item, draft, answered)}</div>
          <div class="quiz-actions-row">
            <button type="button" class="fq-btn primary" data-check-fill="${item.qi}">✓ Semak Isian</button>
          </div>
        `;
      }

      const expHtml = answered ? `
        <div class="quiz-exp ${correct ? 'ok' : 'err'}">
          <strong>${correct ? '✔ Tepat!' : '✘ Kurang tepat.'}</strong> ${escHtml(item.exp)}
        </div>
      ` : '';

      return `
        <article class="quiz-card" data-quiz-card="${item.qi}">
          <div class="quiz-card-top">
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">
              <span class="quiz-qnum">Soalan ${idx + 1}</span>
              <span class="quiz-type-badge">${escHtml(QUIZ_TYPE_LABELS[item.type] || item.type)}</span>
            </div>
            <span class="quiz-topic-tag">${escHtml(item.topic || '')}</span>
          </div>
          <div class="quiz-qtext">${escHtml(item.q)}</div>
          ${bodyHtml}
          ${expHtml}
        </article>
      `;
    }).join('');
  }

  function openQuizLockModal(groupId) {
    const meta = getGroupMeta(groupId);
    const st = computeGroupStats(groupId);
    const pctDone = st.total ? Math.round((st.answered / st.total) * 100) : 0;
    const modal = document.getElementById('quizLockModal');
    const body = document.getElementById('quizLockModalBody');
    if (!modal || !body) return;
    body.innerHTML = `
      <p style="margin:0 0 12px;">
        Skema Jawapan untuk <strong>${escHtml(meta.title)}</strong> dikunci terlebih dahulu sehingga semua <strong>${st.total} soalan</strong> dijawab.
        Kemajuan anda: <strong>${st.answered} / ${st.total}</strong> (${st.remaining} soalan lagi berbaki).
      </p>
      <div class="fq-lock-bar-wrap" style="margin-bottom:14px;"><div class="fq-lock-bar" style="width:${pctDone}%"></div></div>
      <div style="display:flex;justify-content:flex-end;">
        <button type="button" class="fq-btn primary" id="confirmLockModalBtn">Teruskan Menjawab</button>
      </div>
    `;
    body.querySelector('#confirmLockModalBtn')?.addEventListener('click', () => modal.classList.remove('open'));
    modal.classList.add('open');
  }

  function resetGroupQuiz(groupId) {
    getGroupItems(groupId).forEach(item => {
      delete quizState.answers[item.qi];
      delete quizState.multiDraft[item.qi];
      delete quizState.matchDraft[item.qi];
      delete quizState.fillDraft[item.qi];
    });
    if (groupId === quizState.groupId) quizState.schemaOpen = false;
    readerSchemaOpen[groupId] = false;
    saveQuizState();
    renderAllQuizViews();
  }

  function bindQuizDelegation(rootEl) {
    if (!rootEl || rootEl.dataset.quizBound === '1') return;
    rootEl.dataset.quizBound = '1';

    rootEl.addEventListener('click', (e) => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;

      const singleBtn = target.closest('[data-single-q]');
      if (singleBtn) {
        quizState.answers[Number(singleBtn.dataset.singleQ)] = Number(singleBtn.dataset.opt);
        saveQuizState();
        renderAllQuizViews();
        return;
      }

      const multiBtn = target.closest('[data-check-multi]');
      if (multiBtn) {
        const qi = Number(multiBtn.dataset.checkMulti);
        const item = getQuizItem(qi);
        if (!item) return;
        const draft = getMultiDraft(item);
        if (!draft.length) { showToast('Sila pilih sekurang-kurangnya satu jawapan.'); return; }
        quizState.answers[qi] = [...draft].sort((a, b) => a - b);
        saveQuizState();
        renderAllQuizViews();
        return;
      }

      const chipBtn = target.closest('[data-match-chip]');
      if (chipBtn) {
        const qi = Number(chipBtn.dataset.matchChip);
        const chipIdx = Number(chipBtn.dataset.chip);
        const item = getQuizItem(qi);
        if (!item) return;
        const draft = getMatchDraft(item);
        draft.activeChip = draft.activeChip === chipIdx ? null : chipIdx;
        quizState.matchDraft[qi] = draft;
        saveQuizState();
        renderAllQuizViews();
        return;
      }

      const clearBtn = target.closest('[data-match-clear]');
      if (clearBtn) {
        const qi = Number(clearBtn.dataset.matchClear);
        const slotIdx = Number(clearBtn.dataset.slot);
        const item = getQuizItem(qi);
        if (!item) return;
        const draft = getMatchDraft(item);
        draft.slots[slotIdx] = null;
        quizState.matchDraft[qi] = draft;
        delete quizState.answers[qi];
        saveQuizState();
        renderAllQuizViews();
        return;
      }

      const slotBox = target.closest('[data-match-slot]');
      if (slotBox) {
        const qi = Number(slotBox.dataset.matchSlot);
        const slotIdx = Number(slotBox.dataset.slot);
        const item = getQuizItem(qi);
        if (!item) return;
        const draft = getMatchDraft(item);
        if (draft.activeChip !== null) {
          draft.slots = draft.slots.map(v => (v === draft.activeChip ? null : v));
          draft.slots[slotIdx] = draft.activeChip;
          draft.activeChip = null;
          quizState.matchDraft[qi] = draft;
          delete quizState.answers[qi];
          saveQuizState();
          renderAllQuizViews();
        }
        return;
      }

      const checkMatchBtn = target.closest('[data-check-match]');
      if (checkMatchBtn) {
        const qi = Number(checkMatchBtn.dataset.checkMatch);
        const item = getQuizItem(qi);
        if (!item) return;
        const draft = getMatchDraft(item);
        if (draft.slots.some(v => v === null)) { showToast('Sila lengkapkan semua padanan A → B terlebih dahulu.'); return; }
        quizState.answers[qi] = [...draft.slots];
        saveQuizState();
        renderAllQuizViews();
        return;
      }

      const resetMatchBtn = target.closest('[data-reset-match]');
      if (resetMatchBtn) {
        const qi = Number(resetMatchBtn.dataset.resetMatch);
        const item = getQuizItem(qi);
        if (!item) return;
        quizState.matchDraft[qi] = { slots: item.pairs.map(() => null), activeChip: null };
        delete quizState.answers[qi];
        saveQuizState();
        renderAllQuizViews();
        return;
      }

      const tfBtn = target.closest('[data-tf-q]');
      if (tfBtn) {
        quizState.answers[Number(tfBtn.dataset.tfQ)] = tfBtn.dataset.val === 'true';
        saveQuizState();
        renderAllQuizViews();
        return;
      }

      const fillBtn = target.closest('[data-check-fill]');
      if (fillBtn) {
        const qi = Number(fillBtn.dataset.checkFill);
        const item = getQuizItem(qi);
        if (!item) return;
        const draft = getFillDraft(item);
        if (draft.some(v => v === '' || v === null || v === undefined)) { showToast('Sila isi semua tempat kosong sebelum menyemak.'); return; }
        quizState.answers[qi] = draft.map(Number);
        saveQuizState();
        renderAllQuizViews();
        return;
      }

      const closeTabSchema = target.closest('[data-quiz-close-tab-schema]');
      if (closeTabSchema) {
        quizState.schemaOpen = false;
        saveQuizState();
        renderAllQuizViews();
        return;
      }

      const closeReaderSchema = target.closest('[data-quiz-close-reader-schema]');
      if (closeReaderSchema) {
        readerSchemaOpen[closeReaderSchema.dataset.quizCloseReaderSchema] = false;
        renderAllQuizViews();
      }
    });

    rootEl.addEventListener('change', (e) => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;

      const multiChk = target.closest('[data-multi-q]');
      if (multiChk && multiChk instanceof HTMLInputElement) {
        const qi = Number(multiChk.dataset.multiQ);
        const opt = Number(multiChk.dataset.opt);
        const item = getQuizItem(qi);
        if (!item) return;
        const draft = new Set(getMultiDraft(item));
        if (multiChk.checked) draft.add(opt);
        else draft.delete(opt);
        quizState.multiDraft[qi] = [...draft];
        delete quizState.answers[qi];
        saveQuizState();
        return;
      }

      const fillSel = target.closest('[data-fill-q]');
      if (fillSel && fillSel instanceof HTMLSelectElement) {
        const qi = Number(fillSel.dataset.fillQ);
        const bi = Number(fillSel.dataset.blank);
        const item = getQuizItem(qi);
        if (!item) return;
        const draft = getFillDraft(item);
        draft[bi] = fillSel.value === '' ? '' : Number(fillSel.value);
        quizState.fillDraft[qi] = draft;
        delete quizState.answers[qi];
        saveQuizState();
      }
    });

    rootEl.addEventListener('dragstart', (e) => {
      const chip = e.target instanceof Element ? e.target.closest('[data-match-chip]') : null;
      if (!chip) return;
      quizDragItem = { qi: Number(chip.dataset.matchChip), chip: Number(chip.dataset.chip) };
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', String(chip.dataset.chip));
      }
    });

    rootEl.addEventListener('dragover', (e) => {
      if (e.target instanceof Element && e.target.closest('[data-match-slot]')) e.preventDefault();
    });

    rootEl.addEventListener('drop', (e) => {
      const slot = e.target instanceof Element ? e.target.closest('[data-match-slot]') : null;
      if (!slot || !quizDragItem) return;
      e.preventDefault();
      const qi = Number(slot.dataset.matchSlot);
      if (quizDragItem.qi !== qi) return;
      const slotIdx = Number(slot.dataset.slot);
      const item = getQuizItem(qi);
      if (!item) return;
      const draft = getMatchDraft(item);
      draft.slots = draft.slots.map(v => (v === quizDragItem.chip ? null : v));
      draft.slots[slotIdx] = quizDragItem.chip;
      draft.activeChip = null;
      quizState.matchDraft[qi] = draft;
      delete quizState.answers[qi];
      quizDragItem = null;
      saveQuizState();
      renderAllQuizViews();
    });
  }

  function renderQuizTab() {
    const scorePill = document.getElementById('quizScorePill');
    const dash = document.getElementById('quizDashboard');
    const activeMetaEl = document.getElementById('quizActiveMeta');
    const schemaBtn = document.getElementById('btnQuizSchemaToggle');
    const schemaBox = document.getElementById('quizSchemaBox');
    const container = document.getElementById('quizContainer');
    if (!container) return;

    const ov = computeOverallQuizStats();
    if (scorePill) scorePill.textContent = `Keseluruhan: ${ov.correct} / ${ov.total} (${ov.pct}%)`;

    if (dash) {
      dash.innerHTML = QUIZ_GROUPS.map(g => {
        const st = computeGroupStats(g.id);
        const isAct = g.id === quizState.groupId;
        const barW = st.total ? Math.round((st.answered / st.total) * 100) : 0;
        return `
          <button type="button" class="fq-dash-card ${isAct ? 'active' : ''}" data-quiz-group="${g.id}">
            <div class="fq-dash-top">
              <span class="fq-dash-title">${escHtml(g.short)}</span>
              <span class="fq-dash-pct">${st.correct}/${st.total} (${st.pct}%)</span>
            </div>
            <div class="fq-dash-sub">Dijawab: ${st.answered}/${st.total} • ${st.allDone ? '🔓 Terbuka' : '🔒 Dikunci'}</div>
            <div class="fq-bar-wrap"><div class="fq-bar-fill" style="width:${barW}%"></div></div>
          </button>
        `;
      }).join('');
      dash.querySelectorAll('[data-quiz-group]').forEach(btn => {
        btn.addEventListener('click', () => {
          quizState.groupId = btn.dataset.quizGroup;
          quizState.schemaOpen = false;
          saveQuizState();
          renderAllQuizViews();
        });
      });
    }

    const gid = quizState.groupId;
    const meta = getGroupMeta(gid);
    const items = getGroupItems(gid);
    const st = computeGroupStats(gid);

    if (schemaBtn) {
      if (st.allDone) {
        schemaBtn.className = quizState.schemaOpen ? 'fq-btn primary' : 'fq-btn';
        schemaBtn.setAttribute('aria-disabled', 'false');
        schemaBtn.textContent = quizState.schemaOpen ? 'Tutup Skema Jawapan' : '🔓 Buka Skema Jawapan';
      } else {
        schemaBtn.className = 'fq-btn is-locked';
        schemaBtn.setAttribute('aria-disabled', 'true');
        schemaBtn.textContent = `🔒 Skema Jawapan (${st.answered}/${st.total})`;
      }
    }

    if (activeMetaEl) {
      activeMetaEl.innerHTML = `
        <div>
          <strong>${escHtml(meta.title)}</strong>
          <div style="font-size:0.84rem;color:var(--text-muted);">Kemajuan: <strong>${st.answered}/${st.total}</strong> dijawab · Skor: <strong>${st.correct}/${st.total} (${st.pct}%)</strong></div>
        </div>
        <div class="fq-head-actions">
          <button type="button" class="fq-btn" id="resetActiveQuizGroupBtn">🔄 Reset Set Ini</button>
        </div>
      `;
      activeMetaEl.querySelector('#resetActiveQuizGroupBtn')?.addEventListener('click', () => resetGroupQuiz(gid));
    }

    if (schemaBox) {
      if (st.allDone && quizState.schemaOpen) {
        schemaBox.innerHTML = renderSchemaCardHtml(gid, 'tab');
        schemaBox.hidden = false;
      } else {
        schemaBox.innerHTML = '';
        schemaBox.hidden = true;
      }
    }

    container.innerHTML = renderQuizCardsHtml(items);
    bindQuizDelegation(container);
  }

  function renderReaderEndQuiz(risalah) {
    const mount = document.getElementById('readerEndQuiz');
    if (!mount || !risalah) return;
    const gid = risalah.id;
    const g = getGroupMeta(gid);
    const items = getGroupItems(gid);
    if (!items.length) { mount.innerHTML = ''; return; }
    const st = computeGroupStats(gid);
    const isLastSec = state.currentSectionIndex >= (risalah.sections?.length || 1) - 1;
    const expanded = readerQuizExpanded[gid] !== undefined ? readerQuizExpanded[gid] : isLastSec;
    const schemaOpen = Boolean(st.allDone && readerSchemaOpen[gid]);

    mount.innerHTML = `
      <section class="chapter-end-quiz-box" data-reader-quiz-group="${gid}" aria-label="Kuiz Tamat Risalah">
        <div class="chapter-end-quiz-head">
          <div>
            <span class="quiz-qnum">UJIAN PENGUKUHAN RISALAH · 5 JENIS SOALAN</span>
            <h3>${escHtml(g.title)}</h3>
            <p>Dijawab: <strong>${st.answered}/${st.total}</strong> · Skor: <strong>${st.correct}/${st.total} (${st.pct}%)</strong></p>
          </div>
          <div class="fq-head-actions">
            <button type="button" class="fq-btn" data-rq-toggle="${gid}">${expanded ? '▲ Tutup Soalan' : `📝 Jawab Soalan (${st.total})`}</button>
            <button type="button" class="fq-btn ${st.allDone ? (schemaOpen ? 'primary' : '') : 'is-locked'}" data-rq-schema="${gid}" aria-disabled="${st.allDone ? 'false' : 'true'}">${st.allDone ? (schemaOpen ? 'Tutup Skema' : '🔓 Skema Jawapan') : `🔒 Skema (${st.answered}/${st.total})`}</button>
            <button type="button" class="fq-btn primary" data-rq-open-tab="${gid}">📊 Tab Kuiz</button>
          </div>
        </div>
        ${expanded ? `<div style="margin-top:14px;">${schemaOpen ? renderSchemaCardHtml(gid, 'reader') : ''}<div class="fq-list">${renderQuizCardsHtml(items)}</div></div>` : ''}
      </section>
    `;

    mount.querySelector('[data-rq-toggle]')?.addEventListener('click', () => {
      readerQuizExpanded[gid] = !expanded;
      renderAllQuizViews();
    });
    mount.querySelector('[data-rq-schema]')?.addEventListener('click', () => {
      if (!st.allDone) { openQuizLockModal(gid); return; }
      readerSchemaOpen[gid] = !readerSchemaOpen[gid];
      readerQuizExpanded[gid] = true;
      renderAllQuizViews();
    });
    mount.querySelector('[data-rq-open-tab]')?.addEventListener('click', () => {
      quizState.groupId = gid;
      saveQuizState();
      switchViewMode('quiz');
    });
    bindQuizDelegation(mount);
  }

  function renderAllQuizViews() {
    const keepY = window.scrollY;
    renderQuizTab();
    renderReaderEndQuiz(getCurrentRisalah());
    requestAnimationFrame(() => {
      if (Math.abs(window.scrollY - keepY) > 2) window.scrollTo({ top: keepY, behavior: 'instant' });
    });
  }

  initApp();

  let allowProgrammaticCopy = false;

  function enableCopyProtection() {
    const isEditableTarget = (target) =>
      target instanceof Element &&
      Boolean(target.closest('input, textarea, select, [contenteditable="true"]'));

    const protectedMsg = 'ℹ️ Kandungan dilindungi. Sila baca secara terus dalam aplikasi 📖';

    const isInteractiveQuizTarget = (target) =>
      target instanceof Element &&
      Boolean(target.closest('[draggable="true"], .quiz-match-chip, .quiz-match-slot, .quiz-multi-row, .quiz-fill-select'));

    ['copy', 'cut', 'contextmenu', 'dragstart'].forEach((evt) => {
      document.addEventListener(evt, (e) => {
        if (allowProgrammaticCopy || isEditableTarget(e.target)) return;
        if (evt === 'dragstart' && isInteractiveQuizTarget(e.target)) return;
        e.preventDefault();
        if (evt === 'copy' || evt === 'cut' || evt === 'contextmenu') {
          showToast(protectedMsg);
        }
      });
    });

    document.addEventListener('selectstart', (e) => {
      if (allowProgrammaticCopy || isEditableTarget(e.target)) return;
      e.preventDefault();
    });

    document.addEventListener('keydown', (e) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      const key = String(e.key || '').toLowerCase();
      if (['c', 'x', 'a', 's', 'u'].includes(key)) {
        if ((key === 'c' || key === 'x' || key === 'a') && isEditableTarget(e.target)) {
          return;
        }
        e.preventDefault();
        showToast(protectedMsg);
      }
    });
  }

  function smartScrollToY(targetY) {
    const clamped = Math.max(0, Math.round(targetY));
    const dist = Math.abs(clamped - window.scrollY);
    window.scrollTo({ top: clamped, behavior: dist > 2200 ? 'instant' : 'smooth' });
  }

  function getStickyOffsetPx() {
    let bottom = 72;
    const hdr = document.querySelector('.app-header');
    if (hdr) {
      const style = getComputedStyle(hdr);
      if (style.position === 'sticky' || style.position === 'fixed') {
        bottom = Math.max(bottom, hdr.getBoundingClientRect().bottom);
      }
    }
    const rnav = document.querySelector('.risalah-nav');
    if (rnav) {
      const style = getComputedStyle(rnav);
      if (style.position === 'sticky' || style.position === 'fixed') {
        bottom = Math.max(bottom, rnav.getBoundingClientRect().bottom);
      }
    }
    return bottom;
  }

  function scrollToSubheadingBanner() {
    requestAnimationFrame(() => {
      const bannerElem = document.querySelector('.subheading-banner');
      if (bannerElem) {
        const y = bannerElem.getBoundingClientRect().top + window.scrollY;
        smartScrollToY(y - getStickyOffsetPx() - 12);
      } else {
        smartScrollToY(0);
      }
    });
  }

  function goHomeToFrontpage() {
    stopArabicSpeech();
    closeSidebar();
    switchViewMode('full', { scrollToTop: true, skipScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function syncHeaderHeight() {
    const hdr = document.querySelector('.app-header');
    if (hdr) {
      const h = Math.ceil(hdr.getBoundingClientRect().height);
      if (h > 0) document.documentElement.style.setProperty('--app-header-h', `${h}px`);
    }
  }

  function initApp() {
    enableCopyProtection();
    applyTheme(state.theme);
    applyFontSize(state.fontSize);
    syncHeaderHeight();
    const hdrEl = document.querySelector('.app-header');
    if (hdrEl && typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(syncHeaderHeight).observe(hdrEl);
    }
    window.addEventListener('resize', syncHeaderHeight, { passive: true });
    renderCurrentRisalah({ skipScroll: true });
    setupEventListeners();
    registerServiceWorker();
  }

  // Get Current Risalah Object
  function getCurrentRisalah() {
    return RISALAH_DATA.find(r => r.id === state.currentRisalahId) || RISALAH_DATA[0];
  }

    // Helpers: Anggaran Masa Bacaan, Penanda Terakhir Dibaca, Salin Teks Usrah
  function computeReadingMinutes(htmlStr) {
    if (!htmlStr) return 1;
    const plain = htmlStr.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const words = plain ? plain.split(' ').length : 0;
    return Math.max(1, Math.round(words / 180));
  }

  function cleanSectionTitle(rawTitle) {
    if (!rawTitle) return '';
    return rawTitle
      .replace(/^\s*\d+[\.\-\)]\s*/, '')
      .replace(/<[^>]+>/g, '')
      .replace(/\s*\([^)]*[\u0600-\u06FF][^)]*\)\s*/g, ' ')
      .replace(/\s+/g, ' ')
      .trim() || rawTitle.replace(/<[^>]+>/g, '').trim();
  }

  function updateResumeReadingPill() {
    if (!resumeReadingPill || !resumeReadingText) return;
    const lr = state.lastRead;
    if (!lr || !lr.risalahId) {
      resumeReadingPill.style.display = 'none';
      return;
    }
    const targetR = RISALAH_DATA.find(r => r.id === lr.risalahId);
    const shortName = targetR ? targetR.title.replace(/^Risalah\s+/i, '') : lr.risalahTitle;
    const fasalPad = String(lr.sectionNumber || (lr.sectionIndex + 1)).padStart(2, '0');
    const isSame = (lr.risalahId === state.currentRisalahId && lr.sectionIndex === state.currentSectionIndex);
    resumeReadingText.textContent = isSame
      ? `Terakhir Dibaca: Fasal ${fasalPad}`
      : `Sambung Terakhir: ${shortName} • F${fasalPad}`;
    resumeReadingPill.style.display = 'inline-flex';
  }

  function saveLastRead(risalah, secIdx) {
    if (!risalah || !risalah.sections || !risalah.sections[secIdx]) return;
    const sec = risalah.sections[secIdx];
    const record = {
      risalahId: risalah.id,
      risalahTitle: risalah.title,
      sectionIndex: secIdx,
      sectionNumber: sec.number || (secIdx + 1),
      sectionTitle: cleanSectionTitle(sec.title),
      updatedAt: Date.now()
    };
    state.lastRead = record;
    try {
      localStorage.setItem('risalah_last_read', JSON.stringify(record));
    } catch (e) { }
    updateResumeReadingPill();
  }

  function copyTextToClipboard(text, successMessage) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showToast(successMessage))
        .catch(() => fallbackCopyText(text, successMessage));
    } else {
      fallbackCopyText(text, successMessage);
    }
  }

  function fallbackCopyText(text, successMessage) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    allowProgrammaticCopy = true;
    try {
      document.execCommand('copy');
      showToast(successMessage);
    } catch (e) {
      showToast('Gagal menyalin teks ke papan keratan');
    } finally {
      allowProgrammaticCopy = false;
    }
    document.body.removeChild(ta);
  }

  function buildWhatsAppSummaryText(risalah, summaryItem, sec, idx) {
    const badge = (summaryItem && summaryItem.badge) ? summaryItem.badge : `FASAL ${String(idx + 1).padStart(2, '0')}`;
    const rawTitle = (summaryItem && summaryItem.title) ? summaryItem.title : (sec ? sec.title : '');
    const titlePlain = rawTitle.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    const rawBriefHtml = (summaryItem && summaryItem.brief) ? summaryItem.brief : '';

    const temp = document.createElement('div');
    temp.innerHTML = rawBriefHtml;

    const lines = [];
    lines.push(`📖 *INTISARI FASAL — RISALAH KAMI*`);
    lines.push(`📚 *${risalah.title}* (${risalah.arabic_title})`);
    lines.push(`📌 *${badge}:* ${titlePlain}`);
    lines.push('');

    // Extract plain paragraph(s) outside infographic
    const clone = temp.cloneNode(true);
    const infoBlocks = clone.querySelectorAll('.systems-infographic, .pedagogical-infographic-card');
    const extractedInfos = [];
    infoBlocks.forEach(block => {
      const bBadge = block.querySelector('.infographic-badge, .pedagogical-infographic-header, [class*="-badge"], [class*="-header"]');
      const bTitle = bBadge ? bBadge.textContent.replace(/\s+/g, ' ').trim() : '';
      const itemNodes = block.querySelectorAll('.sys-item, .infographic-item, [class*="-card"], [class*="-step"], [class*="-node"], [class*="-pillar"], [class*="-box"]');
      const points = [];
      itemNodes.forEach(node => {
        // Only leaf-like items that don't wrap other itemNodes
        if (node.querySelector('.sys-item, .infographic-item')) return;
        const txt = node.textContent.replace(/\s+/g, ' ').trim();
        if (txt && txt.length > 4 && !points.includes(txt)) {
          points.push(txt);
        }
      });
      if (points.length === 0) {
        // Fallback: split lines by direct children or text
        const fallbackTxt = block.textContent.replace(/\s+/g, ' ').trim();
        if (fallbackTxt) points.push(fallbackTxt);
      }
      extractedInfos.push({ title: bTitle, points });
      block.remove();
    });

    const prose = clone.textContent.replace(/\s+/g, ' ').trim();
    if (prose) {
      lines.push(prose);
      lines.push('');
    }

    extractedInfos.forEach(info => {
      if (info.title) {
        lines.push(`✨ *${info.title}*`);
      }
      info.points.slice(0, 12).forEach(pt => {
        lines.push(`• ${pt}`);
      });
      lines.push('');
    });

    lines.push('━━━━━━━━━━━━━━━━━━');
    lines.push('_Sumber: Tetralogi Fikrah Al-Imam Hasan al-Banna (PWA Risalah Kami)_');
    return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  }

  // Render Whole Risalah Context
  function renderCurrentRisalah(opts = {}) {
    stopArabicSpeech();
    const risalah = getCurrentRisalah();
    const rIdx = RISALAH_DATA.findIndex(r => r.id === state.currentRisalahId) + 1;

    // Pastikan butang tab aktif selari dengan risalah semasa
    risalahTabs.forEach(t => t.classList.toggle('active', t.dataset.risalah === state.currentRisalahId));

    // Pastikan index seksyen tidak melebihi julat
    if (state.currentSectionIndex >= risalah.sections.length || state.currentSectionIndex < 0) {
      state.currentSectionIndex = 0;
    }

    // 1. Update Hero Card
    heroTitle.textContent = risalah.title.toUpperCase();
    heroArabic.textContent = risalah.arabic_title;
    heroDesc.textContent = risalah.subtitle;

    metaFasalCount.textContent = `${risalah.sections_count} Bahagian Lengkap`;
    metaSubCount.textContent = `Risalah 0${rIdx} dari 04`;
    metaQuoteCount.textContent = `${risalah.quotes ? risalah.quotes.length : 10} Mutiara Hikmah`;

    // 2. Update Sidebar Title
    sidebarRisalahBadge.textContent = `RISALAH 0${rIdx}`;
    sidebarRisalahName.textContent = risalah.title;

    // 3. Render Sidebar Items
    renderSidebarChapters(risalah);

    // 4. Render Active View Secara Eksklusif
    switchViewMode(state.currentViewMode || 'full', {
      skipScroll: Boolean(opts && opts.skipScroll),
      scrollToTop: !(opts && opts.skipScroll)
    });
  }

  // Format teks Arab dalam tajuk fasal: bawa turun simbol kurungan '(' bersama teks ke bawah agar tidak terputus
  function formatTitleArabic(title) {
    if (!title) return '';
    // Buang sebarang tag HTML mentah sedia ada
    const clean = title.replace(/<[^>]+>/g, '').trim();

    // 1. Tajuk yang semata-mata kurungan, cth: "(هَلْ نَحْنُ قَوْمٌ عَمَلِيُّونَ؟)"
    if (clean.startsWith('(') && clean.endsWith(')')) {
      const inner = clean.slice(1, -1).trim();
      const innerFormatted = inner.replace(/([\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF][\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\s\.\,\?\:\!ـ\-]*[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]|[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF])/g, '<span class="arabic-inline-almarai" dir="rtl">$1</span>');
      return `<span class="title-sub-wrap"><span class="title-bracket">(</span>${innerFormatted}<span class="title-bracket">)</span></span>`;
    }

    // 2. Tajuk dwibahasa dengan kurungan di hujung: "Tajuk BM (Arab / Transliterasi)"
    const m = clean.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
    if (m) {
      const mainPart = m[1].trim();
      const parenContent = m[2].trim();
      const parenFormatted = parenContent.replace(/([\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF][\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\s\.\,\?\:\!ـ\-]*[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]|[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF])/g, '<span class="arabic-inline-almarai" dir="rtl">$1</span>');
      return `${mainPart} <span class="title-sub-wrap"><span class="title-bracket">(</span>${parenFormatted}<span class="title-bracket">)</span></span>`;
    }

    // 3. Tajuk tanpa kurungan luar, tetapi ada teks Arab
    return clean.replace(/([\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF][\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\s\.\,\?\:\!ـ\-]*[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]|[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF])/g, '<span class="arabic-inline-almarai" dir="rtl">$1</span>');
  }

  // Render Sidebar Chapters List
  function renderSidebarChapters(risalah, filterText = '') {
    chapterList.innerHTML = '';
    const q = filterText.toLowerCase().trim();

    risalah.sections.forEach((sec, idx) => {
      if (q && !sec.title.toLowerCase().includes(q)) return;

      const li = document.createElement('li');
      li.className = `chapter-item ${idx === state.currentSectionIndex ? 'active' : ''}`;
      const titleWithoutNum = sec.title.replace(/^\s*\d+[\.\-\)]\s*/, '');
      const isBookmarked = state.lastRead && state.lastRead.risalahId === risalah.id && state.lastRead.sectionIndex === idx;
      li.innerHTML = `
        <span class="ch-num">${String(sec.number).padStart(2, '0')}.</span>
        <span class="ch-title">${formatTitleArabic(titleWithoutNum)}</span>
        ${isBookmarked ? '<i class="fas fa-bookmark ch-last-icon" title="Penanda Terakhir Dibaca"></i>' : ''}
      `;
      li.addEventListener('click', () => {
        state.currentSectionIndex = idx;
        localStorage.setItem('risalah_active_section_idx', idx);
        const secItem = risalah.sections[idx];
        if (secItem) window.location.hash = secItem.id;
        switchViewMode('full', { scrollTarget: 'banner' });
        closeSidebar();
      });
      chapterList.appendChild(li);
    });

    if (chapterList.children.length === 0) {
      chapterList.innerHTML = '<li class="text-muted" style="padding:10px;font-size:0.8rem;">Tiada tajuk berpadanan.</li>';
    }
  }

  // Render Active Section Content (Bilingual M/A | BM | BA)
  function isArabicShortHeading(txt) {
    const t = (txt || '').trim();
    if (!t || t.length > 62) return false;
    if (/[،.؟!]$/.test(t) && t.length > 35) return false;
    if (t.startsWith('(') || t.startsWith('ـ') || t.startsWith('1 ') || t.startsWith('2 ')) return false;
    return !/\s+(أن|إن|في|على|من|إلى|التي|الذي|وإن|فإن)\s+/.test(t) || t.length < 36;
  }

  function formatDisplayArabic(txt) {
    const raw = (txt || '').trim();
    return state.showTasykil ? raw : stripHarakat(raw);
  }

  function syncBilingualToolbar() {
    const tb = document.getElementById('bilingualToolbar');
    if (tb) {
      tb.querySelectorAll('.lang-mode-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === state.langMode);
      });
    }
    const grid = activeChapterContent ? activeChapterContent.querySelector('.bilingual-reader-grid') : null;
    if (grid) {
      grid.setAttribute('data-lang', state.langMode);
    }
    const tkBtn = document.getElementById('tasykilToggleBtn');
    if (tkBtn) {
      tkBtn.textContent = state.showTasykil ? 'Tasykil: HIDUP' : 'Tasykil: PADAM';
      tkBtn.classList.toggle('is-active', state.showTasykil);
    }
    const allBtn = document.getElementById('btnListenAllArabic');
    if (allBtn) {
      allBtn.textContent = arSectionPlaylist.active ? '⏹ Henti Arab' : '▶ Dengar Arab';
      allBtn.classList.toggle('is-playing', arSectionPlaylist.active);
    }
  }

  function stopArSectionPlaylist() {
    if (arSectionPlaylist.timer) {
      clearTimeout(arSectionPlaylist.timer);
      arSectionPlaylist.timer = null;
    }
    arSectionPlaylist.active = false;
    document.querySelectorAll('.risalah-ar-para-row.is-speaking').forEach(el => el.classList.remove('is-speaking'));
    syncBilingualToolbar();
  }

  function playArSectionAt(pos) {
    if (!arSectionPlaylist.active || pos >= arSectionPlaylist.items.length) {
      stopArSectionPlaylist();
      return;
    }
    arSectionPlaylist.index = pos;
    const item = arSectionPlaylist.items[pos];
    document.querySelectorAll('.risalah-ar-para-row.is-speaking').forEach(el => el.classList.remove('is-speaking'));
    if (item.el) {
      item.el.classList.add('is-speaking');
      try { item.el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (_) {}
    }
    syncBilingualToolbar();
    speakArabicText(item.raw, null, () => {
      if (!arSectionPlaylist.active) return;
      arSectionPlaylist.timer = setTimeout(() => playArSectionAt(pos + 1), 280);
    });
  }

  function toggleListenAllArabicSection() {
    if (arSectionPlaylist.active) {
      stopArabicSpeech();
      return;
    }
    const rows = Array.from(document.querySelectorAll('.risalah-col-ar .risalah-ar-para-row[data-raw-ar]'));
    if (!rows.length) {
      showToast('Tiada teks Arab tersedia untuk fasal ini.');
      return;
    }
    stopArabicSpeech();
    arSectionPlaylist.active = true;
    arSectionPlaylist.items = rows.map(el => ({ el, raw: el.dataset.rawAr || '' }));
    arSectionPlaylist.index = 0;
    playArSectionAt(0);
  }

  function renderActiveSection(opts = {}) {
    stopArabicSpeech();
    const risalah = getCurrentRisalah();
    const sec = risalah.sections[state.currentSectionIndex];
    if (!sec) return;

    // Update Subheading Banner
    bannerSectionNumber.textContent = `FASAL ${String(sec.number).padStart(2, '0')} / ${String(risalah.sections.length).padStart(2, '0')}`;
    if (bannerReadingTime) {
      const mins = computeReadingMinutes(sec.html);
      bannerReadingTime.innerHTML = `<i class="far fa-clock"></i> ~${mins} minit bacaan`;
    }

    // Ekstrak teks Arab dari tajuk fasal jika ada (cth: (المصارحة - Al-Muṣāraḥah) atau (المقياس))
    const arMatch = sec.title.match(/([\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF][\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\s\.\,\?\:\!ـ\-]*[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]|[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF])/);
    bannerArabicGold.textContent = arMatch ? arMatch[0].trim() : (sec.title_ar || risalah.arabic_title);

    // Tajuk bersih BM di bawah banner (buang nombor pendua dan kurungan Arab)
    const cleanHeading = sec.title
      .replace(/^\s*\d+[\.\-\)]\s*/, '')
      .replace(/\s*\([^)]*[\u0600-\u06FF][^)]*\)\s*/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    activeSectionHeading.textContent = cleanHeading || sec.title;

    // Render Bilingual Layout (BM + Arabic)
    const arParas = Array.isArray(sec.arabic_paragraphs) ? sec.arabic_paragraphs : [];
    const arColHtml = arParas.length
      ? `
        <div class="risalah-ar-col-header">
          <span>النَّصُّ الْعَرَبِيُّ الْأَصْلِيُّ</span>
          <span style="font-family:var(--font-sans);font-size:0.75rem;color:var(--text-muted);">${arParas.length} perenggan</span>
        </div>
        ${arParas.map((rawPara, pIdx) => {
          const disp = escHtml(formatDisplayArabic(rawPara));
          if (isArabicShortHeading(rawPara) && pIdx === 0 || (isArabicShortHeading(rawPara) && rawPara.length < 40 && !rawPara.includes('(') && !rawPara.includes(':'))) {
            return `<div class="risalah-ar-heading-row" data-raw-ar="${escHtml(rawPara)}">${disp}</div>`;
          }
          return `
            <div class="risalah-ar-para-row" data-ar-idx="${pIdx}" data-raw-ar="${escHtml(rawPara)}">
              <div class="risalah-ar-para-text">${disp}</div>
              <button type="button" class="risalah-ar-speak-btn" title="Dengar perenggan Arab">🔊</button>
            </div>
          `;
        }).join('')}
      `
      : `<div class="risalah-ar-para-row"><div class="risalah-ar-para-text" style="text-align:center;color:var(--text-muted);">Teks Arab penuh sedang diselaraskan.</div></div>`;

    activeChapterContent.innerHTML = `
      <div class="bilingual-reader-grid" data-lang="${escHtml(state.langMode)}">
        <div class="risalah-col-ms">${sec.html}</div>
        <div class="risalah-col-ar" dir="rtl" lang="ar">${arColHtml}</div>
      </div>
    `;

    // Bind per-paragraph Arabic TTS buttons
    activeChapterContent.querySelectorAll('.risalah-ar-para-row .risalah-ar-speak-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const row = btn.closest('.risalah-ar-para-row');
        if (!row) return;
        stopArSectionPlaylist();
        document.querySelectorAll('.risalah-ar-para-row.is-speaking').forEach(el => el.classList.remove('is-speaking'));
        row.classList.add('is-speaking');
        speakArabicText(row.dataset.rawAr || '', null, () => {
          row.classList.remove('is-speaking');
        });
      });
    });

    // Safety pass: Pastikan sebarang teks Arab dalam tajuk (h1-h6) berformat Almarai Gold
    activeChapterContent.querySelectorAll('.risalah-col-ms h1, .risalah-col-ms h2, .risalah-col-ms h3, .risalah-col-ms h4, .risalah-col-ms h5, .risalah-col-ms h6').forEach(el => {
      if (/[\u0600-\u06FF]/.test(el.innerHTML) && !el.querySelector('.arabic-inline-almarai')) {
        el.innerHTML = el.innerHTML.replace(/([\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF][\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\s\.\,\?\:\!ـ\-]*[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]|[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF])/g, '<span class="arabic-inline-almarai" dir="rtl">$1</span>');
      }
    });

    syncBilingualToolbar();

    // Highlight in sidebar & update Last Read marker
    saveLastRead(risalah, state.currentSectionIndex);
    const items = chapterList.querySelectorAll('.chapter-item');
    items.forEach((item, idx) => {
      item.classList.toggle('active', idx === state.currentSectionIndex);
      const oldIcon = item.querySelector('.ch-last-icon');
      if (oldIcon) oldIcon.remove();
      if (idx === state.currentSectionIndex) {
        const bIcon = document.createElement('i');
        bIcon.className = 'fas fa-bookmark ch-last-icon';
        bIcon.title = 'Sedang / Terakhir Dibaca';
        item.appendChild(bIcon);
      }
    });

    // Pager controls
    updatePager(risalah);
    renderReaderEndQuiz(risalah);

    // Scroll to section banner when navigating sections
    if (opts && opts.scrollToBanner) {
      scrollToSubheadingBanner();
    }
  }

  // Pager Update
  function updatePager(risalah) {
    const total = risalah.sections.length;
    const current = state.currentSectionIndex;

    // Prev
    if (current > 0) {
      prevChapterBtn.disabled = false;
      prevChapterTitle.innerHTML = formatTitleArabic(risalah.sections[current - 1].title);
    } else {
      prevChapterBtn.disabled = true;
      prevChapterTitle.textContent = 'Permulaan Risalah';
    }

    // Next
    if (current < total - 1) {
      nextChapterBtn.disabled = false;
      nextChapterTitle.innerHTML = formatTitleArabic(risalah.sections[current + 1].title);
    } else {
      nextChapterBtn.disabled = true;
      nextChapterTitle.textContent = 'Akhir Risalah';
    }
  }

  // Render Summary View
  function renderSummary(risalah) {
    summaryGrid.innerHTML = '';
    if (!risalah.summary || risalah.summary.length === 0) {
      summaryGrid.innerHTML = '<p class="text-muted" style="padding:1.5rem;">Tiada ringkasan khusus untuk risalah ini.</p>';
      return null;
    }

    let activeCard = null;

    risalah.summary.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = 'summary-card';

      const targetSecIdx = (item.start_sec !== undefined) ? item.start_sec : idx;
      const isCurrentActive = (targetSecIdx === state.currentSectionIndex);

      if (isCurrentActive) {
        card.classList.add('active-highlight-card');
        activeCard = card;
      }

      const headerBadge = item.badge || `FASAL ${String(idx + 1).padStart(2, '0')}`;
      card.innerHTML = `
        <div class="summary-card-header">
          <span>${headerBadge}</span>
          ${isCurrentActive ? '<span class="active-reading-indicator"><i class="fas fa-bookmark"></i> SEDANG DIBACA</span>' : ''}
        </div>
        <h4>${formatTitleArabic(item.title)}</h4>
        <div class="summary-card-brief">${item.brief}</div>
        <div class="summary-card-actions">
          <button type="button" class="summary-copy-wa-btn" title="Salin teks ringkasan mesra WhatsApp / Telegram">
            <i class="fab fa-whatsapp"></i> Salin Teks Usrah
          </button>
        </div>
      `;
      const copyWaBtn = card.querySelector('.summary-copy-wa-btn');
      if (copyWaBtn) {
        copyWaBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const targetSec = risalah.sections[targetSecIdx];
          const txt = buildWhatsAppSummaryText(risalah, item, targetSec, targetSecIdx);
          copyTextToClipboard(txt, 'Intisari Usrah disalin ke papan keratan!');
        });
      }
      card.addEventListener('click', () => {
        state.currentSectionIndex = targetSecIdx;
        switchViewMode('full');
        renderActiveSection();
      });
      summaryGrid.appendChild(card);
    });

    return activeCard;
  }

  // ── ARABIC TTS ENGINE (MUTIARA HIKMAH) ────────────────────────────────────
  function getVoiceScore(v) {
    const name = (v.name || '').toLowerCase();
    const lang = (v.lang || '').toLowerCase().replace('_', '-');
    const isOnline = /online|natural/.test(name);
    if (/hamed/.test(name) && isOnline) return 1;
    if (/zariyah|salma|shakir|bassel|hamdan|omar|layla/.test(name) && isOnline) return 2;
    if (isOnline) return 3;
    if (/maged|tarik|laila/.test(name)) return 4;
    if (/google/.test(name)) return 5;
    if (/hamed/.test(name)) return 6;
    if (/naayf|zariyah|salma|shakir/.test(name)) return 7;
    if (lang === 'ar-sa') return 8;
    return 9;
  }

  function getArabicVoices() {
    if (!('speechSynthesis' in window)) return [];
    return (window.speechSynthesis.getVoices() || [])
      .filter(v => {
        const lang = (v.lang || '').toLowerCase().replace('_', '-');
        const name = (v.name || '').toLowerCase();
        return lang.startsWith('ar') || /arabic|hamed|zariyah|shakir|naayf|tariq|salma/.test(name);
      })
      .sort((a, b) => getVoiceScore(a) - getVoiceScore(b));
  }

  function pickArabicVoice() {
    const list = getArabicVoices();
    if (!list.length) return null;
    if (state.arVoice) {
      const match = list.find(v => v.name === state.arVoice);
      if (match) return match;
    }
    return list[0];
  }

  function stripHarakat(text) {
    return String(text || '').replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '');
  }

  function isBasmalahText(text) {
    const plain = stripHarakat(text).replace(/[^\u0621-\u064A\s]/g, '').trim();
    return plain === 'بسم الله الرحمن الرحيم' || plain === 'بسم الله الرحمان الرحيم';
  }

  function cleanTtsArabic(raw, isOnlineNeural = false) {
    let s = String(raw || '')
      .replace(/[\u0640\u06D6-\u06ED\u06DD﴿﴾۝«»*•\[\]()]/g, ' ')
      .replace(/\u0671/g, '\u0627')
      .replace(/إِلَ?\u0670ه/g, 'إِلَاه')
      .replace(/\u0649\u0670/g, '\u0649')
      .replace(/([\u064B-\u0650])\u0651/g, '\u0651$1')
      .replace(/\u0627\u0644\u0631\u0651\u064E\u062D\u0652\u0645\u064E?\u0670\u0646([\u064E\u064F\u0650]?)/g, isOnlineNeural ? 'الرَّحْمَن$1' : 'الرَّحْمَان$1')
      .replace(/\u064E?\u0670/g, '\u064E')
      .replace(/\u0627\u064B/g, '\u064B\u0627')
      .replace(/\.{2,}|—|–/g, '، ')
      .replace(/([،؛:؟!.])([^\s])/g, '$1 $2')
      .replace(/\s+/g, ' ')
      .trim();

    if (isBasmalahText(s)) {
      s = isOnlineNeural
        ? 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمْ.'
        : 'بِسْمِ اللَّهِ الرَّحْمَانِ الرَّحِيمْ.';
    }

    if (!isOnlineNeural) {
      s = s
        .replace(/\u0629\u064B(?=\s+[\u0621-\u064A])/g, '\u062A\u064B\u0627')
        .replace(/\u0629([\u064E\u064F\u0650\u064C\u064D])(?=\s+[\u0621-\u064A])/g, '\u062A$1');
    }
    return s;
  }

  function splitSpeechChunks(text, isOnlineNeural = false) {
    const cleaned = cleanTtsArabic(text, isOnlineNeural);
    if (!cleaned) return [];
    const parts = cleaned.split(/(?<=[.!?؟،؛:])\s+/);
    const out = [];
    for (const p of parts) {
      if (p.length <= 155) {
        out.push(p);
      } else {
        let buf = '';
        for (const w of p.split(' ')) {
          if ((buf + ' ' + w).length > 150) {
            if (buf) out.push(buf.trim());
            buf = w;
          } else {
            buf = buf ? `${buf} ${w}` : w;
          }
        }
        if (buf) out.push(buf.trim());
      }
    }
    return out;
  }

  function clearQuotePlaylistTimer() {
    if (quotePlaylist.timer) {
      clearTimeout(quotePlaylist.timer);
      quotePlaylist.timer = null;
    }
  }

  function syncQuoteAudioUI() {
    document.querySelectorAll('.quote-card[data-quote-idx]').forEach(card => {
      const idx = Number(card.dataset.quoteIdx);
      const on = state.speakingQuoteIdx === idx;
      card.classList.toggle('is-speaking', on);
      const btn = card.querySelector('.listen-btn');
      if (btn) {
        btn.classList.toggle('speaking', on);
        btn.innerHTML = on
          ? '<i class="fas fa-stop"></i> Henti'
          : '<i class="fas fa-volume-high"></i> Dengar';
      }
    });
    const total = document.querySelectorAll('.quote-card[data-quote-idx][data-has-ar="1"]').length;
    const playAllBtn = document.getElementById('btnPlayAllQuotes');
    const prevBtn = document.getElementById('btnPrevQuoteAudio');
    const nextBtn = document.getElementById('btnNextQuoteAudio');
    const statusEl = document.getElementById('quotePlayStatus');
    if (playAllBtn) {
      const active = quotePlaylist.active || state.speakingQuoteIdx !== null;
      playAllBtn.classList.toggle('speaking', active);
      playAllBtn.innerHTML = active
        ? '<i class="fas fa-stop"></i> Henti Bacaan'
        : `<i class="fas fa-play"></i> Dengar Semua (${total})`;
    }
    if (prevBtn) prevBtn.disabled = !total;
    if (nextBtn) nextBtn.disabled = !total;
    if (statusEl) {
      if (quotePlaylist.active && quotePlaylist.list.length) {
        const qNum = quotePlaylist.list[quotePlaylist.index].idx + 1;
        statusEl.textContent = `Sedang membaca #${quotePlaylist.index + 1}/${quotePlaylist.list.length} (HIKMAH ${String(qNum).padStart(2, '0')})`;
      } else if (state.speakingQuoteIdx !== null) {
        statusEl.textContent = `Sedang membaca HIKMAH ${String(state.speakingQuoteIdx + 1).padStart(2, '0')}`;
      } else {
        statusEl.textContent = `${total} mutiara Arab bertasykil sedia didengar`;
      }
    }
  }

  var R2_AUDIO_BASE = 'https://pub-b787df2470f24616a37ee7897414a45b.r2.dev/08-risalah-kami';
  var r2AudioKeys = new Set();
  var ttsAudio = null;

  function getTtsAudio() {
    if (!ttsAudio) {
      ttsAudio = new Audio();
      ttsAudio.preload = 'auto';
    }
    return ttsAudio;
  }

  function audioHashKey(raw) {
    const s = String(raw || '').replace(/\s+/g, ' ').trim();
    let h1 = 0x811c9dc5;
    let h2 = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) {
      const c = s.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
      h2 = Math.imul(h2 ^ (c + i), 0x85ebca6b) >>> 0;
    }
    return h1.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0');
  }

  async function loadR2AudioManifest() {
    try {
      const resp = await fetch(`${R2_AUDIO_BASE}/manifest.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!resp.ok) return;
      const payload = await resp.json();
      if (payload && Array.isArray(payload.keys)) {
        r2AudioKeys = new Set(payload.keys);
        if (state.currentViewMode === 'quotes') renderQuotesVoiceBar();
      }
    } catch (_) {}
  }

  function stopR2Audio() {
    if (!ttsAudio) return;
    ttsAudio.onended = null;
    ttsAudio.onerror = null;
    try {
      ttsAudio.pause();
      if (ttsAudio.getAttribute('src')) {
        ttsAudio.removeAttribute('src');
        ttsAudio.load();
      }
    } catch (_) {}
  }

  function stopArabicSpeech() {
    clearQuotePlaylistTimer();
    quotePlaylist.active = false;
    if (arSectionPlaylist.timer) {
      clearTimeout(arSectionPlaylist.timer);
      arSectionPlaylist.timer = null;
    }
    arSectionPlaylist.active = false;
    document.querySelectorAll('.risalah-ar-para-row.is-speaking').forEach(el => el.classList.remove('is-speaking'));
    state.ttsSessionId++;
    state.speakingQuoteIdx = null;
    currentArabicUtterance = null;
    stopR2Audio();
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
    syncQuoteAudioUI();
    syncBilingualToolbar();
  }

  function speakArabicText(arText, qIdx, onDone = null) {
    const key = audioHashKey(arText);
    const hasR2 = Boolean(key && r2AudioKeys.has(key));
    if (!hasR2 && !('speechSynthesis' in window)) {
      showToast('Pelayar ini tidak menyokong bacaan suara Arab.');
      return;
    }
    const voice = pickArabicVoice();
    const synth = ('speechSynthesis' in window) ? window.speechSynthesis : null;
    const wasBusy = synth ? (synth.speaking || synth.pending) : false;
    clearQuotePlaylistTimer();
    state.ttsSessionId++;
    stopR2Audio();
    if (synth) {
      try { synth.cancel(); } catch (_) {}
      try { if (synth.paused) synth.resume(); } catch (_) {}
    }

    const myId = state.ttsSessionId;
    if (hasR2) {
      state.speakingQuoteIdx = qIdx;
      syncQuoteAudioUI();
      const audio = getTtsAudio();
      audio.src = `${R2_AUDIO_BASE}/${key}.mp3`;
      audio.playbackRate = state.ttsRate || 0.95;
      audio.onended = () => {
        if (myId === state.ttsSessionId) {
          state.speakingQuoteIdx = null;
          syncQuoteAudioUI();
          if (typeof onDone === 'function') onDone();
        }
      };
      audio.onerror = () => {
        if (myId !== state.ttsSessionId) return;
        if (synth && getArabicVoices().length) {
          startSynth();
          return;
        }
        stopArabicSpeech();
        showToast('Gagal memuat audio Arab dari R2 — semak sambungan internet.');
      };
      const p = audio.play();
      if (p && typeof p.catch === 'function') p.catch(() => { if (audio.onerror) audio.onerror(); });
      return;
    }

    const startSynth = () => {
      if (!synth) { stopArabicSpeech(); return; }
      const isOnlineNeural = !!(voice && /online|natural/i.test(voice.name || ''));
      const chunks = splitSpeechChunks(arText, isOnlineNeural);
      if (!chunks.length) {
        state.speakingQuoteIdx = null;
        syncQuoteAudioUI();
        return;
      }
      state.speakingQuoteIdx = qIdx;
      syncQuoteAudioUI();

      let ci = 0;
      const next = () => {
        if (myId !== state.ttsSessionId || ci >= chunks.length) {
          currentArabicUtterance = null;
          if (myId === state.ttsSessionId) {
            state.speakingQuoteIdx = null;
            syncQuoteAudioUI();
            if (typeof onDone === 'function') onDone();
          }
          return;
        }
        const chunkText = chunks[ci++];
        const u = new SpeechSynthesisUtterance(chunkText);
        currentArabicUtterance = u;
        if (voice) u.voice = voice;
        u.lang = (voice && voice.lang) ? voice.lang : 'ar-SA';
        u.rate = isBasmalahText(chunkText) ? Math.min(state.ttsRate, 0.88) : state.ttsRate;
        u.onend = next;
        u.onerror = e => {
          if (currentArabicUtterance === u) currentArabicUtterance = null;
          if (myId !== state.ttsSessionId) return;
          if (e && (e.error === 'canceled' || e.error === 'interrupted')) return;
          stopArabicSpeech();
          showToast('Suara Arab gagal dimainkan. Guna Chrome, Firefox atau Edge (elak Samsung/Mi Browser) & aktifkan pek Arabic di Tetapan TTS telefon.');
        };
        try { if (synth.paused) synth.resume(); } catch {}
        synth.speak(u);
      };
      if (wasBusy) { setTimeout(next, 60); } else { next(); }
    };
    startSynth();
  }

  function getPlayableQuoteItems() {
    const out = [];
    document.querySelectorAll('.quote-card[data-quote-idx][data-has-ar="1"]').forEach(card => {
      out.push({ idx: Number(card.dataset.quoteIdx), text: card.dataset.arText || '' });
    });
    return out;
  }

  function playQuotePlaylistAt(pos) {
    if (!quotePlaylist.list.length) return;
    const bounded = Math.max(0, Math.min(pos, quotePlaylist.list.length - 1));
    quotePlaylist.index = bounded;
    const item = quotePlaylist.list[bounded];
    const card = document.querySelector(`.quote-card[data-quote-idx="${item.idx}"]`);
    if (card) {
      try { card.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (_) {}
    }
    speakArabicText(item.text, item.idx, () => {
      if (!quotePlaylist.active) return;
      const nxt = quotePlaylist.index + 1;
      if (nxt >= quotePlaylist.list.length) {
        quotePlaylist.active = false;
        syncQuoteAudioUI();
        showToast('Selesai membacakan semua mutiara hikmah.');
        return;
      }
      clearQuotePlaylistTimer();
      quotePlaylist.timer = setTimeout(() => {
        if (quotePlaylist.active) playQuotePlaylistAt(nxt);
      }, 650);
    });
  }

  function renderQuotesVoiceBar() {
    const bar = document.getElementById('quotesVoiceBar');
    if (!bar) return;
    const hasR2 = r2AudioKeys.size > 0;
    if (!('speechSynthesis' in window) && !hasR2) {
      bar.style.display = 'none';
      return;
    }
    bar.style.display = 'flex';
    const voices = getArabicVoices();
    const chosen = pickArabicVoice();
    const total = getPlayableQuoteItems().length;
    const rateOpts = [0.85, 0.95, 1.1].map(r =>
      `<option value="${r}" ${state.ttsRate === r ? 'selected' : ''}>${r === 0.85 ? 'Perlahan' : r === 0.95 ? 'Biasa' : 'Pantas'} (${r}x)</option>`
    ).join('');

    bar.innerHTML = `
      <div class="voice-playlist-controls">
        <button type="button" class="quote-action-btn" id="btnPrevQuoteAudio" title="Mutiara sebelumnya"><i class="fas fa-backward-step"></i></button>
        <button type="button" class="quote-action-btn" id="btnPlayAllQuotes"><i class="fas fa-play"></i> Dengar Semua (${total})</button>
        <button type="button" class="quote-action-btn" id="btnNextQuoteAudio" title="Mutiara seterusnya"><i class="fas fa-forward-step"></i></button>
      </div>
      <span class="quote-audio-status" id="quotePlayStatus"></span>
      ${(voices.length || hasR2)
        ? `<span>🎙️ <strong>Suara Arab:</strong></span>
           <select id="selRisalahArVoice" aria-label="Pilih suara Arab">${voices.length
             ? voices.map(v => {
                 const lbl = v.name.replace(/Microsoft |Online \(Natural\) - /g, '');
                 const sel = chosen && v.name === chosen.name ? 'selected' : '';
                 return `<option value="${v.name.replace(/"/g, '&quot;')}" ${sel}>${lbl} (${v.lang})</option>`;
               }).join('')
             : `<option value="">Audio Awan R2 (Hamed ar-SA · ${r2AudioKeys.size} segmen)</option>`}</select>
           <select id="selRisalahArRate" aria-label="Kelajuan bacaan">${rateOpts}</select>`
        : '<span>ℹ️ Tip: Guna pelayar Chrome, Firefox atau Edge (elak Samsung/Mi Browser) &amp; aktifkan pek Arab di Tetapan TTS telefon.</span>'}
    `;

    document.getElementById('selRisalahArVoice')?.addEventListener('change', e => {
      state.arVoice = e.target.value;
      localStorage.setItem('risalah_ar_voice', state.arVoice);
    });
    document.getElementById('selRisalahArRate')?.addEventListener('change', e => {
      state.ttsRate = Number(e.target.value) || 0.95;
      localStorage.setItem('risalah_tts_rate', String(state.ttsRate));
      if (ttsAudio && !ttsAudio.paused) ttsAudio.playbackRate = state.ttsRate;
    });
    document.getElementById('btnPlayAllQuotes')?.addEventListener('click', () => {
      if (quotePlaylist.active || state.speakingQuoteIdx !== null) {
        stopArabicSpeech();
        return;
      }
      const list = getPlayableQuoteItems();
      if (!list.length) {
        showToast('Tiada teks Arab ditemui dalam mutiara hikmah ini.');
        return;
      }
      quotePlaylist.list = list;
      quotePlaylist.active = true;
      playQuotePlaylistAt(0);
    });
    document.getElementById('btnPrevQuoteAudio')?.addEventListener('click', () => {
      const list = getPlayableQuoteItems();
      if (!list.length) return;
      quotePlaylist.list = list;
      const pos = quotePlaylist.active ? Math.max(0, quotePlaylist.index - 1) : 0;
      quotePlaylist.active = true;
      playQuotePlaylistAt(pos);
    });
    document.getElementById('btnNextQuoteAudio')?.addEventListener('click', () => {
      const list = getPlayableQuoteItems();
      if (!list.length) return;
      quotePlaylist.list = list;
      const pos = quotePlaylist.active ? Math.min(list.length - 1, quotePlaylist.index + 1) : 0;
      quotePlaylist.active = true;
      playQuotePlaylistAt(pos);
    });
    syncQuoteAudioUI();
  }

  // Render Quotes View
  function renderQuotes(risalah) {
    quotesGrid.innerHTML = '';
    const hasRich = risalah.golden_quotes_rich && risalah.golden_quotes_rich.length > 0;
    const quotesList = hasRich ? risalah.golden_quotes_rich : (risalah.quotes || []);

    if (quotesList.length === 0) {
      quotesGrid.innerHTML = '<p class="text-muted" style="padding:1.5rem;">Tiada mutiara kata direkodkan untuk risalah ini.</p>';
      renderQuotesVoiceBar();
      return;
    }

    quotesList.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = 'quote-card';
      card.dataset.quoteIdx = String(idx);

      let quoteText = '';
      let themeTag = '';
      let arSnippet = '';
      let arRaw = '';
      let refFasal = '';

      let fontClass = 'font-amiri-style';
      let fontBadge = '';

      if (state.quoteFontMode === 'compare') {
        if (idx % 2 === 0) {
          fontClass = 'font-almarai-style';
          fontBadge = `<span class="quote-font-badge badge-almarai"><i class="fas fa-font"></i> Font 1: Almarai Gold</span>`;
        } else {
          fontClass = 'font-amiri-style';
          fontBadge = `<span class="quote-font-badge badge-amiri"><i class="fas fa-pen-nib"></i> Font 2: Amiri Gold</span>`;
        }
      } else if (state.quoteFontMode === 'amiri') {
        fontClass = 'font-amiri-style';
      } else if (state.quoteFontMode === 'almarai') {
        fontClass = 'font-almarai-style';
      }

      if (hasRich) {
        quoteText = item.quote;
        themeTag = `<span class="quote-theme-badge"><i class="fas fa-sparkles"></i> ${(item.theme || item.badge)}</span>`;
        arRaw = (item.ar_snippet || item.quote_ar || '').trim();
        if (arRaw) {
          arSnippet = `<div class="quote-ar-snippet ${fontClass}" dir="rtl" lang="ar">${arRaw}</div>`;
        }
        refFasal = `<div class="quote-fasal-ref"><i class="fas fa-bookmark ref-icon"></i> ${item.fasal || item.source || risalah.title}</div>`;
      } else {
        quoteText = typeof item === 'string' ? item : item.quote;
        themeTag = `<span class="quote-theme-badge">HIKMAH 0${idx + 1}</span>`;
      }

      card.dataset.hasAr = arRaw ? '1' : '0';
      if (arRaw) card.dataset.arText = arRaw;

      card.innerHTML = `
        <div class="quote-card-header">
          <span class="quote-number">HIKMAH ${String(idx + 1).padStart(2, '0')}</span>
          ${themeTag}
          ${fontBadge}
        </div>
        ${arSnippet}
        <div class="quote-text">"${quoteText}"</div>
        ${refFasal}
        <div class="quote-actions">
          ${arRaw ? `<button type="button" class="quote-action-btn listen-btn" data-speak-idx="${idx}" title="Dengar bacaan teks Arab Fusha"><i class="fas fa-volume-high"></i> Dengar</button>` : ''}
          <button type="button" class="quote-action-btn copy-btn"><i class="fas fa-copy"></i> Salin</button>
          <button type="button" class="quote-action-btn share-btn"><i class="fas fa-share-nodes"></i> Kongsi</button>
        </div>
      `;

      // Listen Action (Arabic TTS)
      const listenBtn = card.querySelector('.listen-btn');
      if (listenBtn && arRaw) {
        listenBtn.addEventListener('click', () => {
          if (state.speakingQuoteIdx === idx) {
            stopArabicSpeech();
            return;
          }
          quotePlaylist.active = false;
          speakArabicText(arRaw, idx);
        });
      }

      // Copy Action
      card.querySelector('.copy-btn').addEventListener('click', () => {
        const fullShare = `"${quoteText}"\n— Al-Imam Hasan al-Banna (${hasRich ? item.fasal : risalah.title})`;
        navigator.clipboard.writeText(fullShare)
          .then(() => showToast('Mutiara kata berjaya disalin!'))
          .catch(() => showToast('Gagal menyalin teks'));
      });

      // Share Action
      card.querySelector('.share-btn').addEventListener('click', () => {
        const fullShare = `"${quoteText}"\n— Al-Imam Hasan al-Banna (${hasRich ? item.fasal : risalah.title})`;
        if (navigator.share) {
          navigator.share({
            title: `Mutiara Hikmah: ${hasRich ? (item.theme || item.badge) : risalah.title}`,
            text: fullShare,
            url: window.location.href
          }).catch(() => { });
        } else {
          navigator.clipboard.writeText(fullShare);
          showToast('Pautan disalin ke papan keratan');
        }
      });

      quotesGrid.appendChild(card);
    });
    renderQuotesVoiceBar();
  }

  // Switch View Mode (Full, Summary, Quotes, Ummah_PBI, Modul, Glosari, Arkib, Quiz)
  function jumpToRisalahSection(risalahId, sectionIdx) {
    const targetIdx = Math.max(0, parseInt(sectionIdx, 10) || 0);
    state.currentRisalahId = risalahId || state.currentRisalahId;
    state.currentSectionIndex = targetIdx;
    localStorage.setItem('risalah_active_id', state.currentRisalahId);
    localStorage.setItem('risalah_active_section_idx', state.currentSectionIndex);
    risalahTabs.forEach(t => t.classList.toggle('active', t.dataset.risalah === state.currentRisalahId));
    const curR = getCurrentRisalah();
    const curSec = curR && curR.sections[state.currentSectionIndex];
    if (curSec) window.location.hash = curSec.id;
    switchViewMode('full', { scrollTarget: 'banner' });
    renderCurrentRisalah({ skipScroll: true });
    scrollToSubheadingBanner();
  }

  function renderModulView() {
    if (!modulGrid) return;
    const extras = window.RISALAH_EXTRAS || {};
    const infos = Array.isArray(extras.infographics) ? extras.infographics : [];
    const mods = Array.isArray(extras.modules) ? extras.modules : [];
    const filteredMods = extrasState.modRisalah === 'all'
      ? mods
      : mods.filter(m => m.risalahId === extrasState.modRisalah);

    const filterLabels = [
      ['all', `Semua Modul (${mods.length})`],
      ['dawatuna', '01. Da‘watunā'],
      ['ila_ayyi_syai', '02. Ilā Ayyi Syai’'],
      ['hal_nahnu', '03. Hal Naḥnu'],
      ['muhimmatuna', '04. Muhimmatunā']
    ];

    modulGrid.innerHTML = `
      <h4 class="extras-section-title"><i class="fas fa-sitemap"></i> Enam Infografik Teras Tetralogi (SVG Vektor)</h4>
      <div class="svg-infographic-grid">
        ${infos.map(inf => `
          <article class="svg-infographic-card">
            <div class="svg-infographic-media">
              <img src="${escHtml(inf.file)}" alt="${escHtml(inf.title)}">
            </div>
            <div class="svg-infographic-body">
              <span class="extras-pill-badge">${escHtml(inf.badge)}</span>
              <h4>${escHtml(inf.title)}</h4>
              <div class="extras-ar-sub" dir="rtl" lang="ar">${escHtml(inf.ar)}</div>
              <p style="font-size:0.88rem;color:var(--text-secondary);line-height:1.55;">${escHtml(inf.caption)}</p>
              <button type="button" class="extras-jump-btn" data-jump-risalah="${escHtml(inf.risalahId)}" data-jump-sec="${inf.sectionIdx}">
                <i class="fas fa-book-open"></i> Buka Fasal Sumber
              </button>
            </div>
          </article>
        `).join('')}
      </div>
      <h4 class="extras-section-title"><i class="fas fa-cubes"></i> 16 Modul Tadarus &amp; Daurah Haraki</h4>
      <div class="extras-filter-bar">
        ${filterLabels.map(([id, label]) => `
          <button type="button" class="extras-filter-chip ${extrasState.modRisalah === id ? 'active' : ''}" data-mod-filter="${id}">${escHtml(label)}</button>
        `).join('')}
      </div>
      <div class="module-grid">
        ${filteredMods.map(m => `
          <article class="module-card">
            <span class="extras-pill-badge">${escHtml(m.paksi)}</span>
            <h4 style="font-size:0.98rem;color:var(--text-main);line-height:1.45;">${escHtml(m.title)}</h4>
            <div class="extras-ar-sub" dir="rtl" lang="ar">${escHtml(m.ar)}</div>
            <p style="font-size:0.87rem;color:var(--text-secondary);line-height:1.58;">${escHtml(m.summary)}</p>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:auto;padding-top:6px;">
              <span style="font-size:0.78rem;color:var(--text-muted);font-weight:700;">${escHtml(m.fasals)}</span>
              <button type="button" class="extras-jump-btn" data-jump-risalah="${escHtml(m.risalahId)}" data-jump-sec="${m.sectionIdx}">
                <i class="fas fa-arrow-right"></i> Baca Fasal
              </button>
            </div>
          </article>
        `).join('')}
      </div>
    `;

    modulGrid.querySelectorAll('[data-mod-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        extrasState.modRisalah = btn.dataset.modFilter;
        renderModulView();
      });
    });
    modulGrid.querySelectorAll('[data-jump-risalah]').forEach(btn => {
      btn.addEventListener('click', () => jumpToRisalahSection(btn.dataset.jumpRisalah, btn.dataset.jumpSec));
    });
  }

  function renderGlosariView() {
    if (!glosariGrid) return;
    const extras = window.RISALAH_EXTRAS || {};
    const list = Array.isArray(extras.glossary) ? extras.glossary : [];
    const cats = ['all', ...Array.from(new Set(list.map(g => g.cat)))];
    const q = (extrasState.glosQuery || '').trim().toLowerCase();
    const filtered = list.filter(g => {
      const okCat = extrasState.glosCat === 'all' || g.cat === extrasState.glosCat;
      const okQ = !q || g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q) || g.ar.includes(q);
      return okCat && okQ;
    });

    glosariGrid.innerHTML = `
      <div class="extras-filter-bar">
        <input type="text" id="glosariSearchInput" class="extras-search-input" value="${escHtml(extrasState.glosQuery)}" placeholder="Tapis istilah, definisi atau huruf Arab...">
        ${cats.map(c => `
          <button type="button" class="extras-filter-chip ${extrasState.glosCat === c ? 'active' : ''}" data-glos-cat="${escHtml(c)}">${c === 'all' ? `Semua (${list.length})` : escHtml(c)}</button>
        `).join('')}
      </div>
      <div class="glossary-grid">
        ${filtered.map((g, idx) => `
          <article class="glossary-card">
            <div class="glossary-card-head">
              <div class="glossary-term">${escHtml(g.term)}</div>
              <span class="extras-pill-badge">${escHtml(g.cat)}</span>
            </div>
            <div class="glossary-ar-row">
              <span class="glossary-ar-text" dir="rtl" lang="ar">${escHtml(g.ar)}</span>
              <button type="button" class="extras-tts-btn" data-speak-ar="${escHtml(g.ar)}" data-speak-idx="g_${idx}" title="Dengar sebutan Arab">
                🔊 Dengar
              </button>
            </div>
            <p style="font-size:0.88rem;color:var(--text-secondary);line-height:1.58;">${escHtml(g.def)}</p>
            <div style="font-size:0.78rem;color:var(--text-muted);font-weight:600;margin-top:auto;">Rujukan: ${escHtml(g.ref)}</div>
          </article>
        `).join('')}
      </div>
    `;

    const sInput = glosariGrid.querySelector('#glosariSearchInput');
    if (sInput) {
      sInput.addEventListener('input', (e) => {
        extrasState.glosQuery = e.target.value;
        const caret = sInput.selectionStart;
        renderGlosariView();
        const ni = glosariGrid.querySelector('#glosariSearchInput');
        if (ni) { ni.focus(); ni.setSelectionRange(caret, caret); }
      });
    }
    glosariGrid.querySelectorAll('[data-glos-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        extrasState.glosCat = btn.dataset.glosCat;
        renderGlosariView();
      });
    });
    glosariGrid.querySelectorAll('[data-speak-ar]').forEach(btn => {
      btn.addEventListener('click', () => speakArabicText(btn.dataset.speakAr, null));
    });
  }

  function renderArkibView() {
    if (!arkibGrid) return;
    const extras = window.RISALAH_EXTRAS || {};
    const refs = Array.isArray(extras.references) ? extras.references : [];
    const scholars = Array.isArray(extras.scholars) ? extras.scholars : [];
    const biblio = Array.isArray(extras.bibliography) ? extras.bibliography : [];
    const tab = extrasState.arkibTab;

    const showDalil = tab === 'all' || tab === 'dalil';
    const showTokoh = tab === 'all' || tab === 'tokoh';
    const showBiblio = tab === 'all' || tab === 'biblio';

    arkibGrid.innerHTML = `
      <div class="arkib-subtabs">
        <button type="button" class="extras-filter-chip ${tab === 'all' ? 'active' : ''}" data-arkib-tab="all">Paparan Lengkap</button>
        <button type="button" class="extras-filter-chip ${tab === 'dalil' ? 'active' : ''}" data-arkib-tab="dalil">Indeks Dalil (${refs.length})</button>
        <button type="button" class="extras-filter-chip ${tab === 'tokoh' ? 'active' : ''}" data-arkib-tab="tokoh">Tokoh &amp; Fakta (${scholars.length})</button>
        <button type="button" class="extras-filter-chip ${tab === 'biblio' ? 'active' : ''}" data-arkib-tab="biblio">Bibliografi (${biblio.length})</button>
      </div>
      ${showDalil ? `
        <h4 class="extras-section-title"><i class="fas fa-book-quran"></i> Indeks Dalil Al-Quran, Hadis &amp; Tonggak Sejarah</h4>
        <div class="dalil-grid">
          ${refs.map(r => `
            <article class="dalil-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span class="extras-pill-badge">${escHtml(r.code)} · ${escHtml(r.type)}</span>
                <strong style="font-size:0.8rem;color:var(--text-gold);">${escHtml(r.source)}</strong>
              </div>
              <div class="glossary-ar-row">
                <span class="glossary-ar-text" dir="rtl" lang="ar">${escHtml(r.ar)}</span>
                <button type="button" class="extras-tts-btn" data-speak-ar="${escHtml(r.ar)}">🔊</button>
              </div>
              <p style="font-size:0.86rem;color:var(--text-secondary);line-height:1.52;">${escHtml(r.topic)}</p>
              <button type="button" class="extras-jump-btn" data-jump-risalah="${escHtml(r.risalahId)}" data-jump-sec="${r.sectionIdx}">
                <i class="fas fa-arrow-right"></i> Buka Fasal Sumber
              </button>
            </article>
          `).join('')}
        </div>
      ` : ''}
      ${showTokoh ? `
        <h4 class="extras-section-title"><i class="fas fa-user-graduate"></i> Profil Tokoh &amp; Mercu Sejarah dalam Tetralogi</h4>
        <div class="scholar-grid">
          ${scholars.map(s => `
            <article class="scholar-card">
              <span class="extras-pill-badge">${escHtml(s.era)}</span>
              <h4 style="font-size:0.98rem;color:var(--text-main);">${escHtml(s.name)}</h4>
              <div class="extras-ar-sub" dir="rtl" lang="ar">${escHtml(s.ar)}</div>
              <div style="font-size:0.82rem;font-weight:700;color:var(--emerald-light);">${escHtml(s.role)}</div>
              <p style="font-size:0.86rem;color:var(--text-secondary);line-height:1.55;">${escHtml(s.bio)}</p>
            </article>
          `).join('')}
        </div>
      ` : ''}
      ${showBiblio ? `
        <h4 class="extras-section-title"><i class="fas fa-books"></i> Bibliografi Rujukan Ilmiah</h4>
        <div style="display:grid;gap:1rem;">
          ${biblio.map(b => `
            <article class="biblio-card">
              <h4 style="font-size:0.96rem;color:var(--text-gold);">${escHtml(b.group)}</h4>
              <ul class="biblio-list">
                ${b.items.map(it => `<li>${escHtml(it)}</li>`).join('')}
              </ul>
            </article>
          `).join('')}
        </div>
      ` : ''}
    `;

    arkibGrid.querySelectorAll('[data-arkib-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        extrasState.arkibTab = btn.dataset.arkibTab;
        renderArkibView();
      });
    });
    arkibGrid.querySelectorAll('[data-speak-ar]').forEach(btn => {
      btn.addEventListener('click', () => speakArabicText(btn.dataset.speakAr, null));
    });
    arkibGrid.querySelectorAll('[data-jump-risalah]').forEach(btn => {
      btn.addEventListener('click', () => jumpToRisalahSection(btn.dataset.jumpRisalah, btn.dataset.jumpSec));
    });
  }

  function switchViewMode(mode, opts = {}) {
    if (mode !== 'quotes') stopArabicSpeech();
    state.currentViewMode = mode;
    headerTabBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.mode === mode));

    fullTextView.classList.toggle('active', mode === 'full');
    summaryView.classList.toggle('active', mode === 'summary');
    quotesView.classList.toggle('active', mode === 'quotes');
    if (ummahPbiView) {
      ummahPbiView.classList.toggle('active', mode === 'ummah_pbi');
    }
    if (modulView) {
      modulView.classList.toggle('active', mode === 'modul');
    }
    if (glosariView) {
      glosariView.classList.toggle('active', mode === 'glosari');
    }
    if (arkibView) {
      arkibView.classList.toggle('active', mode === 'arkib');
    }
    if (quizView) {
      quizView.classList.toggle('active', mode === 'quiz');
    }

    // Hero Kad Risalah: HANYA dipaparkan dalam mod Versi Penuh ('full').
    const heroElem = document.getElementById('risalahHero');
    if (heroElem) {
      heroElem.style.display = (mode === 'full') ? 'block' : 'none';
    }

    const risalah = getCurrentRisalah();
    if (mode === 'summary') {
      const activeCard = renderSummary(risalah);
      if (activeCard) {
        setTimeout(() => {
          activeCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 120);
      } else if (!opts.skipScroll) {
        smartScrollToY(0);
      }
    }
    if (mode === 'quotes') {
      renderQuotes(risalah);
      if (!opts.skipScroll) smartScrollToY(0);
    }
    if (mode === 'full') {
      const wantBanner = opts && opts.scrollTarget === 'banner';
      renderActiveSection({ scrollToBanner: wantBanner });
      if (!wantBanner && !opts.skipScroll) {
        smartScrollToY(0);
      }
    }
    if (mode === 'ummah_pbi' && !opts.skipScroll) {
      smartScrollToY(0);
    }
    if (mode === 'modul') {
      renderModulView();
      if (!opts.skipScroll) smartScrollToY(0);
    }
    if (mode === 'glosari') {
      renderGlosariView();
      if (!opts.skipScroll) smartScrollToY(0);
    }
    if (mode === 'arkib') {
      renderArkibView();
      if (!opts.skipScroll) smartScrollToY(0);
    }
    if (mode === 'quiz') {
      renderQuizTab();
      if (!opts.skipScroll) smartScrollToY(0);
    }
  }

  // Quick Summary Modal Handlers (Pilihan 3)
  function openSummaryModal() {
    const risalah = getCurrentRisalah();
    if (!risalah) return;

    let summaryItem = null;
    if (risalah.summary && risalah.summary.length > 0) {
      summaryItem = risalah.summary.find(s => s.start_sec === state.currentSectionIndex);
      if (!summaryItem && risalah.summary[state.currentSectionIndex]) {
        summaryItem = risalah.summary[state.currentSectionIndex];
      }
      if (!summaryItem) {
        for (let i = risalah.summary.length - 1; i >= 0; i--) {
          if (risalah.summary[i].start_sec !== undefined && state.currentSectionIndex >= risalah.summary[i].start_sec) {
            summaryItem = risalah.summary[i];
            break;
          }
        }
      }
    }

    const sec = risalah.sections[state.currentSectionIndex];
    currentModalSummaryContext = { risalah, summaryItem, sec, idx: state.currentSectionIndex };

    if (summaryItem) {
      modalSummaryBadge.textContent = summaryItem.badge || `FASAL ${String(state.currentSectionIndex + 1).padStart(2, '0')}`;
      modalSummaryTitle.innerHTML = formatTitleArabic(summaryItem.title || (sec ? sec.title : ''));
      modalSummaryBrief.innerHTML = summaryItem.brief;
    } else if (sec) {
      modalSummaryBadge.textContent = `FASAL ${String(state.currentSectionIndex + 1).padStart(2, '0')}`;
      modalSummaryTitle.innerHTML = formatTitleArabic(sec.title);
      modalSummaryBrief.textContent = 'Intisari ringkasan khusus untuk fasal ini sedang diselaraskan.';
    }

    summaryModal.classList.add('open');
  }

  function closeSummaryModal() {
    summaryModal.classList.remove('open');
  }

  function setupEventListeners() {
    // Risalah Tabs
    risalahTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        risalahTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        state.currentRisalahId = tab.dataset.risalah;
        state.currentSectionIndex = 0;
        localStorage.setItem('risalah_active_id', state.currentRisalahId);
        localStorage.setItem('risalah_active_section_idx', 0);
        window.location.hash = state.currentRisalahId;
        renderCurrentRisalah();
      });
    });

    // Bilingual Toolbar (M/A | BM | BA, Tasykil, Listen All)
    const bilingualToolbar = document.getElementById('bilingualToolbar');
    if (bilingualToolbar) {
      bilingualToolbar.querySelectorAll('.lang-mode-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.langMode = btn.dataset.lang || 'bilingual';
          localStorage.setItem('risalah_lang_mode', state.langMode);
          syncBilingualToolbar();
        });
      });
    }
    document.getElementById('tasykilToggleBtn')?.addEventListener('click', () => {
      state.showTasykil = !state.showTasykil;
      localStorage.setItem('risalah_show_tasykil', String(state.showTasykil));
      document.querySelectorAll('.risalah-col-ar [data-raw-ar]').forEach(el => {
        const txt = formatDisplayArabic(el.dataset.rawAr || '');
        const textBox = el.classList.contains('risalah-ar-heading-row') ? el : el.querySelector('.risalah-ar-para-text');
        if (textBox) textBox.textContent = txt;
      });
      syncBilingualToolbar();
    });
    document.getElementById('btnListenAllArabic')?.addEventListener('click', toggleListenAllArabicSection);

    // Header Mode Tabs
    headerTabBtns.forEach(btn => {
      btn.addEventListener('click', () => switchViewMode(btn.dataset.mode));
    });

    // Feature Cards (Sidebar)
    if (featUmmahPbiBtn) {
      featUmmahPbiBtn.addEventListener('click', () => {
        switchViewMode('ummah_pbi');
        closeSidebar();
      });
    }
    if (featModulBtn) {
      featModulBtn.addEventListener('click', () => {
        switchViewMode('modul');
        closeSidebar();
      });
    }
    if (featGlosariBtn) {
      featGlosariBtn.addEventListener('click', () => {
        switchViewMode('glosari');
        closeSidebar();
      });
    }
    if (featArkibBtn) {
      featArkibBtn.addEventListener('click', () => {
        switchViewMode('arkib');
        closeSidebar();
      });
    }

    featRandomQuoteBtn.addEventListener('click', () => {
      switchViewMode('quotes');
      closeSidebar();
    });

    featSummaryBtn.addEventListener('click', () => {
      switchViewMode('summary');
      closeSidebar();
    });

    featDocsBtn.addEventListener('click', () => {
      downloadModal.classList.add('open');
      closeSidebar();
    });

    // Sidebar Search Filter
    sidebarSearchInput.addEventListener('input', (e) => {
      renderSidebarChapters(getCurrentRisalah(), e.target.value);
    });

    // Sidebar Controls
    sidebarToggle.addEventListener('click', openSidebar);
    sidebarCloseBtn.addEventListener('click', closeSidebar);
    sidebarOverlay.addEventListener('click', closeSidebar);

    // Pager Handlers
    prevChapterBtn.addEventListener('click', () => {
      if (state.currentSectionIndex > 0) {
        state.currentSectionIndex--;
        localStorage.setItem('risalah_active_section_idx', state.currentSectionIndex);
        const secItem = getCurrentRisalah().sections[state.currentSectionIndex];
        if (secItem) window.location.hash = secItem.id;
        renderActiveSection({ scrollToBanner: true });
      }
    });

    nextChapterBtn.addEventListener('click', () => {
      const risalah = getCurrentRisalah();
      if (state.currentSectionIndex < risalah.sections.length - 1) {
        state.currentSectionIndex++;
        localStorage.setItem('risalah_active_section_idx', state.currentSectionIndex);
        const secItem = risalah.sections[state.currentSectionIndex];
        if (secItem) window.location.hash = secItem.id;
        renderActiveSection({ scrollToBanner: true });
      }
    });

    document.querySelectorAll('.js-home-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        goHomeToFrontpage();
      });
    });
    const brandHomeEl = document.getElementById('brandHomeBtn');
    if (brandHomeEl) {
      brandHomeEl.style.cursor = 'pointer';
      brandHomeEl.addEventListener('click', (e) => {
        if (sidebarToggle && (e.target === sidebarToggle || sidebarToggle.contains(e.target))) return;
        goHomeToFrontpage();
      });
    }

    // Theme Switcher

    // Font Compare Bar Pill Buttons (Amiri Gold by default)
    const fontCompareBar = document.getElementById('fontCompareBar');
    if (fontCompareBar) {
      // Sync initial active state with state.quoteFontMode
      fontCompareBar.querySelectorAll('.font-pill-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.fontMode === state.quoteFontMode);
        btn.addEventListener('click', () => {
          fontCompareBar.querySelectorAll('.font-pill-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          state.quoteFontMode = btn.dataset.fontMode;
          localStorage.setItem('risalah_quote_font_mode', state.quoteFontMode);
          renderQuotes(getCurrentRisalah());
        });
      });
    }

    themeToggleBtn.addEventListener('click', () => {
      const newTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme);
    });

    // Font Controls
    fontIncBtn.addEventListener('click', () => {
      if (state.fontSize < 1.45) {
        state.fontSize += 0.05;
        applyFontSize(state.fontSize);
      }
    });

    fontDecBtn.addEventListener('click', () => {
      if (state.fontSize > 0.85) {
        state.fontSize -= 0.05;
        applyFontSize(state.fontSize);
      }
    });

    // Search Handlers
    searchOpenBtn.addEventListener('click', openSearchModal);
    searchCloseBtn.addEventListener('click', closeSearchModal);
    searchModal.addEventListener('click', (e) => {
      if (e.target === searchModal) closeSearchModal();
    });

    searchInput.addEventListener('input', handleSearchInput);
    searchClearBtn.addEventListener('click', () => {
      searchInput.value = '';
      searchResults.innerHTML = '<div class="search-placeholder">Taip kata kunci untuk memulakan carian...</div>';
      searchInput.focus();
    });

    // Download Modal Handlers
    if (btnPrintSection) {
      btnPrintSection.addEventListener('click', () => {
        window.print();
      });
    }
    if (btnQuickSummary) {
      btnQuickSummary.addEventListener('click', openSummaryModal);
    }
    if (modalCopySummaryBtn) {
      modalCopySummaryBtn.addEventListener('click', () => {
        if (!currentModalSummaryContext) return;
        const { risalah, summaryItem, sec, idx } = currentModalSummaryContext;
        const txt = buildWhatsAppSummaryText(risalah, summaryItem, sec, idx);
        copyTextToClipboard(txt, 'Teks Intisari Usrah disalin untuk WhatsApp/Telegram!');
      });
    }
    if (resumeReadingPill) {
      resumeReadingPill.addEventListener('click', () => {
        const lr = state.lastRead;
        if (!lr) return;
        if (lr.risalahId !== state.currentRisalahId || lr.sectionIndex !== state.currentSectionIndex) {
          state.currentRisalahId = lr.risalahId;
          state.currentSectionIndex = lr.sectionIndex;
          localStorage.setItem('risalah_active_id', state.currentRisalahId);
          localStorage.setItem('risalah_active_section_idx', state.currentSectionIndex);
          switchViewMode('full');
          renderCurrentRisalah();
        } else {
          switchViewMode('full', { scrollTarget: 'banner' });
        }
      });
    }
    if (modalSummaryCloseBtn) {
      modalSummaryCloseBtn.addEventListener('click', closeSummaryModal);
    }
    if (modalCloseActionBtn) {
      modalCloseActionBtn.addEventListener('click', closeSummaryModal);
    }
    if (summaryModal) {
      summaryModal.addEventListener('click', (e) => {
        if (e.target === summaryModal) closeSummaryModal();
      });
    }
    if (modalViewAllBtn) {
      modalViewAllBtn.addEventListener('click', () => {
        closeSummaryModal();
        switchViewMode('summary');
      });
    }

    downloadModalBtn.addEventListener('click', () => downloadModal.classList.add('open'));
    downloadCloseBtn.addEventListener('click', () => downloadModal.classList.remove('open'));
    downloadModal.addEventListener('click', (e) => {
      if (e.target === downloadModal) downloadModal.classList.remove('open');
    });

    document.getElementById('btnQuizSchemaToggle')?.addEventListener('click', () => {
      const st = computeGroupStats(quizState.groupId);
      if (!st.allDone) { openQuizLockModal(quizState.groupId); return; }
      quizState.schemaOpen = !quizState.schemaOpen;
      saveQuizState();
      renderAllQuizViews();
    });
    const quizLockModal = document.getElementById('quizLockModal');
    document.getElementById('closeQuizLockModal')?.addEventListener('click', () => {
      quizLockModal?.classList.remove('open');
    });
    quizLockModal?.addEventListener('click', (e) => {
      if (e.target === quizLockModal) quizLockModal.classList.remove('open');
    });

    const TRANSLIT_CONSONANTS = [
      ['ا / أ / إ', '— (awal) / ’', 'Aḥmad, Islām, al-Qur’ān, al-barā’ah'],
      ['ب', 'b', 'bāb, al-barā’ah, al-Bannā'],
      ['ت', 't', 'tarbiyah, tawḥīd, tabyīn'],
      ['ث', 'th', 'thawābit, ḥadīth, ba‘th'],
      ['ج', 'j', 'jihād, jamā‘ah, al-jāmī‘ah'],
      ['ح', 'ḥ', 'Ḥasan, raḥmah, Muḥammad, al-Ḥaqq'],
      ['خ', 'kh', 'khātimah, akhlāq, ikhlāṣ'],
      ['د', 'd', 'da‘watunā, da‘wah, al-dīn'],
      ['ذ', 'dh', 'dhikr, badhl, al-‘udhr'],
      ['ر', 'r', 'risālah, raḥmah, rūḥ'],
      ['ز', 'z', 'zamān, zakāh, al-mīzān'],
      ['س', 's', 'islām, salām, siyāsah'],
      ['ش', 'sy', 'syarī‘ah, syūrā, syu‘ūr'],
      ['ص', 'ṣ', 'al-muṣāraḥah, ṣabr, ṣafā’'],
      ['ض', 'ḍ', 'lillāhil-faḍlu, farḍ, ḍiyā’'],
      ['ط', 'ṭ', 'al-‘āṭifah, ṭā‘ah, al-ṭarīq'],
      ['ظ', 'ẓ', 'ẓāhir, niẓām, ‘aẓīm'],
      ['ع', '‘', 'al-‘āṭifah, da‘watunā, al-‘aqīdah'],
      ['غ', 'gh', 'ghāyah, ghayr, ghurūr'],
      ['ف', 'f', 'al-faḍlu, fiqh, fikr'],
      ['ق', 'q', 'al-qalb, al-Qur’ān, ḥaqīqah'],
      ['ك', 'k', 'kitāb, kalimah, ḥikmah'],
      ['ل', 'l', 'li-llāh, al-minnah, al-‘adl'],
      ['م', 'm', 'al-muṣāraḥah, minnah, ummah'],
      ['ن', 'n', 'da‘watunā, al-nūr, nafs'],
      ['هـ', 'h', 'himmah, hidāyah, ilāhī'],
      ['و', 'w', 'waḥdah, waḥy, walā’'],
      ['ي', 'y', 'al-yaqīn, islāmiyyah, ḥayāh'],
      ['ة', 'h / t', 'da‘wah (waqaf) · da‘watunā (iḍāfah)'],
      ['ء', '’', 'al-barā’ah, ‘ulamā’, ṣafā’'],
    ];
    const translitModalEl = document.getElementById('translitModal');
    function openTranslitModal() {
      const body = document.getElementById('translitModalBody');
      if (!body || !translitModalEl) return;
      const half = Math.ceil(TRANSLIT_CONSONANTS.length / 2);
      const renderRows = (rows) => rows.map(([ar, rumi, ex]) => `
        <tr>
          <td class="translit-ar-glyph" dir="rtl" lang="ar">${escHtml(ar)}</td>
          <td><span class="translit-rumi-code">${escHtml(rumi)}</span></td>
          <td><em>${escHtml(ex)}</em></td>
        </tr>
      `).join('');
      body.innerHTML = `
        <div class="translit-intro">
          <h2>Piawaian Transliterasi Arab–Rumi <em>Risālah Da‘watunā</em></h2>
          <p>Aplikasi ini menggunakan sistem transliterasi ilmiah <strong>Akademik Nusantara / JAKIM–DBP</strong> (berasaskan jadual Library of Congress dengan penyesuaian konsonan Melayu seperti <strong>sy</strong> bagi <em>ش</em>), agar bacaan istilah dakwah Imam Ḥasan al-Bannā kekal tepat serta seragam.</p>
        </div>
        <h3 class="translit-section-title">1. Jadual Padanan Konsonan Arab – Rumi (30 Huruf &amp; Tanda)</h3>
        <div class="translit-two-col">
          <div class="translit-table-wrap"><table class="translit-table"><thead><tr><th>Huruf</th><th>Rumi</th><th>Contoh dalam Aplikasi</th></tr></thead><tbody>${renderRows(TRANSLIT_CONSONANTS.slice(0, half))}</tbody></table></div>
          <div class="translit-table-wrap"><table class="translit-table"><thead><tr><th>Huruf</th><th>Rumi</th><th>Contoh dalam Aplikasi</th></tr></thead><tbody>${renderRows(TRANSLIT_CONSONANTS.slice(half))}</tbody></table></div>
        </div>
        <h3 class="translit-section-title">2. Vokal Pendek, Vokal Panjang (Mad), Diftong &amp; Syaddah</h3>
        <div class="translit-table-wrap">
          <table class="translit-table">
            <thead><tr><th>Kategori</th><th>Tanda / Gabungan</th><th>Padanan Rumi</th><th>Contoh Penggunaan</th></tr></thead>
            <tbody>
              <tr><td>Vokal Pendek</td><td><span class="translit-ar-glyph" dir="rtl" lang="ar">فَتْحَة · كَسْرَة · ضَمَّة</span></td><td><span class="translit-rumi-code">a · i · u</span></td><td><em>fiqh, ‘ilm, ḥubb</em></td></tr>
              <tr><td>Vokal Panjang (Mad)</td><td><span class="translit-ar-glyph" dir="rtl" lang="ar">ا / ى · ي · و</span></td><td><span class="translit-rumi-code">ā · ī · ū</span></td><td><em>al-muṣāraḥah, al-barā’ah, syūrā</em></td></tr>
              <tr><td>Diftong</td><td><span class="translit-ar-glyph" dir="rtl" lang="ar">ـَوْ · ـَيْ</span></td><td><span class="translit-rumi-code">aw · ay</span></td><td><em>da‘wah, qawm, ghayr</em></td></tr>
              <tr><td>Syaddah / Tasydīd</td><td>Huruf berganda</td><td><span class="translit-rumi-code">bb, nn, -iyy / -iyyah</span></td><td><em>al-Bannā, al-minnah, rabbāniyyah</em></td></tr>
            </tbody>
          </table>
        </div>
        <h3 class="translit-section-title">3. Kaedah Penulisan &amp; Penyelarasan Bahasa Melayu</h3>
        <ul class="translit-rules-list">
          <li><strong>Kata Sandang (<em>Alif-Lām</em> / الـ):</strong> Ditulis secara seragam dengan <strong>al-</strong> tanpa asimilasi syamsiah demi menjaga akar kata Arab (cth: <em>al-Muṣāraḥah</em>, <em>al-Barā’ah</em>, <em>al-‘Āṭifah</em>).</li>
          <li><strong>Pembezaan <em>‘Ayn</em> (‘) dan <em>Hamzah</em> (’):</strong> Konsonan <strong>ع</strong> diwakili koma terbalik membuka (<strong>‘</strong>, cth: <em>da‘watunā</em>, <em>al-‘āṭifah</em>), manakala hamzah tengah/akhir <strong>ء</strong> diwakili apostrof menutup (<strong>’</strong>, cth: <em>al-barā’ah</em>, <em>‘ulamā’</em>).</li>
          <li><strong>Kata Pinjaman DBP vs Istilah Teknikal:</strong> Kata serapan baku DBP dikekalkan selesa dibaca dalam prosa Melayu (<em>al-Quran, hadis, solat, jihad, dakwah, tarbiah</em>), manakala judul, nama tokoh dan istilah khusus Arab menggunakan transliterasi penuh.</li>
        </ul>
      `;
      translitModalEl.classList.add('open');
    }
    document.getElementById('openTranslitBtn')?.addEventListener('click', openTranslitModal);
    document.getElementById('closeTranslitModal')?.addEventListener('click', () => translitModalEl?.classList.remove('open'));
    document.getElementById('footerCloseTranslitModal')?.addEventListener('click', () => translitModalEl?.classList.remove('open'));
    translitModalEl?.addEventListener('click', (e) => {
      if (e.target === translitModalEl) translitModalEl.classList.remove('open');
    });
    renderQuizTab();

    // Shortcuts
    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearchModal();
      }
      if (e.key === 'Escape') {
        closeSearchModal();
        downloadModal.classList.remove('open');
        translitModalEl?.classList.remove('open');
        closeSidebar();
      }
    });

    // Reading Progress
    window.addEventListener('scroll', updateReadingProgress, { passive: true });
  }

  // Reading Progress Bar
  function updateReadingProgress() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (scrollHeight > 0) {
      const progress = (scrollTop / scrollHeight) * 100;
      readingProgress.style.width = `${progress}%`;
    }
  }

  // Sidebar Controls
  function openSidebar() {
    chapterSidebar.classList.add('open');
    sidebarOverlay.classList.add('active');
  }

  function closeSidebar() {
    chapterSidebar.classList.remove('open');
    sidebarOverlay.classList.remove('active');
  }

  // Search Logic
  function openSearchModal() {
    searchModal.classList.add('open');
    setTimeout(() => searchInput.focus(), 100);
  }

  function closeSearchModal() {
    searchModal.classList.remove('open');
  }

  function handleSearchInput(e) {
    const q = e.target.value.trim().toLowerCase();
    if (!q || q.length < 2) {
      searchResults.innerHTML = '<div class="search-placeholder">Taip sekurang-kurangnya 2 aksara...</div>';
      return;
    }

    const matches = [];
    const escReg = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    RISALAH_DATA.forEach(r => {
      r.sections.forEach((sec, sIdx) => {
        const plainBm = sec.html.replace(/<[^>]+>/g, ' ');
        const plainAr = Array.isArray(sec.arabic_paragraphs) ? sec.arabic_paragraphs.join(' ') : '';
        const plainText = `${plainBm} ${plainAr}`;
        const matchIdx = plainText.toLowerCase().indexOf(q);
        if (matchIdx !== -1) {
          const start = Math.max(0, matchIdx - 40);
          const end = Math.min(plainText.length, matchIdx + q.length + 60);
          let snippet = plainText.substring(start, end);
          if (start > 0) snippet = '...' + snippet;
          if (end < plainText.length) snippet = snippet + '...';

          const regex = new RegExp(`(${escReg})`, 'gi');
          const highlightedSnippet = snippet.replace(regex, '<mark style="background:#F59E0B;color:#000;border-radius:2px;padding:0 2px;">$1</mark>');

          matches.push({
            risalahId: r.id,
            risalahTitle: r.title,
            sectionIndex: sIdx,
            sectionTitle: sec.title,
            snippet: highlightedSnippet
          });
        }
      });
    });

    if (matches.length === 0) {
      searchResults.innerHTML = `<div class="search-placeholder">Tiada padanan dijumpai untuk "<strong>${q}</strong>".</div>`;
      return;
    }

    searchResults.innerHTML = matches.map(m => `
      <div class="search-hit-item" data-risalah="${m.risalahId}" data-sec="${m.sectionIndex}">
        <span class="hit-risalah">${m.risalahTitle}</span>
        <div class="hit-title">${formatTitleArabic(m.sectionTitle)}</div>
        <div class="hit-snippet">${m.snippet}</div>
      </div>
    `).join('');

    searchResults.querySelectorAll('.search-hit-item').forEach(item => {
      item.addEventListener('click', () => {
        state.currentRisalahId = item.dataset.risalah;
        state.currentSectionIndex = parseInt(item.dataset.sec, 10);
        localStorage.setItem('risalah_active_id', state.currentRisalahId);
        localStorage.setItem('risalah_active_section_idx', state.currentSectionIndex);
        const curR = getCurrentRisalah();
        const curSec = curR.sections[state.currentSectionIndex];
        if (curSec) window.location.hash = curSec.id;

        risalahTabs.forEach(t => t.classList.toggle('active', t.dataset.risalah === state.currentRisalahId));
        switchViewMode('full');
        renderCurrentRisalah();
        closeSearchModal();
      });
    });
  }

  // Theme Helpers
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('risalah_reader_theme', theme);
    state.theme = theme;
    themeToggleBtn.innerHTML = theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    themeToggleBtn.setAttribute('title', theme === 'dark' ? 'Tukar ke Mod Terang' : 'Tukar ke Mod Gelap');
  }

  // Font Helpers
  function applyFontSize(size) {
    document.documentElement.style.setProperty('--reader-font-size', `${size}rem`);
    localStorage.setItem('risalah_reader_font_size', size);
    state.fontSize = size;
  }

  // Toast Helper
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2600);
  }

  loadR2AudioManifest();
  if ('speechSynthesis' in window) {
    window.speechSynthesis.addEventListener('voiceschanged', () => {
      if (state.currentViewMode === 'quotes') renderQuotesVoiceBar();
    });
  }

  // Service Worker
  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js')
        .then(reg => {
          console.log('ServiceWorker berjaya didaftarkan untuk Risalah-Kami');
          reg.onupdatefound = () => {
            const installingWorker = reg.installing;
            if (installingWorker) {
              installingWorker.onstatechange = () => {
                if (installingWorker.state === 'installed' && navigator.serviceWorker.controller) {
                  showToast('Versi baharu dikesan! Memuat semula kandungan...');
                  setTimeout(() => window.location.reload(), 1200);
                }
              };
            }
          };
        })
        .catch(err => console.log('ServiceWorker gagal didaftarkan:', err));
    }
  }
});
