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
    langMode: localStorage.getItem('risalah_lang_mode') || 'bilingual', // 'bilingual', 'melayu', 'arab'
    showTasykil: localStorage.getItem('risalah_show_tasykil') !== '0',
    quoteFontMode: localStorage.getItem('risalah_quote_font_mode') || 'amiri', // 'amiri' (default), 'compare', 'almarai'
    fontSize: parseFloat(localStorage.getItem('risalah_reader_font_size')) || 1.06,
    theme: localStorage.getItem('risalah_reader_theme') || 'dark',
    lastRead: (() => { try { return JSON.parse(localStorage.getItem('risalah_last_read') || 'null'); } catch (e) { return null; } })(),
    arVoice: localStorage.getItem('risalah_ar_voice') || '',
    ttsRate: parseFloat(localStorage.getItem('risalah_tts_rate') || '0.95') || 0.95,
    ttsSessionId: 0,
    speakingQuoteIdx: null
  };
  let currentArabicUtterance = null;
  const quotePlaylist = { active: false, list: [], index: 0, timer: null };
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
  const activeChapterContent = document.getElementById('activeChapterContent');
  const summaryGrid = document.getElementById('summaryGrid');
  const quotesGrid = document.getElementById('quotesGrid');
  const featUmmahPbiBtn = document.getElementById('featUmmahPbiBtn');

  // Pager Elements
  const prevChapterBtn = document.getElementById('prevChapterBtn');
  const nextChapterBtn = document.getElementById('nextChapterBtn');
  const prevChapterTitle = document.getElementById('prevChapterTitle');
  const nextChapterTitle = document.getElementById('nextChapterTitle');
  const toast = document.getElementById('toast');

  function stripRisalahTasykil(str) {
    return String(str || '').replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, '');
  }

  function escRisalahHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function fmtRisalahAr(str) {
    const clean = state.showTasykil ? String(str || '') : stripRisalahTasykil(str);
    return escRisalahHtml(clean);
  }

  function normalizeArForSearch(str) {
    return stripRisalahTasykil(str)
      .replace(/\u0640/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .toLowerCase();
  }

  function applyRisalahLangUi() {
    const langBar = document.getElementById('risalahLangBar');
    if (langBar) {
      langBar.style.display = (state.currentViewMode === 'full') ? 'flex' : 'none';
    }
    const group = document.getElementById('risalahLangGroup');
    if (group) {
      group.querySelectorAll('.lang-mode-btn').forEach(btn => {
        const isActive = btn.dataset.lang === state.langMode;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });
    }
    const tBtn = document.getElementById('tasykilToggleBtn');
    if (tBtn) {
      tBtn.style.display = (state.langMode === 'melayu') ? 'none' : 'inline-flex';
      tBtn.classList.toggle('active', state.showTasykil);
      tBtn.setAttribute('aria-pressed', state.showTasykil ? 'true' : 'false');
      tBtn.textContent = state.showTasykil ? 'Tasykil: HIDUP' : 'Tasykil: PADAM';
    }
  }

  window.setRisalahLangMode = function(mode) {
    if (!['bilingual', 'melayu', 'arab'].includes(mode)) return;
    state.langMode = mode;
    localStorage.setItem('risalah_lang_mode', mode);
    applyRisalahLangUi();
    if (state.currentViewMode === 'full') {
      renderActiveSection({ scrollToBanner: false });
    }
  };

  window.toggleRisalahTasykil = function() {
    state.showTasykil = !state.showTasykil;
    localStorage.setItem('risalah_show_tasykil', state.showTasykil ? '1' : '0');
    applyRisalahLangUi();
    if (state.currentViewMode === 'full') {
      renderActiveSection({ scrollToBanner: false });
    }
  };

  // Initialize App
  initApp();
  applyRisalahLangUi();

  let allowProgrammaticCopy = false;

  function enableCopyProtection() {
    const isEditableTarget = (target) =>
      target instanceof Element &&
      Boolean(target.closest('input, textarea, select, [contenteditable="true"]'));

    const protectedMsg = 'ℹ️ Kandungan dilindungi. Sila baca secara terus dalam aplikasi 📖';

    ['copy', 'cut', 'contextmenu', 'dragstart'].forEach((evt) => {
      document.addEventListener(evt, (e) => {
        if (allowProgrammaticCopy || isEditableTarget(e.target)) return;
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

  function initApp() {
    enableCopyProtection();
    applyTheme(state.theme);
    applyFontSize(state.fontSize);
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

  // Render Active Section Content
  function renderActiveSection(opts = {}) {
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

    // Render HTML Content (Dwibahasa Selari M/A · BM · BA)
    activeChapterContent.innerHTML = '';
    const msCol = document.createElement('div');
    msCol.className = 'risalah-col-ms';
    msCol.innerHTML = sec.html;

    // Safety pass: Pastikan sebarang teks Arab dalam tajuk (h1-h6) atau kurungan berformat Almarai Gold
    msCol.querySelectorAll('h1, h2, h3, h4, h5, h6, p').forEach(el => {
      if (/[\u0600-\u06FF]/.test(el.innerHTML)) {
        // Jika el adalah heading dan belum ada pembungkus arabic-inline-almarai
        if (/^h[1-6]$/i.test(el.tagName) && !el.querySelector('.arabic-inline-almarai')) {
          el.innerHTML = el.innerHTML.replace(/([\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF][\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\s\.\,\?\:\!ـ\-]*[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]|[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF])/g, '<span class="arabic-inline-almarai" dir="rtl">$1</span>');
        }
      }
    });

    const hasAr = Array.isArray(sec.arabic_paragraphs) && sec.arabic_paragraphs.length > 0;
    if (hasAr && state.langMode !== 'melayu') {
      const arCol = document.createElement('div');
      arCol.className = 'risalah-col-ar';
      arCol.setAttribute('dir', 'rtl');
      arCol.setAttribute('lang', 'ar');
      arCol.innerHTML = '<div class="risalah-ar-head">النص العربي الأصلي</div>' +
        sec.arabic_paragraphs.map((p, idx) =>
          `<p class="risalah-ar-para${idx === 0 ? ' is-ar-lead' : ''}">${fmtRisalahAr(p)}</p>`
        ).join('');

      if (state.langMode === 'arab') {
        activeChapterContent.appendChild(arCol);
      } else {
        const biGrid = document.createElement('div');
        biGrid.className = 'risalah-bi-grid';
        biGrid.appendChild(msCol);
        biGrid.appendChild(arCol);
        activeChapterContent.appendChild(biGrid);
      }
    } else {
      activeChapterContent.appendChild(msCol);
    }
    applyRisalahLangUi();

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
      if (p.length <= 210) {
        out.push(p);
      } else {
        let buf = '';
        for (const w of p.split(' ')) {
          if ((buf + ' ' + w).length > 200) {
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

  function stopArabicSpeech() {
    clearQuotePlaylistTimer();
    quotePlaylist.active = false;
    state.ttsSessionId++;
    state.speakingQuoteIdx = null;
    currentArabicUtterance = null;
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
    syncQuoteAudioUI();
  }

  function speakArabicText(arText, qIdx, onDone = null) {
    if (!('speechSynthesis' in window)) {
      showToast('Pelayar ini tidak menyokong bacaan suara Arab.');
      return;
    }
    const voice = pickArabicVoice();
    if (!voice) {
      showToast('Suara Arab (ar-SA) belum ditemui. Buka di Microsoft Edge atau aktifkan pek bahasa Arab Windows.');
      return;
    }
    const synth = window.speechSynthesis;
    const wasBusy = synth.speaking || synth.pending;
    clearQuotePlaylistTimer();
    state.ttsSessionId++;
    try { synth.cancel(); } catch (_) {}
    try { if (synth.paused) synth.resume(); } catch (_) {}

    const isOnlineNeural = /online|natural/i.test(voice.name || '');
    const chunks = splitSpeechChunks(arText, isOnlineNeural);
    if (!chunks.length) {
      state.speakingQuoteIdx = null;
      syncQuoteAudioUI();
      return;
    }
    const myId = state.ttsSessionId;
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
      u.voice = voice;
      u.lang = voice.lang || 'ar-SA';
      u.rate = isBasmalahText(chunkText) ? Math.min(state.ttsRate, 0.88) : state.ttsRate;
      u.onend = next;
      u.onerror = e => {
        if (currentArabicUtterance === u) currentArabicUtterance = null;
        if (myId !== state.ttsSessionId) return;
        if (e && (e.error === 'canceled' || e.error === 'interrupted')) return;
        stopArabicSpeech();
      };
      try { if (synth.paused) synth.resume(); } catch (_) {}
      synth.speak(u);
    };
    if (wasBusy) {
      setTimeout(next, 60);
    } else {
      next();
    }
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
    if (!('speechSynthesis' in window)) {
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
      ${voices.length
        ? `<span>🎙️ <strong>Suara Arab:</strong></span>
           <select id="selRisalahArVoice" aria-label="Pilih suara Arab">${voices.map(v => {
             const lbl = v.name.replace(/Microsoft |Online \(Natural\) - /g, '');
             const sel = chosen && v.name === chosen.name ? 'selected' : '';
             return `<option value="${v.name.replace(/"/g, '&quot;')}" ${sel}>${lbl} (${v.lang})</option>`;
           }).join('')}</select>
           <select id="selRisalahArRate" aria-label="Kelajuan bacaan">${rateOpts}</select>`
        : '<span>ℹ️ Tip: Buka di Microsoft Edge atau aktifkan suara Arab (ar-SA) untuk mendengar mutiara hikmah.</span>'}
    `;

    document.getElementById('selRisalahArVoice')?.addEventListener('change', e => {
      state.arVoice = e.target.value;
      localStorage.setItem('risalah_ar_voice', state.arVoice);
    });
    document.getElementById('selRisalahArRate')?.addEventListener('change', e => {
      state.ttsRate = Number(e.target.value) || 0.95;
      localStorage.setItem('risalah_tts_rate', String(state.ttsRate));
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

  // Switch View Mode (Full, Summary, Quotes, Ummah_PBI)
  function switchViewMode(mode, opts = {}) {
    if (mode !== 'quotes') stopArabicSpeech();
    state.currentViewMode = mode;
    applyRisalahLangUi();
    headerTabBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.mode === mode));

    fullTextView.classList.toggle('active', mode === 'full');
    summaryView.classList.toggle('active', mode === 'summary');
    quotesView.classList.toggle('active', mode === 'quotes');
    if (ummahPbiView) {
      ummahPbiView.classList.toggle('active', mode === 'ummah_pbi');
    }

    // Hero Kad Risalah: HANYA dipaparkan dalam mod Versi Penuh ('full').
    // Dalam mod Ringkasan, Mutiara Hikmah, dan Ummah & PBI, hero ini disembunyikan sepenuhnya.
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

    // Shortcuts
    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearchModal();
      }
      if (e.key === 'Escape') {
        closeSearchModal();
        downloadModal.classList.remove('open');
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
    const rawQ = e.target.value.trim();
    const isArQuery = /[\u0600-\u06FF]/.test(rawQ);
    const qArNorm = normalizeArForSearch(rawQ);

    RISALAH_DATA.forEach(r => {
      r.sections.forEach((sec, sIdx) => {
        const plainText = sec.html.replace(/<[^>]+>/g, ' ');
        const matchIdx = plainText.toLowerCase().indexOf(q);
        if (matchIdx !== -1) {
          const start = Math.max(0, matchIdx - 40);
          const end = Math.min(plainText.length, matchIdx + q.length + 60);
          let snippet = plainText.substring(start, end);
          if (start > 0) snippet = '...' + snippet;
          if (end < plainText.length) snippet = snippet + '...';

          const safeQ = rawQ.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const regex = new RegExp(`(${safeQ})`, 'gi');
          const highlightedSnippet = snippet.replace(regex, '<mark style="background:#F59E0B;color:#000;border-radius:2px;padding:0 2px;">$1</mark>');

          matches.push({
            risalahId: r.id,
            risalahTitle: r.title,
            sectionIndex: sIdx,
            sectionTitle: sec.title,
            snippet: highlightedSnippet
          });
          return;
        }
        if (isArQuery && qArNorm && Array.isArray(sec.arabic_paragraphs)) {
          const arPara = sec.arabic_paragraphs.find(p => normalizeArForSearch(p).includes(qArNorm));
          if (arPara) {
            const clipped = arPara.length > 130 ? arPara.slice(0, 130) + '...' : arPara;
            matches.push({
              risalahId: r.id,
              risalahTitle: r.title,
              sectionIndex: sIdx,
              sectionTitle: sec.title,
              snippet: `<span dir="rtl" style="display:block;font-family:'Almarai',serif;">${escRisalahHtml(clipped)}</span>`
            });
          }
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
