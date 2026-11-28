(() => {
  const RELEASE_REPO = "yang1395592280/loomex-flow-releases";
  const API_URL = `https://api.github.com/repos/${RELEASE_REPO}/releases?per_page=5`;

  // Theme Toggle
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const savedTheme = localStorage.getItem("loomex-site-theme");
  const initialTheme = savedTheme || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeIcon) themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
    localStorage.setItem("loomex-site-theme", theme);
  }
  applyTheme(initialTheme);

  themeBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  // Hero Interactive Showcase Tabs
  const demoTabs = document.querySelectorAll(".showcase-tab");
  const demoPanels = document.querySelectorAll(".demo-panel");
  demoTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.demo;
      demoTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      demoPanels.forEach((panel) => {
        panel.classList.toggle("active", panel.dataset.panel === target);
      });
    });
  });

  // Module Category Filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const moduleCards = document.querySelectorAll(".module-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      moduleCards.forEach((card) => {
        const show = cat === "all" || card.dataset.cat === cat;
        card.classList.toggle("hidden", !show);
      });
    });
  });

  // Copy helper + Toast
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  document.querySelectorAll("[data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const target = document.getElementById(btn.dataset.copyTarget);
      if (!target) return;
      const text = target.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
        showToast("已复制终端命令，打开「终端」粘贴回车即可");
      } catch {
        const range = document.createRange();
        range.selectNodeContents(target);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        showToast("请按 ⌘C 复制选中命令");
      }
    });
  });

  // Format ISO date
  function formatDate(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // Hydrate latest version, DMG link, and recent changelogs from GitHub Releases
  async function syncLatestReleases() {
    try {
      const res = await fetch(API_URL, { headers: { Accept: "application/vnd.github+json" } });
      if (!res.ok) return;
      const releases = await res.json();
      if (!Array.isArray(releases) || releases.length === 0) return;

      const latest = releases.find((r) => !r.draft && !r.prerelease) || releases[0];
      const tag = latest.tag_name || "v0.1.29";
      const dmgAsset = (latest.assets || []).find((a) => a.name.endsWith(".dmg"));
      const downloadUrl = dmgAsset ? dmgAsset.browser_download_url : latest.html_url;
      const sizeMB = dmgAsset && dmgAsset.size ? ` (${(dmgAsset.size / 1024 / 1024).toFixed(1)} MB)` : "";

      const navVersion = document.getElementById("nav-version");
      const heroLabel = document.getElementById("hero-release-label");
      const heroText = document.getElementById("hero-download-text");
      if (navVersion) navVersion.textContent = tag;
      if (heroLabel) heroLabel.textContent = `最新版本 ${tag} · 更新于 ${formatDate(latest.published_at)} · 支持应用内一键热更新`;
      if (heroText) heroText.textContent = `免费下载 ${tag}${sizeMB}`;

      ["nav-download-btn", "hero-download-btn", "install-download-btn"].forEach((id) => {
        const el = document.getElementById(id);
        if (el && downloadUrl) el.href = downloadUrl;
      });

      const listEl = document.getElementById("changelog-list");
      if (listEl) {
        const recent = releases.filter((r) => !r.draft).slice(0, 4);
        listEl.innerHTML = recent
          .map((r) => {
            const notes = (r.body || "常规稳定性与交互体验优化。").trim();
            return `
              <article class="changelog-item">
                <div class="cl-head">
                  <span class="cl-tag">${escapeHtml(r.tag_name)}</span>
                  <span class="cl-date">${escapeHtml(formatDate(r.published_at))}</span>
                </div>
                <p>${escapeHtml(notes)}</p>
              </article>
            `;
          })
          .join("");
      }
    } catch {
      // Offline or GitHub API rate limit: gracefully keep static fallback.
    }
  }

  syncLatestReleases();
})();
