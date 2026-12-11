/* =========================================================================
   KateCademy 公開官網｜主程式渲染與雙頁切換邏輯
   依賴 js/data.js 提供的 SITE_DATA
   支援網址 Hash 直連（例如 https://katecademy.github.io/#tutoring）
   ========================================================================= */

let currentPage = "home";
let toastTimer = null;

document.addEventListener("DOMContentLoaded", () => {
  try {
    initSite(SITE_DATA);
    handleInitialRoute();
  } catch (error) {
    console.error("KateCademy 官網初始化失敗：", error);
  }
});

/**
 * 1. 初始化渲染全站雙頁內容與事件綁定
 */
function initSite(data) {
  renderNav(data.nav);
  renderHighlights(data.highlights);
  renderSteps("steps-grid", data.methodSteps);
  renderPrinciples(data.principles);
  renderHomeCallout(data.homeCallout);

  // 渲染第二頁（家教課程與上課須知）
  renderTutoringHeader(data.tutoring);
  renderModules(data.tutoring.modules);
  renderSteps("tutoring-steps-grid", data.tutoring.steps);
  renderFaqs(data.tutoring.faqs);
  renderTutoringCallout(data.tutoring.contact);

  // 頁尾年份與事件
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  bindNavigationEvents();
}

/**
 * 2. 渲染頂部橫向導覽列
 */
function renderNav(navItems) {
  const navList = document.getElementById("nav-list");
  if (!navList) return;

  navList.innerHTML = navItems
    .map(
      (item) => `
      <li>
        <a
          class="nav-link ${item.isHighlight ? "is-page-highlight" : ""}"
          href="${item.href}"
          data-page="${item.page}"
          data-target="${item.href}"
        >
          <span class="nav-zh">${item.zh}</span>
          <span class="nav-en">${item.en}</span>
        </a>
      </li>`
    )
    .join("");
}

/**
 * 3. 渲染首頁三欄蘇打色塊（品牌特色與入口）
 */
function renderHighlights(columns) {
  const grid = document.getElementById("highlight-grid");
  if (!grid) return;

  grid.innerHTML = columns
    .map(
      (col, colIdx) => `
      <article class="category-card ${col.colorClass}" id="${col.id}">
        <div class="category-head">
          <span class="category-tag">${col.tag}</span>
          <h2 class="category-title">${col.title}</h2>
          <p class="category-desc">${col.desc}</p>
        </div>
        <div class="category-body">
          <div class="resource-list">
            ${col.items
              .map((item, itemIdx) => {
                const isComing = Boolean(item.isComing || (item.action && item.action.type === "coming"));
                return `
                  <a
                    class="resource-item ${isComing ? "is-coming-soon" : ""}"
                    href="javascript:void(0)"
                    data-col="${colIdx}"
                    data-item="${itemIdx}"
                  >
                    <span>${item.title}</span>
                    <span class="resource-badge ${isComing ? "is-coming" : ""}">${item.badge}</span>
                  </a>`;
              })
              .join("")}
          </div>
        </div>
      </article>`
    )
    .join("");

  // 綁定卡片點擊動作（跳轉站內家教頁、開外部連結或顯示準備中提示）
  grid.addEventListener("click", (event) => {
    const link = event.target.closest(".resource-item");
    if (!link) return;
    event.preventDefault();

    const colIdx = Number(link.dataset.col);
    const itemIdx = Number(link.dataset.item);
    const item = SITE_DATA.highlights[colIdx]?.items[itemIdx];
    if (!item || !item.action) return;

    const { type, page, target, url, message } = item.action;

    if (type === "route") {
      navigateTo(page, target);
    } else if (type === "link" && url && url !== "#") {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      showToast(message || `「${item.title}」正在準備中，敬請期待！`);
    }
  });
}

/**
 * 4. 渲染三步驟圓圈區塊（首頁與家教頁共用）
 */
function renderSteps(containerId, steps) {
  const grid = document.getElementById(containerId);
  if (!grid) return;

  grid.innerHTML = steps
    .map(
      (step) => `
      <div class="step-card" style="--step-color: ${step.color};">
        <div class="step-label">
          <span class="step-word">step</span>
          <span class="step-num">${step.num}</span>
        </div>
        <div class="step-circle">
          <svg viewBox="0 0 24 24" aria-hidden="true">${step.icon}</svg>
        </div>
        <h3 class="step-title">${step.title}</h3>
        <p class="step-desc">${step.desc}</p>
      </div>`
    )
    .join("");
}

/**
 * 5. 渲染首頁「4 個教學原則」
 */
