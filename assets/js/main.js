const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const I18N = {
  en: {
    nav_apps: "Apps",
    nav_howto: "How to update",
    nav_contact: "Contact",
    stats_loading: "Loading…",
    theme: "Theme",
    badge_release_notes: "Release Notes",
    badge_store_links: "Store links",
    badge_one_json: "One JSON to manage all",
    cta_view_apps: "View my apps",
    cta_howto: "How to update",
    quick_title: "Quick update (recommended)",
    quick_desc: "Edit data/apps.json, update version/date/links/highlights, then push to GitHub. Pages will refresh automatically.",
    tip_title: "Tip",
    tip_body: "You can create a detail page per app (e.g. apps/xxx.html), and add a “Website/Details” button in links.",
    apps_title: "Apps",
    search_ph: "Search: name / platform / version / category…",
    platform_all: "All platforms",
    site_chip: "Site: {name}",
    empty: "No matching apps.",
    howto_title: "Update workflow",
    howto1_title: "1) Update data",
    howto1_desc: "Edit data/apps.json: add an app, or append a release entry (version/date/items).",
    howto1_li1: "Put store links in links (App Store / Google Play / Microsoft Store...)",
    howto1_li2: "latest is for the “latest version” shown on the card",
    howto1_li3: "changelog powers the expanded release history",
    howto2_title: "2) Push to publish",
    howto2_desc: "Commit and push to GitHub. GitHub Pages will deploy and refresh the site (usually within minutes).",
    howto_readme: "Open README",
    contact_title: "Contact",
    contact_hint: "Put your contact info here (optional):",
    contact_li1: "Email: name@example.com",
    contact_li2: "GitHub: @cocozq",
    contact_li3: "Social: X / Weibo / Bilibili ...",
    footer: "Made for GitHub Pages · Data-driven updates",
    latest: "Latest",
    changelog_expand: "Release history (expand)",
    changelog_count: "Showing latest {n} versions",
    link_fallback: "Link",
    load_failed: "Load failed: {msg}",
    check_json: "Please check that data/apps.json exists and is valid JSON.",
  },
  zh: {
    nav_apps: "软件",
    nav_howto: "发布流程",
    nav_contact: "联系",
    stats_loading: "加载中…",
    theme: "主题",
    badge_release_notes: "更新日志",
    badge_store_links: "软件商店链接",
    badge_one_json: "一份 JSON 管全部",
    cta_view_apps: "查看我的软件",
    cta_howto: "如何更新",
    quick_title: "快速更新（推荐做法）",
    quick_desc: "只需要编辑 data/apps.json，更新版本号/日期/商店链接/更新要点，推送到 GitHub 后网页会自动刷新。",
    tip_title: "提示",
    tip_body: "你也可以为每个软件建一个单独详情页（例如 apps/xxx.html），然后在 links 里加“官网/详情”按钮跳过去。",
    apps_title: "软件列表",
    search_ph: "搜索：软件名 / 平台 / 版本号 / 分类…",
    platform_all: "全部平台",
    site_chip: "网站名：{name}",
    empty: "没有匹配的软件。",
    howto_title: "发布/更新流程（给未来的自己）",
    howto1_title: "1) 更新数据",
    howto1_desc: "打开 data/apps.json：新增一个软件或追加一个版本记录（version/date/items）。",
    howto1_li1: "links 里放各大商店链接（App Store / Google Play / Microsoft Store 等）",
    howto1_li2: "latest 用于卡片展示“最新版”与要点",
    howto1_li3: "changelog 用于展开后的历史版本",
    howto2_title: "2) 提交并发布",
    howto2_desc: "Git 提交后推送到 GitHub，GitHub Pages 会自动构建并更新网站（通常几十秒到几分钟）。",
    howto_readme: "查看 README",
    contact_title: "联系",
    contact_hint: "把你的联系方式放在这里（可选）：",
    contact_li1: "邮箱：name@example.com",
    contact_li2: "GitHub：@cocozq",
    contact_li3: "社交媒体：X / 微博 / 即刻 / B站 等",
    footer: "Made for GitHub Pages · 数据驱动更新",
    latest: "最新版",
    changelog_expand: "更新日志（展开）",
    changelog_count: "最多展示最近 {n} 条版本",
    link_fallback: "链接",
    load_failed: "加载失败：{msg}",
    check_json: "请检查 data/apps.json 是否存在且为有效 JSON。",
  }
};

