// 2027 Shenzhen Verbier Festival — Interactive App Controller

(() => {
  const DATA = window.VERBIER_DATA;

  function parseSharedListFromURL() {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("list");
    if (!raw) return null;
    const validIds = new Set(DATA.concerts.map(c => c.id));
    const ids = raw.split(",").map(s => s.trim()).filter(id => validIds.has(id));
    return ids.length > 0 ? new Set(ids) : null;
  }

  const state = {
    view: "timeline",       // timeline | matrix | artists
    lang: localStorage.getItem("vf_lang") || "bilingual", // bilingual | zh | en
    theme: localStorage.getItem("vf_theme") || "light",
    selectedDay: "all",
    venue: "all",
    period: "all",
    tag: "all",
    artist: null,           // { zh, en }
    search: "",
    wishlistOnly: false,
    sharedList: parseSharedListFromURL(),
    wishlist: new Set(JSON.parse(localStorage.getItem("vf_wishlist") || "[]")),
    expandedPrograms: new Set(),
    posterPreset: "current",
    posterStyle: "ivory-editorial"
  };

  // DOM References
  const htmlEl = document.documentElement;
  const calendarStrip = document.getElementById("calendarStrip");
  const timelineView = document.getElementById("timelineView");
  const matrixView = document.getElementById("matrixView");
  const artistsView = document.getElementById("artistsView");
  const statusText = document.getElementById("statusText");
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const wishlistFilterBtn = document.getElementById("wishlistFilterBtn");
  const wishlistCount = document.getElementById("wishlistCount");
  const resetFiltersBtn = document.getElementById("resetFiltersBtn");
  const activeArtistBar = document.getElementById("activeArtistBar");
  const activeArtistName = document.getElementById("activeArtistName");
  const langToggle = document.getElementById("langToggle");
  const langToggleLabel = document.getElementById("langToggleLabel");
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const detailModal = document.getElementById("detailModal");
  const detailModalContent = document.getElementById("detailModalContent");
  const posterModal = document.getElementById("posterModal");
  const posterCanvas = document.getElementById("posterCanvas");
  const currentPresetDesc = document.getElementById("currentPresetDesc");
  const backToTopBtn = document.getElementById("backToTopBtn");

  function applyTheme(theme) {
    state.theme = theme;
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem("vf_theme", theme);
    themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
  }

  function applyLang(lang) {
    state.lang = lang;
    htmlEl.setAttribute("data-lang", lang);
    localStorage.setItem("vf_lang", lang);
    const labels = { bilingual: "双语", zh: "中文", en: "EN" };
    langToggleLabel.textContent = labels[lang] || "双语";
  }

  function saveWishlist() {
    localStorage.setItem("vf_wishlist", JSON.stringify(Array.from(state.wishlist)));
    wishlistCount.textContent = state.wishlist.size;
  }

  function matchesFilters(c, ignoreDay = false) {
    if (state.sharedList && !state.sharedList.has(c.id)) return false;
    if (!ignoreDay && state.selectedDay !== "all" && c.date !== state.selectedDay) return false;
    if (state.venue !== "all" && c.venue !== state.venue) return false;
    if (state.period !== "all" && c.period !== state.period) return false;
    if (state.tag !== "all" && !c.tags.includes(state.tag)) return false;
    if (state.wishlistOnly && !state.wishlist.has(c.id)) return false;
    if (state.artist) {
      const hasArtist = c.artists.some(a => a.zh === state.artist.zh || a.en === state.artist.en);
      if (!hasArtist) return false;
    }
    if (state.search.trim()) {
      const q = state.search.trim().toLowerCase();
      const haystack = [
        c.titleZh, c.titleEn,
        DATA.venues[c.venue].zh, DATA.venues[c.venue].en,
        ...c.artists.map(a => `${a.zh} ${a.en} ${a.roleZh} ${a.roleEn}`),
        ...c.program.map(p => p.intermission ? "" : `${p.composerZh} ${p.composerEn} ${p.workZh} ${p.workEn} ${p.noteZh || ""} ${p.noteEn || ""}`)
      ].join(" ").toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  }

  function getFilteredConcerts() {
    return DATA.concerts.filter(c => matchesFilters(c, false));
  }

  function hasActiveFilters() {
    return (
      state.selectedDay !== "all" ||
      state.venue !== "all" ||
      state.period !== "all" ||
      state.tag !== "all" ||
      state.artist !== null ||
      state.search.trim() !== "" ||
      state.wishlistOnly
    );
  }

  function getFilterSummary() {
    if (state.artist) {
      return { zh: `${state.artist.zh} · 音乐周全日程`, en: `${state.artist.en} — Festival Schedule` };
    }
    if (state.wishlistOnly) {
      return { zh: "我的观演清单", en: "My Personal Festival Wishlist" };
    }
    const partsZh = [];
    const partsEn = [];
    if (state.selectedDay !== "all") {
      const d = DATA.days.find(x => x.date === state.selectedDay);
      if (d) { partsZh.push(`${d.label} ${d.weekdayZh}`); partsEn.push(`${d.label} ${d.weekdayEn}`); }
    }
    if (state.venue !== "all") {
      partsZh.push(DATA.venues[state.venue].shortZh);
      partsEn.push(DATA.venues[state.venue].shortEn);
    }
    if (state.period !== "all") {
      const pMap = {
        morning: ["早场 11:00", "Morning 11:00"],
        afternoon: ["午场 14:30", "Afternoon 14:30"],
        evening: ["晚间黄金场", "Evening Gala"],
        latenight: ["午夜加场", "Late Night"]
      };
      partsZh.push(pMap[state.period][0]);
      partsEn.push(pMap[state.period][1]);
    }
    if (state.tag !== "all") {
      partsZh.push(`${state.tag}精选`);
      partsEn.push(`${state.tag} Focus`);
    }
    if (partsZh.length === 0) {
      return { zh: "2027 深圳韦尔比耶音乐周", en: "2027 Shenzhen Verbier Festival" };
    }
    return { zh: partsZh.join(" · "), en: partsEn.join(" · ") };
  }

  // Render Top 10-Day Interactive Calendar Strip
  function renderCalendarStrip() {
    const totalMatch = DATA.concerts.filter(c => matchesFilters(c, true)).length;
    let html = `
      <button class="cal-day ${state.selectedDay === "all" ? "active" : ""}" data-day="all">
        <div class="cal-top">
          <span class="cal-date">全部</span>
          <span class="cal-count">${totalMatch}</span>
        </div>
        <span class="cal-sub">10 Days · 十日</span>
        <div class="cal-dots">
          <span class="cal-dot-bar coral"></span>
          <span class="cal-dot-bar teal"></span>
          <span class="cal-dot-bar cobalt"></span>
          <span class="cal-dot-bar rose"></span>
        </div>
      </button>
    `;

    DATA.days.forEach(d => {
      const dayConcerts = DATA.concerts.filter(c => c.date === d.date);
      const matchingIds = new Set(dayConcerts.filter(c => matchesFilters(c, true)).map(c => c.id));
      const dots = dayConcerts.map(c => {
        const vColor = DATA.venues[c.venue].color;
        const dim = matchingIds.has(c.id) ? "" : "dim";
        return `<span class="cal-dot-bar ${vColor} ${dim}" title="${c.time} ${c.titleZh}"></span>`;
      }).join("");

      html += `
        <button class="cal-day ${state.selectedDay === d.date ? "active" : ""}" data-day="${d.date}">
          <div class="cal-top">
            <span class="cal-date">${d.label}</span>
            <span class="cal-count">${matchingIds.size}</span>
          </div>
          <span class="cal-sub">${d.weekdayZh} · ${d.lunar.split(" ")[0]}</span>
          <div class="cal-dots">${dots}</div>
        </button>
      `;
    });

    calendarStrip.innerHTML = html;
  }

  function formatProgramHTML(concert, forceFull = false) {
    const isLong = concert.program.length > 7 && !forceFull && !state.expandedPrograms.has(concert.id);
    const items = isLong ? concert.program.slice(0, 6) : concert.program;

    let html = `<ul class="program-list">`;
    items.forEach(item => {
      if (item.intermission) {
        html += `<li class="program-intermission"><span>中场休息 · INTERMISSION</span></li>`;
        return;
      }
      html += `
        <li class="program-item">
          <div class="program-line zh-inline">
            <span class="program-composer">${item.composerZh}：</span>
            <span class="program-work">${item.workZh}</span>
            ${item.noteZh ? `<span class="program-note">（${item.noteZh}）</span>` : ""}
          </div>
          <div class="program-en en-inline">
            <span>${item.composerEn}: ${item.workEn}</span>
            ${item.noteEn ? `<span class="program-note"> (${item.noteEn})</span>` : ""}
          </div>
        </li>
      `;
    });
    html += `</ul>`;

    if (concert.program.length > 7 && !forceFull) {
      const expanded = state.expandedPrograms.has(concert.id);
      html += `
        <button class="program-toggle-btn" data-expand="${concert.id}">
          ${expanded ? "收起完整曲目 ▲" : `展开全部 ${concert.program.filter(p => !p.intermission).length} 首曲目 ▼`}
        </button>
      `;
    }
    return html;
  }

  function renderConcertRow(c, forceFullProgram = false) {
    const venue = DATA.venues[c.venue];
    const isStarred = state.wishlist.has(c.id);
    const periodLabels = {
      morning: "早场 Matinee",
      afternoon: "午场 Afternoon",
      evening: "晚场 Evening",
      latenight: "午夜 Late Night"
    };

    const artistsHtml = c.artists.map(a => `
      <button class="artist-token" data-artist-zh="${a.zh}" data-artist-en="${a.en}" title="点击筛选该演奏家的全部场次">
        <span class="artist-role zh-inline">${a.roleZh}</span>
        <span class="artist-role en-inline">${a.roleEn}</span>
        <strong class="zh-inline">${a.zh}</strong>
        <span class="artist-name-en en-inline">${a.en}</span>
      </button>
    `).join("");

    return `
      <article class="concert-row venue-${venue.color}" id="concert-${c.id}">
        <div class="concert-aside">
          <div class="concert-time-row">
            <span class="concert-time">${c.time}</span>
            <span class="period-tag">${periodLabels[c.period]}</span>
          </div>
          <div class="venue-label ${venue.color}">
            <span class="zh-inline">${venue.zh}</span>
            <span class="en-inline">${venue.en}</span>
          </div>
          <div class="concert-duration">
            <span class="zh-inline">${c.durationZh}</span>
            <span class="en-inline">${c.durationEn}</span>
          </div>
          <div class="concert-prices">¥ ${c.prices}</div>
        </div>

        <div class="concert-main">
          <div class="concert-title-bar">
            <div class="concert-titles">
              <h3 class="concert-title-primary zh-inline">${c.titleZh}</h3>
              <div class="concert-title-secondary en-inline">${c.titleEn}</div>
            </div>
            <button class="star-btn ${isStarred ? "starred" : ""}" data-star="${c.id}" aria-label="加入我的观演清单" title="${isStarred ? "移出清单" : "加入清单"}">
              ${isStarred ? "★" : "☆"}
            </button>
          </div>

          <div class="artists-flow">${artistsHtml}</div>
          ${formatProgramHTML(c, forceFullProgram)}
        </div>
      </article>
    `;
  }

  function renderTimeline(concerts) {
    if (concerts.length === 0) {
      timelineView.innerHTML = `
        <div class="empty-state">
          <h3>没有找到匹配的演出场次</h3>
          <p>试试切换场地、时段或清除搜索关键词。</p>
        </div>
      `;
      return;
    }

    let html = "";
    DATA.days.forEach(day => {
      const list = concerts.filter(c => c.date === day.date);
      if (list.length === 0) return;

      html += `
        <section class="day-section" id="day-${day.date}">
          <div class="day-header">
            <div class="day-header-left">
              <span class="day-num">${day.label}</span>
              <span class="day-meta">2027年2月${parseInt(day.label.split(".")[1], 10)}日 · ${day.weekdayZh} ${day.weekdayEn}</span>
              <span class="day-lunar">${day.lunar}</span>
            </div>
            <span class="day-count">${list.length} 场演出 · ${list.length} Concerts</span>
          </div>
          ${list.map(c => renderConcertRow(c)).join("")}
        </section>
      `;
    });

    timelineView.innerHTML = html;
  }

  function renderMatrix(concerts) {
    const slots = [
      { key: "morning", labelZh: "早场", time: "11:00" },
      { key: "afternoon", labelZh: "午场", time: "14:30" },
      { key: "evening", labelZh: "晚场", time: "19:30 / 20:00" },
      { key: "latenight", labelZh: "午夜", time: "22:30" }
    ];

    let html = `<div class="matrix-wrapper"><div class="matrix-grid">`;
    html += `<div class="matrix-corner"><strong>时段 / 日期</strong></div>`;
    DATA.days.forEach(d => {
      html += `
        <div class="matrix-day-head">
          <strong>${d.label} ${d.weekdayZh}</strong>
          <span>${d.lunar}</span>
        </div>
      `;
    });

    slots.forEach(slot => {
      html += `<div class="matrix-slot-label"><span>${slot.labelZh}</span><small>${slot.time}</small></div>`;
      DATA.days.forEach(d => {
        const items = concerts.filter(c => c.date === d.date && c.period === slot.key);
        const cells = items.map(c => {
          const v = DATA.venues[c.venue];
          const keyArtists = c.artists
            .filter(a => a.roleEn !== "Orchestra")
            .slice(0, 2)
            .map(a => a.zh)
            .join(" / ");
          return `
            <button class="matrix-item ${v.color}" data-detail="${c.id}">
              <span class="matrix-item-time">${c.time} · ${v.shortZh}</span>
              <span class="matrix-item-title">${c.titleZh}</span>
              <span class="matrix-item-artists">${keyArtists}</span>
            </button>
          `;
        }).join("");
        html += `<div class="matrix-cell">${cells}</div>`;
      });
    });

    html += `</div></div>`;
    matrixView.innerHTML = html;
  }

  function buildArtistDirectory() {
    const map = new Map();
    DATA.concerts.forEach(c => {
      c.artists.forEach(a => {
        if (a.zh.includes("神秘嘉宾")) return;
        const key = a.en;
        if (!map.has(key)) {
          map.set(key, { zh: a.zh, en: a.en, roles: new Set([a.roleZh]), count: 0 });
        }
        const entry = map.get(key);
        entry.roles.add(a.roleZh);
        entry.count += 1;
      });
    });
    return Array.from(map.values()).sort((a, b) => b.count - a.count || a.en.localeCompare(b.en));
  }

  function renderArtistsDirectory() {
    const list = buildArtistDirectory();
    const html = `
      <div class="artists-grid">
        ${list.map(a => `
          <button class="artist-directory-row" data-artist-zh="${a.zh}" data-artist-en="${a.en}">
            <div class="artist-dir-main">
              <span class="artist-dir-zh">${a.zh}</span>
              <span class="artist-dir-en">${a.en}</span>
              <span class="artist-dir-role">${Array.from(a.roles).join(" / ")}</span>
            </div>
            <span class="artist-dir-count">${a.count} 场</span>
          </button>
        `).join("")}
      </div>
    `;
    artistsView.innerHTML = html;
  }

  function render() {
    const filtered = getFilteredConcerts();

    // Update UI controls state
    resetFiltersBtn.classList.toggle("hidden", !hasActiveFilters());
    clearSearchBtn.classList.toggle("hidden", state.search.trim() === "");
    wishlistFilterBtn.classList.toggle("active", state.wishlistOnly);
    wishlistFilterBtn.setAttribute("aria-pressed", String(state.wishlistOnly));
    wishlistCount.textContent = state.wishlist.size;

    if (state.artist) {
      activeArtistBar.classList.remove("hidden");
      activeArtistName.textContent = `${state.artist.zh} · ${state.artist.en}（${filtered.length} 场）`;
    } else {
      activeArtistBar.classList.add("hidden");
    }

    const summary = getFilterSummary();
    statusText.textContent = `${summary.zh} · 共 ${filtered.length} 场演出 (${filtered.length} Concerts)`;
    currentPresetDesc.textContent = `${summary.zh}（${filtered.length} 场）`;
    const wishlistPresetDesc = document.getElementById("wishlistPresetDesc");
    const shareWishlistNum = document.getElementById("shareWishlistNum");
    const shareCurrentNum = document.getElementById("shareCurrentNum");
    if (wishlistPresetDesc) wishlistPresetDesc.textContent = state.wishlist.size > 0 ? `已收藏 ${state.wishlist.size} 场演出` : "尚未收藏场次";
    if (shareWishlistNum) shareWishlistNum.textContent = state.wishlist.size;
    if (shareCurrentNum) shareCurrentNum.textContent = filtered.length;

    const sharedBanner = document.getElementById("sharedBanner");
    const sharedBannerText = document.getElementById("sharedBannerText");
    if (sharedBanner && sharedBannerText) {
      sharedBanner.classList.toggle("hidden", !state.sharedList);
      if (state.sharedList) {
        sharedBannerText.textContent = `好友选定了 ${state.sharedList.size} 场演出，可核对下方全部曲目与票价`;
      }
    }

    const activeFilterCount = (state.venue !== "all" ? 1 : 0) + (state.period !== "all" ? 1 : 0) + (state.tag !== "all" ? 1 : 0);
    const mobileFilterBtn = document.getElementById("mobileFilterBtn");
    const mobileFilterBadge = document.getElementById("mobileFilterBadge");
    const activeChipsMobile = document.getElementById("activeChipsMobile");
    if (mobileFilterBtn && mobileFilterBadge) {
      mobileFilterBtn.classList.toggle("has-active", activeFilterCount > 0);
      mobileFilterBadge.classList.toggle("hidden", activeFilterCount === 0);
      mobileFilterBadge.textContent = String(activeFilterCount);
    }
    if (activeChipsMobile) {
      const chips = [];
      if (state.venue !== "all") chips.push({ type: "venue", label: `${DATA.venues[state.venue].shortZh} ✕` });
      if (state.period !== "all") {
        const pLabels = { morning: "早场 11:00", afternoon: "午场 14:30", evening: "晚场 19:30/20:00", latenight: "午夜 22:30" };
        chips.push({ type: "period", label: `${pLabels[state.period]} ✕` });
      }
      if (state.tag !== "all") chips.push({ type: "tag", label: `${state.tag} ✕` });
      activeChipsMobile.classList.toggle("hidden", chips.length === 0);
      activeChipsMobile.innerHTML = chips.map(ch => `<button class="active-chip-pill" data-clear-filter="${ch.type}">${ch.label}</button>`).join("");
    }

    renderCalendarStrip();

    timelineView.classList.toggle("hidden", state.view !== "timeline");
    matrixView.classList.toggle("hidden", state.view !== "matrix");
    artistsView.classList.toggle("hidden", state.view !== "artists");

    if (state.view === "timeline") renderTimeline(filtered);
    if (state.view === "matrix") renderMatrix(filtered);
    if (state.view === "artists") renderArtistsDirectory();
  }

  function openDetailModal(concertId) {
    const c = DATA.concerts.find(x => x.id === concertId);
    if (!c) return;
    const d = DATA.days.find(x => x.date === c.date);
    detailModalContent.innerHTML = `
      <div style="margin-bottom:8px;font-weight:700;color:var(--coral);">
        ${d ? `${d.label} ${d.weekdayZh} · ${d.lunar}` : c.date}
      </div>
      ${renderConcertRow(c, true)}
    `;
    detailModal.classList.remove("hidden");
  }

  function renderPosterPreview() {
    const filtered = getFilteredConcerts();
    const targetConcerts = state.posterPreset === "wishlist"
      ? DATA.concerts.filter(c => state.wishlist.has(c.id))
      : filtered;
    window.PosterStudio.render({
      canvas: posterCanvas,
      preset: state.posterPreset,
      style: state.posterStyle,
      targetConcerts,
      filterSummary: getFilterSummary(),
      data: DATA
    });
  }

  function openPosterModal(presetOverride) {
    if (presetOverride) {
      state.posterPreset = presetOverride;
      document.querySelectorAll("#posterPresetList .preset-btn").forEach(b => {
        b.classList.toggle("active", b.dataset.preset === presetOverride);
      });
    }
    posterModal.classList.remove("hidden");
    renderPosterPreview();
  }

  // Event Bindings
  themeToggle.addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  langToggle.addEventListener("click", () => {
    const order = ["bilingual", "zh", "en"];
    const next = order[(order.indexOf(state.lang) + 1) % order.length];
    applyLang(next);
  });

  document.querySelectorAll(".seg-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.view = btn.dataset.view;
      document.querySelectorAll(".seg-btn").forEach(b => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      render();
    });
  });

  calendarStrip.addEventListener("click", e => {
    const btn = e.target.closest(".cal-day");
    if (!btn) return;
    state.selectedDay = btn.dataset.day;
    if (state.view === "artists") {
      state.view = "timeline";
      document.querySelectorAll(".seg-btn").forEach(b => b.classList.toggle("active", b.dataset.view === "timeline"));
    }
    render();
  });

  document.querySelectorAll(".filter-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      const type = chip.dataset.filter;
      const val = chip.dataset.value;
      state[type] = val;
      document.querySelectorAll(`.filter-chip[data-filter="${type}"]`).forEach(c => {
        c.classList.toggle("active", c === chip);
      });
      if (state.view === "artists") {
        state.view = "timeline";
        document.querySelectorAll(".seg-btn").forEach(b => b.classList.toggle("active", b.dataset.view === "timeline"));
      }
      render();
    });
  });

  searchInput.addEventListener("input", e => {
    state.search = e.target.value;
    if (state.view === "artists" && state.search.trim()) {
      state.view = "timeline";
      document.querySelectorAll(".seg-btn").forEach(b => b.classList.toggle("active", b.dataset.view === "timeline"));
    }
    render();
  });

  clearSearchBtn.addEventListener("click", () => {
    state.search = "";
    searchInput.value = "";
    render();
  });

  wishlistFilterBtn.addEventListener("click", () => {
    state.wishlistOnly = !state.wishlistOnly;
    render();
  });

  resetFiltersBtn.addEventListener("click", () => {
    state.selectedDay = "all";
    state.venue = "all";
    state.period = "all";
    state.tag = "all";
    state.artist = null;
    state.search = "";
    state.wishlistOnly = false;
    searchInput.value = "";
    document.querySelectorAll(".filter-chip").forEach(c => c.classList.toggle("active", c.dataset.value === "all"));
    render();
  });

  document.getElementById("clearArtistBtn").addEventListener("click", () => {
    state.artist = null;
    render();
  });

  document.getElementById("artistPosterBtn").addEventListener("click", () => openPosterModal("current"));

  // Delegated clicks inside views & detail modal
  document.addEventListener("click", e => {
    const starBtn = e.target.closest("[data-star]");
    if (starBtn) {
      const id = starBtn.dataset.star;
      if (state.wishlist.has(id)) state.wishlist.delete(id);
      else state.wishlist.add(id);
      saveWishlist();
      render();
      return;
    }

    const expandBtn = e.target.closest("[data-expand]");
    if (expandBtn) {
      const id = expandBtn.dataset.expand;
      if (state.expandedPrograms.has(id)) state.expandedPrograms.delete(id);
      else state.expandedPrograms.add(id);
      render();
      return;
    }

    const artistBtn = e.target.closest("[data-artist-zh]");
    if (artistBtn) {
      state.artist = { zh: artistBtn.dataset.artistZh, en: artistBtn.dataset.artistEn };
      state.view = "timeline";
      document.querySelectorAll(".seg-btn").forEach(b => b.classList.toggle("active", b.dataset.view === "timeline"));
      detailModal.classList.add("hidden");
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const detailBtn = e.target.closest("[data-detail]");
    if (detailBtn) {
      openDetailModal(detailBtn.dataset.detail);
    }
  });

  // Modals
  document.getElementById("closeDetailModal").addEventListener("click", () => detailModal.classList.add("hidden"));
  detailModal.addEventListener("click", e => { if (e.target === detailModal) detailModal.classList.add("hidden"); });

  document.getElementById("openPosterBtn").addEventListener("click", () => openPosterModal());
  document.getElementById("closePosterModal").addEventListener("click", () => posterModal.classList.add("hidden"));
  posterModal.addEventListener("click", e => { if (e.target === posterModal) posterModal.classList.add("hidden"); });

  document.querySelectorAll("#posterPresetList .preset-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.posterPreset = btn.dataset.preset;
      document.querySelectorAll("#posterPresetList .preset-btn").forEach(b => b.classList.toggle("active", b === btn));
      renderPosterPreview();
    });
  });

  document.querySelectorAll("#posterStyleList .style-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      state.posterStyle = btn.dataset.style;
      document.querySelectorAll("#posterStyleList .style-pill").forEach(b => b.classList.toggle("active", b === btn));
      renderPosterPreview();
    });
  });

  function copyShareLink(ids, feedbackMsg) {
    const feedbackEl = document.getElementById("shareLinkFeedback");
    if (ids.length === 0) {
      if (feedbackEl) feedbackEl.textContent = "还没有选定或收藏任何场次，请先点击演出右上角的 ☆ 加入清单。";
      return;
    }
    const baseUrl = `${window.location.origin}${window.location.pathname}`;
    const shareUrl = `${baseUrl}?list=${ids.join(",")}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareUrl).then(() => {
        if (feedbackEl) feedbackEl.textContent = `✓ ${feedbackMsg}（${ids.length} 场）：${shareUrl}`;
      }).catch(() => {
        window.prompt("请复制下方分享链接发给朋友：", shareUrl);
      });
    } else {
      window.prompt("请复制下方分享链接发给朋友：", shareUrl);
    }
  }

  const copyWishlistLinkBtn = document.getElementById("copyWishlistLinkBtn");
  if (copyWishlistLinkBtn) {
    copyWishlistLinkBtn.addEventListener("click", () => {
      copyShareLink(Array.from(state.wishlist), "已复制我收藏的清单链接");
    });
  }
  const copyCurrentLinkBtn = document.getElementById("copyCurrentLinkBtn");
  if (copyCurrentLinkBtn) {
    copyCurrentLinkBtn.addEventListener("click", () => {
      copyShareLink(getFilteredConcerts().map(c => c.id), "已复制当前筛选链接");
    });
  }

  const mergeSharedBtn = document.getElementById("mergeSharedBtn");
  if (mergeSharedBtn) {
    mergeSharedBtn.addEventListener("click", () => {
      if (!state.sharedList) return;
      state.sharedList.forEach(id => state.wishlist.add(id));
      saveWishlist();
      mergeSharedBtn.textContent = "✓ 已合并到我的清单";
      render();
    });
  }
  const exitSharedBtn = document.getElementById("exitSharedBtn");
  if (exitSharedBtn) {
    exitSharedBtn.addEventListener("click", () => {
      state.sharedList = null;
      if (window.history && window.history.replaceState) {
        window.history.replaceState({}, document.title, window.location.pathname);
      }
      render();
    });
  }

  document.getElementById("downloadPosterBtn").addEventListener("click", () => {
    const link = document.createElement("a");
    const slug = state.posterPreset === "wishlist" ? "my-wishlist" : (state.artist ? state.artist.en.replace(/\s+/g, "-") : "schedule");
    link.download = `verbier-shenzhen-2027-${slug}.png`;
    link.href = posterCanvas.toDataURL("image/png");
    link.click();
  });

  window.addEventListener("scroll", () => {
    backToTopBtn.classList.toggle("hidden", window.scrollY < 420);
  });
  backToTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Mobile Filter Bottom Sheet
  const filterStripsEl = document.getElementById("filterStrips");
  const filterBackdropEl = document.getElementById("filterSheetBackdrop");
  const mobileFilterBtnEl = document.getElementById("mobileFilterBtn");
  const filterDoneBtnEl = document.getElementById("filterSheetDoneBtn");
  function setFilterSheetOpen(open) {
    if (!filterStripsEl || !filterBackdropEl) return;
    filterStripsEl.classList.toggle("open", open);
    filterBackdropEl.classList.toggle("hidden", !open);
    if (mobileFilterBtnEl) mobileFilterBtnEl.setAttribute("aria-expanded", String(open));
  }
  if (mobileFilterBtnEl) mobileFilterBtnEl.addEventListener("click", () => setFilterSheetOpen(true));
  if (filterDoneBtnEl) filterDoneBtnEl.addEventListener("click", () => setFilterSheetOpen(false));
  if (filterBackdropEl) filterBackdropEl.addEventListener("click", () => setFilterSheetOpen(false));
  document.addEventListener("click", e => {
    const clearPill = e.target.closest("[data-clear-filter]");
    if (!clearPill) return;
    const type = clearPill.dataset.clearFilter;
    state[type] = "all";
    document.querySelectorAll(`.filter-chip[data-filter="${type}"]`).forEach(c => {
      c.classList.toggle("active", c.dataset.value === "all");
    });
    render();
  });

  // Initialize
  applyTheme(state.theme);
  applyLang(state.lang);
  saveWishlist();
  render();
})();
