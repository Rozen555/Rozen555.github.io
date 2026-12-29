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
      return `
        <article class="feat-card ${isHero ? "is-hero-card" : ""}" data-game-id="${escapeHtml(g.id)}" tabindex="0" role="button" aria-label="查看《${escapeHtml(g.title)}》详情">
          <div class="feat-media">
            <img src="${escapeHtml(g.banner)}" alt="${escapeHtml(g.title)} 主视觉">
            <span class="feat-badge">${escapeHtml(g.featuredBadge)}</span>
            ${g.rating ? `<span class="feat-score"><strong>${escapeHtml(g.rating)}</strong> TapTap</span>` : ""}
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
              <span class="text-action">查看玩法与设计复盘 →</span>
              <a class="direct-link" href="${escapeHtml(g.url)}" target="_blank" rel="noopener noreferrer" data-stop-modal="true">${escapeHtml(g.ctaText)} ↗</a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// ==================== Render 02 All Games Matrix ====================
let activeFilter = "more";

function renderAllGames() {
  const host = $("#allGamesGrid");
  if (!host) return;
  let list;
  if (activeFilter === "more") {
    list = GAMES.filter((g) => !g.featured);
  } else if (activeFilter === "all") {
    list = GAMES;
  } else {
    list = GAMES.filter((g) => g.category === activeFilter);
  }

  const cardsHtml = list
    .map(
      (g) => `
      <article class="game-card" data-game-id="${escapeHtml(g.id)}" tabindex="0" role="button" aria-label="查看《${escapeHtml(g.title)}》详情">
        <div class="game-thumb">
          <img class="banner" src="${escapeHtml(g.banner)}" alt="${escapeHtml(g.title)} 封面">
          <div class="game-icon-chip"><img src="${escapeHtml(g.icon)}" alt=""></div>
          ${g.rating ? `<span class="game-mini-score">★ ${escapeHtml(g.rating)}</span>` : ""}
        </div>
        <div class="game-info">
          <div class="game-cat">
            <span>${escapeHtml(g.categoryLabel)}</span>
            <span class="fans">${escapeHtml(g.fansText)}</span>
          </div>
          <h3 class="game-name">${escapeHtml(g.title)}</h3>
          <p class="game-pitch">${escapeHtml(g.pitch)}</p>
          <div class="game-bottom">
            <span>${escapeHtml(g.platform)}</span>
            <span class="more">详情与设计 →</span>
          </div>
        </div>
      </article>`
    )
    .join("");

  const trailingCta =
    activeFilter === "more"
      ? `
      <a class="game-cta-card" href="${escapeHtml(STUDIO_CONFIG.taptapDeveloperUrl)}" target="_blank" rel="noopener noreferrer">
        <div>
          <div class="cta-kicker">TAPTAP // MORE COMING SOON</div>
          <h3>更多新作持续打造中</h3>
          <p>关注赤锋工作室（CrimsonEdge）TapTap 官方厂商主页，第一时间获取新游试玩资格、更新公告与开发者日志。</p>
        </div>
        <span class="btn btn-primary btn-slash cta-go">前往 TapTap 厂商页 ↗</span>
      </a>`
      : "";

  host.innerHTML = cardsHtml + trailingCta;
}

function setupFilters() {
  const bar = $("#filterBar");
  if (!bar) return;
  const counts = {
    more: GAMES.filter((g) => !g.featured).length,
    all: GAMES.length,
    action: GAMES.filter((g) => g.category === "action").length,
    xianxia: GAMES.filter((g) => g.category === "xianxia").length,
    sim: GAMES.filter((g) => g.category === "sim").length,
    jam: GAMES.filter((g) => g.category === "jam").length
  };
  const tabs = [
    { key: "more", label: `更多作品 (${counts.more})` },
    { key: "all", label: `全部作品 (${counts.all})` },
    { key: "action", label: `动作 / 肉鸽 / RPG (${counts.action})` },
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

// ==================== Modal Controller ====================
const modal = $("#gameModal");

function openGameModal(gameId) {
  const game = GAMES.find((g) => g.id === String(gameId));
  if (!game || !modal) return;

  $("#modalBanner").src = game.banner;
  $("#modalBanner").alt = `${game.title} 主视觉`;
  $("#modalIcon").src = game.icon;
  $("#modalTitle").textContent = game.title;
  $("#modalSub").innerHTML = `
    <span>${escapeHtml(game.categoryLabel)}</span>
    <span>·</span>
    <span>${escapeHtml(game.platform)}</span>
    ${game.rating ? `<span>·</span><span class="score-pill">TapTap ${escapeHtml(game.rating)} 分</span>` : ""}
    ${game.fansText ? `<span>·</span><span>${escapeHtml(game.fansText)}</span>` : ""}
  `;
  $("#modalPitch").textContent = game.pitch;
  $("#modalHighlights").innerHTML = game.highlights
    .map((h) => `<li>${escapeHtml(h)}</li>`)
    .join("");
  $("#modalDesignNote").textContent = game.designNote;
  $("#modalTags").innerHTML = game.tags
    .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
    .join("");

  const cta = $("#modalPrimaryLink");
  cta.href = game.url;
  cta.textContent = `${game.ctaText} ↗`;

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

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeGameModal();
    if (e.key === "Enter") {
      const card = document.activeElement?.closest?.("[data-game-id]");
      if (card) openGameModal(card.dataset.gameId);
    }
  });

  $("#modalClose")?.addEventListener("click", closeGameModal);
  $("#modalCloseBtn")?.addEventListener("click", closeGameModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeGameModal();
  });

  // Copy email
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

  // Mobile menu toggle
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