function renderPrinciples(principles) {
  const grid = document.getElementById("rules-grid");
  if (!grid) return;

  grid.innerHTML = principles
    .map(
      (rule) => `
      <li class="rule-item">
        <span class="rule-num">${rule.num}</span>
        <div class="rule-content">
          <h3 class="rule-heading">${rule.heading}</h3>
          <p class="rule-text">${rule.text}</p>
        </div>
      </li>`
    )
    .join("");
}

/**
 * 6. 渲染首頁底部虛線框
 */
function renderHomeCallout(callout) {
  const box = document.getElementById("home-callout-box");
  if (!box) return;

  box.innerHTML = `
    <p class="callout-sub">${callout.sub}</p>
    <p class="callout-main">${callout.main}</p>
    <div class="callout-actions">
      <button type="button" class="soft-btn soft-btn-mint" id="btn-go-tutoring">
        ${callout.buttonText}
      </button>
    </div>
  `;
}

/**
 * 7. 渲染家教專頁抬頭與三大地理模組
 */
function renderTutoringHeader(tutoring) {
  const kicker = document.getElementById("tutoring-kicker");
  const title = document.getElementById("tutoring-title-text");
  const lead = document.getElementById("tutoring-lead");

  if (kicker) kicker.textContent = tutoring.kicker;
  if (title) title.textContent = tutoring.title;
  if (lead) lead.textContent = tutoring.lead;
}

function renderModules(modules) {
  const grid = document.getElementById("module-grid");
  if (!grid) return;

  grid.innerHTML = modules
    .map(
      (mod) => `
      <article class="module-card">
        <div class="module-head ${mod.colorClass}">
          <span class="module-hours">${mod.hours}</span>
          <h3 class="module-title">${mod.title}</h3>
          <p class="module-sub">${mod.sub}</p>
        </div>
        <div class="module-body">
          <ul class="module-points">
            ${mod.points.map((pt) => `<li>${pt}</li>`).join("")}
          </ul>
          <p class="module-foot">${mod.foot}</p>
        </div>
      </article>`
    )
    .join("");
}

/**
 * 8. 渲染摺疊式《上課須知》與 FAQ
 */
function renderFaqs(faqs) {
  const list = document.getElementById("faq-list");
  if (!list) return;

  list.innerHTML = faqs
    .map(
      (faq) => `
      <div class="faq-item" data-open="${faq.open ? "true" : "false"}">
        <button type="button" class="faq-trigger" aria-expanded="${faq.open ? "true" : "false"}">
          <span class="faq-q-wrap">
            <span class="faq-pill ${faq.pillClass}">${faq.tag}</span>
            <span>${faq.question}</span>
          </span>
          <span class="faq-plus" aria-hidden="true">+</span>
        </button>
        <div class="faq-body ${faq.open ? "" : "hidden"}">${faq.answer}</div>
      </div>`
    )
    .join("");

  list.querySelectorAll(".faq-item").forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    const body = item.querySelector(".faq-body");
    trigger.addEventListener("click", () => {
      const isOpen = item.getAttribute("data-open") === "true";
      item.setAttribute("data-open", String(!isOpen));
      trigger.setAttribute("aria-expanded", String(!isOpen));
      body.classList.toggle("hidden", isOpen);
    });
  });
}

/**
 * 9. 渲染家教專頁底部預約框（Google 表單＋LINE 官方帳號）
 */
function renderTutoringCallout(contact) {
  const box = document.getElementById("tutoring-callout-box");
  if (!box) return;

  box.innerHTML = `
    <p class="callout-sub">${contact.sub}</p>
    <p class="callout-main">${contact.main}</p>
    <div class="callout-actions">
      <button type="button" class="soft-btn soft-btn-yellow" id="btn-google-form">
        📋 填寫課程諮詢表單
      </button>
      <button type="button" class="soft-btn soft-btn-line" id="btn-line-oa">
        💬 加入 LINE 官方帳號
      </button>
      <button type="button" class="soft-btn soft-btn-white" id="btn-back-home">
        ← 回到品牌首頁
      </button>
    </div>
  `;
}

/**
 * 10. 雙頁切換與網址 Hash 路由（支援直接分享 #tutoring 連結給家長）
 */
