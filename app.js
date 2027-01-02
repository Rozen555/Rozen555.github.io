import { STUDIO_CONFIG, GAMES, DESIGN_DOCS } from "./data/works.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function isArchived(game) {
  if (game.status === "open") return false;
  return STUDIO_CONFIG.archiveAllTapTap || game.status === "archived";
}

function getEffectiveAction(game) {
  // Always prefer non-expiring external links (Bilibili full walkthrough / GitHub demo) for archived/open titles
  if (game.externalUrl) {
    return { url: game.externalUrl, label: game.externalLabel || "查看相关资料" };
  }
  if (!isArchived(game) && game.taptapUrl) {
    return { url: game.taptapUrl, label: "TapTap 商店页" };
  }
  return null;
}

// ==================== Render Hero Stats ====================
function renderStats() {
  const host = $("#heroStats");
  if (!host) return;
  host.innerHTML = STUDIO_CONFIG.stats
    .map(
      (s) => `
      <div class="stat-item">
        <div class="stat-val">${escapeHtml(s.value)}<span>${escapeHtml(s.suffix)}</span></div>
        <div class="stat-label">${escapeHtml(s.label)}</div>
      </div>`
    )
    .join("");
}

// ==================== Render 01 Featured C-Position ====================
function renderFeatured() {
  const host = $("#featuredGrid");
  if (!host) return;
  const featured = GAMES.filter((g) => g.featured).sort(
    (a, b) => (a.featuredRank || 99) - (b.featuredRank || 99)
  );

  host.innerHTML = featured
    .map((g, idx) => {
      const isHero = idx === 0;
      const action = getEffectiveAction(g);
      const totalPhotos = 1 + (g.screenshots?.length || 0);
      return `
        <article class="feat-card ${isHero ? "is-hero-card" : ""}" data-game-id="${escapeHtml(g.id)}" tabindex="0" role="button" aria-label="查看《${escapeHtml(g.title)}》永久档案与实机画廊">
          <div class="feat-media">
            <img src="${escapeHtml(g.banner)}" alt="${escapeHtml(g.title)} 主视觉">
            <span class="feat-badge">${escapeHtml(g.featuredBadge)}</span>
            ${g.rating ? `<span class="feat-score"><strong>${escapeHtml(g.rating)}</strong> TapTap</span>` : ""}
            <span class="shot-count-chip">${totalPhotos} 张图集</span>
          </div>
          <div class="feat-body">
            <div>
              <div class="feat-meta">
                <span>${escapeHtml(g.categoryLabel)}</span>
                <span class="dot"></span>
                <span class="fans">${escapeHtml(g.fansText)}</span>
              </div>
              <h3 class="feat-title">${escapeHtml(g.title)}</h3>
              <p class="feat-pitch">${escapeHtml(g.pitch)}</p>
              <div class="tag-row">
                ${g.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
              </div>
            </div>
            <div class="feat-footer">
              <span class="text-action">查看实机画廊与设计复盘 →</span>
              ${
                action
                  ? `<a class="direct-link" href="${escapeHtml(action.url)}" target="_blank" rel="noopener noreferrer" data-stop-modal="true">${escapeHtml(action.label)} ↗</a>`
                  : `<span class="direct-link">永久归档</span>`
              }
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// ==================== Render 02 All Games Archive Matrix ====================
let activeFilter = "more";

function getStatusBadgeHtml(g) {
  if (g.status === "open") {
    return `<span class="status-chip is-open">开源原型</span>`;
  }
  if (isArchived(g)) {
    return `<span class="status-chip is-archived">官网永久归档</span>`;
  }
  if (g.isNew) {
    return `<span class="status-chip is-new">新作</span>`;
  }
  return "";
}

function renderAllGames() {
  const host = $("#allGamesGrid");
  if (!host) return;
  let list;
  if (activeFilter === "more") {
    list = GAMES.filter((g) => !g.featured && !g.hideInDefaultMore);
  } else if (activeFilter === "all") {
    list = GAMES;
  } else if (activeFilter === "archived") {
    list = GAMES.filter((g) => isArchived(g));
  } else if (activeFilter === "live") {
    list = GAMES.filter((g) => !isArchived(g) && g.status !== "open");
  } else {
    list = GAMES.filter((g) => g.category === activeFilter);
  }

  host.innerHTML = list
    .map((g) => {
      const totalPhotos = 1 + (g.screenshots?.length || 0);
      return `
      <article class="game-card" data-game-id="${escapeHtml(g.id)}" tabindex="0" role="button" aria-label="查看《${escapeHtml(g.title)}》档案与实机图">
        <div class="game-thumb">
          <img class="banner" src="${escapeHtml(g.banner)}" alt="${escapeHtml(g.title)} 封面">
          ${getStatusBadgeHtml(g)}
          <div class="game-icon-chip"><img src="${escapeHtml(g.icon)}" alt=""></div>
          ${g.rating ? `<span class="game-mini-score">★ ${escapeHtml(g.rating)}</span>` : ""}
          ${totalPhotos > 1 ? `<span class="shot-count-chip">${totalPhotos} 图</span>` : ""}
        </div>
        <div class="game-info">
          <div class="game-cat">
            <span>${escapeHtml(g.categoryLabel)}</span>
            <span class="fans">${escapeHtml(g.fansText)}</span>
          </div>
          <h3 class="game-name">${escapeHtml(g.title)}</h3>
          <p class="game-pitch">${escapeHtml(g.pitch)}</p>
          <div class="game-bottom">
            <span>${escapeHtml(isArchived(g) ? "本站永久留档" : g.platform)}</span>
            <span class="more">实机画廊与复盘 →</span>
          </div>
        </div>
      </article>`;
    })
    .join("");
}

function setupFilters() {
  const bar = $("#filterBar");
  if (!bar) return;
  const counts = {
    more: GAMES.filter((g) => !g.featured && !g.hideInDefaultMore).length,
    all: GAMES.length,
    live: GAMES.filter((g) => !isArchived(g) && g.status !== "open").length,
    archived: GAMES.filter((g) => isArchived(g)).length,
    action: GAMES.filter((g) => g.category === "action").length,
    xianxia: GAMES.filter((g) => g.category === "xianxia").length,
    sim: GAMES.filter((g) => g.category === "sim").length,
    jam: GAMES.filter((g) => g.category === "jam").length
  };
  const tabs = [
    { key: "more", label: `其余作品 (${counts.more})` },
    { key: "all", label: `全部档案 (${counts.all})` },
    { key: "live", label: `目前在架 (${counts.live})` },
    { key: "archived", label: `永久归档 (${counts.archived})` },
    { key: "action", label: `动作 / RPG (${counts.action})` },
    { key: "xianxia", label: `修仙 / 奇幻 (${counts.xianxia})` },
    { key: "sim", label: `模拟经营 (${counts.sim})` },
    { key: "jam", label: `GameJam (${counts.jam})` }
  ];
  bar.innerHTML = tabs
    .map(
      (t) =>
        `<button type="button" class="filter-btn ${t.key === activeFilter ? "is-active" : ""}" data-filter="${t.key}">${t.label}</button>`
    )
    .join("");

  bar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    $$(".filter-btn", bar).forEach((b) => b.classList.toggle("is-active", b === btn));
    renderAllGames();
  });
}

// ==================== Render 03 Design Archive ====================
function renderDesignDocs() {
  const host = $("#docsStack");
  if (!host) return;
  host.innerHTML = DESIGN_DOCS.map((doc) => {
    const primaryBtn = doc.actionGameId
      ? `<button type="button" class="doc-btn" data-open-game="${escapeHtml(doc.actionGameId)}">${escapeHtml(doc.linkLabel)} →</button>`
      : `<a class="doc-btn" href="${escapeHtml(doc.link)}" target="_blank" rel="noopener noreferrer">${escapeHtml(doc.linkLabel)} ↗</a>`;

    const secondaryBtn = doc.secondaryLink
      ? `<a class="doc-btn" href="${escapeHtml(doc.secondaryLink)}" target="_blank" rel="noopener noreferrer">${escapeHtml(doc.secondaryLabel)} ↗</a>`
      : "";

    return `
      <article class="doc-card">
        <div class="doc-top">
          <span class="doc-code">${escapeHtml(doc.code)}</span>
          <span class="doc-type">${escapeHtml(doc.type)}</span>
        </div>
        <h4>${escapeHtml(doc.title)}</h4>
        <p>${escapeHtml(doc.summary)}</p>
        <div class="doc-actions">
          <div class="tag-row" style="margin-top:0">
            ${doc.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
          <div class="doc-links">${primaryBtn}${secondaryBtn}</div>
        </div>
      </article>`;
  }).join("");
}

// ==================== Modal + Interactive Gallery Controller ====================
const modal = $("#gameModal");
let galleryImages = [];
let galleryIndex = 0;

function updateGalleryView() {
  if (!galleryImages.length) return;
  const mainImg = $("#modalBanner");
  const counter = $("#galleryCounter");
  const prevBtn = $("#galleryPrev");
  const nextBtn = $("#galleryNext");
  const thumbsHost = $("#galleryThumbs");

  mainImg.src = galleryImages[galleryIndex];
  counter.textContent = `${galleryIndex + 1} / ${galleryImages.length}`;
  const multi = galleryImages.length > 1;
  prevBtn.style.display = multi ? "flex" : "none";
  nextBtn.style.display = multi ? "flex" : "none";
  counter.style.display = multi ? "block" : "none";
  thumbsHost.style.display = multi ? "flex" : "none";

  $$(".gallery-thumb", thumbsHost).forEach((el, idx) => {
    el.classList.toggle("is-active", idx === galleryIndex);
  });
}

function stepGallery(delta) {
  if (galleryImages.length <= 1) return;
  galleryIndex = (galleryIndex + delta + galleryImages.length) % galleryImages.length;
  updateGalleryView();
}

function openGameModal(gameId) {
  const game = GAMES.find((g) => g.id === String(gameId));
  if (!game || !modal) return;

  galleryImages = [game.banner, ...(game.screenshots || [])];
  galleryIndex = 0;

  const thumbsHost = $("#galleryThumbs");
  thumbsHost.innerHTML = galleryImages
    .map(
      (src, idx) => `
      <button type="button" class="gallery-thumb ${idx === 0 ? "is-active" : ""}" data-thumb-idx="${idx}" aria-label="切换到第 ${idx + 1} 张图片">
        <img src="${escapeHtml(src)}" alt="">
      </button>`
    )
    .join("");
  updateGalleryView();

  $("#modalBanner").alt = `${game.title} 实机画廊`;
  $("#modalIcon").src = game.icon;
  $("#modalTitle").textContent = game.title;

  const archived = isArchived(game);
  const statusPill = archived
    ? `<span style="color:#e61624;font-weight:800;">● 本站永久归档</span>`
    : game.status === "open"
      ? `<span style="color:#f4f4f2;font-weight:800;">● 开源原型</span>`
      : `<span style="color:#45d483;font-weight:800;">● TapTap 在架</span>`;

  $("#modalSub").innerHTML = `
    ${statusPill}
    <span>·</span>
    <span>${escapeHtml(game.categoryLabel)}</span>
    ${game.rating ? `<span>·</span><span class="score-pill">TapTap ${escapeHtml(game.rating)} 分</span>` : ""}
    ${game.fansText ? `<span>·</span><span>${escapeHtml(game.fansText)}</span>` : ""}
  `;
  $("#modalPitch").textContent = game.pitch;

  const noticeEl = $("#modalArchiveNotice");
  if (archived) {
    noticeEl.textContent =
      game.archiveNote ||
      "本作已完成 TapTap 阶段发行并永久归档至本站，完整封面、多张高清实机图与系统设计复盘均已本地固化保存。";
    noticeEl.style.display = "block";
  } else {
    noticeEl.style.display = "none";
  }

  $("#modalHighlights").innerHTML = game.highlights
    .map((h) => `<li>${escapeHtml(h)}</li>`)
    .join("");
  $("#modalDesignNote").textContent = game.designNote;
  $("#modalTags").innerHTML = game.tags
    .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
    .join("");

  const cta = $("#modalPrimaryLink");
  const action = getEffectiveAction(game);
  if (action) {
    cta.href = action.url;
    cta.textContent = `${action.label} ↗`;
    cta.style.display = "inline-flex";
  } else {
    cta.style.display = "none";
  }

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeGameModal() {
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// ==================== Toast Helper ====================
let toastTimer = null;
function showToast(msg) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-show"), 2400);
}

// ==================== Global Events ====================
function bindEvents() {
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-stop-modal]")) return;

    const thumb = e.target.closest("[data-thumb-idx]");
    if (thumb) {
      galleryIndex = Number(thumb.dataset.thumbIdx);
      updateGalleryView();
      return;
    }

    const card = e.target.closest("[data-game-id]");
    if (card) {
      openGameModal(card.dataset.gameId);
      return;
    }

    const docGameBtn = e.target.closest("[data-open-game]");
    if (docGameBtn) {
      openGameModal(docGameBtn.dataset.openGame);
      return;
    }
  });

  $("#galleryPrev")?.addEventListener("click", () => stepGallery(-1));
  $("#galleryNext")?.addEventListener("click", () => stepGallery(1));

  document.addEventListener("keydown", (e) => {
    if (!modal?.classList.contains("is-open")) {
      if (e.key === "Enter") {
        const card = document.activeElement?.closest?.("[data-game-id]");
        if (card) openGameModal(card.dataset.gameId);
      }
      return;
    }
    if (e.key === "Escape") closeGameModal();
    if (e.key === "ArrowLeft") stepGallery(-1);
    if (e.key === "ArrowRight") stepGallery(1);
  });

  $("#modalClose")?.addEventListener("click", closeGameModal);
  $("#modalCloseBtn")?.addEventListener("click", closeGameModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeGameModal();
  });

  $("#copyEmailBtn")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_CONFIG.email);
      showToast(`已复制联系邮箱：${STUDIO_CONFIG.email}`);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = STUDIO_CONFIG.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(`已复制联系邮箱：${STUDIO_CONFIG.email}`);
    }
  });

  const navToggle = $("#navToggle");
  const navLinks = $("#navLinks");
  navToggle?.addEventListener("click", () => {
    const open = navLinks.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  $$("#navLinks a").forEach((a) => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      navToggle?.setAttribute("aria-expanded", "false");
    });
  });
}

// ==================== Init ====================
renderStats();
renderFeatured();
setupFilters();
renderAllGames();
renderDesignDocs();
bindEvents();