function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatDate(d) {
  if (!d) return "";
  // keep as YYYY-MM-DD if provided
  return d;
}

function t(lang, key, vars = {}) {
  const dict = I18N[lang] || I18N.en;
  const raw = dict[key] ?? I18N.en[key] ?? key;
  return String(raw).replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? `{${k}}`));
}

function getLang() {
  const saved = localStorage.getItem("cocozq_lang");
  if (saved === "en" || saved === "zh") return saved;
  return "en"; // 默认英文
}

function setLang(lang) {
  const val = (lang === "zh") ? "zh" : "en";
  localStorage.setItem("cocozq_lang", val);
  document.documentElement.setAttribute("data-lang", val);
  document.documentElement.setAttribute("lang", val === "zh" ? "zh-CN" : "en");
}

function pickText(val, lang) {
  if (val == null) return "";
  if (typeof val === "string" || typeof val === "number") return String(val);
  if (typeof val === "object") {
    if (val[lang]) return String(val[lang]);
    if (val.en) return String(val.en);
    if (val.zh) return String(val.zh);
  }
  return "";
}

function saveTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("cocozq_theme", theme);
}

function initTheme() {
  const saved = localStorage.getItem("cocozq_theme");
  if (saved === "light" || saved === "dark") {
    saveTheme(saved);
    return;
  }
  const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  saveTheme(prefersLight ? "light" : "dark");
}

function linkButton(link, lang) {
  const label = pickText(link.label, lang) || t(lang, "link_fallback");
  const safeLabel = escapeHtml(label);
  const safeUrl = escapeHtml(link.url || "#");
  const type = link.type || "store";
  const cls = type === "primary" ? "btn btn-primary" : "btn";
  const rel = safeUrl.startsWith("http") ? 'rel="noopener noreferrer"' : "";
  const target = safeUrl.startsWith("http") ? 'target="_blank"' : "";
  return `<a class="${cls}" href="${safeUrl}" ${rel} ${target}>${safeLabel}</a>`;
}

function appCard(app, lang) {
  const name = escapeHtml(pickText(app.name, lang) || app.name || "");
  const short = escapeHtml(pickText(app.short, lang) || "");
  const category = escapeHtml(pickText(app.category, lang) || "");
  const platforms = Array.isArray(app.platforms) ? app.platforms.map(p => `<span class="tag">${escapeHtml(p)}</span>`).join("") : "";
  const latest = app.latest || {};
  const ver = escapeHtml(latest.version || "");
  const date = formatDate(latest.date);
  const highlights = Array.isArray(latest.highlights)
    ? latest.highlights.slice(0, 3).map(x => `<li>${escapeHtml(pickText(x, lang) || String(x || ""))}</li>`).join("")
    : "";
  const links = Array.isArray(app.links) ? app.links.map(l => linkButton(l, lang)).join("") : "";
  const iconText = name.slice(0, 1).toUpperCase();

  const changelog = Array.isArray(app.changelog) ? app.changelog.slice(0, 6) : [];
  const changelogHtml = changelog.length
    ? `<details class="details">
         <summary>${escapeHtml(t(lang, "changelog_expand"))}</summary>
         <div class="muted" style="margin-top:8px;">${escapeHtml(t(lang, "changelog_count", { n: changelog.length }))}</div>
         <div style="margin-top:10px; display:grid; gap:10px;">
           ${changelog.map(c => {
              const items = Array.isArray(c.items) ? c.items.map(i => `<li>${escapeHtml(pickText(i, lang) || String(i || ""))}</li>`).join("") : "";
              return `<div style="padding:10px;border-radius:14px;border:1px solid var(--border);background:rgba(255,255,255,.04);">
                        <div class="app-meta">
                          <span><strong>${escapeHtml(c.version || "")}</strong></span>
                          <span>${escapeHtml(formatDate(c.date) || "")}</span>
                        </div>
                        <ul style="margin:8px 0 0;padding-left:18px;">${items}</ul>
                      </div>`;
           }).join("")}
         </div>
       </details>`
    : "";

  return `<article class="glass app" data-app-id="${escapeHtml(app.id || "")}">
            <div class="app-icon">${escapeHtml(iconText)}</div>
            <div>
              <h3 class="app-title">${name}</h3>
              <div class="app-meta">
                ${category ? `<span>${category}</span>` : ""}
                ${ver ? `<span>${escapeHtml(t(lang, "latest"))} <strong>${ver}</strong></span>` : ""}
                ${date ? `<span>${escapeHtml(date)}</span>` : ""}
              </div>
              <div class="badges" style="margin-top:10px;">${platforms}</div>
              ${short ? `<p class="app-desc">${short}</p>` : ""}
              <div class="app-links">${links}</div>
              ${highlights ? `<ul class="muted" style="margin:12px 0 0;padding-left:18px;">${highlights}</ul>` : ""}
            </div>
            ${changelogHtml}
          </article>`;
}

