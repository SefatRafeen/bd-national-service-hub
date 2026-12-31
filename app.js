/* ==========================================================================
   Bangladesh National Service Hub — Interactive UI, Haptics & Foley Engine
   ========================================================================== */

(function () {
  const html = document.documentElement;
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  let userInteracted = false;

  const markInteracted = () => { userInteracted = true; };
  window.addEventListener("pointerdown", markInteracted, { once: true, passive: true });
  window.addEventListener("keydown", markInteracted, { once: true, passive: true });

  /* ------------------------------------------------------------------------
     0a. Tactile Haptic Engine (Multi-signature Vibration Feedback)
     ------------------------------------------------------------------------ */
  const Haptics = {
    vibe(pattern) {
      if (!userInteracted || typeof navigator === "undefined" || typeof navigator.vibrate !== "function") return;
      try { navigator.vibrate(pattern); } catch (_) {}
    },
    tap() { this.vibe(8); },
    press() { this.vibe(14); },
    step() { this.vibe(6); },
    switch() { this.vibe([10, 22, 16]); },
    check() { this.vibe([8, 16, 12]); },
    scroll() { this.vibe(4); }
  };

  /* ------------------------------------------------------------------------
     0b. Sound Effects Disabled (Silent No-Op)
     ------------------------------------------------------------------------ */
  const Foley = {
    click() {},
    tap() {},
    tick() {},
    toggle() {},
    pop() {},
    check() {},
    scrollTick() {}
  };

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2600);
  }

  /* ------------------------------------------------------------------------
     1. Bilingual Language Switcher (EN / বাংলা)
     ------------------------------------------------------------------------ */
  function applyLang(lang) {
    const target = lang === "bn" ? "bn" : "en";
    html.lang = target;
    try { localStorage.setItem("bd_hub_lang", target); } catch (_) {}

    document.querySelectorAll("[data-en][data-bn]").forEach((el) => {
      el.textContent = el.dataset[target];
    });
    document.querySelectorAll("[data-placeholder-en][data-placeholder-bn]").forEach((el) => {
      el.placeholder = target === "bn" ? el.dataset.placeholderBn : el.dataset.placeholderEn;
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === target));
    });
    updateChecklistProgress();
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      Foley.click();
      Haptics.switch();
      applyLang(btn.dataset.lang);
      showToast(btn.dataset.lang === "bn" ? "ভাষা বাংলায় পরিবর্তিত হয়েছে" : "Language switched to English");
    });
  });

  /* ------------------------------------------------------------------------
     2. Font Size Percentage Stepper (10% - 100%, step 10%)
        Maps 10% -> 14.5px, 50% (default) -> 16px, 100% -> 18px
     ------------------------------------------------------------------------ */
  const fontDecBtn = document.getElementById("font-dec-btn");
  const fontIncBtn = document.getElementById("font-inc-btn");
  const fontPctLabel = document.getElementById("font-pct-label");
  let currentFontPct = 50;

  function applyFontPct(pct) {
    const clamped = Math.max(10, Math.min(100, Math.round(pct / 10) * 10));
    currentFontPct = clamped;
    const px = 14.5 + ((clamped - 10) / 90) * 3.5;
    html.style.fontSize = `${px.toFixed(2)}px`;
    if (fontPctLabel) fontPctLabel.textContent = `${clamped}%`;
    if (fontDecBtn) fontDecBtn.disabled = clamped <= 10;
    if (fontIncBtn) fontIncBtn.disabled = clamped >= 100;
    try { localStorage.setItem("bd_hub_font_pct", String(clamped)); } catch (_) {}
  }

  if (fontDecBtn) {
    fontDecBtn.addEventListener("click", () => {
      applyFontPct(currentFontPct - 10);
      Foley.tick(currentFontPct);
      Haptics.step();
    });
  }
  if (fontIncBtn) {
    fontIncBtn.addEventListener("click", () => {
      applyFontPct(currentFontPct + 10);
      Foley.tick(currentFontPct);
      Haptics.step();
    });
  }

  /* ------------------------------------------------------------------------
     3. Organic Randomized Staggered Light <-> Dark Theme Transition
     ------------------------------------------------------------------------ */
  const themeToggleBtn = document.getElementById("theme-toggle-btn");
  let themeAnimTimer = null;

  function applyTheme(theme, animate, originEvent) {
    const target = theme === "dark" ? "dark" : "light";
    const commit = () => {
      html.dataset.theme = target;
      if (themeToggleBtn) {
        themeToggleBtn.setAttribute("aria-checked", String(target === "dark"));
      }
      try { localStorage.setItem("bd_hub_theme", target); } catch (_) {}
    };

    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!animate || reducedMotion) {
      commit();
      return;
    }

    // Compute organic distance + randomized jitter delay per visible UI element
    const rect = themeToggleBtn ? themeToggleBtn.getBoundingClientRect() : { left: window.innerWidth / 2, top: 40, width: 0, height: 0 };
    const ox = originEvent && originEvent.clientX ? originEvent.clientX : rect.left + rect.width / 2;
    const oy = originEvent && originEvent.clientY ? originEvent.clientY : rect.top + rect.height / 2;
    const maxDist = Math.hypot(window.innerWidth, window.innerHeight) || 1200;

    const targets = document.querySelectorAll(
      ".site-header, .mobile-drawer, .hero, .search-box, .chip, .service-tile, .service-card, " +
      ".panel-card, .helpline-tile, .notice-item, .tabs, .tab-btn, .page-hero, .stat-tile, " +
      ".jump-nav, .jump-nav a, .content-card, .checklist-item label, .faq-item, .related-card, " +
      ".btn, .glass-select__trigger, .field input, .mobile-sticky-cta, .site-footer"
    );

    targets.forEach((el) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const distRatio = Math.min(1, Math.hypot(cx - ox, cy - oy) / maxDist);
      const jitter = Math.random() * 260;
      const delayMs = Math.round(distRatio * 340 + jitter);
      el.style.setProperty("--theme-delay", `${delayMs}ms`);
    });

    clearTimeout(themeAnimTimer);
    html.classList.add("theme-animating");
    requestAnimationFrame(() => commit());

    themeAnimTimer = setTimeout(() => {
      html.classList.remove("theme-animating");
      targets.forEach((el) => el.style.removeProperty("--theme-delay"));
    }, 1350);
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", (e) => {
      const next = html.dataset.theme === "dark" ? "light" : "dark";
      Foley.toggle(next === "dark");
      Haptics.switch();
      applyTheme(next, true, e);
      const isBn = html.lang === "bn";
      showToast(
        next === "dark"
          ? (isBn ? "ডার্ক মোড চালু হয়েছে" : "Dark mode enabled")
          : (isBn ? "লাইট মোড চালু হয়েছে" : "Light mode enabled")
      );
    });
  }

  /* ------------------------------------------------------------------------
     4. Unified 3-Dot Menu Drawer
     ------------------------------------------------------------------------ */
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = drawer.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("click", (e) => {
      if (drawer.classList.contains("is-open") && !drawer.contains(e.target) && !menuBtn.contains(e.target)) {
        drawer.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Homepage Smart Search, Real-Time Suggestions & Chip Filtering
     ------------------------------------------------------------------------ */
  const searchInput = document.getElementById("service-search");
  const searchForm = document.getElementById("search-form");
  const searchWrap = document.getElementById("search-wrap");
  const searchSuggestions = document.getElementById("search-suggestions");
  const searchNote = document.getElementById("search-note");
  const serviceCards = Array.from(document.querySelectorAll("[data-service-card]"));

  const SERVICE_CATALOG = [
    { en: "e-Passport Application & Renewal", bn: "ই-পাসপোর্ট আবেদন ও নবায়ন", agencyEn: "DIP · ৳4,025–৳13,800", agencyBn: "পাসপোর্ট অধিদপ্তর · ৳৪,০২৫–৳১৩,৮০০", tagEn: "Guide", tagBn: "গাইড", url: "service-epassport.html", keys: "passport e-passport travel renewal visa immigration" },
    { en: "e-Passport Fee Schedule & Calculator", bn: "ই-পাসপোর্ট ফি তালিকা", agencyEn: "DIP · 48 & 64 Pages", agencyBn: "পাসপোর্ট অধিদপ্তর · ৪৮ ও ৬৪ পৃষ্ঠা", tagEn: "Fees", tagBn: "ফি", url: "service-epassport.html#fees", keys: "passport fee express super express price cost" },
    { en: "NID Information Correction", bn: "জাতীয় পরিচয়পত্র (NID) সংশোধন", agencyEn: "EC Bangladesh · ৳230–৳575", agencyBn: "নির্বাচন কমিশন · ৳২৩০–৳৫৭৫", tagEn: "Online", tagBn: "অনলাইন", url: "service.html?s=identity", keys: "nid national id correction smart card election" },
    { en: "Birth Certificate Registration (BDRIS)", bn: "জন্ম নিবন্ধন সনদ আবেদন", agencyEn: "BDRIS · Free (0–45 days)", agencyBn: "জন্ম ও মৃত্যু নিবন্ধন · বিনামূল্যে", tagEn: "Hybrid", tagBn: "অনলাইন", url: "service.html?s=identity", keys: "birth certificate bdris child registration" },
    { en: "Land Development Tax (e-Dakhila)", bn: "ভূমি উন্নয়ন কর (ই-দাখিলা)", agencyEn: "Ministry of Land · Online", agencyBn: "ভূমি মন্ত্রণালয় · অনলাইন", tagEn: "Online", tagBn: "অনলাইন", url: "service.html?s=land", keys: "land tax ldtax dakhila property khatian" },
    { en: "e-Mutation (Namjari) Application", bn: "ই-নামজারি আবেদন", agencyEn: "Ministry of Land · ৳1,170", agencyBn: "ভূমি মন্ত্রণালয় · ৳১,১৭০", tagEn: "Calculator", tagBn: "হিসাব", url: "service.html?s=land", keys: "land mutation namjari khatian property" },
    { en: "Public Hospitals & Shastho Batayon 16263", bn: "সরকারি হাসপাতাল ও স্বাস্থ্য বাতায়ন ১৬২৬৩", agencyEn: "DGHS · 24/7 Doctor & Ambulance", agencyBn: "স্বাস্থ্য অধিদপ্তর · ২৪/৭ সেবা", tagEn: "Locator", tagBn: "তথ্য", url: "service.html?s=health", keys: "health hospital ambulance vaccine doctor 16263" },
    { en: "SSC/HSC Results & Govt Jobs (Teletalk)", bn: "পরীক্ষার ফলাফল ও সরকারি চাকরি", agencyEn: "Education Boards & BPSC", agencyBn: "শিক্ষা বোর্ড ও বিপিএসসি", tagEn: "Lookup", tagBn: "ফলাফল", url: "service.html?s=education", keys: "education exam result ssc hsc job teletalk stipend" },
    { en: "e-TIN Registration & Income Tax Estimator", bn: "ই-টিআইএন ও আয়কর ক্যালকুলেটর", agencyEn: "NBR · Instant & Free", agencyBn: "জাতীয় রাজস্ব বোর্ড · তাৎক্ষণিক", tagEn: "Tax Tool", tagBn: "কর হিসাব", url: "service.html?s=business", keys: "tin e-tin tax return nbr business trade license" },
    { en: "Agriculture Subsidy & Krishi Helpdesk 16123", bn: "কৃষি ভর্তুকি ও ১৬১২৩ কল সেন্টার", agencyEn: "DAE · Ministry of Agriculture", agencyBn: "কৃষি সম্প্রসারণ অধিদপ্তর", tagEn: "Advisory", tagBn: "পরামর্শ", url: "service.html?s=agriculture", keys: "agriculture farmer crop krishi subsidy fertilizer weather" },
    { en: "Police Clearance Certificate (PCC)", bn: "পুলিশ ক্লিয়ারেন্স সনদ", agencyEn: "Bangladesh Police · ৳500", agencyBn: "বাংলাদেশ পুলিশ · ৳৫০০", tagEn: "Online", tagBn: "অনলাইন", url: "service.html?s=legal", keys: "police clearance pcc safety abroad" },
    { en: "Online General Diary (GD)", bn: "অনলাইন সাধারণ ডায়েরি (জিডি)", agencyEn: "Bangladesh Police · Free", agencyBn: "বাংলাদেশ পুলিশ · বিনামূল্যে", tagEn: "Online", tagBn: "অনলাইন", url: "service.html?s=legal", keys: "police gd lost document safety" }
  ];

  function closeSuggestions() {
    if (!searchSuggestions || !searchInput) return;
    searchSuggestions.hidden = true;
    searchInput.setAttribute("aria-expanded", "false");
  }

  function renderSuggestions(query) {
    if (!searchSuggestions || !searchInput) return;
    const q = query.trim().toLowerCase();
    if (!q) {
      closeSuggestions();
      return;
    }

    const isBn = html.lang === "bn";
    const matches = SERVICE_CATALOG.filter((item) =>
      `${item.en} ${item.bn} ${item.agencyEn} ${item.keys}`.toLowerCase().includes(q)
    );

    if (!matches.length) {
      searchSuggestions.innerHTML = `<div class="suggestion-empty">${
        isBn ? `"${query}" এর জন্য কোনো সেবা পাওয়া যায়নি` : `No matching services found for "${query}"`
      }</div>`;
    } else {
      searchSuggestions.innerHTML = matches.map((item) => `
        <a href="${item.url}" class="suggestion-item" role="option">
          <span class="suggestion-item__main">
            <span class="suggestion-item__title">${isBn ? item.bn : item.en}</span>
            <span class="suggestion-item__sub">${isBn ? item.agencyBn : item.agencyEn}</span>
          </span>
          <span class="suggestion-item__tag">${isBn ? item.tagBn : item.tagEn}</span>
        </a>
      `).join("");

      searchSuggestions.querySelectorAll(".suggestion-item").forEach((link) => {
        link.addEventListener("click", () => closeSuggestions());
      });
    }

    searchSuggestions.hidden = false;
    searchInput.setAttribute("aria-expanded", "true");
  }

  function filterServices(query) {
    if (!serviceCards.length) return;
    const q = query.trim().toLowerCase();
    let visible = 0;

    serviceCards.forEach((card) => {
      const hay = (card.textContent + " " + (card.dataset.keywords || "")).toLowerCase();
      const match = !q || hay.includes(q);
      card.classList.toggle("is-hidden", !match);
      if (match) visible++;
    });

    if (searchNote) {
      if (!q) {
        searchNote.textContent = "";
        searchNote.hidden = true;
      } else {
        const isBn = html.lang === "bn";
        searchNote.textContent = isBn
          ? `"${query}" এর জন্য ${visible}টি সেবা পাওয়া গেছে`
          : `Showing ${visible} matching service${visible === 1 ? "" : "s"} for "${query}"`;
        searchNote.hidden = false;
      }
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      filterServices(e.target.value);
      renderSuggestions(e.target.value);
    });
    searchInput.addEventListener("focus", () => {
      if (searchInput.value.trim()) renderSuggestions(searchInput.value);
    });
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeSuggestions();
    });
  }

  if (searchForm) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = searchInput ? searchInput.value.trim() : "";
      if (!val) {
        // Do nothing when input is empty (don't scroll away)
        closeSuggestions();
        return;
      }
      filterServices(val);
      closeSuggestions();
      const target = document.getElementById("popular-services");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  }

  document.querySelectorAll("[data-search-chip]").forEach((chip) => {
    chip.addEventListener("click", () => {
      Haptics.tap();
      const targetUrl = chip.dataset.chipUrl;
      if (targetUrl) {
        window.location.href = targetUrl;
        return;
      }
      if (!searchInput) return;
      searchInput.value = chip.dataset.searchChip || "";
      filterServices(searchInput.value);
      renderSuggestions(searchInput.value);
    });
  });

  document.addEventListener("click", (e) => {
    if (searchWrap && !searchWrap.contains(e.target)) closeSuggestions();
  });

  /* ------------------------------------------------------------------------
     6. Custom Liquid Glass Select Dropdown
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".glass-select").forEach((root) => {
    const trigger = root.querySelector(".glass-select__trigger");
    const menu = root.querySelector(".glass-select__menu");
    const valueEl = root.querySelector(".glass-select__value");
    const hiddenInput = root.querySelector('input[type="hidden"]');
    const options = Array.from(root.querySelectorAll('[role="option"]'));
    if (!trigger || !menu || !valueEl || !hiddenInput) return;

    function closeMenu() {
      menu.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
    }
    function openMenu() {
      menu.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
    }
    function selectOption(opt) {
      const span = opt.querySelector("[data-en][data-bn]");
      if (span) {
        valueEl.dataset.en = span.dataset.en;
        valueEl.dataset.bn = span.dataset.bn;
        valueEl.textContent = html.lang === "bn" ? span.dataset.bn : span.dataset.en;
      } else {
        valueEl.textContent = opt.textContent.trim();
      }
      hiddenInput.value = opt.dataset.value || "";
      hiddenInput.dataset.label = valueEl.textContent;
      options.forEach((o) => o.setAttribute("aria-selected", String(o === opt)));
      closeMenu();
      trigger.focus();
    }

    trigger.addEventListener("click", () => {
      if (menu.hidden) openMenu();
      else closeMenu();
    });

    options.forEach((opt) => {
      opt.addEventListener("click", () => selectOption(opt));
      opt.addEventListener("keydown", (e) => {
        const idx = options.indexOf(opt);
        if (e.key === "ArrowDown") {
          e.preventDefault();
          options[(idx + 1) % options.length].focus();
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          options[(idx - 1 + options.length) % options.length].focus();
        } else if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectOption(opt);
        } else if (e.key === "Escape") {
          closeMenu();
          trigger.focus();
        }
      });
    });

    trigger.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openMenu();
        const active = options.find((o) => o.getAttribute("aria-selected") === "true") || options[0];
        if (active) active.focus();
      } else if (e.key === "Escape") {
        closeMenu();
      }
    });

    document.addEventListener("click", (e) => {
      if (!root.contains(e.target)) closeMenu();
    });
  });

  /* ------------------------------------------------------------------------
     7. Application Status Tracker Demo
     ------------------------------------------------------------------------ */
  const trackerForm = document.getElementById("tracker-form");
  const trackerResult = document.getElementById("tracker-result");
  if (trackerForm && trackerResult) {
    trackerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const idInput = document.getElementById("track-id");
      const svcInput = document.getElementById("track-service");
      const idVal = (idInput.value || "").trim().toUpperCase() || "BD-2026-48192";
      const svcLabel = (svcInput && (svcInput.dataset.label || svcInput.value)) || "e-Passport";
      const isBn = html.lang === "bn";

      trackerResult.innerHTML = isBn
        ? `<strong>আবেদন নম্বর: ${idVal}</strong> (${svcLabel})<br>অবস্থা: <strong>পুলিশ ভেরিফিকেশন সম্পন্ন — প্রিন্টিং পর্যায়ে</strong> · সম্ভাব্য ডেলিভারি: ০৫ জানুয়ারি ২০২৭`
        : `<strong>Reference: ${idVal}</strong> (${svcLabel})<br>Status: <strong>Biometrics Verified — In Printing Queue</strong> · Estimated delivery: 5 Jan 2027`;
      trackerResult.classList.add("is-visible");
    });
  }

  /* ------------------------------------------------------------------------
     7. Notice Board Tabs
     ------------------------------------------------------------------------ */
  const tabBtns = Array.from(document.querySelectorAll("[data-notice-tab]"));
  const noticeItems = Array.from(document.querySelectorAll("[data-notice-cat]"));
  if (tabBtns.length && noticeItems.length) {
    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.dataset.noticeTab;
        tabBtns.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
        noticeItems.forEach((item) => {
          const match = cat === "all" || item.dataset.noticeCat === cat;
          item.classList.toggle("is-hidden", !match);
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Inner Page: Interactive Document Checklist Progress
     ------------------------------------------------------------------------ */
  const checklistBoxes = Array.from(document.querySelectorAll("[data-checklist-item]"));
  const progressText = document.getElementById("checklist-progress-text");
  const progressFill = document.getElementById("checklist-progress-fill");

  function updateChecklistProgress() {
    if (!checklistBoxes.length || !progressText || !progressFill) return;
    const total = checklistBoxes.length;
    const checked = checklistBoxes.filter((b) => b.checked).length;
    const pct = Math.round((checked / total) * 100);
    progressFill.style.width = `${pct}%`;
    progressText.textContent = html.lang === "bn"
      ? `${checked}/${total}টি কাগজপত্র প্রস্তুত (${pct}%)`
      : `${checked} of ${total} documents ready (${pct}%)`;
  }

  checklistBoxes.forEach((box) => box.addEventListener("change", updateChecklistProgress));

  /* ------------------------------------------------------------------------
     9. Print Helper (Inner Page)
     ------------------------------------------------------------------------ */
  const printBtn = document.getElementById("print-guide-btn");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  /* ------------------------------------------------------------------------
     10. Liquid Glass Specular Sheen & Interactive Hero Backdrop
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".service-tile, .service-card, .content-card").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  const heroSection = document.getElementById("hero-section");
  if (heroSection) {
    heroSection.addEventListener("pointermove", (e) => {
      const rect = heroSection.getBoundingClientRect();
      heroSection.style.setProperty("--hero-x", `${e.clientX - rect.left}px`);
      heroSection.style.setProperty("--hero-y", `${e.clientY - rect.top}px`);
    });
  }

  /* ------------------------------------------------------------------------
     11. Quick-Access Tile Filtering & Reset
     ------------------------------------------------------------------------ */
  const tileFilterBtns = Array.from(document.querySelectorAll("[data-tile-filter]"));
  const resetFilterBtn = document.getElementById("reset-filter-btn");

  function clearTileFilter() {
    tileFilterBtns.forEach((t) => t.classList.remove("is-active-filter"));
    serviceCards.forEach((c) => c.classList.remove("is-hidden"));
    if (resetFilterBtn) resetFilterBtn.hidden = true;
    if (searchInput) searchInput.value = "";
    if (searchNote) searchNote.hidden = true;
  }

  tileFilterBtns.forEach((tile) => {
    tile.addEventListener("click", () => {
      const terms = (tile.dataset.tileFilter || "").toLowerCase().split(/\s+/).filter(Boolean);
      tileFilterBtns.forEach((t) => t.classList.toggle("is-active-filter", t === tile));
      serviceCards.forEach((card) => {
        const hay = (card.textContent + " " + (card.dataset.keywords || "")).toLowerCase();
        const match = terms.some((term) => hay.includes(term));
        card.classList.toggle("is-hidden", !match);
      });
      if (resetFilterBtn) resetFilterBtn.hidden = false;
    });
  });

  if (resetFilterBtn) {
    resetFilterBtn.addEventListener("click", clearTileFilter);
  }

  /* ------------------------------------------------------------------------
     12. Animated Sliding Pill Indicator for Notice Board Tabs
     ------------------------------------------------------------------------ */
  const tabsWrap = document.querySelector(".tabs");
  let tabIndicator = null;

  function moveTabIndicator() {
    if (!tabsWrap || !tabIndicator) return;
    const active = tabsWrap.querySelector('.tab-btn[aria-selected="true"]');
    if (!active) return;
    tabIndicator.style.width = `${active.offsetWidth}px`;
    tabIndicator.style.transform = `translateX(${active.offsetLeft - 4}px)`;
  }

  if (tabsWrap && tabBtns.length) {
    tabIndicator = document.createElement("span");
    tabIndicator.className = "tab-indicator";
    tabIndicator.setAttribute("aria-hidden", "true");
    tabsWrap.prepend(tabIndicator);
    tabsWrap.classList.add("has-indicator");
    tabBtns.forEach((btn) => btn.addEventListener("click", () => requestAnimationFrame(moveTabIndicator)));
    window.addEventListener("resize", moveTabIndicator);
  }

  /* ------------------------------------------------------------------------
     13. Interactive Fee Schedule Picker (Inner Page)
     ------------------------------------------------------------------------ */
  const feeTable = document.getElementById("fee-table");
  const selectedFeeNote = document.getElementById("selected-fee-note");
  if (feeTable && selectedFeeNote) {
    const feeCells = Array.from(feeTable.querySelectorAll("tbody td:not(:first-child)"));
    feeCells.forEach((cell) => {
      cell.setAttribute("tabindex", "0");
      cell.setAttribute("role", "button");
      const pick = () => {
        feeCells.forEach((c) => c.classList.remove("is-fee-selected"));
        cell.classList.add("is-fee-selected");
        const rowType = cell.parentElement.querySelector("td:first-child")?.textContent.trim() || "";
        const speed = cell.dataset.label || "";
        const price = cell.textContent.trim();
        selectedFeeNote.innerHTML = html.lang === "bn"
          ? `নির্বাচিত: <strong>${rowType}</strong> (${speed}) — মোট ফি: <strong>${price}</strong> (১৫% ভ্যাটসহ)`
          : `Selected: <strong>${rowType}</strong> · ${speed} — Total Fee: <strong>${price}</strong> (incl. 15% VAT)`;
      };
      cell.addEventListener("click", pick);
      cell.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          pick();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     14. Scroll-Spy Highlight for Inner Page Jump Nav
     ------------------------------------------------------------------------ */
  const jumpLinks = Array.from(document.querySelectorAll(".jump-nav a"));
  if (jumpLinks.length && "IntersectionObserver" in window) {
    const sections = jumpLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            jumpLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
            });
          }
        });
      },
      { rootMargin: "-25% 0px -65% 0px", threshold: 0 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  /* ------------------------------------------------------------------------
     15. Global Tactile Foley, Haptics, Scroll Detents & Scroll-Reveal
     ------------------------------------------------------------------------ */
  // Staggered animation indices for dropdown & suggestion items
  document.querySelectorAll('.glass-select__menu [role="option"]').forEach((opt, i) => {
    opt.style.setProperty("--opt-i", String(i));
  });
  const suggestionsObs = searchSuggestions && new MutationObserver(() => {
    searchSuggestions.querySelectorAll(".suggestion-item").forEach((item, i) => {
      item.style.setProperty("--opt-i", String(i));
    });
  });
  if (suggestionsObs && searchSuggestions) {
    suggestionsObs.observe(searchSuggestions, { childList: true });
  }

  // Realistic tactile click + haptic feedback across interactive UI
  document.addEventListener("click", (e) => {
    const target = e.target.closest(
      ".btn, .chip, .service-tile, .tab-btn, .mobile-menu-btn, " +
      ".glass-select__trigger, .glass-select__menu [role='option'], " +
      ".faq-item summary, .fee-table td[data-label]:not(:first-child), " +
      ".jump-nav a, .helpline-tile, .related-card, .suggestion-item"
    );
    if (!target) return;

    if (target.matches(".btn-primary")) {
      Foley.click();
      Haptics.press();
    } else if (target.matches(".mobile-menu-btn, .glass-select__trigger, .faq-item summary")) {
      Foley.pop();
      Haptics.tap();
    } else if (target.matches(".tab-btn")) {
      Foley.click();
      Haptics.switch();
    } else {
      Foley.tap();
      Haptics.tap();
    }
  });

  // Organic check sound + haptic confirmation on checklist items
  checklistBoxes.forEach((box) => {
    box.addEventListener("change", () => {
      Foley.check(box.checked);
      Haptics.check();
    });
  });

  // Calm staggered scroll-reveal on cards & tiles
  const revealEls = Array.from(document.querySelectorAll(".service-tile, .service-card, .panel-card, .notice-item, .content-card"));
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (revealEls.length && "IntersectionObserver" in window && !reducedMotion) {
    revealEls.forEach((el, idx) => {
      el.classList.add("reveal-target");
      el.style.setProperty("--reveal-delay", `${(idx % 4) * 55}ms`);
    });
    const revObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            revObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => revObs.observe(el));
  }

  /* ------------------------------------------------------------------------
     16. Popular Services Horizontal 4-Card Carousel (Touch + Side Arrows)
     ------------------------------------------------------------------------ */
  const carouselTrack = document.getElementById("carousel-track");
  const prevArrow = document.getElementById("carousel-prev");
  const nextArrow = document.getElementById("carousel-next");

  if (carouselTrack && prevArrow && nextArrow) {
    const cards = Array.from(carouselTrack.querySelectorAll(".service-card"));

    function updateCarouselArrows() {
      const maxScroll = carouselTrack.scrollWidth - carouselTrack.clientWidth;
      const atStart = carouselTrack.scrollLeft <= 6;
      const atEnd = maxScroll <= 6 || carouselTrack.scrollLeft >= maxScroll - 6;
      prevArrow.hidden = atStart;
      nextArrow.hidden = atEnd;
    }

    function stepCarousel(dir) {
      const firstCard = cards[0];
      const stepPx = firstCard ? firstCard.getBoundingClientRect().width + 16 : 320;
      carouselTrack.scrollBy({ left: dir * stepPx, behavior: "smooth" });
      Haptics.tap();
    }

    prevArrow.addEventListener("click", () => stepCarousel(-1));
    nextArrow.addEventListener("click", () => stepCarousel(1));
    carouselTrack.addEventListener("scroll", () => requestAnimationFrame(updateCarouselArrows), { passive: true });
    window.addEventListener("resize", updateCarouselArrows);
    requestAnimationFrame(updateCarouselArrows);
  }

  /* ------------------------------------------------------------------------
     17. Notice Reader Modal & Valid PDF File Download Generator
     ------------------------------------------------------------------------ */
  const NOTICES_DATA = [
    {
      filename: "e-passport-slots-jan-2027.pdf",
      badgeEn: "Service Alert",
      badgeBn: "সেবা বিজ্ঞপ্তি",
      titleEn: "Extended online e-Passport appointment slots for January 2027",
      titleBn: "জানুয়ারি ২০২৭-এর জন্য ই-পাসপোর্ট বায়োমেট্রিক স্লট বৃদ্ধি করা হয়েছে",
      metaEn: "Department of Immigration & Passports · 27 Dec 2026 · Ref: DIP/eP/2026-412",
      metaBn: "ইমিগ্রেশন ও পাসপোর্ট অধিদপ্তর · ২৭ ডিসেম্বর ২০২৬ · স্মারক: DIP/eP/2026-412",
      bodyEn: "To ensure faster citizen service delivery, the Department of Immigration & Passports (DIP) has expanded daily biometric enrollment slots across Dhaka, Chattogram, Rajshahi, Khulna, Sylhet, Barishal, Rangpur, and Mymensingh Regional Passport Offices starting January 2027. Priority counters remain dedicated for senior citizens and persons with disabilities.",
      bodyBn: "নাগরিকদের দ্রুত সেবা প্রদানের লক্ষ্যে ইমিগ্রেশন ও পাসপোর্ট অধিদপ্তর (DIP) জানুয়ারি ২০২৭ থেকে সারাদেশের আঞ্চলিক পাসপোর্ট অফিসসমূহে দৈনিক বায়োমেট্রিক অ্যাপয়েন্টমেন্ট স্লট বৃদ্ধি করেছে। প্রবীণ নাগরিক ও প্রতিবন্ধী ব্যক্তিদের জন্য অগ্রাধিকার কাউন্টার চালু রয়েছে।",
      pdfLines: [
        "GOVERNMENT OF THE PEOPLE'S REPUBLIC OF BANGLADESH",
        "Department of Immigration & Passports (DIP)",
        "Ref: DIP/eP/2026-412 | Date: 27 December 2026",
        "",
        "NOTICE: Extended Online e-Passport Appointment Slots (Jan 2027)",
        "Daily biometric enrollment capacity has been expanded across all",
        "regional passport offices nationwide. Applicants with paid fees",
        "can book or reschedule morning/afternoon slots at epassport.gov.bd.",
        "Dedicated priority counters are open for senior citizens and",
        "persons with disabilities. Helpline: 16445 | National: 333."
      ]
    },
    {
      filename: "wcag-accessibility-circular-2026.pdf",
      badgeEn: "Official Circular",
      badgeBn: "সরকারি প্রজ্ঞাপন",
      titleEn: "Updated accessibility standards (WCAG 2.1 AA) for all ministry portals",
      titleBn: "সকল মন্ত্রণালয়ের পোর্টালে অ্যাক্সেসিবিলিটি মানদণ্ড (WCAG 2.1 AA) প্রজ্ঞাপন",
      metaEn: "Cabinet Division & ICT Division · 22 Dec 2026 · Ref: ICTD/A11Y/2026-89",
      metaBn: "মন্ত্রিপরিষদ বিভাগ ও আইসিটি বিভাগ · ২২ ডিসেম্বর ২০২৬ · স্মারক: ICTD/A11Y/2026-89",
      bodyEn: "All Ministries, Divisions, and public service portals shall conform to WCAG 2.1 Level AA accessibility standards, including keyboard navigation, screen-reader landmarks, bilingual Bangla/English parity, and adjustable typography.",
      bodyBn: "সকল মন্ত্রণালয়, বিভাগ ও সরকারি পোর্টালকে WCAG 2.1 Level AA অ্যাক্সেসিবিলিটি মানদণ্ড অনুসরণ করতে হবে।",
      pdfLines: [
        "GOVERNMENT OF THE PEOPLE'S REPUBLIC OF BANGLADESH",
        "Cabinet Division & ICT Division (a2i Programme)",
        "Ref: ICTD/A11Y/2026-89 | Date: 22 December 2026",
        "",
        "CIRCULAR: Updated Web Accessibility Standards (WCAG 2.1 AA)",
        "All public-facing government web portals must provide:",
        "1. Minimum 4.5:1 text contrast and visible keyboard focus indicators.",
        "2. Full bilingual (Bangla & English) navigation and form labels.",
        "3. Screen-reader landmarks, ARIA live regions, and scalable text.",
        "4. Mobile-first responsive layouts without horizontal overflow."
      ]
    },
    {
      filename: "bd-public-holidays-2027.pdf",
      badgeEn: "Public Holidays",
      badgeBn: "সরকারি ছুটি",
      titleEn: "Official list of Government Public Holidays for Calendar Year 2027",
      titleBn: "২০২৭ সালের সরকারি ছুটির তালিকা প্রকাশিত",
      metaEn: "Ministry of Public Administration · 18 Dec 2026 · Ref: MOPA/2026-104",
      metaBn: "জনপ্রশাসন মন্ত্রণালয় · ১৮ ডিসেম্বর ২০২৬ · স্মারক: MOPA/2026-104",
      bodyEn: "Published official calendar of General and Executive Order public holidays for government offices and autonomous bodies for calendar year 2027.",
      bodyBn: "২০২৭ খ্রিস্টাব্দের জন্য সাধারণ ও নির্বাহী আদেশে সরকারি ছুটির তালিকা প্রকাশিত হয়েছে।",
      pdfLines: [
        "GOVERNMENT OF THE PEOPLE'S REPUBLIC OF BANGLADESH",
        "Ministry of Public Administration (MOPA)",
        "Ref: MOPA/2026-104 | Date: 18 December 2026",
        "",
        "OFFICIAL PUBLIC HOLIDAYS - CALENDAR YEAR 2027",
        "- 21 February: Shaheed Day & International Mother Language Day",
        "- 26 March: Independence & National Day",
        "- 14 April: Pahela Baishakh (Bangla New Year)",
        "- 01 May: May Day",
        "- 16 December: Victory Day",
        "- Religious holidays subject to moon sighting notifications."
      ]
    }
  ];

  function escapePdfText(str) {
    return str.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
  }

  function downloadNoticePdf(idx) {
    const item = NOTICES_DATA[idx] || NOTICES_DATA[0];
    const lines = item.pdfLines;
    let stream = "BT\n/F1 11 Tf\n50 760 Td\n16 TL\n";
    lines.forEach((line, i) => {
      stream += i === 0 ? `(${escapePdfText(line)}) Tj\n` : `T* (${escapePdfText(line)}) Tj\n`;
    });
    stream += "ET";

    const objs = [
      "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
      "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
      "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n",
      `4 0 obj\n<< /Length ${stream.length} >>\nstream\n${stream}\nendstream\nendobj\n`,
      "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n"
    ];

    let pdf = "%PDF-1.4\n";
    const offsets = [0];
    objs.forEach((obj) => {
      offsets.push(pdf.length);
      pdf += obj;
    });
    const xrefPos = pdf.length;
    pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
    for (let i = 1; i <= objs.length; i++) {
      pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
    }
    pdf += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;

    const blob = new Blob([pdf], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = item.filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    showToast(html.lang === "bn" ? `${item.filename} ডাউনলোড হচ্ছে…` : `Downloading ${item.filename}…`);
  }

  const noticeModal = document.getElementById("notice-modal");
  let activeNoticeIdx = 0;

  if (noticeModal) {
    const mBadge = document.getElementById("notice-modal-badge");
    const mTitle = document.getElementById("notice-modal-title");
    const mMeta = document.getElementById("notice-modal-meta");
    const mBody = document.getElementById("notice-modal-body");
    const mClose = document.getElementById("notice-modal-close");
    const mDismiss = document.getElementById("notice-modal-dismiss");
    const mPdf = document.getElementById("notice-modal-pdf");

    const openNoticeModal = (idx) => {
      activeNoticeIdx = idx;
      const item = NOTICES_DATA[idx] || NOTICES_DATA[0];
      const bn = html.lang === "bn";
      mBadge.textContent = bn ? item.badgeBn : item.badgeEn;
      mTitle.textContent = bn ? item.titleBn : item.titleEn;
      mMeta.textContent = bn ? item.metaBn : item.metaEn;
      mBody.textContent = bn ? item.bodyBn : item.bodyEn;
      if (typeof noticeModal.showModal === "function") noticeModal.showModal();
      else noticeModal.setAttribute("open", "");
    };

    const closeNoticeModal = () => {
      if (typeof noticeModal.close === "function") noticeModal.close();
      else noticeModal.removeAttribute("open");
    };

    document.querySelectorAll("[data-read-notice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        Haptics.tap();
        openNoticeModal(parseInt(btn.dataset.readNotice, 10) || 0);
      });
    });

    if (mClose) mClose.addEventListener("click", closeNoticeModal);
    if (mDismiss) mDismiss.addEventListener("click", closeNoticeModal);
    if (mPdf) mPdf.addEventListener("click", () => { Haptics.press(); downloadNoticePdf(activeNoticeIdx); });
    noticeModal.addEventListener("click", (e) => {
      if (e.target === noticeModal) closeNoticeModal();
    });
  }

  document.querySelectorAll("[data-download-pdf]").forEach((btn) => {
    btn.addEventListener("click", () => {
      Haptics.press();
      downloadNoticePdf(parseInt(btn.dataset.downloadPdf, 10) || 0);
    });
  });

  /* Restore persisted accessibility preferences (Light mode is primary) */
  try {
    const savedPct = parseInt(localStorage.getItem("bd_hub_font_pct") || "50", 10);
    applyFontPct(Number.isFinite(savedPct) ? savedPct : 50);
    applyTheme(localStorage.getItem("bd_hub_theme") || "light", false);
    applyLang(localStorage.getItem("bd_hub_lang") || "en");
  } catch (_) {
    applyFontPct(50);
    applyTheme("light", false);
    applyLang("en");
  }
  requestAnimationFrame(moveTabIndicator);
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => requestAnimationFrame(moveTabIndicator));
  });

  /* Keep the live URL clean without #helplines or other section hashes */
  const stripUrlHash = () => {
    if (window.location.hash && typeof history.replaceState === "function") {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  };

  if (window.location.hash) {
    const initialTarget = document.getElementById(window.location.hash.slice(1));
    if (initialTarget) {
      requestAnimationFrame(() => initialTarget.scrollIntoView({ behavior: "smooth" }));
    }
    stripUrlHash();
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
      stripUrlHash();
    });
  });

  window.addEventListener("hashchange", stripUrlHash);
})();
