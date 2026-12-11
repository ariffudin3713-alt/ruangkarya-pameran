/* =========================================================
   RuangKarya - Pameran Karya Siswa 2026
   App logic (state, render, interaksi)
   ========================================================= */
(() => {
  "use strict";

  const SEED = Array.isArray(window.PAMERAN_SEED) ? window.PAMERAN_SEED : [];
  const ACCENTS = window.PAMERAN_ACCENTS || {};
  const CUSTOM_KEY = "ruangkarya_custom_v1";
  const VOTES_KEY = "ruangkarya_votes_v1";
  const MY_VOTES_KEY = "ruangkarya_myvotes_v1";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const uid = () => "k" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  const STORAGE_OK = (() => {
    try {
      const k = "__rk_test__";
      localStorage.setItem(k, "1");
      localStorage.removeItem(k);
      return true;
    } catch {
      return false;
    }
  })();

  function loadJSON(key, fallback) {
    if (!STORAGE_OK) return fallback;
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const val = JSON.parse(raw);
      return val == null ? fallback : val;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    if (!STORAGE_OK) return false;
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  function removeKey(key) {
    if (!STORAGE_OK) return;
    try {
      localStorage.removeItem(key);
    } catch {
      /* ignore */
    }
  }

  function escapeHTML(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeText(str) {
    return String(str ?? "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function toArray(value) {
    if (Array.isArray(value)) return value;
    if (typeof value === "string") {
      return value
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    }
    return [];
  }

  function formatNumber(n) {
    return new Intl.NumberFormat("id-ID").format(Number(n) || 0);
  }

  function slugId(text) {
    return (
      String(text || "karya")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 32) || "karya"
    );
  }

  function isSafeURL(value) {
    if (!value) return false;
    try {
      const url = new URL(String(value), window.location.href);
      return url.protocol === "http:" || url.protocol === "https:";
    } catch {
      return false;
    }
  }

  function isEmbeddable(value) {
    if (!value) return false;
    const raw = String(value).trim();
    if (!raw) return false;
    if (raw.startsWith("//")) return false;
    if (/^(demo\/|projek\/|\.{1,2}\/|\/)/i.test(raw)) return true;
    try {
      const url = new URL(raw, window.location.href);
      return (url.protocol === "http:" || url.protocol === "https:") && url.origin === window.location.origin;
    } catch {
      return false;
    }
  }

  function pickAccent(key) {
    return ACCENTS[key] || ACCENTS.sunset || { c1: "#3A1D2E", c2: "#FF6B4A", c3: "#FFD166" };
  }

  function makePalette(category, accentKey) {
    if (accentKey && ACCENTS[accentKey]) return pickAccent(accentKey);
    return category === "game" ? pickAccent("spooky") : pickAccent("ocean");
  }

  /* ---------- state ---------- */
  let customWorks = loadJSON(CUSTOM_KEY, []);
  if (!Array.isArray(customWorks)) customWorks = [];

  /* Karya dari subfolder projek/ (diisi oleh loadFolderWorks). */
  let folderWorks = [];

  let voteDelta = loadJSON(VOTES_KEY, {});
  if (!voteDelta || typeof voteDelta !== "object" || Array.isArray(voteDelta)) voteDelta = {};

  let myVotes = loadJSON(MY_VOTES_KEY, {});
  if (!myVotes || typeof myVotes !== "object" || Array.isArray(myVotes)) myVotes = {};

  const state = {
    filter: "all",
    search: "",
    sort: "newest",
    activeId: null,
    device: "desktop",
    lastFocus: null,
  };

  const TOAST_ICONS = {
    success: "✓",
    error: "!",
    info: "✦",
  };

  /* Tag tema diturunkan dari data karya — tidak mengubah data asli. */
  const WORK_THEMES = {
    ecotrack: { label: "Green Tech", tone: "mint" },
    "kopi-senja": { label: "Desain & Rasa", tone: "amber" },
    batikara: { label: "Budaya", tone: "rose" },
    studyflow: { label: "Produktivitas", tone: "indigo" },
    "neon-snake": { label: "Game Retro", tone: "violet" },
    "kartu-nusantara": { label: "Budaya", tone: "rose" },
    "hantu-ketuk": { label: "Fokus & Reaksi", tone: "coral" },
    "tiga-baris": { label: "AI & Logika", tone: "blue" },
    "refleks-kilat": { label: "Fokus & Reaksi", tone: "coral" },
  };

  function getWorkTheme(work) {
    if (WORK_THEMES[work.id]) return WORK_THEMES[work.id];
    const hay = normalizeText([work.title, work.description, ...(toArray(work.tech))].join(" "));
    if (/(ai|minimax|algoritma|machine learning)/.test(hay)) return { label: "AI & Logika", tone: "blue" };
    if (/(batik|budaya|nusantara|sejarah)/.test(hay)) return { label: "Budaya", tone: "rose" };
    if (/(lingkungan|karbon|eco|hijau)/.test(hay)) return { label: "Green Tech", tone: "mint" };
    if (/(game|canvas|phaser|unity)/.test(hay)) return { label: "Game", tone: "violet" };
    return { label: work.category === "game" ? "Game Baru" : "Karya Baru", tone: work.category === "game" ? "violet" : "blue" };
  }

  function getBaseLikes(id) {
    const seed = SEED.find((w) => w.id === id);
    if (seed) return Number(seed.baseLikes) || 0;
    const other = customWorks.find((w) => w.id === id) || folderWorks.find((w) => w.id === id);
    return Number(other && other.baseLikes) || 0;
  }

  function getVotes(id) {
    return Math.max(0, getBaseLikes(id) + (Number(voteDelta[id]) || 0));
  }

  function isVoted(id) {
    return Boolean(myVotes[id]);
  }

  function getAllWorks() {
    const customs = customWorks.map((w) => ({ ...w, isCustom: true }));
    const folders = folderWorks.map((w) => ({ ...w, isCustom: false, isFolder: true }));
    return [...customs, ...folders, ...SEED.map((w) => ({ ...w, isCustom: false }))];
  }

  /* Ambil daftar folder karya: API server dulu, lalu projek/daftar.json (hosting statis). */
  async function loadFolderWorks() {
    const sources = ["/api/projek", "/projek/daftar.json"];
    for (const src of sources) {
      try {
        const res = await fetch(src, { cache: "no-store" });
        if (!res.ok) continue;
        const list = await res.json();
        if (!Array.isArray(list)) continue;
        const accentKeys = Object.keys(ACCENTS);
        folderWorks = list
          .filter((w) => w && w.id && w.title && w.demo)
          .map((w) => {
            if (w.palette && w.palette.c1) return w;
            const key = String(w.folder || w.id);
            const hash = [...key].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7);
            const accent = accentKeys.length ? accentKeys[hash % accentKeys.length] : null;
            return { ...w, palette: makePalette(w.category, accent) };
          });
        return true;
      } catch {
        /* coba sumber berikutnya */
      }
    }
    return false;
  }

  function getWorkById(id) {
    return getAllWorks().find((w) => w.id === id) || null;
  }

  function getFilteredWorks() {
    const q = normalizeText(state.search);
    let list = getAllWorks();

    if (state.filter !== "all") {
      list = list.filter((w) => w.category === state.filter);
    }

    if (q) {
      list = list.filter((w) => {
        const hay = normalizeText(
          [
            w.title,
            w.creator,
            w.className,
            w.category,
            w.description,
            ...(toArray(w.tech)),
          ].join(" ")
        );
        return hay.includes(q);
      });
    }

    const sorted = [...list];
    if (state.sort === "popular") {
      sorted.sort((a, b) => {
        const diff = getVotes(b.id) - getVotes(a.id);
        if (diff !== 0) return diff;
        return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      });
    } else if (state.sort === "az") {
      sorted.sort((a, b) => a.title.localeCompare(b.title, "id", { sensitivity: "base" }));
    } else {
      sorted.sort((a, b) => {
        const da = new Date(a.createdAt || 0).getTime();
        const db = new Date(b.createdAt || 0).getTime();
        if (db !== da) return db - da;
        return String(a.title).localeCompare(String(b.title), "id");
      });
    }

    return sorted;
  }

  /* ---------- DOM refs ---------- */
  const nav = $("#nav");
  const workGrid = $("#workGrid");
  const emptyState = $("#emptyState");
  const resultInfo = $("#resultInfo");
  const clearFilterBtn = $("#clearFilter");
  const searchInput = $("#searchInput");
  const sortSelect = $("#sortSelect");
  const filterBtns = $$(".filter[data-filter]");

  const detailModal = $("#detailModal");
  const detailBody = $("#detailBody");
  const frameHolder = $("#frameHolder");
  const previewOpen = $("#previewOpen");
  const previewReload = $("#previewReload");
  const previewHint = $("#previewHint");

  const addModal = $("#addModal");
  const addForm = $("#addForm");
  const addPreview = $("#addPreview");
  const toastStack = $("#toastStack");

  /* ---------- toast ---------- */
  function showToast(message, type = "info") {
    const el = document.createElement("div");
    el.className = `toast toast--${type}`;
    el.innerHTML = `<span class="toast__icon" aria-hidden="true">${TOAST_ICONS[type] || "✦"}</span><span class="toast__msg">${escapeHTML(message)}</span>`;
    toastStack.appendChild(el);
    setTimeout(() => {
      el.classList.add("is-leaving");
      el.addEventListener("animationend", () => el.remove(), { once: true });
    }, 2800);
  }

  /* ---------- navbar ---------- */
  function syncNav() {
    nav.classList.toggle("is-scrolled", window.scrollY > 10);
  }

  /* ---------- stats & counts ---------- */
  function updateStats() {
    const all = getAllWorks();
    const web = all.filter((w) => w.category === "web").length;
    const game = all.filter((w) => w.category === "game").length;
    const totalVotes = all.reduce((sum, w) => sum + getVotes(w.id), 0);

    $("#statWorks").textContent = formatNumber(all.length);
    $("#statWeb").textContent = formatNumber(web);
    $("#statGame").textContent = formatNumber(game);
    $("#statLikes").textContent = formatNumber(totalVotes);

    const countAll = $("[data-count='all']");
    const countWeb = $("[data-count='web']");
    const countGame = $("[data-count='game']");
    if (countAll) countAll.textContent = String(all.length);
    if (countWeb) countWeb.textContent = String(web);
    if (countGame) countGame.textContent = String(game);
  }

  /* ---------- thumbs ---------- */
  function paletteStyle(palette) {
    const p = palette || pickAccent("sunset");
    return `--c1:${p.c1};--c2:${p.c2};--c3:${p.c3};`;
  }

  function renderWebThumb(work) {
    const p = work.palette || pickAccent("ocean");
    const title = escapeHTML(work.thumbTitle || work.title);
    const tagline = escapeHTML(work.tagline || "Karya web siswa");
    const emoji = escapeHTML(work.emoji || "✦");
    const url = work.folder ? escapeHTML(work.folder + ".projek") : escapeHTML((work.demo || "demo.local").replace(/^https?:\/\//, "").replace(/\.html$/, ".school"));

    return `
      <span class="thumb" style="${paletteStyle(p)}">
        <span class="badge badge--web thumb__badge"><span class="badge__dot"></span>WEB</span>
        <span class="browser" aria-hidden="true">
          <span class="browser__bar"><i></i><i></i><i></i><span>${url}</span></span>
          <span class="browser__page">
            <span class="browser__nav"><b>${emoji}</b><span></span><span></span><span class="browser__cta"></span></span>
            <span class="browser__hero"><strong>${title}</strong><span>${tagline}</span><span class="browser__btn"></span></span>
            <span class="browser__tiles"><i></i><i></i><i></i></span>
          </span>
        </span>
        <span class="thumb__play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5L8 5.5z"/></svg>Lihat demo</span>
      </span>
    `;
  }

  function renderGameThumb(work) {
    const p = work.palette || pickAccent("spooky");
    const title = escapeHTML((work.thumbTitle || work.title).toUpperCase());
    const emoji = escapeHTML(work.emoji || "🎮");
    return `
      <span class="thumb thumb--game" style="${paletteStyle(p)}">
        <span class="badge badge--game thumb__badge"><span class="badge__dot"></span>GAME</span>
        <span class="game-hud" aria-hidden="true"><span>SCORE <b>0240</b></span><span class="game-hud__lives">♥ ♥ ♥</span></span>
        <span class="game-stage" aria-hidden="true">
          <span class="game-pellet p1"></span><span class="game-pellet p2"></span><span class="game-pellet p3"></span><span class="game-pellet p4"></span>
          <span class="game-sprite">${emoji}</span>
          <span class="game-ground"></span>
        </span>
        <span class="game-title" aria-hidden="true">${title}</span>
        <span class="thumb__play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5L8 5.5z"/></svg>Mainkan</span>
      </span>
    `;
  }

  function renderThumb(work) {
    return work.category === "game" ? renderGameThumb(work) : renderWebThumb(work);
  }

  /* ---------- cards & gallery ---------- */
  function renderCard(work, index) {
    const votes = getVotes(work.id);
    const voted = isVoted(work.id);
    const tech = toArray(work.tech).slice(0, 3);
    const extra = Math.max(0, toArray(work.tech).length - tech.length);
    const theme = getWorkTheme(work);
    const catLabel = work.category === "game" ? "Game" : "Web App";
    const tagline = work.tagline || (work.category === "game" ? "Game seru buatan siswa" : "Karya web buatan siswa");
    const actionLabel = work.category === "game" ? "Mainkan" : "Buka";
    // Karya yang punya alamat demo dibuka langsung di tab baru.
    const openHref = resolveHref(work.demo);
    const actionIcon = work.category === "game"
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5L8 5.5z"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="fill:none"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';

    return `
      <article class="card" data-id="${escapeHTML(work.id)}" style="--i:${index}">
        <button class="card__thumb" type="button" data-action="detail" data-id="${escapeHTML(work.id)}" aria-label="Lihat detail ${escapeHTML(work.title)}">
          ${renderThumb(work)}
          ${work.award ? `<span class="card__award" title="${escapeHTML(work.award)}">🏆 <span>${escapeHTML(work.award)}</span></span>` : ""}
        </button>
        <div class="card__body">
          <div class="card__tags">
            <span class="poster-tag poster-tag--${theme.tone}">${escapeHTML(theme.label)}</span>
            <span class="card__cat">${catLabel}</span>
          </div>
          <div class="card__top">
            <div class="card__title">
              <button class="card__title-btn" type="button" data-action="detail" data-id="${escapeHTML(work.id)}">${escapeHTML(work.title)}</button>
            </div>
            <button class="vote-btn ${voted ? "is-voted" : ""}" type="button" data-action="vote" data-id="${escapeHTML(work.id)}" aria-pressed="${voted ? "true" : "false"}" aria-label="${voted ? "Batalkan apresiasi untuk" : "Beri apresiasi untuk"} ${escapeHTML(work.title)}">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 7.6a4.5 4.5 0 0 1 7.5 2.9c0 5.4-7.5 10-7.5 10z"/></svg>
              <span>${formatNumber(votes)}</span>
            </button>
          </div>
          <p class="card__tagline">${escapeHTML(tagline)}</p>
          <p class="card__by"><strong>${escapeHTML(work.creator)}</strong><span>·</span>${escapeHTML(work.className)}</p>
          <div class="card__tech" aria-label="Teknologi">
            ${tech.map((t) => `<span class="tech-chip">${escapeHTML(t)}</span>`).join("")}
            ${extra ? `<span class="tech-chip tech-chip--more">+${extra}</span>` : ""}
          </div>
          <div class="card__actions">
            <button class="btn btn--outline" type="button" data-action="detail" data-id="${escapeHTML(work.id)}">Lihat Detail</button>
            ${openHref
              ? `<a class="btn btn--primary" href="${escapeHTML(openHref)}" target="_blank" rel="noopener" aria-label="${actionLabel} ${escapeHTML(work.title)} di tab baru">
              ${actionIcon}
              ${actionLabel}
            </a>`
              : `<button class="btn btn--primary" type="button" data-action="play" data-id="${escapeHTML(work.id)}">
              ${actionIcon}
              ${actionLabel}
            </button>`}
          </div>
        </div>
      </article>
    `;
  }

  function updateResultInfo(count, total) {
    const parts = [];
    if (state.filter === "web") parts.push("kategori <strong>Web</strong>");
    if (state.filter === "game") parts.push("kategori <strong>Game</strong>");
    if (state.search.trim()) parts.push(`pencarian "<strong>${escapeHTML(state.search.trim())}</strong>"`);

    if (!parts.length) {
      resultInfo.innerHTML = `Menampilkan <strong>${count}</strong> karya`;
    } else {
      resultInfo.innerHTML = `Menampilkan <strong>${count}</strong> dari <strong>${total}</strong> karya untuk ${parts.join(" dan ")}`;
    }

    clearFilterBtn.hidden = !(state.filter !== "all" || state.search.trim());
  }

  function renderGrid(options = {}) {
    const list = getFilteredWorks();
    const total = getAllWorks().length;
    workGrid.innerHTML = list.map((w, i) => renderCard(w, i)).join("");
    emptyState.hidden = list.length !== 0;
    workGrid.hidden = list.length === 0;
    updateResultInfo(list.length, total);
    updateStats();

    if (options.highlightId) {
      const card = workGrid.querySelector(`[data-id="${CSS.escape(options.highlightId)}"]`);
      if (card) {
        card.classList.add("is-new");
        card.scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth", block: "center" });
      }
    }
  }

  function prefersReduced() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function setFilter(filter, opts = {}) {
    state.filter = filter;
    filterBtns.forEach((btn) => {
      const active = btn.dataset.filter === filter;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    renderGrid();
    if (opts.scroll) {
      $("#galeri").scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth", block: "start" });
    }
  }

  function resetFilters() {
    state.filter = "all";
    state.search = "";
    state.sort = "newest";
    searchInput.value = "";
    sortSelect.value = "newest";
    setFilter("all");
  }

  /* ---------- votes ---------- */
  function toggleVote(id) {
    const work = getWorkById(id);
    if (!work) return;
    const currentlyVoted = isVoted(id);

    if (currentlyVoted) {
      delete myVotes[id];
      voteDelta[id] = (Number(voteDelta[id]) || 0) - 1;
      showToast("Apresiasi dibatalkan.", "info");
    } else {
      myVotes[id] = true;
      voteDelta[id] = (Number(voteDelta[id]) || 0) + 1;
      showToast("Terima kasih! Apresiasimu tersimpan.", "success");
    }
    if (voteDelta[id] === 0) delete voteDelta[id];

    saveJSON(VOTES_KEY, voteDelta);
    saveJSON(MY_VOTES_KEY, myVotes);

    syncVoteUI(id);
    updateStats();
    if (state.sort === "popular") renderGrid();
  }

  function syncVoteUI(id) {
    const votes = getVotes(id);
    const voted = isVoted(id);
    const work = getWorkById(id);

    $$(".vote-btn[data-id=\"" + CSS.escape(id) + "\"]").forEach((btn) => {
      btn.classList.toggle("is-voted", voted);
      btn.setAttribute("aria-pressed", voted ? "true" : "false");
      if (work) {
        btn.setAttribute("aria-label", (voted ? "Batalkan apresiasi untuk " : "Beri apresiasi untuk ") + work.title);
      }
      const count = btn.querySelector("span");
      if (count) count.textContent = formatNumber(votes);
      if (voted) {
        btn.classList.remove("is-pop");
        void btn.offsetWidth;
        btn.classList.add("is-pop");
      }
    });

    const detailVote = $("#detailVoteBtn");
    if (detailVote && detailVote.dataset.id === id) {
      detailVote.classList.toggle("is-voted", voted);
      detailVote.setAttribute("aria-pressed", voted ? "true" : "false");
      const label = detailVote.querySelector(".vote-big__label");
      if (label) label.textContent = voted ? "Sudah diapresiasi" : "Apresiasi karya ini";
      const total = $("#detailVoteTotal");
      if (total) total.textContent = formatNumber(votes);
      if (voted) {
        detailVote.classList.remove("is-pop");
        void detailVote.offsetWidth;
        detailVote.classList.add("is-pop");
      }
    }
  }

  /* ---------- modal helpers ---------- */
  function getFocusable(root) {
    return $$(
      "button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])",
      root
    ).filter((el) => el.offsetParent !== null);
  }

  function trapFocus(e, modalEl) {
    if (e.key !== "Tab") return;
    const nodes = getFocusable(modalEl);
    if (!nodes.length) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function openModal(modalEl) {
    state.lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    modalEl.classList.add("is-open");
    modalEl.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    requestAnimationFrame(() => {
      const panel = $(".modal__panel", modalEl);
      const nodes = panel ? getFocusable(panel) : [];
      (nodes[0] || panel || modalEl).focus({ preventScroll: true });
    });
  }

  function closeModal(modalEl) {
    modalEl.classList.remove("is-open");
    modalEl.setAttribute("aria-hidden", "true");
    if (!$(".modal.is-open")) {
      document.body.classList.remove("modal-open");
      if (state.lastFocus && typeof state.lastFocus.focus === "function") {
        state.lastFocus.focus({ preventScroll: true });
      }
    }
    if (modalEl === detailModal) {
      frameHolder.innerHTML = "";
      state.activeId = null;
    }
  }

  /* ---------- helpers ---------- */
  function resolveHref(value) {
    if (!value) return "";
    const raw = String(value).trim();
    if (!raw) return "";
    // Karya lokal selalu diarahkan dari root situs, karena galeri ada di /pameran/.
    if (/^(demo\/|projek\/)/i.test(raw)) return "/" + raw;
    if (/^(\.{1,2}\/|\/)/i.test(raw)) return raw;
    return isSafeURL(raw) ? raw : "";
  }

  /* ---------- detail ---------- */
  function buildPreview(work) {
    const demo = work.demo ? String(work.demo).trim() : "";
    const href = resolveHref(demo);
    const canEmbed = Boolean(href) && isEmbeddable(demo);
    const canOpenExternal = Boolean(href) && !canEmbed && isSafeURL(demo);

    frameHolder.dataset.device = state.device;
    frameHolder.innerHTML = "";
    previewReload.disabled = !canEmbed;

    if (canEmbed) {
      previewOpen.href = href;
      previewOpen.classList.remove("is-disabled");
      previewOpen.setAttribute("aria-disabled", "false");
      previewOpen.setAttribute("target", "_blank");
      previewOpen.setAttribute("rel", "noopener");

      const iframe = document.createElement("iframe");
      iframe.className = "preview-frame";
      iframe.src = href;
      iframe.title = `Pratinjau ${work.title}`;
      iframe.loading = "lazy";
      iframe.setAttribute("allow", "fullscreen; autoplay; gamepad");
      iframe.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms allow-pointer-lock allow-modals");
      frameHolder.appendChild(iframe);
      previewHint.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg><span>Pratinjau berjalan di dalam iframe. Klik area karya dulu jika kontrol keyboard belum merespons.</span>';
      return;
    }

    if (canOpenExternal) {
      previewOpen.href = href;
      previewOpen.classList.remove("is-disabled");
      previewOpen.setAttribute("aria-disabled", "false");
      previewOpen.setAttribute("target", "_blank");
      previewOpen.setAttribute("rel", "noopener noreferrer");
    } else {
      previewOpen.href = "#";
      previewOpen.classList.add("is-disabled");
      previewOpen.setAttribute("aria-disabled", "true");
    }

    const p = work.palette || { c1: "#3A1D2E", c2: "#FF6B4A", c3: "#FFD166" };
    frameHolder.innerHTML = `
      <div class="no-preview" style="${paletteStyle(p)}">
        <span class="no-preview__emoji">${escapeHTML(work.emoji || "✨")}</span>
        <div>
          <b>${escapeHTML(work.thumbTitle || work.title)}</b>
          <span class="no-preview__sub">${canOpenExternal ? "Demo eksternal tidak dapat disematkan di sini. Buka lewat tombol panah di kanan atas atau tautan di bawah." : demo ? "Tautan demo tidak valid. Periksa kembali alamatnya." : "Karya ini belum punya tautan demo. Kamu tetap bisa membaca deskripsi dan teknologinya."}</span>
        </div>
      </div>
    `;
    previewHint.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg><span>' + (canOpenExternal ? "Demo eksternal dibuka di tab baru. Pratinjau langsung hanya untuk demo di situs ini." : demo ? "Tautan demo tidak bisa dibuka. Periksa kembali alamatnya." : "Belum ada demo untuk karya ini.") + "</span>";
  }

  function renderDetailBody(work) {
    const votes = getVotes(work.id);
    const voted = isVoted(work.id);
    const tech = toArray(work.tech);
    const howTo = toArray(work.howTo);
    const demoHref = resolveHref(work.demo);
    const repoHref = resolveHref(work.repo);
    const badgeClass = work.category === "game" ? "badge--game" : "badge--web";
    const theme = getWorkTheme(work);

    detailBody.innerHTML = `
      <div class="detail-head">
        <div class="detail-tags">
          <span class="badge ${badgeClass}"><span class="badge__dot"></span>${work.category === "game" ? "GAME" : "WEB APP"}</span>
          <span class="poster-tag poster-tag--${theme.tone}">${escapeHTML(theme.label)}</span>
        </div>
        <h2 id="detailTitle">${escapeHTML(work.title)}</h2>
        <p class="detail-tagline">${escapeHTML(work.tagline || (work.category === "game" ? "Game seru buatan siswa" : "Karya web buatan siswa"))}</p>
        <p class="detail-by"><strong>${escapeHTML(work.creator)}</strong> · ${escapeHTML(work.className || "Kelas -")}</p>
        ${work.award ? `<p class="detail-award">🏆 ${escapeHTML(work.award)}</p>` : ""}
      </div>

      <div class="vote-row">
        <button class="vote-big ${voted ? "is-voted" : ""}" type="button" id="detailVoteBtn" data-id="${escapeHTML(work.id)}" aria-pressed="${voted ? "true" : "false"}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 7.6a4.5 4.5 0 0 1 7.5 2.9c0 5.4-7.5 10-7.5 10z"/></svg>
          <span class="vote-big__label">${voted ? "Sudah diapresiasi" : "Apresiasi karya ini"}</span>
        </button>
        <p class="vote-total"><b id="detailVoteTotal">${formatNumber(votes)}</b>apresiasi</p>
      </div>

      <p class="detail-desc">${escapeHTML(work.description || "Belum ada deskripsi.")}</p>

      <div class="detail-sub">Teknologi &amp; tools</div>
      <div class="detail-tech">
        ${tech.length ? tech.map((t) => `<span class="tech-chip">${escapeHTML(t)}</span>`).join("") : '<span class="detail-empty-link">Belum ada teknologi dicantumkan.</span>'}
      </div>

      <div class="detail-sub">Cara ${work.category === "game" ? "memainkan" : "menggunakan"}</div>
      ${howTo.length ? `<ol class="howto">${howTo.map((step) => `<li>${escapeHTML(step)}</li>`).join("")}</ol>` : '<p class="detail-empty-link">Belum ada panduan.</p>'}

      <div class="detail-sub">Tautan</div>
      <div class="detail-links">
        ${demoHref
          ? `<a class="link-btn link-btn--primary" href="${escapeHTML(demoHref)}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>Buka Demo</a>`
          : '<span class="link-btn is-disabled" aria-disabled="true">Demo belum tersedia</span>'}
        ${repoHref
          ? `<a class="link-btn" href="${escapeHTML(repoHref)}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.61-3.37-1.18-3.37-1.18-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.04 1.53 1.04.9 1.53 2.36 1.09 2.94.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.71.11 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.86v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg>Repo / Kode</a>`
          : '<span class="link-btn is-disabled" aria-disabled="true">Repo belum tersedia</span>'}
      </div>

      <div class="detail-foot">
        <span>${work.isCustom ? "Ditambahkan pengunjung · tersimpan di browser ini." : work.isFolder ? `Dimuat otomatis dari folder projek/${escapeHTML(work.folder || "")}.` : "Karya contoh pameran."}</span>
        ${work.isCustom ? `<button class="detail-delete" type="button" data-delete="${escapeHTML(work.id)}">Hapus karya ini</button>` : ""}
      </div>
    `;
  }

  function openDetail(id, opts = {}) {
    const work = getWorkById(id);
    if (!work) {
      showToast("Karya tidak ditemukan.", "error");
      return;
    }
    state.activeId = id;
    state.device = "desktop";
    $$(".device-btn", detailModal).forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.device === "desktop");
    });
    buildPreview(work);
    renderDetailBody(work);
    openModal(detailModal);
    if (opts.focusPreview) {
      const wrap = $(".frame-wrap", detailModal);
      if (wrap && window.innerWidth < 900) {
        wrap.scrollIntoView({ block: "nearest", behavior: prefersReduced() ? "auto" : "smooth" });
      }
    }
  }

  /* ---------- add form ---------- */
  const descInput = $("#fDesc");
  const descCount = $("#descCount");
  const categoryInputs = $$('input[name="category"]', addForm);
  const accentInputs = $$('input[name="accent"]', addForm);

  function currentAddValues() {
    const fd = new FormData(addForm);
    return {
      title: String(fd.get("title") || "").trim(),
      creator: String(fd.get("creator") || "").trim(),
      className: String(fd.get("className") || "").trim(),
      category: fd.get("category") === "game" ? "game" : "web",
      description: String(fd.get("description") || "").trim(),
      tech: String(fd.get("tech") || "").trim(),
      howTo: String(fd.get("howTo") || "").trim(),
      demo: String(fd.get("demo") || "").trim(),
      repo: String(fd.get("repo") || "").trim(),
      accent: String(fd.get("accent") || "sunset"),
    };
  }

  function updateAddPreview() {
    if (!addPreview) return;
    const v = currentAddValues();
    const palette = makePalette(v.category, v.accent);
    const title = v.title || "Judul karyamu";
    const temp = {
      title,
      thumbTitle: title,
      tagline: v.category === "game" ? "Game seru buatan siswa" : "Karya web buatan siswa",
      category: v.category,
      creator: v.creator || "Nama siswa / tim",
      className: v.className || "Kelas",
      palette,
      emoji: v.category === "game" ? "🎮" : "🌐",
    };

    addPreview.innerHTML = `
      ${renderThumb(temp)}
      <div class="add-preview__meta">
        <b>${escapeHTML(title)}</b>
        <span>${escapeHTML(temp.creator)} · ${v.category === "game" ? "Game" : "Web"}</span>
      </div>
    `;
  }

  function clearFieldError(name) {
    const el = $(`[data-error-for="${name}"]`, addForm);
    if (el) el.textContent = "";
    const input = addForm.querySelector(`[name="${name}"]`);
    if (input) input.classList.remove("is-invalid");
  }

  function setFieldError(name, message) {
    const el = $(`[data-error-for="${name}"]`, addForm);
    if (el) el.textContent = message;
    const input = addForm.querySelector(`[name="${name}"]`);
    if (input) {
      input.classList.add("is-invalid");
      input.focus({ preventScroll: false });
    }
  }

  function isHttpURL(value) {
    try {
      const url = new URL(value);
      return url.protocol === "http:" || url.protocol === "https:";
    } catch {
      return false;
    }
  }

  function validateAddForm() {
    const v = currentAddValues();
    ["title", "creator", "className", "description", "demo", "repo"].forEach(clearFieldError);

    if (v.title.length < 3) return setFieldError("title", "Judul minimal 3 karakter."), null;
    if (!v.creator) return setFieldError("creator", "Nama siswa atau tim wajib diisi."), null;
    if (!v.className) return setFieldError("className", "Kelas wajib diisi."), null;
    if (v.description.length < 10) return setFieldError("description", "Ceritakan karyamu minimal 10 karakter."), null;
    if (v.demo && !isHttpURL(v.demo)) return setFieldError("demo", "Gunakan tautan lengkap, contoh: https://karyamu.com"), null;
    if (v.repo && !isHttpURL(v.repo)) return setFieldError("repo", "Gunakan tautan lengkap, contoh: https://github.com/..."), null;

    return v;
  }

  function openAddForm() {
    if (!addModal) return;
    updateAddPreview();
    openModal(addModal);
  }

  function addWork(e) {
    e.preventDefault();
    const values = validateAddForm();
    if (!values) {
      showToast("Periksa kembali isian formulir.", "error");
      return;
    }

    const tech = values.tech.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 6);
    let howTo = values.howTo.split("\n").map((s) => s.trim()).filter(Boolean).slice(0, 6);
    if (!howTo.length) howTo = ["Buka demo karya untuk mencobanya langsung di browser."];

    const palette = makePalette(values.category, values.accent);
    const newWork = {
      id: `custom-${slugId(values.title)}-${uid()}`,
      title: values.title,
      thumbTitle: values.title.length > 22 ? values.title.slice(0, 22).trim() + "..." : values.title,
      tagline: values.category === "game" ? "Game buatan siswa" : "Karya web buatan siswa",
      creator: values.creator,
      className: values.className,
      category: values.category,
      description: values.description,
      tech,
      howTo,
      demo: values.demo,
      repo: values.repo,
      baseLikes: 0,
      palette,
      emoji: values.category === "game" ? "🎮" : "🌐",
      award: null,
      createdAt: new Date().toISOString(),
      isCustom: true,
    };

    customWorks.unshift(newWork);
    const saved = saveJSON(CUSTOM_KEY, customWorks);

    addForm.reset();
    if (descCount) descCount.textContent = "0";
    updateAddPreview();
    closeModal(addModal);

    state.filter = "all";
    state.search = "";
    state.sort = "newest";
    searchInput.value = "";
    sortSelect.value = "newest";
    filterBtns.forEach((btn) => {
      const active = btn.dataset.filter === "all";
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    renderGrid({ highlightId: newWork.id });
    $("#galeri").scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth", block: "start" });

    if (saved) {
      showToast("Karyamu berhasil ditambahkan ke pameran!", "success");
    } else {
      showToast("Karya tampil, tapi browser menolak penyimpanan. Data bisa hilang saat dimuat ulang.", "error");
    }
  }

  /* ---------- events ---------- */
  function bindEvents() {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => setFilter(btn.dataset.filter));
    });

    $$("[data-quick-filter]").forEach((btn) => {
      btn.addEventListener("click", () => setFilter(btn.dataset.quickFilter, { scroll: true }));
    });

    let searchTimer = null;
    searchInput.addEventListener("input", () => {
      window.clearTimeout(searchTimer);
      searchTimer = window.setTimeout(() => {
        state.search = searchInput.value;
        renderGrid();
      }, 160);
    });

    sortSelect.addEventListener("change", () => {
      state.sort = sortSelect.value;
      renderGrid();
    });

    clearFilterBtn.addEventListener("click", resetFilters);
    $("#emptyReset").addEventListener("click", resetFilters);

    workGrid.addEventListener("click", (e) => {
      const actionEl = e.target.closest("[data-action]");
      if (!actionEl) return;
      const id = actionEl.dataset.id;
      const action = actionEl.dataset.action;
      if (action === "vote") {
        toggleVote(id);
      } else if (action === "play") {
        openDetail(id, { focusPreview: true });
      } else if (action === "detail") {
        openDetail(id);
      }
    });

    $$("[data-open-add]").forEach((btn) => {
      btn.addEventListener("click", openAddForm);
    });

    // modal close triggers
    document.addEventListener("click", (e) => {
      const closer = e.target.closest("[data-close]");
      if (!closer) return;
      const target = closer.dataset.close;
      if (target === "detail") closeModal(detailModal);
      if (target === "add") closeModal(addModal);
    });

    // detail: device toggle, reload
    $$(".device-btn", detailModal).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.device = btn.dataset.device;
        $$(".device-btn", detailModal).forEach((b) => b.classList.toggle("is-active", b === btn));
        frameHolder.dataset.device = state.device;
        // allow iframe to lay out at new width
        frameHolder.style.opacity = "0.4";
        window.setTimeout(() => {
          frameHolder.style.opacity = "1";
        }, 120);
      });
    });

    previewReload.addEventListener("click", () => {
      const work = getWorkById(state.activeId);
      if (!work) return;
      buildPreview(work);
      showToast("Pratinjau dimuat ulang.", "info");
    });

    previewOpen.addEventListener("click", (e) => {
      if (previewOpen.classList.contains("is-disabled")) e.preventDefault();
    });

    detailBody.addEventListener("click", (e) => {
      const voteBtn = e.target.closest("#detailVoteBtn");
      if (voteBtn) {
        toggleVote(voteBtn.dataset.id);
        return;
      }
      const del = e.target.closest("[data-delete]");
      if (del) {
        const id = del.dataset.delete;
        const work = getWorkById(id);
        if (!work) return;
        if (window.confirm(`Hapus "${work.title}" dari pameran? Tindakan ini tidak bisa dibatalkan.`)) {
          customWorks = customWorks.filter((w) => w.id !== id);
          saveJSON(CUSTOM_KEY, customWorks);
          delete voteDelta[id];
          delete myVotes[id];
          saveJSON(VOTES_KEY, voteDelta);
          saveJSON(MY_VOTES_KEY, myVotes);
          closeModal(detailModal);
          renderGrid();
          showToast("Karya dihapus dari pameran.", "info");
        }
      }
    });

    // add form interactions
    addForm.addEventListener("input", (e) => {
      if (e.target === descInput && descCount) {
        descCount.textContent = String(descInput.value.length);
        descCount.parentElement.classList.toggle("is-warn", descInput.value.length > 360);
      }
      if (e.target.name) clearFieldError(e.target.name);
      if (["title", "creator", "className", "category", "accent"].includes(e.target.name)) {
        updateAddPreview();
      }
    });

    addForm.addEventListener("change", (e) => {
      if (e.target.name === "category" || e.target.name === "accent") updateAddPreview();
    });

    addForm.addEventListener("submit", addWork);

    // keyboard
    document.addEventListener("keydown", (e) => {
      const openModalEl = $(".modal.is-open");
      if (openModalEl) {
        if (e.key === "Escape") {
          e.preventDefault();
          closeModal(openModalEl);
          return;
        }
        trapFocus(e, openModalEl);
        return;
      }

      if (e.key === "/" && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
        e.preventDefault();
        searchInput.focus();
      }
    });

    // nav shadow
    window.addEventListener("scroll", syncNav, { passive: true });

    // reset demo data
    const resetBtn = $("#resetData");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (!window.confirm("Reset semua karyamu dan apresiasi di browser ini?")) return;
        removeKey(CUSTOM_KEY);
        removeKey(VOTES_KEY);
        removeKey(MY_VOTES_KEY);
        customWorks = [];
        voteDelta = {};
        myVotes = {};
        resetFilters();
        updateAddPreview();
        showToast("Data demo berhasil direset.", "success");
      });
    }

    // sync across tabs
    window.addEventListener("storage", (e) => {
      if (e.key === CUSTOM_KEY) {
        const next = loadJSON(CUSTOM_KEY, []);
        if (Array.isArray(next)) {
          customWorks = next;
          renderGrid();
        }
      }
      if (e.key === VOTES_KEY || e.key === MY_VOTES_KEY) {
        const nextVotes = loadJSON(VOTES_KEY, {});
        const nextMine = loadJSON(MY_VOTES_KEY, {});
        if (nextVotes && typeof nextVotes === "object") voteDelta = nextVotes;
        if (nextMine && typeof nextMine === "object") myVotes = nextMine;
        renderGrid();
      }
    });
  }

  /* ---------- reveal & hero parallax ---------- */
  function setupReveal() {
    const items = $$(".reveal");
    if (!("IntersectionObserver" in window) || prefersReduced()) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach((el) => io.observe(el));
  }

  function setupParallax() {
    const art = $("#heroArt");
    if (!art || prefersReduced()) return;
    if (window.matchMedia("(hover: none)").matches) return;

    const cards = $$("[data-depth]", art);
    art.addEventListener("pointermove", (e) => {
      const rect = art.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      cards.forEach((card) => {
        const depth = Number(card.dataset.depth) || 0;
        card.style.setProperty("--px", (x * depth).toFixed(2));
        card.style.setProperty("--py", (y * depth).toFixed(2));
      });
    });

    art.addEventListener("pointerleave", () => {
      cards.forEach((card) => {
        card.style.setProperty("--px", "0");
        card.style.setProperty("--py", "0");
      });
    });
  }

  /* ---------- init ---------- */
  function init() {
    syncNav();
    renderGrid();
    updateAddPreview();
    bindEvents();
    setupReveal();
    setupParallax();

    loadFolderWorks().then((found) => {
      if (!found || !folderWorks.length) return;
      renderGrid();
    });
  }

  init();
})();