function buildSearchBlob(app) {
  const parts = [];
  // name can be string or {en,zh}
  const addAny = (v) => {
    if (!v) return;
    if (typeof v === "string" || typeof v === "number") parts.push(String(v));
    else if (typeof v === "object") {
      if (v.en) parts.push(String(v.en));
      if (v.zh) parts.push(String(v.zh));
    }
  };
  addAny(app.name);
  addAny(app.short);
  addAny(app.category);
  (app.platforms || []).forEach(p => parts.push(p));
  if (app.latest?.version) parts.push(app.latest.version);
  return parts.join(" ").toLowerCase();
}

function applyFilter(apps, query, platform) {
  const q = (query || "").trim().toLowerCase();
  return apps.filter(app => {
    const blob = buildSearchBlob(app);

    const matchQuery = !q || blob.includes(q);
    const matchPlatform = !platform || platform === "all" || (app.platforms || []).includes(platform);
    return matchQuery && matchPlatform;
  });
}

async function loadData() {
  // cache-bust: avoid stale JSON when hosting/CDN caching happens
  const res = await fetch(`./data/apps.json?v=${Date.now()}`, { cache: "no-store" });
  if (!res.ok) throw new Error("无法加载 data/apps.json");
  return await res.json();
}

function platformOptions(apps) {
  const s = new Set();
  apps.forEach(a => (a.platforms || []).forEach(p => s.add(p)));
  return ["all", ...Array.from(s).sort((a, b) => a.localeCompare(b, "zh-Hans-CN"))];
}

function setStats(apps, lang) {
  const total = apps.length;
  const last = apps
    .map(a => a.latest?.date)
    .filter(Boolean)
    .sort()
    .slice(-1)[0];
  if (lang === "zh") {
    $("#stats").textContent = `${total} 个应用${last ? ` · 最近更新 ${last}` : ""}`;
  } else {
    $("#stats").textContent = `${total} apps${last ? ` · updated ${last}` : ""}`;
  }
}

