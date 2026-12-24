(function () {
  "use strict";

  const KB = window.TMS_SOP_KB || { categories: [], quickPrompts: [], entries: [] };
  const PAGES = window.TMS_MANUAL_PAGES || [];
  const ENTRY_MAP = new Map(KB.entries.map((e) => [e.id, e]));

  // 半导体测试 / TMS 领域同义词扩展字典（用于提升口语化需求检索召回率）
  const SYNONYM_GROUPS = [
    ["新建", "创建", "新增", "添加", "建立", "建档", "录入", "维护"],
    ["修改", "编辑", "变更", "更新", "调整", "更换"],
    ["删除", "移除", "作废", "禁用", "停用", "disable", "inactive"],
    ["测试板", "loadboard", "load board", "test board", "板子"],
    ["探针卡", "probecard", "probe card", "针卡"],
    ["分选机", "handler", "机械手"],
    ["测试机", "tester", "机台", "ate"],
    ["资源板", "资源版", "板卡", "配置表"],
    ["良率卡控", "syl", "sbl", "bin卡控", "失效率", "manuallimit", "combin"],
    ["程序防错", "tpl", "tpldata", "参数数量校验"],
    ["参数卡控", "spl", "spc", "cpk卡控", "均值卡控"],
    ["程序发放", "发布程序", "程序发布", "下发工厂", "test release", "release form", "offload"],
    ["签核", "审批", "审核", "signoff", "sign-off", "approval"],
    ["检查清单", "checklist", "reviewchecklist", "审查"],
    ["低良率", "异常立案", "提异常", "异常单", "扣押", "异常分析", "异常结案", "closeevent"],
    ["合并数据", "mergefile", "初复测合并", "数据合并"],
    ["拆分数据", "splitfile", "按site拆分", "分割数据", "工位拆分"],
    ["晶圆图", "wafer map", "map图", "mapping", "mergemap"],
    ["坏邻", "gdbn", "good die bad neighbor", "dpat"],
    ["修调", "trim", "trimming", "vref"],
    ["温漂", "温度影响", "发热", "gbd-temp", "delay", "延时"],
    ["量具", "grr", "gr&r", "重复性", "再现性", "repeatability", "reproducibility"],
    ["完整性", "data integrity", "账实不符", "alarm-total", "alarm-pass", "nodata"],
    ["导出", "下载", "export", "download", "ppt", "excel", "pdf", "csv", "txt"]
  ];

  const STOP_CHARS = new Set([
    "怎", "么", "如", "何", "什", "的", "了", "吗", "呢", "吧", "在", "哪", "里",
    "请", "问", "想", "要", "我", "需", "可", "以", "有", "是", "和", "与", "或",
    "及", "中", "里", "后", "前", "下", "上", "个", "条", "步", "骤", "操", "作",
    "手", "法", "方", "式", "流", "程", "系", "统", "？", "?", "，", ",", "。",
    "、", "：", ":", "；", ";", "（", "）", "(", ")", "“", "”", "\"", "'", " "
  ]);

  // State
  let currentCategory = "all";
  let catalogSearchTerm = "";
  let activeSopId = null;
  let lightboxGallery = [];
  let lightboxIndex = 0;
  let lightboxZoom = 1;

  // DOM Elements
  const sidebar = document.getElementById("sidebar");
  const sidebarBackdrop = document.getElementById("sidebarBackdrop");
  const openSidebarBtn = document.getElementById("openSidebarBtn");
  const closeSidebarBtn = document.getElementById("closeSidebarBtn");
  const catalogFilterInput = document.getElementById("catalogFilterInput");
  const categoryListEl = document.getElementById("categoryList");
  const sopCatalogListEl = document.getElementById("sopCatalogList");
  const sopCountBadge = document.getElementById("sopCountBadge");
  const sopListTitle = document.getElementById("sopListTitle");
  const totalPagesCountEl = document.getElementById("totalPagesCount");

  const tabChatBtn = document.getElementById("tabChatBtn");
  const tabAtlasBtn = document.getElementById("tabAtlasBtn");
  const openManualViewerBtn = document.getElementById("openManualViewerBtn");
  const chatView = document.getElementById("chatView");
  const atlasView = document.getElementById("atlasView");

  const chatScroll = document.getElementById("chatScroll");
  const welcomeHero = document.getElementById("welcomeHero");
  const quickPromptsGrid = document.getElementById("quickPromptsGrid");
  const messagesContainer = document.getElementById("messagesContainer");
  const queryForm = document.getElementById("queryForm");
  const queryInput = document.getElementById("queryInput");
  const systemScopeSelect = document.getElementById("systemScopeSelect");
  const clearChatBtn = document.getElementById("clearChatBtn");
  const themeToggleBtn = document.getElementById("themeToggleBtn");

  // Atlas DOM
  const atlasManualSelect = document.getElementById("atlasManualSelect");
  const atlasSearchInput = document.getElementById("atlasSearchInput");
  const atlasStatText = document.getElementById("atlasStatText");
  const atlasGrid = document.getElementById("atlasGrid");

  // Lightbox DOM
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lbPrevBtn = document.getElementById("lbPrevBtn");
  const lbNextBtn = document.getElementById("lbNextBtn");
  const lbZoomInBtn = document.getElementById("lbZoomInBtn");
  const lbZoomOutBtn = document.getElementById("lbZoomOutBtn");
  const lbZoomResetBtn = document.getElementById("lbZoomResetBtn");
  const lbCloseBtn = document.getElementById("lbCloseBtn");

  // AI Modal DOM
  const aiConfigBtn = document.getElementById("aiConfigBtn");
  const aiModal = document.getElementById("aiModal");
  const closeAiModalBtn = document.getElementById("closeAiModalBtn");
  const aiEnableCheckbox = document.getElementById("aiEnableCheckbox");
  const aiBaseUrlInput = document.getElementById("aiBaseUrlInput");
  const aiModelInput = document.getElementById("aiModelInput");
  const aiKeyInput = document.getElementById("aiKeyInput");
  const saveAiConfigBtn = document.getElementById("saveAiConfigBtn");
  const clearAiConfigBtn = document.getElementById("clearAiConfigBtn");
  const engineBadge = document.getElementById("engineBadge");

  // ==================== Formatting Helpers ====================
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatRichText(text) {
    let html = escapeHtml(text);
    // Bold **...**
    html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    // Inline code `...`
    html = html.replace(/`([^`]+)`/g, "<code>$1</code>");
    return html;
  }

  function getSystemBadgeClass(sys) {
    if (sys && sys.includes("DAS")) return "badge-das";
    if (sys && sys.includes("异常")) return "badge-abn";
    return "badge-tms";
  }

  function getSystemShortName(sys) {
    if (sys && sys.includes("DAS")) return "DAS";
    if (sys && sys.includes("异常")) return "异常系统";
    return "TMS";
  }

  // ==================== Hybrid Intent & N-gram Search Engine ====================
  function extractTokens(rawQuery) {
    const q = (rawQuery || "").toLowerCase().trim();
    if (!q) return { raw: "", phrases: [], bigrams: [], expanded: [] };

    // Extract alphanumeric / ATE tech tokens (e.g. syl, sbl, gr&r, cpk, 0.3, p15)
    const alphaTokens = q.match(/[a-z0-9&._+-]{2,}/g) || [];

    // Split Chinese clauses removing stop words for contiguous phrases & bigrams
    const cleanChars = [];
    for (const ch of q) {
      if (/[\u4e00-\u9fa5]/.test(ch) && !STOP_CHARS.has(ch)) {
        cleanChars.push(ch);
      } else {
        cleanChars.push(" ");
      }
    }
    const cnSegments = cleanChars.join("").split(/\s+/).filter(Boolean);
    const bigrams = new Set();
    const trigrams = new Set();
    for (const seg of cnSegments) {
      if (seg.length === 1) bigrams.add(seg);
      for (let i = 0; i < seg.length - 1; i++) {
        bigrams.add(seg.slice(i, i + 2));
      }
      for (let i = 0; i < seg.length - 2; i++) {
        trigrams.add(seg.slice(i, i + 3));
      }
    }

    // Synonym expansion
    const expanded = new Set();
    for (const group of SYNONYM_GROUPS) {
      const hit = group.some((term) => q.includes(term.toLowerCase()));
      if (hit) {
        group.forEach((term) => expanded.add(term.toLowerCase()));
      }
    }

    return {
      raw: q,
      alphaTokens: Array.from(new Set(alphaTokens)),
      cnSegments,
      bigrams: Array.from(bigrams),
      trigrams: Array.from(trigrams),
      expanded: Array.from(expanded)
    };
  }

  function scoreEntry(entry, tok, scopeSystem) {
    if (scopeSystem && scopeSystem !== "all" && entry.system !== scopeSystem) {
      return 0;
    }

    const title = (entry.title || "").toLowerCase();
    const menu = (entry.menuPath || "").toLowerCase();
    const cat = (entry.category || "").toLowerCase();
    const keywords = (entry.keywords || []).map((k) => k.toLowerCase());
    const intents = (entry.intents || []).map((i) => i.toLowerCase());
    const summary = (entry.summary || "").toLowerCase();
    const stepsText = (entry.steps || []).join("\n").toLowerCase();
    const notesText = (entry.notes || []).join("\n").toLowerCase();
    const prereqText = (entry.prerequisites || []).join("\n").toLowerCase();
    const fullBlob = [title, menu, cat, keywords.join(" "), intents.join(" "), summary, stepsText, notesText, prereqText].join("\n");

    let score = 0;

    // 1. Direct full query match
    if (tok.raw.length >= 2) {
      if (title.includes(tok.raw)) score += 60;
      if (keywords.some((k) => k === tok.raw)) score += 65;
      if (keywords.some((k) => tok.raw.includes(k) && k.length >= 2)) score += 36;
      if (intents.some((it) => it.includes(tok.raw) || tok.raw.includes(it))) score += 50;
      if (menu.includes(tok.raw)) score += 35;
      if (stepsText.includes(tok.raw) || notesText.includes(tok.raw)) score += 22;
    }

    // 2. Tech / English tokens (SYL, SBL, GRR, DPAT, GDBN, MergeFile, CloseEvent...)
    for (const at of tok.alphaTokens) {
      if (keywords.some((k) => k === at)) score += 45;
      else if (keywords.some((k) => k.includes(at))) score += 30;
      if (title.includes(at)) score += 35;
      if (menu.includes(at)) score += 22;
      if (stepsText.includes(at) || notesText.includes(at)) score += 14;
    }

    // 3. Chinese contiguous segments
    for (const seg of tok.cnSegments) {
      if (seg.length >= 2) {
        if (title.includes(seg)) score += 24;
        if (keywords.some((k) => k.includes(seg))) score += 22;
        if (intents.some((it) => it.includes(seg))) score += 18;
        if (menu.includes(seg)) score += 15;
        if (summary.includes(seg)) score += 10;
        if (stepsText.includes(seg) || notesText.includes(seg)) score += 8;
      }
    }

    // 4. Trigrams & Bigrams
    for (const tri of tok.trigrams) {
      if (title.includes(tri)) score += 12;
      else if (keywords.some((k) => k.includes(tri)) || intents.some((i) => i.includes(tri))) score += 10;
      else if (fullBlob.includes(tri)) score += 4;
    }

    for (const bi of tok.bigrams) {
      if (title.includes(bi)) score += 7;
      else if (keywords.some((k) => k.includes(bi)) || menu.includes(bi)) score += 6;
      else if (intents.some((i) => i.includes(bi)) || summary.includes(bi)) score += 4;
      else if (stepsText.includes(bi) || notesText.includes(bi)) score += 2;
    }

    // 5. Synonym expansion boost
    for (const syn of tok.expanded) {
      if (title.includes(syn)) score += 10;
      else if (keywords.some((k) => k.includes(syn))) score += 9;
      else if (fullBlob.includes(syn)) score += 3;
    }

    return score;
  }

  function searchKnowledgeBase(rawQuery, scopeSystem) {
    const tok = extractTokens(rawQuery);
    const scored = KB.entries
      .map((entry) => ({ entry, score: scoreEntry(entry, tok, scopeSystem) }))
      .filter((item) => item.score > 4)
      .sort((a, b) => b.score - a.score);

    // Filter meaningful top results relative to top score
    const topScore = scored.length ? scored[0].score : 0;
    const primaryMatches = scored
      .filter((s, idx) => idx === 0 || (idx < 3 && s.score >= topScore * 0.58))
      .map((s) => s.entry);

    const secondaryMatches = scored
      .slice(primaryMatches.length, primaryMatches.length + 4)
      .filter((s) => s.score >= Math.max(10, topScore * 0.25))
      .map((s) => s.entry);

    // Fallback or supplementary raw manual page search
    const pageHits = [];
    if (tok.raw.length >= 2) {
      for (const pg of PAGES) {
        if (scopeSystem && scopeSystem !== "all" && pg.system !== scopeSystem) continue;
        const t = (pg.text || "").toLowerCase();
        let pScore = 0;
        if (t.includes(tok.raw)) pScore += 30;
        for (const at of tok.alphaTokens) {
          if (t.includes(at)) pScore += 14;
        }
        for (const bi of tok.bigrams) {
          if (bi.length >= 2 && t.includes(bi)) pScore += 3;
        }
        if (pScore >= 12) {
          pageHits.push({ page: pg, score: pScore });
        }
      }
      pageHits.sort((a, b) => b.score - a.score);
    }

    return {
      primaryMatches,
      secondaryMatches,
      pageHits: pageHits.slice(0, 4).map((h) => h.page)
    };
  }

  // ==================== Sidebar & Catalog Rendering ====================
  function renderCategories() {
    categoryListEl.innerHTML = "";
    for (const cat of KB.categories) {
      const count = cat.id === "all"
        ? KB.entries.length
        : KB.entries.filter((e) => e.category === cat.id).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cat-chip" + (currentCategory === cat.id ? " active" : "");
      btn.innerHTML = `<span>${escapeHtml(cat.name)}</span><span class="cat-num">${count}</span>`;
      btn.addEventListener("click", () => {
        currentCategory = cat.id;
        renderCategories();
        renderCatalogList();
      });
      categoryListEl.appendChild(btn);
    }
  }

  function renderCatalogList() {
    const term = catalogSearchTerm.trim().toLowerCase();
    const filtered = KB.entries.filter((e) => {
      if (currentCategory !== "all" && e.category !== currentCategory) return false;
      if (!term) return true;
      const hay = [
        e.title,
        e.category,
        e.menuPath,
        e.summary,
        ...(e.keywords || [])
      ].join(" ").toLowerCase();
      return hay.includes(term);
    });

    sopListTitle.textContent = currentCategory === "all" ? "全部标准操作手法" : currentCategory;
    sopCountBadge.textContent = String(filtered.length);
    sopCatalogListEl.innerHTML = "";

    if (!filtered.length) {
      sopCatalogListEl.innerHTML = `<div style="padding:18px 12px;color:var(--text-muted);font-size:12.5px;text-align:center;">未筛选到匹配目录项，可直接在右侧对话框输入需求查询。</div>`;
      return;
    }

    for (const entry of filtered) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sop-nav-item" + (activeSopId === entry.id ? " active" : "");
      btn.innerHTML = `
        <div class="sop-nav-item-top">
          <span class="mini-badge ${getSystemBadgeClass(entry.system)}">${escapeHtml(getSystemShortName(entry.system))}</span>
          <span class="sop-nav-cat">${escapeHtml(entry.category)}</span>
        </div>
        <div class="sop-nav-title">${escapeHtml(entry.title)}</div>
      `;
      btn.addEventListener("click", () => {
        activeSopId = entry.id;
        renderCatalogList();
        switchView("chat");
        presentSingleSopInChat(entry);
        closeMobileSidebar();
      });
      sopCatalogListEl.appendChild(btn);
    }
  }

  function renderQuickPrompts() {
    quickPromptsGrid.innerHTML = "";
    for (const prompt of KB.quickPrompts) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "prompt-chip";
      btn.textContent = prompt;
      btn.addEventListener("click", () => {
        handleUserQuery(prompt);
      });
      quickPromptsGrid.appendChild(btn);
    }
  }

  // ==================== SOP Card Builder ====================
  function buildSopPlainText(entry) {
    const lines = [
      `【${entry.title}】`,
      `所属系统：${entry.system}（来源：${entry.manual}）`,
      `菜单路径：${entry.menuPath}`,
      `功能说明：${entry.summary}`
    ];
    if (entry.prerequisites && entry.prerequisites.length) {
      lines.push(`前置条件：${entry.prerequisites.join("；")}`);
    }
    lines.push("操作手法步骤：");
    (entry.steps || []).forEach((s, i) => {
      lines.push(`${i + 1}. ${s.replace(/\*\*/g, "")}`);
    });
    if (entry.notes && entry.notes.length) {
      lines.push("注意事项：");
      entry.notes.forEach((n) => lines.push(`- ${n.replace(/\*\*/g, "")}`));
    }
    return lines.join("\n");
  }

  function createSopCardElement(entry, rankLabel, isPrimary) {
    const card = document.createElement("article");
    card.className = "sop-card" + (isPrimary ? " primary-match" : "");

    const prereqHtml = (entry.prerequisites && entry.prerequisites.length)
      ? `<div class="prereq-box">
          <strong>✅ 前置准备条件</strong>
          ${entry.prerequisites.map((p) => formatRichText(p)).join("；")}
        </div>`
      : "";

    const stepsHtml = (entry.steps || [])
      .map(
        (step, idx) => `
        <li class="step-item">
          <span class="step-num">${idx + 1}</span>
          <div class="step-content">${formatRichText(step)}</div>
        </li>`
      )
      .join("");

    const notesHtml = (entry.notes && entry.notes.length)
      ? `<div class="notes-box">
          <strong>⚠️ 关键防错与注意事项</strong>
          <ul>
            ${entry.notes.map((n) => `<li>${formatRichText(n)}</li>`).join("")}
          </ul>
        </div>`
      : "";

    const images = entry.images || [];
    const figuresHtml = images.length
      ? `<div class="figures-block">
          <div class="figures-title">🖼️ 原手册操作界面配图（点击放大高清查看，共 ${images.length} 张）</div>
          <div class="figures-grid">
            ${images
              .map(
                (im, idx) => `
              <div class="figure-thumb" data-fig-idx="${idx}">
                <img src="${escapeHtml(im.src)}" alt="${escapeHtml(im.caption)}" loading="lazy" />
                <div class="figure-caption">${escapeHtml(im.caption)}</div>
              </div>`
              )
              .join("")}
          </div>
        </div>`
      : "";

    const relatedEntries = (entry.related || [])
      .map((rid) => ENTRY_MAP.get(rid))
      .filter(Boolean);

    const relatedHtml = relatedEntries.length
      ? `<div class="related-block">
          <span class="related-label">🔗 关联上下游操作：</span>
          ${relatedEntries
            .map(
              (re) =>
                `<button type="button" class="related-chip" data-rel-id="${escapeHtml(re.id)}">${escapeHtml(re.title)}</button>`
            )
            .join("")}
        </div>`
      : "";

    card.innerHTML = `
      <div class="sop-card-header">
        <div class="sop-meta-row">
          <div class="sop-badges">
            ${rankLabel ? `<span class="match-rank-tag">${escapeHtml(rankLabel)}</span>` : ""}
            <span class="mini-badge ${getSystemBadgeClass(entry.system)}">${escapeHtml(entry.system)}</span>
            <span class="manual-source-tag">📘 ${escapeHtml(entry.manual)}</span>
          </div>
          <div class="sop-card-actions">
            <button type="button" class="copy-sop-btn" data-action="copy-sop">📋 复制操作手法</button>
          </div>
        </div>
        <h3 class="sop-title">${escapeHtml(entry.title)}</h3>
        <p class="sop-summary">${formatRichText(entry.summary)}</p>
      </div>
      <div class="sop-card-body">
        <div class="menu-path-bar">
          <span class="menu-path-label">📍 系统菜单路径：</span>
          <span class="menu-path-code">${escapeHtml(entry.menuPath)}</span>
        </div>
        ${prereqHtml}
        <div>
          <div class="steps-section-title">🛠️ 标准操作手法（共 ${(entry.steps || []).length} 步）</div>
          <ol class="steps-list">${stepsHtml}</ol>
        </div>
        ${notesHtml}
        ${figuresHtml}
        ${relatedHtml}
      </div>
    `;

    // Copy SOP button handler
    const copyBtn = card.querySelector('[data-action="copy-sop"]');
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const text = buildSopPlainText(entry);
        navigator.clipboard.writeText(text).then(() => {
          copyBtn.textContent = "✅ 已复制";
          setTimeout(() => {
            copyBtn.textContent = "📋 复制操作手法";
          }, 1800);
        });
      });
    }

    // Lightbox handlers
    card.querySelectorAll(".figure-thumb").forEach((thumb) => {
      thumb.addEventListener("click", () => {
        const idx = Number(thumb.getAttribute("data-fig-idx")) || 0;
        openLightbox(images, idx);
      });
    });

    // Related SOP jump handlers
    card.querySelectorAll(".related-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const rid = chip.getAttribute("data-rel-id");
        const target = ENTRY_MAP.get(rid);
        if (target) {
          activeSopId = target.id;
          renderCatalogList();
          presentSingleSopInChat(target);
        }
      });
    });

    return card;
  }

  // ==================== Conversational Interaction ====================
  function appendUserBubble(text) {
    const row = document.createElement("div");
    row.className = "msg-user-row";
    row.innerHTML = `<div class="msg-user-bubble">${escapeHtml(text)}</div>`;
    messagesContainer.appendChild(row);
  }

  function presentSingleSopInChat(entry) {
    appendUserBubble(`查看操作手法：${entry.title}`);
    const row = document.createElement("div");
    row.className = "msg-assistant-row";
    row.appendChild(createSopCardElement(entry, "目录选定操作手法", true));
    messagesContainer.appendChild(row);
    scrollToNewMessage(row);
  }

  async function maybeStreamAiSummary(query, matchedEntries, containerEl) {
    const cfg = loadAiConfig();
    if (!cfg.enabled || !cfg.apiKey || !cfg.baseUrl || !matchedEntries.length) return;

    const box = document.createElement("div");
    box.className = "ai-summary-box";
    box.innerHTML = `<div class="ai-summary-title">✨ AI 需求归纳（基于昆泰芯 TMS 官方手册）</div><div class="ai-content">正在结合检索到的操作手册生成定制步骤摘要...</div>`;
    containerEl.insertBefore(box, containerEl.children[1] || null);
    const contentEl = box.querySelector(".ai-content");

    const contextText = matchedEntries
      .slice(0, 3)
      .map((e) => buildSopPlainText(e))
      .join("\n\n---\n\n");

    try {
      const endpoint = cfg.baseUrl.replace(/\/+$/, "") + "/chat/completions";
      const resp = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${cfg.apiKey}`
        },
        body: JSON.stringify({
          model: cfg.model || "gpt-4o-mini",
          temperature: 0.2,
          messages: [
            {
              role: "system",
              content:
                "你是昆泰芯半导体 TMS/DAS 系统操作助手。请严格依据下方提供的官方操作手册内容，用简洁清晰的分步列表回答用户的操作需求，标出菜单路径和关键防错注意事项，严禁编造手册未提及的按钮或流程。\n\n" +
                contextText
            },
            { role: "user", content: query }
          ]
        })
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      const reply =
        (data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) ||
        "未能获取 AI 摘要。";
      contentEl.textContent = reply;
    } catch (err) {
      contentEl.textContent = `（AI 接口调用失败：${err.message}，以下为您展示本地精准匹配的标准操作手法）`;
    }
  }

  function handleUserQuery(rawText) {
    const q = (rawText || "").trim();
    if (!q) return;

    appendUserBubble(q);
    queryInput.value = "";
    queryInput.style.height = "auto";

    const scope = systemScopeSelect.value;
    const { primaryMatches, secondaryMatches, pageHits } = searchKnowledgeBase(q, scope);

    const row = document.createElement("div");
    row.className = "msg-assistant-row";

    if (primaryMatches.length > 0) {
      activeSopId = primaryMatches[0].id;
      renderCatalogList();

      const header = document.createElement("div");
      header.className = "assistant-header";
      header.innerHTML = `<span>🎯 已为您匹配到 <strong>${primaryMatches.length + secondaryMatches.length}</strong> 项相关标准操作手法：</span>`;
      row.appendChild(header);

      primaryMatches.forEach((entry, idx) => {
        const label = idx === 0 ? "最佳匹配操作手法" : `关联匹配 #${idx + 1}`;
        row.appendChild(createSopCardElement(entry, label, idx === 0));
      });

      if (secondaryMatches.length > 0) {
        const moreBox = document.createElement("div");
        moreBox.className = "more-matches-box";
        moreBox.innerHTML = `
          <div class="more-matches-title">📌 其他可能相关的操作手法（点击即可展开完整步骤）：</div>
          <div class="more-matches-list"></div>
        `;
        const listEl = moreBox.querySelector(".more-matches-list");
        secondaryMatches.forEach((entry) => {
          const item = document.createElement("div");
          item.className = "more-match-row";
          item.innerHTML = `
            <div class="more-match-info">
              <div class="more-match-name">[${escapeHtml(getSystemShortName(entry.system))}] ${escapeHtml(entry.title)}</div>
              <div class="more-match-path">${escapeHtml(entry.menuPath)}</div>
            </div>
            <span class="expand-btn-tag">展开手法 →</span>
          `;
          item.addEventListener("click", () => {
            item.replaceWith(createSopCardElement(entry, "展开操作手法", false));
          });
          listEl.appendChild(item);
        });
        row.appendChild(moreBox);
      }

      messagesContainer.appendChild(row);
      scrollToNewMessage(row);
      maybeStreamAiSummary(q, [...primaryMatches, ...secondaryMatches], row);
    } else if (pageHits.length > 0) {
      const card = document.createElement("div");
      card.className = "sop-card";
      const gallery = pageHits.map((p) => ({
        src: p.image,
        caption: `${p.manualTitle} - 第 ${p.page} 页`
      }));
      card.innerHTML = `
        <div class="sop-card-header">
          <h3 class="sop-title">📄 在原操作手册全文中定位到 ${pageHits.length} 处匹配页</h3>
          <p class="sop-summary">点击下方原手册页面配图可放大阅读详细说明：</p>
        </div>
        <div class="sop-card-body">
          <div class="figures-grid">
            ${pageHits
              .map(
                (p, idx) => `
              <div class="figure-thumb" data-pg-idx="${idx}">
                <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.manualTitle)}" loading="lazy" />
                <div class="figure-caption"><strong>${escapeHtml(p.manualTitle)} P${p.page}</strong><br/>${escapeHtml((p.text || "").slice(0, 60))}...</div>
              </div>`
              )
              .join("")}
          </div>
        </div>
      `;
      card.querySelectorAll(".figure-thumb").forEach((el) => {
        el.addEventListener("click", () => {
          openLightbox(gallery, Number(el.getAttribute("data-pg-idx")) || 0);
        });
      });
      row.appendChild(card);
      messagesContainer.appendChild(row);
      scrollToNewMessage(row);
    } else {
      const emptyCard = document.createElement("div");
      emptyCard.className = "sop-card";
      emptyCard.innerHTML = `
        <div class="sop-card-header">
          <h3 class="sop-title">🤔 未检索到与“${escapeHtml(q)}”直接对应的操作条目</h3>
          <p class="sop-summary">建议尝试更具体的业务词汇，或直接从左侧 10 大模块目录点击查阅。常见检索词参考：</p>
        </div>
        <div class="sop-card-body">
          <div class="related-block">
            ${["新建产品型号", "程序发放与签核", "SYL&SBL良率卡控", "SPL参数卡控", "低良率异常立案与结案", "GRR分析标准", "DPAT与GDBN分析", "硬件收料审核入库"]
              .map((kw) => `<button type="button" class="related-chip" data-try-kw="${escapeHtml(kw)}">${escapeHtml(kw)}</button>`)
              .join("")}
          </div>
        </div>
      `;
      emptyCard.querySelectorAll("[data-try-kw]").forEach((btn) => {
        btn.addEventListener("click", () => handleUserQuery(btn.getAttribute("data-try-kw")));
      });
      row.appendChild(emptyCard);
      messagesContainer.appendChild(row);
      scrollToNewMessage(row);
    }
  }

  function scrollToNewMessage(targetEl) {
    requestAnimationFrame(() => {
      const top = targetEl.offsetTop - 20;
      chatScroll.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    });
  }

  // ==================== Atlas Original Manual Viewer ====================
  function initAtlasViewer() {
    totalPagesCountEl.textContent = String(PAGES.length);
    const manuals = [];
    const seen = new Set();
    for (const pg of PAGES) {
      if (!seen.has(pg.manualSlug)) {
        seen.add(pg.manualSlug);
        manuals.push({ slug: pg.manualSlug, title: pg.manualTitle, system: pg.system });
      }
    }

    atlasManualSelect.innerHTML = `<option value="all">全部 10 本手册（共 ${PAGES.length} 页）</option>` +
      manuals
        .map((m) => {
          const cnt = PAGES.filter((p) => p.manualSlug === m.slug).length;
          return `<option value="${escapeHtml(m.slug)}">[${escapeHtml(getSystemShortName(m.system))}] ${escapeHtml(m.title)} (${cnt}页)</option>`;
        })
        .join("");

    atlasManualSelect.addEventListener("change", renderAtlasPages);
    atlasSearchInput.addEventListener("input", renderAtlasPages);
  }

  function renderAtlasPages() {
    const slug = atlasManualSelect.value;
    const kw = atlasSearchInput.value.trim().toLowerCase();
    const matched = PAGES.filter((p) => {
      if (slug !== "all" && p.manualSlug !== slug) return false;
      if (!kw) return true;
      return (p.text || "").toLowerCase().includes(kw) || (p.manualTitle || "").toLowerCase().includes(kw);
    });

    atlasStatText.textContent = `当前显示 ${matched.length} 页（点击任意页面可全屏缩放精读）`;
    atlasGrid.innerHTML = "";

    const gallery = matched.map((p) => ({
      src: p.image,
      caption: `${p.manualTitle} — 第 ${p.page} 页`
    }));

    matched.forEach((p, idx) => {
      const card = document.createElement("div");
      card.className = "atlas-page-card";
      const snippet = (p.text || "").replace(/\s+/g, " ").trim() || "（流程图 / 界面截图页）";
      card.innerHTML = `
        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.manualTitle)} P${p.page}" loading="lazy" />
        <div class="atlas-page-meta">
          <div class="atlas-page-title">${escapeHtml(p.manualTitle)} · 第 ${p.page} 页</div>
          <div class="atlas-page-snippet">${escapeHtml(snippet)}</div>
        </div>
      `;
      card.addEventListener("click", () => openLightbox(gallery, idx));
      atlasGrid.appendChild(card);
    });
  }

  // ==================== Lightbox ====================
  function openLightbox(images, startIndex) {
    if (!images || !images.length) return;
    lightboxGallery = images;
    lightboxIndex = Math.max(0, Math.min(startIndex, images.length - 1));
    lightboxZoom = 1;
    updateLightboxSlide();
    lightboxModal.classList.remove("hidden");
  }

  function updateLightboxSlide() {
    const item = lightboxGallery[lightboxIndex];
    if (!item) return;
    lightboxImg.src = item.src;
    lightboxImg.style.transform = `scale(${lightboxZoom})`;
    lbZoomResetBtn.textContent = `${Math.round(lightboxZoom * 100)}%`;
    const counter = lightboxGallery.length > 1 ? ` (${lightboxIndex + 1} / ${lightboxGallery.length})` : "";
    lightboxCaption.textContent = (item.caption || "") + counter;
    lbPrevBtn.style.display = lightboxGallery.length > 1 ? "block" : "none";
    lbNextBtn.style.display = lightboxGallery.length > 1 ? "block" : "none";
  }

  function closeLightbox() {
    lightboxModal.classList.add("hidden");
    lightboxImg.src = "";
  }

  // ==================== View Switching & Theme ====================
  function switchView(mode) {
    if (mode === "atlas") {
      chatView.classList.add("hidden");
      atlasView.classList.remove("hidden");
      tabChatBtn.classList.remove("active");
      tabAtlasBtn.classList.add("active");
      tabChatBtn.setAttribute("aria-selected", "false");
      tabAtlasBtn.setAttribute("aria-selected", "true");
      if (!atlasGrid.children.length) renderAtlasPages();
    } else {
      atlasView.classList.add("hidden");
      chatView.classList.remove("hidden");
      tabAtlasBtn.classList.remove("active");
      tabChatBtn.classList.add("active");
      tabAtlasBtn.setAttribute("aria-selected", "false");
      tabChatBtn.setAttribute("aria-selected", "true");
    }
  }

  function openMobileSidebar() {
    sidebar.classList.add("open");
    sidebarBackdrop.classList.add("show");
  }

  function closeMobileSidebar() {
    sidebar.classList.remove("open");
    sidebarBackdrop.classList.remove("show");
  }

  function initTheme() {
    const saved = localStorage.getItem("conntek_tms_theme");
    if (saved === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
      themeToggleBtn.textContent = "☀️";
    }
    themeToggleBtn.addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      if (isDark) {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem("conntek_tms_theme", "light");
        themeToggleBtn.textContent = "🌙";
      } else {
        document.documentElement.setAttribute("data-theme", "dark");
        localStorage.setItem("conntek_tms_theme", "dark");
        themeToggleBtn.textContent = "☀️";
      }
    });
  }

  // ==================== Optional AI Config ====================
  const AI_STORAGE_KEY = "conntek_tms_ai_cfg";

  function loadAiConfig() {
    try {
      return JSON.parse(localStorage.getItem(AI_STORAGE_KEY) || "{}") || {};
    } catch (_) {
      return {};
    }
  }

  function updateEngineBadge() {
    const cfg = loadAiConfig();
    if (cfg.enabled && cfg.apiKey) {
      engineBadge.innerHTML = `<span class="dot"></span> 本地精准检索 + AI 归纳已开启`;
    } else {
      engineBadge.innerHTML = `<span class="dot"></span> 本地精准检索已就绪`;
    }
  }

  function initAiModal() {
    aiConfigBtn.addEventListener("click", () => {
      const cfg = loadAiConfig();
      aiEnableCheckbox.checked = Boolean(cfg.enabled);
      aiBaseUrlInput.value = cfg.baseUrl || "https://api.openai.com/v1";
      aiModelInput.value = cfg.model || "gpt-4o-mini";
      aiKeyInput.value = cfg.apiKey || "";
      aiModal.classList.remove("hidden");
    });

    closeAiModalBtn.addEventListener("click", () => aiModal.classList.add("hidden"));
    aiModal.addEventListener("click", (e) => {
      if (e.target === aiModal) aiModal.classList.add("hidden");
    });

    saveAiConfigBtn.addEventListener("click", () => {
      const cfg = {
        enabled: aiEnableCheckbox.checked,
        baseUrl: aiBaseUrlInput.value.trim() || "https://api.openai.com/v1",
        model: aiModelInput.value.trim() || "gpt-4o-mini",
        apiKey: aiKeyInput.value.trim()
      };
      localStorage.setItem(AI_STORAGE_KEY, JSON.stringify(cfg));
      updateEngineBadge();
      aiModal.classList.add("hidden");
    });

    clearAiConfigBtn.addEventListener("click", () => {
      localStorage.removeItem(AI_STORAGE_KEY);
      aiEnableCheckbox.checked = false;
      aiKeyInput.value = "";
      updateEngineBadge();
    });

    updateEngineBadge();
  }

  // ==================== Event Bindings ====================
  function bindEvents() {
    catalogFilterInput.addEventListener("input", () => {
      catalogSearchTerm = catalogFilterInput.value;
      renderCatalogList();
    });

    openSidebarBtn.addEventListener("click", openMobileSidebar);
    closeSidebarBtn.addEventListener("click", closeMobileSidebar);
    sidebarBackdrop.addEventListener("click", closeMobileSidebar);

    tabChatBtn.addEventListener("click", () => switchView("chat"));
    tabAtlasBtn.addEventListener("click", () => switchView("atlas"));
    openManualViewerBtn.addEventListener("click", () => {
      switchView("atlas");
      closeMobileSidebar();
    });

    clearChatBtn.addEventListener("click", () => {
      messagesContainer.innerHTML = "";
      activeSopId = null;
      renderCatalogList();
      chatScroll.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Auto-grow textarea & Enter submit
    queryInput.addEventListener("input", () => {
      queryInput.style.height = "auto";
      queryInput.style.height = Math.min(queryInput.scrollHeight, 120) + "px";
    });

    queryInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleUserQuery(queryInput.value);
      }
    });

    queryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleUserQuery(queryInput.value);
    });

    // Lightbox controls
    lbCloseBtn.addEventListener("click", closeLightbox);
    lightboxModal.addEventListener("click", (e) => {
      if (e.target === lightboxModal || e.target.id === "lightboxStage") closeLightbox();
    });
    lbPrevBtn.addEventListener("click", () => {
      lightboxIndex = (lightboxIndex - 1 + lightboxGallery.length) % lightboxGallery.length;
      lightboxZoom = 1;
      updateLightboxSlide();
    });
    lbNextBtn.addEventListener("click", () => {
      lightboxIndex = (lightboxIndex + 1) % lightboxGallery.length;
      lightboxZoom = 1;
      updateLightboxSlide();
    });
    lbZoomInBtn.addEventListener("click", () => {
      lightboxZoom = Math.min(3, +(lightboxZoom + 0.25).toFixed(2));
      updateLightboxSlide();
    });
    lbZoomOutBtn.addEventListener("click", () => {
      lightboxZoom = Math.max(0.5, +(lightboxZoom - 0.25).toFixed(2));
      updateLightboxSlide();
    });
    lbZoomResetBtn.addEventListener("click", () => {
      lightboxZoom = 1;
      updateLightboxSlide();
    });

    // Global keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        catalogFilterInput.focus();
        return;
      }
      if (!lightboxModal.classList.contains("hidden")) {
        if (e.key === "Escape") closeLightbox();
        else if (e.key === "ArrowLeft") lbPrevBtn.click();
        else if (e.key === "ArrowRight") lbNextBtn.click();
        else if (e.key === "+" || e.key === "=") lbZoomInBtn.click();
        else if (e.key === "-") lbZoomOutBtn.click();
      }
    });

    // Support URL query parameter ?q=... for shareable direct SOP links!
    const params = new URLSearchParams(window.location.search);
    const urlQuery = params.get("q");
    const urlSop = params.get("sop");
    if (urlSop && ENTRY_MAP.has(urlSop)) {
      const target = ENTRY_MAP.get(urlSop);
      activeSopId = target.id;
      renderCatalogList();
      presentSingleSopInChat(target);
    } else if (urlQuery) {
      handleUserQuery(urlQuery);
    }
  }

  // Boot
  renderCategories();
  renderCatalogList();
  renderQuickPrompts();
  initAtlasViewer();
  initTheme();
  initAiModal();
  bindEvents();
})();