function navigateTo(pageName, targetSelector = null, updateHash = true) {
  const pageChanged = currentPage !== pageName;
  currentPage = pageName;

  const homeEl = document.getElementById("page-home");
  const tutoringEl = document.getElementById("page-tutoring");
  const heroEl = document.getElementById("site-hero");
  const heroTitle = document.getElementById("hero-title");
  const heroSub = document.getElementById("hero-subtitle");
  const heroTagline = document.getElementById("hero-tagline");

  const isTutoring = pageName === "tutoring";
  if (homeEl) homeEl.classList.toggle("hidden", isTutoring);
  if (tutoringEl) tutoringEl.classList.toggle("hidden", !isTutoring);
  if (heroEl) heroEl.classList.toggle("is-compact", isTutoring);

  const meta = isTutoring ? SITE_DATA.hero.tutoring : SITE_DATA.hero.home;
  if (heroTitle) heroTitle.textContent = meta.title;
  if (heroSub) heroSub.textContent = meta.subtitle;
  if (heroTagline) heroTagline.textContent = meta.tagline;

  // 更新導覽列高亮狀態
  document.querySelectorAll(".nav-link").forEach((link) => {
    const isMatch =
      (isTutoring && link.dataset.page === "tutoring" && (targetSelector === "#tutoring-faq" ? link.dataset.target === "#tutoring-faq" : link.dataset.target === "#sec-modules")) ||
      (!isTutoring && link.dataset.page === "home" && link.dataset.target === (targetSelector || "#sec-highlights"));
    link.classList.toggle("is-active", isMatch);
  });

  // 更新網址 Hash，方便直接複製網址分享家教專頁
  if (updateHash && window.history && window.history.replaceState) {
    const nextHash = isTutoring ? (targetSelector === "#tutoring-faq" ? "#tutoring-faq" : "#tutoring") : "#home";
    window.history.replaceState(null, "", nextHash);
  }

  // 捲動到指定區塊或頁面頂部
  if (targetSelector) {
    setTimeout(() => {
      const targetEl = document.querySelector(targetSelector);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth" });
      }
    }, pageChanged ? 60 : 0);
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function handleInitialRoute() {
  const hash = window.location.hash;
  if (hash === "#tutoring") {
    navigateTo("tutoring", null, false);
  } else if (hash === "#tutoring-faq") {
    navigateTo("tutoring", "#tutoring-faq", false);
  } else {
    navigateTo("home", null, false);
  }
}

/**
 * 11. 綁定全站導覽與按鈕事件
 */
function bindNavigationEvents() {
  // 點擊頁首大字回品牌首頁
  const heroTitle = document.getElementById("hero-title");
  if (heroTitle) {
    heroTitle.addEventListener("click", () => navigateTo("home", null));
  }

  // 導覽列點擊切換
  const navList = document.getElementById("nav-list");
  if (navList) {
    navList.addEventListener("click", (e) => {
      const link = e.target.closest(".nav-link");
      if (!link) return;
      e.preventDefault();
      const page = link.dataset.page;
      const target = link.dataset.target;
      // 若點擊「家教課程」主分頁直接回到該頁頂端，其餘捲動至對應區塊
      navigateTo(page, page === "tutoring" && target === "#sec-modules" ? null : target);
    });
  }

  // 首頁引導前往家教專頁
  const goTutoringBtn = document.getElementById("btn-go-tutoring");
  if (goTutoringBtn) {
    goTutoringBtn.addEventListener("click", () => navigateTo("tutoring", null));
  }

  // 家教專頁返回首頁
  const backHomeBtn = document.getElementById("btn-back-home");
  if (backHomeBtn) {
    backHomeBtn.addEventListener("click", () => navigateTo("home", null));
  }

  // Google 表單與 LINE 官方帳號按鈕
  const formBtn = document.getElementById("btn-google-form");
  if (formBtn) {
    formBtn.addEventListener("click", () => {
      const url = SITE_DATA.tutoring.contact.formUrl;
      if (url && url !== "#") {
        window.open(url, "_blank", "noopener,noreferrer");
      } else {
        showToast("尚未填入表單網址，請至 js/data.js 的 formUrl 貼上連結！");
      }
    });
  }

  const lineBtn = document.getElementById("btn-line-oa");
  if (lineBtn) {
    lineBtn.addEventListener("click", () => {
      const url = SITE_DATA.tutoring.contact.lineUrl;
      if (url && url !== "#") {
        window.open(url, "_blank", "noopener,noreferrer");
      } else {
        showToast("尚未填入 LINE 官方帳號網址，請至 js/data.js 的 lineUrl 貼上連結！");
      }
    });
  }

  // 監聽瀏覽器上一頁／下一頁的 Hash 變化
  window.addEventListener("hashchange", handleInitialRoute);
}

/**
 * 12. 輕量提示吐司（取代瀏覽器原生 alert）
 */
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}