function applyUiLang(lang, siteName) {
  $("#navApps").textContent = t(lang, "nav_apps");
  $("#navHowto").textContent = t(lang, "nav_howto");
  $("#navContact").textContent = t(lang, "nav_contact");
  $("#themeBtn").textContent = t(lang, "theme");
  $("#stats").textContent = t(lang, "stats_loading");

  $("#badgeReleaseNotes").textContent = t(lang, "badge_release_notes");
  $("#badgeStoreLinks").textContent = t(lang, "badge_store_links");
  $("#badgeOneJson").textContent = t(lang, "badge_one_json");

  $("#ctaViewApps").textContent = t(lang, "cta_view_apps");
  $("#ctaHowto").textContent = t(lang, "cta_howto");

  $("#quickTitle").textContent = t(lang, "quick_title");
  $("#quickDesc").innerHTML = t(lang, "quick_desc").replaceAll("data/apps.json", "<code>data/apps.json</code>");
  $("#tipTitle").textContent = t(lang, "tip_title");
  $("#tipBody").innerHTML = t(lang, "tip_body")
    .replaceAll("apps/xxx.html", "<code>apps/xxx.html</code>")
    .replaceAll("links", "<code>links</code>");

  $("#appsTitle").textContent = t(lang, "apps_title");
  $("#q").setAttribute("placeholder", t(lang, "search_ph"));
  $("#siteChip").textContent = t(lang, "site_chip", { name: siteName || "cocozq" });
  $("#emptyText").textContent = t(lang, "empty");

  $("#howtoTitle").textContent = t(lang, "howto_title");
  $("#howto1Title").textContent = t(lang, "howto1_title");
  $("#howto1Desc").innerHTML = t(lang, "howto1_desc").replaceAll("data/apps.json", "<code>data/apps.json</code>");
  $("#howto1Li1").innerHTML = t(lang, "howto1_li1").replaceAll("links", "<code>links</code>");
  $("#howto1Li2").innerHTML = t(lang, "howto1_li2").replaceAll("latest", "<code>latest</code>");
  $("#howto1Li3").innerHTML = t(lang, "howto1_li3").replaceAll("changelog", "<code>changelog</code>");
  $("#howto2Title").textContent = t(lang, "howto2_title");
  $("#howto2Desc").textContent = t(lang, "howto2_desc");
  $("#howtoReadme").textContent = t(lang, "howto_readme");

  $("#contactTitle").textContent = t(lang, "contact_title");
  $("#contactHint").textContent = t(lang, "contact_hint");
  $("#contactLi1").textContent = t(lang, "contact_li1");
  $("#contactLi2").textContent = t(lang, "contact_li2");
  $("#contactLi3").textContent = t(lang, "contact_li3");

  $("#footerText").textContent = t(lang, "footer");
}

async function main() {
  initTheme();

  // language init (default en)
  const langSel = $("#lang");
  const lang = getLang();
  setLang(lang);
  langSel.value = lang;

  const themeBtn = $("#themeBtn");
  themeBtn.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme") || "dark";
    saveTheme(cur === "dark" ? "light" : "dark");
  });

  const data = await loadData();
  const site = data.site || {};
  const apps = data.apps || [];

  const siteName = site.name || "cocozq";
  $("#siteName").textContent = siteName;
  $("#siteTitle").textContent = siteName;
  $("#tagline").textContent = pickText(site.tagline, getLang()) || pickText(site.tagline, "en") || "Indie developer software releases";
  $("#bio").textContent = pickText(site.bio, getLang()) || pickText(site.bio, "en") || "";

  applyUiLang(getLang(), siteName);

  langSel.addEventListener("change", () => {
    setLang(langSel.value);
    // refresh hero texts & UI
    const L = getLang();
    $("#tagline").textContent = pickText(site.tagline, L) || pickText(site.tagline, "en") || "";
    $("#bio").textContent = pickText(site.bio, L) || pickText(site.bio, "en") || "";
    applyUiLang(L, siteName);
    render(); // re-render list with new language
  });

  // build platform filter
  const platforms = platformOptions(apps);
  const platformSel = $("#platform");
  platformSel.innerHTML = platforms
    .map(p => `<option value="${escapeHtml(p)}">${p === "all" ? escapeHtml(t(getLang(), "platform_all")) : escapeHtml(p)}</option>`)
    .join("");

  const render = () => {
    const query = $("#q").value;
    const pf = platformSel.value;
    const filtered = applyFilter(apps, query, pf);
    const L = getLang();
    // rebuild platform label when switching language
    const opts = platformOptions(apps);
    const cur = platformSel.value;
    platformSel.innerHTML = opts
      .map(p => `<option value="${escapeHtml(p)}">${p === "all" ? escapeHtml(t(L, "platform_all")) : escapeHtml(p)}</option>`)
      .join("");
    platformSel.value = cur;

    $("#appsList").innerHTML = filtered.map(a => appCard(a, L)).join("");
    setStats(filtered, L);
    $("#empty").style.display = filtered.length ? "none" : "block";
  };

  $("#q").addEventListener("input", render);
  platformSel.addEventListener("change", render);

  render();
}

main().catch(err => {
  console.error(err);
  $("#appsList").innerHTML = "";
  $("#empty").style.display = "block";
  const lang = getLang();
  $("#empty").innerHTML = `<div class="muted">${escapeHtml(t(lang, "load_failed", { msg: err.message || String(err) }))}</div>
  <div class="muted" style="margin-top:10px;">${escapeHtml(t(lang, "check_json"))}</div>`;
});
