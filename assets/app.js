/**
 * WSF TRAVEL — INTERACTIVE LANDING PAGE CONTROLLER
 * Handles language switching (ID / MY / EN), sticky header, mobile drawer,
 * category filters, card-based itinerary timeline tabs, smart quote modal,
 * WhatsApp deep-links, and subtle scroll reveals.
 */

(function () {
  'use strict';

  const WA_NUMBER = '601116717583'; // WSF Travel KLIA Counter / WhatsApp hotline (+60 11-1671 7583)
  const STORAGE_KEY = 'wsf_travel_lang';

  let currentLang = 'id';
  let activeFilter = 'all';
  let activeDayId = 'd1';

  /* Inline SVG Icons (clean stroke icons, zero external CDN dependency) */
  const ICONS = {
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>',
    arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    arrowUpRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="8 7 17 7 17 16"/></svg>',
    van: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16V8a2 2 0 0 1 2-2h9l4 4h2a2 2 0 0 1 2 2v4"/><circle cx="7" cy="16" r="2"/><circle cx="17" cy="16" r="2"/><line x1="9" y1="16" x2="15" y2="16"/></svg>',
    landmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="21" x2="21" y2="21"/><path d="M5 21V9l7-5 7 5v12"/><line x1="9" y1="21" x2="9" y2="12"/><line x1="15" y1="21" x2="15" y2="12"/></svg>',
    utensils: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7a3 3 0 0 0 6 0V2"/><path d="M6 2v20"/><path d="M18 2v20"/><path d="M18 2a4 4 0 0 0-4 4v5h4"/></svg>',
    camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/></svg>',
    mountain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m3 19 6.5-11L14 15l2.5-3.5L21 19H3z"/></svg>',
    boat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 17s2.5 2 5 2 3.5-2 5-2 2.5 2 5 2 5-2 5-2"/><path d="M5 14l2-7h10l2 7"/><line x1="12" y1="3" x2="12" y2="7"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>',
    receipt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3h16v18l-2.5-1.5L15 21l-3-1.5L9 21l-2.5-1.5L4 21V3z"/><line x1="8" y1="8" x2="16" y2="8"/><line x1="8" y1="12" x2="14" y2="12"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg>',
    star: '<svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    chevronDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>'
  };

  /* Images: responsive files on the live site, embedded data in the offline preview */
  function img(key, alt, w, h) {
    const a = window.WSF_ASSETS[key];
    const set = a.srcset ? ` srcset="${a.srcset}" sizes="(min-width: 960px) 580px, (min-width: 720px) 48vw, 92vw"` : '';
    return `<img src="${a.src}"${set} width="${w}" height="${h}" loading="lazy" decoding="async" alt="${escapeHtml(alt)}" />`;
  }

  function dict() {
    return window.WSF_I18N[currentLang] || window.WSF_I18N.id;
  }

  function getNested(obj, path) {
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : ''), obj);
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[ch]);
  }

  /* ------------------------------------------------------------------
     Dynamic Section Renderers
  ------------------------------------------------------------------ */

  function populateSelects() {
    const t = dict();
    const heroDest = document.getElementById('qs-destination');
    const modalDest = document.getElementById('modal-destination');
    const prevHeroVal = heroDest ? heroDest.value : 'kl';
    const prevModalVal = modalDest ? modalDest.value : 'kl';

    const destOptions = Object.entries(t.destinationsList)
      .map(([k, label]) => `<option value="${k}">${escapeHtml(label)}</option>`)
      .join('');

    if (heroDest) {
      heroDest.innerHTML = destOptions;
      if (t.destinationsList[prevHeroVal]) heroDest.value = prevHeroVal;
    }
    if (modalDest) {
      modalDest.innerHTML = destOptions;
      if (t.destinationsList[prevModalVal]) modalDest.value = prevModalVal;
    }

    const modalFleet = document.getElementById('modal-fleet');
    if (modalFleet) {
      const prevFleet = modalFleet.value || 'van';
      modalFleet.innerHTML = Object.entries(t.modal.fleetOptions)
        .map(([k, label]) => `<option value="${k}">${escapeHtml(label)}</option>`)
        .join('');
      if (t.modal.fleetOptions[prevFleet]) modalFleet.value = prevFleet;
    }
  }

  function renderFleet() {
    const t = dict();
    const container = document.getElementById('fleet-grid');
    if (!container) return;
    container.innerHTML = t.fleet.items.map((item) => `
      <article class="fleet-card reveal is-visible">
        <div class="fleet-media">
          ${img(item.img, item.alt, 720, 540)}
          <span class="fleet-capacity-tag">${ICONS.users} ${escapeHtml(item.capacity)}</span>
        </div>
        <div class="fleet-body">
          <span class="fleet-category">${escapeHtml(item.category)}</span>
          <h3 class="fleet-name">${escapeHtml(item.name)}</h3>
          <p class="fleet-desc">${escapeHtml(item.desc)}</p>
          <ul class="fleet-specs">
            ${item.specs.map((sp) => `<li>${ICONS.check}<span>${escapeHtml(sp)}</span></li>`).join('')}
          </ul>
          <div class="fleet-footer">
            <div class="fleet-rate">
              <span class="fleet-rate-label">${escapeHtml(t.fleet.fromLabel)}</span>
              <span class="fleet-rate-value">${escapeHtml(item.rate)}</span>
            </div>
            <button type="button" class="btn btn--primary btn--sm" data-open-quote data-preset-fleet="${item.id}">
              ${escapeHtml(t.fleet.bookBtn)}
            </button>
          </div>
        </div>
      </article>
    `).join('');
  }

  function renderDestinations() {
    const t = dict();
    const filterBar = document.getElementById('filter-tabs');
    if (filterBar) {
      filterBar.innerHTML = Object.entries(t.packages.filters).map(([key, label]) => `
        <button type="button" class="filter-tab ${activeFilter === key ? 'is-active' : ''}" data-filter="${key}" aria-pressed="${activeFilter === key}">
          ${escapeHtml(label)}
        </button>
      `).join('');
    }

    const grid = document.getElementById('dest-grid');
    if (grid) {
      grid.innerHTML = t.packages.cards.map((card) => {
        const hidden = activeFilter !== 'all' && card.cat !== activeFilter;
        return `
          <article class="dest-card ${hidden ? 'is-hidden' : ''}" data-cat="${card.cat}" data-open-quote data-preset-dest="${card.key}">
            <div class="dest-media">
              ${img(card.img, card.alt, 720, 540)}
              <span class="dest-badge">${escapeHtml(card.catLabel)}</span>
            </div>
            <div class="dest-body">
              <div class="dest-meta">
                <span>${ICONS.clock} ${escapeHtml(card.duration)}</span>
              </div>
              <h3 class="dest-title">${escapeHtml(card.title)}</h3>
              <p class="dest-desc">${escapeHtml(card.desc)}</p>
              <button type="button" class="dest-link">${escapeHtml(t.packages.inquireBtn)} ${ICONS.arrowRight}</button>
            </div>
          </article>
        `;
      }).join('');
    }

    const routesList = document.getElementById('routes-list');
    if (routesList) {
      routesList.innerHTML = t.packages.routes.map((route) => `
        <article class="route-item" data-open-quote data-preset-dest="${route.key}">
          <span class="route-item-meta">${escapeHtml(route.meta)}</span>
          <div class="route-item-top">
            <h4 class="route-item-name">${escapeHtml(route.name)}</h4>
            <button type="button" class="route-item-arrow" aria-label="${escapeHtml(t.packages.inquireBtn)}: ${escapeHtml(route.name)}">${ICONS.arrowUpRight}</button>
          </div>
          <p class="route-item-desc">${escapeHtml(route.desc)}</p>
        </article>
      `).join('');
    }
  }

  function renderItinerary() {
    const t = dict();
    const tabsEl = document.getElementById('itinerary-day-tabs');
    const listEl = document.getElementById('timeline-list');
    const previewImg = document.getElementById('itinerary-preview-img');
    if (!tabsEl || !listEl) return;

    const currentDay = t.itinerary.days.find((d) => d.id === activeDayId) || t.itinerary.days[0];
    activeDayId = currentDay.id;

    tabsEl.innerHTML = t.itinerary.days.map((d) => `
      <button type="button" class="day-tab ${d.id === activeDayId ? 'is-active' : ''}" data-day="${d.id}" aria-pressed="${d.id === activeDayId}">
        ${escapeHtml(d.tab)}
      </button>
    `).join('');

    setPreviewImage(previewImg, currentDay);

    /* All days live in the HTML so search engines can read them; tabs only show/hide */
    listEl.innerHTML = t.itinerary.days.map((d) => `
      <div class="timeline-day" data-day-panel="${d.id}"${d.id === activeDayId ? '' : ' hidden'}>
        <h3 class="sr-only">${escapeHtml(d.tab)}</h3>
        ${d.stops.map((stop) => `
        <article class="timeline-card">
          <div class="timeline-time-col">
            <span class="timeline-time">${escapeHtml(stop.time)}</span>
            <span class="timeline-icon-wrap">${ICONS[stop.icon] || ICONS.landmark}</span>
          </div>
          <div class="timeline-content">
            <span class="timeline-tag">${escapeHtml(stop.tag)}</span>
            <h4 class="timeline-title">${escapeHtml(stop.title)}</h4>
            <p class="timeline-desc">${escapeHtml(stop.desc)}</p>
          </div>
        </article>`).join('')}
      </div>
    `).join('');
  }

  function showDay(id) {
    activeDayId = id;
    const day = dict().itinerary.days.find((d) => d.id === id);
    document.querySelectorAll('[data-day-panel]').forEach((p) => { p.hidden = p.dataset.dayPanel !== id; });
    document.querySelectorAll('[data-day]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.day === id);
      b.setAttribute('aria-pressed', String(b.dataset.day === id));
    });
    setPreviewImage(document.getElementById('itinerary-preview-img'), day);
  }

  function setPreviewImage(el, day) {
    if (!el || !day) return;
    const a = window.WSF_ASSETS[day.previewImg];
    if (a.srcset) {
      el.setAttribute('sizes', '(min-width: 960px) 500px, 92vw');
      el.setAttribute('srcset', a.srcset);
    }
    el.setAttribute('src', a.src);
    el.alt = day.alt;
  }

  function applyFilter() {
    document.querySelectorAll('[data-cat]').forEach((c) => {
      c.classList.toggle('is-hidden', activeFilter !== 'all' && c.dataset.cat !== activeFilter);
    });
    document.querySelectorAll('[data-filter]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.filter === activeFilter);
      b.setAttribute('aria-pressed', String(b.dataset.filter === activeFilter));
    });
  }

  function renderWhy() {
    const t = dict();
    const pillarsEl = document.getElementById('pillars-grid');
    if (pillarsEl) {
      pillarsEl.innerHTML = t.why.pillars.map((p) => `
        <div class="pillar-item">
          <div class="pillar-icon">${ICONS[p.icon] || ICONS.shield}</div>
          <h3 class="pillar-title">${escapeHtml(p.title)}</h3>
          <p class="pillar-desc">${escapeHtml(p.desc)}</p>
        </div>
      `).join('');
    }
    const statsEl = document.getElementById('stats-row');
    if (statsEl) {
      statsEl.innerHTML = t.why.stats.map((s) => `
        <div>
          <div class="stat-value">${escapeHtml(s.value)}</div>
          <div class="stat-label">${escapeHtml(s.label)}</div>
        </div>
      `).join('');
    }
  }

  function renderReviews() {
    const t = dict();
    const reviewsEl = document.getElementById('reviews-grid');
    if (!reviewsEl) return;
    const stars = Array(5).fill(ICONS.star).join('');
    reviewsEl.innerHTML = t.reviews.items.map((r) => `
      <article class="review-card">
        <div class="review-stars" role="img" aria-label="5 out of 5 stars">${stars}</div>
        <p class="review-quote">“${escapeHtml(r.quote)}”</p>
        <div class="review-author">
          <div class="review-avatar ${r.cls}" aria-hidden="true">${escapeHtml(r.initials)}</div>
          <div class="review-author-info">
            <h3 class="review-name">${escapeHtml(r.name)}</h3>
            <div class="review-origin">${escapeHtml(r.origin)}</div>
          </div>
        </div>
      </article>
    `).join('');
  }

  function renderFaq() {
    const t = dict();
    const faqEl = document.getElementById('faq-list');
    if (!faqEl || !t.faq || !Array.isArray(t.faq.items)) return;
    faqEl.innerHTML = t.faq.items.map((item, idx) => `
      <details class="faq-item"${idx === 0 ? ' open' : ''}>
        <summary>
          <span>${escapeHtml(item.q)}</span>
          <span class="faq-chevron" aria-hidden="true">${ICONS.chevronDown}</span>
        </summary>
        <p class="faq-answer">${escapeHtml(item.a)}</p>
      </details>
    `).join('');
  }

  function updateSeoMeta() {
    const t = dict();
    const desc = t.metaDesc || '';
    const title = t.metaTitle || document.title;
    const setMeta = (selector, val) => {
      const el = document.querySelector(selector);
      if (el && val) el.setAttribute('content', val);
    };
    setMeta('meta[name="description"]', desc);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', desc);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', desc);
    setMeta('meta[property="og:locale"]', currentLang === 'my' ? 'ms_MY' : (currentLang === 'en' ? 'en_US' : 'id_ID'));
  }

  function updateWhatsAppLinks() {
    const t = dict();
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t.wa.message)}`;
    document.querySelectorAll('[data-wa-link]').forEach((el) => {
      el.setAttribute('href', url);
    });
  }

  function applyLanguage(lang, animate = true) {
    if (!window.WSF_I18N[lang]) lang = 'id';
    currentLang = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}

    const t = dict();
    document.documentElement.lang = lang === 'my' ? 'ms' : lang;
    document.title = t.metaTitle;

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const isActive = btn.dataset.lang === lang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    const nodes = document.querySelectorAll('[data-i18n]');
    if (animate) nodes.forEach((n) => n.classList.add('i18n-swap'));

    const updateTexts = () => {
      nodes.forEach((el) => {
        const val = getNested(t, el.dataset.i18n);
        if (val) el.textContent = val;
        if (animate) el.classList.remove('i18n-swap');
      });

      document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const val = getNested(t, el.dataset.i18nPlaceholder);
        if (val) el.setAttribute('placeholder', val);
      });

      document.querySelectorAll('[data-i18n-alt]').forEach((el) => { el.alt = t[el.dataset.i18nAlt]; });

      populateSelects();
      renderFleet();
      renderDestinations();
      renderItinerary();
      renderWhy();
      renderReviews();
      renderFaq();
      updateSeoMeta();
      updateWhatsAppLinks();
      updateFleetRecommendation();
    };

    if (animate) {
      setTimeout(updateTexts, 110);
    } else {
      updateTexts();
    }
  }

  /* ------------------------------------------------------------------
     Smart Fleet Recommendation & Quote Modal
  ------------------------------------------------------------------ */

  function updateFleetRecommendation() {
    const paxInput = document.getElementById('modal-pax');
    const recText = document.getElementById('fleet-rec-text');
    const t = dict();
    if (!paxInput || !recText) return;

    const count = parseInt(paxInput.value, 10) || 1;
    let rec = t.modal.recVan;
    if (count > 18) rec = t.modal.recCoach;
    else if (count > 7) rec = t.modal.recMinibus;
    recText.textContent = `${t.modal.recPrefix} ${rec}`;
  }

  function suggestFleetValue(pax) {
    const n = parseInt(pax, 10) || 1;
    if (n > 44) return 'custom';
    if (n > 18) return 'coach';
    if (n > 7) return 'minibus';
    return 'van';
  }

  const modal = document.getElementById('quote-modal');
  const modalFormWrap = document.getElementById('modal-form-wrap');
  const modalSuccessWrap = document.getElementById('modal-success-wrap');

  function openQuoteModal({ dest, date, pax, fleet } = {}) {
    if (!modal) return;
    if (modalFormWrap) modalFormWrap.hidden = false;
    if (modalSuccessWrap) modalSuccessWrap.hidden = true;

    const modalDest = document.getElementById('modal-destination');
    const modalDate = document.getElementById('modal-date');
    const modalPax = document.getElementById('modal-pax');
    const modalFleet = document.getElementById('modal-fleet');

    if (dest && modalDest && dict().destinationsList[dest]) modalDest.value = dest;
    if (date && modalDate) modalDate.value = date;
    if (pax && modalPax) modalPax.value = pax;
    if (fleet && modalFleet) {
      modalFleet.value = fleet;
    } else if (pax && modalFleet) {
      modalFleet.value = suggestFleetValue(pax);
    }

    updateFleetRecommendation();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    setTimeout(() => {
      const firstInput = document.getElementById('modal-name');
      if (firstInput) firstInput.focus();
    }, 180);
  }

  function closeQuoteModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function buildWhatsAppQuoteUrl(ref) {
    const t = dict();
    const destKey = document.getElementById('modal-destination')?.value || 'kl';
    const destLabel = t.destinationsList[destKey] || destKey;
    const dateVal = document.getElementById('modal-date')?.value || '-';
    const paxVal = document.getElementById('modal-pax')?.value || '-';
    const fleetKey = document.getElementById('modal-fleet')?.value || 'van';
    const fleetLabel = t.modal.fleetOptions[fleetKey] || fleetKey;
    const nameVal = document.getElementById('modal-name')?.value.trim() || '-';
    const phoneVal = document.getElementById('modal-phone')?.value.trim() || '-';
    const notesVal = document.getElementById('modal-notes')?.value.trim();

    let lines = [];
    if (currentLang === 'en') {
      lines = [
        'Hello WSF Travel, I would like to request a quote:',
        `• Destination: ${destLabel}`,
        `• Date: ${dateVal}`,
        `• Guests: ${paxVal}`,
        `• Fleet: ${fleetLabel}`,
        `• Name: ${nameVal}`,
        `• Phone: ${phoneVal}`
      ];
      if (notesVal) lines.push(`• Notes: ${notesVal}`);
    } else if (currentLang === 'my') {
      lines = [
        'Salam WSF Travel, saya ingin mendapatkan sebut harga:',
        `• Destinasi: ${destLabel}`,
        `• Tarikh: ${dateVal}`,
        `• Peserta: ${paxVal}`,
        `• Armada: ${fleetLabel}`,
        `• Nama: ${nameVal}`,
        `• Telepon: ${phoneVal}`
      ];
      if (notesVal) lines.push(`• Catatan: ${notesVal}`);
    } else {
      lines = [
        'Halo WSF Travel, saya ingin meminta penawaran:',
        `• Destinasi: ${destLabel}`,
        `• Tanggal: ${dateVal}`,
        `• Peserta: ${paxVal}`,
        `• Armada: ${fleetLabel}`,
        `• Nama: ${nameVal}`,
        `• Telepon: ${phoneVal}`
      ];
      if (notesVal) lines.push(`• Catatan: ${notesVal}`);
    }

    if (ref) lines.push(`• ${t.modal.refLine}: ${ref}`);

    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  /* ------------------------------------------------------------------
     Mobile Drawer
  ------------------------------------------------------------------ */

  const drawer = document.getElementById('mobile-drawer');
  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  /* ------------------------------------------------------------------
     Sticky Header & Active Navigation Scroll Spy
  ------------------------------------------------------------------ */

  function initScrollHandlers() {
    const header = document.getElementById('site-header');
    const navLinks = Array.from(document.querySelectorAll('.desktop-nav a'));
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute('href')))
      .filter(Boolean);

    function onScroll() {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 36);

      const pos = window.scrollY + 140;
      let currentId = sections[0]?.id || 'home';
      for (const sec of sections) {
        if (sec.offsetTop <= pos) currentId = sec.id;
      }
      navLinks.forEach((a) => {
        a.classList.toggle('is-active', a.getAttribute('href') === `#${currentId}`);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Subtle scroll reveal
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------
     Event Delegation & Init
  ------------------------------------------------------------------ */

  function initEvents() {
    // Language switcher buttons
    document.addEventListener('click', (e) => {
      const langBtn = e.target.closest('.lang-btn');
      if (langBtn && langBtn.dataset.lang) {
        applyLanguage(langBtn.dataset.lang, true);
        return;
      }

      const openBtn = e.target.closest('[data-open-quote]');
      if (openBtn) {
        setDrawer(false);
        openQuoteModal({
          dest: openBtn.dataset.presetDest,
          fleet: openBtn.dataset.presetFleet
        });
        return;
      }

      const filterBtn = e.target.closest('[data-filter]');
      if (filterBtn) {
        activeFilter = filterBtn.dataset.filter;
        applyFilter();
        return;
      }

      const dayBtn = e.target.closest('[data-day]');
      if (dayBtn) {
        showDay(dayBtn.dataset.day);
        return;
      }

      if (e.target.closest('[data-close-modal]')) {
        closeQuoteModal();
        return;
      }

      if (e.target.closest('[data-open-drawer]')) {
        setDrawer(true);
        return;
      }

      if (e.target.closest('[data-close-drawer]')) {
        setDrawer(false);
      }
    });

    // Close drawer on mobile nav link tap
    document.querySelectorAll('.mobile-nav-list a').forEach((a) => {
      a.addEventListener('click', () => setDrawer(false));
    });

    // Escape key closes modal/drawer
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeQuoteModal();
        setDrawer(false);
      }
    });

    // Hero quick search form
    const qsForm = document.getElementById('quick-search-form');
    if (qsForm) {
      qsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        openQuoteModal({
          dest: document.getElementById('qs-destination')?.value,
          date: document.getElementById('qs-date')?.value,
          pax: document.getElementById('qs-pax')?.value
        });
      });
    }

    // Dynamic recommendation inside modal
    const modalPax = document.getElementById('modal-pax');
    if (modalPax) {
      modalPax.addEventListener('input', () => {
        updateFleetRecommendation();
        const modalFleet = document.getElementById('modal-fleet');
        if (modalFleet && modalPax.value) {
          modalFleet.value = suggestFleetValue(modalPax.value);
        }
      });
    }

    // Modal form submission
    const quoteForm = document.getElementById('quote-form');
    if (quoteForm) {
      quoteForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const ref = `WSF-${Math.floor(100000 + Math.random() * 899999)}`;
        const refEl = document.getElementById('success-ref-code');
        if (refEl) refEl.textContent = ref;
        const waUrl = buildWhatsAppQuoteUrl(ref);
        const waLink = document.getElementById('modal-wa-btn');
        if (waLink) waLink.href = waUrl;
        window.open(waUrl, '_blank', 'noopener,noreferrer');
        if (modalFormWrap) modalFormWrap.hidden = true;
        if (modalSuccessWrap) modalSuccessWrap.hidden = false;
      });
    }

    // Default date inputs to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 7);
    const iso = tomorrow.toISOString().split('T')[0];
    const qsDate = document.getElementById('qs-date');
    const modalDate = document.getElementById('modal-date');
    if (qsDate && !qsDate.value) qsDate.value = iso;
    if (modalDate && !modalDate.value) modalDate.value = iso;
  }

  /* Live site: each language has its own pre-written page, so nothing is re-rendered */
  function initStaticPage() {
    const old = (new URLSearchParams(window.location.search).get('lang') || '').toLowerCase();
    const link = old && document.querySelector(`a.lang-btn[hreflang="${old === 'my' ? 'ms' : old.replace(/[^a-z]/g, '')}"]`);
    if (link && !link.hasAttribute('aria-current')) { window.location.replace(link.href); return; }
    currentLang = document.documentElement.dataset.static;
    initEvents();
    const fleet = document.getElementById('modal-fleet');
    const pax = document.getElementById('modal-pax');
    if (fleet && pax) fleet.value = suggestFleetValue(pax.value);
    initScrollHandlers();
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (document.documentElement.dataset.static) { initStaticPage(); return; }
    let savedLang = 'id';
    try {
      const params = new URLSearchParams(window.location.search);
      const qLang = (params.get('lang') || '').toLowerCase();
      if (qLang === 'ms' || qLang === 'my') {
        savedLang = 'my';
      } else if (qLang && window.WSF_I18N[qLang]) {
        savedLang = qLang;
      } else {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored && window.WSF_I18N[stored]) savedLang = stored;
      }
    } catch (_) {}

    initEvents();
    applyLanguage(savedLang, false);
    initScrollHandlers();
  });
})();

