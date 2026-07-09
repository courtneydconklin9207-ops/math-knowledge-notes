const STORAGE_KEY = "trilogy-writing-workbench";
const NODE_TYPES = ["", "开端危机", "主动选择", "中段升级", "最低谷", "高潮结局", "自定义"];
const NODE_STATUSES = ["", "未开始", "骨架完成", "细节填充中", "正文完成", "已审稿"];
const FORESHADOWING_STATUSES = ["", "未回收", "部分回收", "已回收"];

let project = loadProject();
let currentView = "home";
let currentPartId = null;
let currentNodeId = null;

const $ = (selector) => document.querySelector(selector);
const views = {
  home: $("#home-view"),
  part: $("#part-view"),
  node: $("#node-view"),
  library: $("#library-view"),
};

function createBlankProject() {
  return {
    projectTitle: "三部曲小说工作台",
    standards: {
      writingStandards: "",
      trilogyOutline: "",
    },
    library: {
      characters: [],
      worldbuilding: [],
      organizations: [],
      timeline: [],
      ideas: [],
      decisions: [],
    },
    trilogy: [
      createBlankPart("part1", "第一部"),
      createBlankPart("part2", "第二部"),
      createBlankPart("part3", "第三部"),
    ],
  };
}

function createBlankPart(id, title) {
  return {
    id,
    title,
    oneLineGoal: "",
    coreConflict: "",
    currentStage: "",
    nodes: [],
  };
}

function createBlankNode(index) {
  return {
    id: `node-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    number: String(index),
    title: "",
    type: "",
    goal: "",
    summary: "",
    conflict: "",
    protagonistChoice: "",
    result: "",
    nextPush: "",
    participants: "",
    status: "",
    characters: [],
    scenes: [],
    draft: "",
    keyDialogue: "",
    atmosphere: "",
    nextHook: "",
    foreshadowing: [],
    reviews: [],
    checks: {
      servesPartGoal: false,
      servesTrilogyEnding: false,
      characterActionsReasonable: false,
      forcedPlot: false,
      overExplained: false,
      foreshadowingRecorded: false,
      suggestions: "",
    },
  };
}

function loadProject() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? normalizeProject(JSON.parse(saved)) : createBlankProject();
  } catch (error) {
    console.warn("无法读取 localStorage，已创建空白项目。", error);
    return createBlankProject();
  }
}

function normalizeProject(data) {
  const blank = createBlankProject();
  const normalized = { ...blank, ...data };
  normalized.standards = { ...blank.standards, ...(data.standards || {}) };
  normalized.library = { ...blank.library, ...(data.library || {}) };
  normalized.trilogy = blank.trilogy.map((part, index) => {
    const incoming = Array.isArray(data.trilogy) ? data.trilogy[index] || {} : {};
    return {
      ...part,
      ...incoming,
      id: part.id,
      title: incoming.title ?? part.title,
      nodes: Array.isArray(incoming.nodes) ? incoming.nodes.map(normalizeNode) : [],
    };
  });
  return normalized;
}

function normalizeNode(node) {
  const blank = createBlankNode("");
  return {
    ...blank,
    ...node,
    characters: Array.isArray(node.characters) ? node.characters : [],
    scenes: Array.isArray(node.scenes) ? node.scenes : [],
    foreshadowing: Array.isArray(node.foreshadowing) ? node.foreshadowing : [],
    reviews: Array.isArray(node.reviews) ? node.reviews : [],
    checks: { ...blank.checks, ...(node.checks || {}) },
  };
}

function saveProject(message = "已保存") {
  project.projectTitle = $("#project-title").value;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
  setStatus(message);
}

function setStatus(message) {
  const el = $("#status-message");
  el.textContent = message;
  window.clearTimeout(setStatus.timer);
  setStatus.timer = window.setTimeout(() => { el.textContent = ""; }, 2200);
}

function showView(name) {
  currentView = name;
  Object.entries(views).forEach(([key, view]) => view.classList.toggle("active-view", key === name));
}

function getCurrentPart() {
  return project.trilogy.find((part) => part.id === currentPartId);
}

function getCurrentNode() {
  const part = getCurrentPart();
  return part?.nodes.find((node) => node.id === currentNodeId);
}

function makeInput(label, value, onInput, options = {}) {
  const wrapper = document.createElement("label");
  wrapper.className = `field ${options.wide ? "wide" : ""}`;
  const span = document.createElement("span");
  span.textContent = label;
  const field = document.createElement(options.multiline ? "textarea" : "input");
  if (!options.multiline) field.type = "text";
  if (options.large) field.className = "large-textarea";
  field.value = value || "";
  field.addEventListener("input", () => {
    onInput(field.value);
    saveProject("已自动保存");
  });
  wrapper.append(span, field);
  return wrapper;
}

function makeSelect(label, value, choices, onInput) {
  const wrapper = document.createElement("label");
  wrapper.className = "field";
  const span = document.createElement("span");
  span.textContent = label;
  const select = document.createElement("select");
  choices.forEach((choice) => {
    const option = document.createElement("option");
    option.value = choice;
    option.textContent = choice;
    select.appendChild(option);
  });
  select.value = value || "";
  select.addEventListener("change", () => {
    onInput(select.value);
    saveProject("已自动保存");
    if (currentView === "part") renderPart();
    if (currentView === "node") renderNode();
  });
  wrapper.append(span, select);
  return wrapper;
}

function renderHome() {
  $("#project-title").value = project.projectTitle;
  const board = $("#trilogy-board");
  board.innerHTML = "";
  project.trilogy.forEach((part) => {
    const card = document.createElement("article");
    card.className = "card part-card";
    const progress = getPartProgress(part);
    card.innerHTML = `<h2>${part.title || ""}</h2>`;
    card.append(
      makeInput("部名", part.title, (value) => { part.title = value; }),
      makeInput("一句话目标", part.oneLineGoal, (value) => { part.oneLineGoal = value; }, { multiline: true }),
      makeInput("核心冲突", part.coreConflict, (value) => { part.coreConflict = value; }, { multiline: true }),
      makeInput("当前阶段", part.currentStage, (value) => { part.currentStage = value; }),
      readonlyLine("节点数量", String(part.nodes.length)),
      readonlyLine("完成进度", progress),
    );
    const spacer = document.createElement("div");
    spacer.className = "spacer";
    const enter = document.createElement("button");
    enter.type = "button";
    enter.className = "primary-button";
    enter.textContent = "进入本部";
    enter.addEventListener("click", () => openPart(part.id));
    card.append(spacer, enter);
    board.appendChild(card);
  });
}

function readonlyLine(label, value) {
  const div = document.createElement("div");
  div.className = "field";
  div.innerHTML = `<span>${label}</span><input type="text" value="${value}" readonly>`;
  return div;
}

function getPartProgress(part) {
  if (!part.nodes.length) return "0%";
  const done = part.nodes.filter((node) => node.status === "正文完成" || node.status === "已审稿").length;
  return `${Math.round((done / part.nodes.length) * 100)}%`;
}

function openPart(partId) {
  currentPartId = partId;
  currentNodeId = null;
  renderPart();
  showView("part");
}

function renderPart() {
  const part = getCurrentPart();
  if (!part) return;
  $("#part-title").textContent = part.title || "单部节点地图";
  const form = $("#part-form");
  form.innerHTML = "";
  form.append(
    makeInput("部名", part.title, (value) => { part.title = value; }, { wide: true }),
    makeInput("一句话目标", part.oneLineGoal, (value) => { part.oneLineGoal = value; }, { multiline: true }),
    makeInput("核心冲突", part.coreConflict, (value) => { part.coreConflict = value; }, { multiline: true }),
    makeInput("当前阶段", part.currentStage, (value) => { part.currentStage = value; }, { wide: true }),
  );
  renderNodeMap();
}

function renderNodeMap() {
  const part = getCurrentPart();
  const keyword = $("#node-search").value.trim().toLowerCase();
  const map = $("#node-map");
  map.innerHTML = "";
  part.nodes
    .filter((node) => !keyword || [node.number, node.title, node.type, node.goal, node.conflict, node.participants, node.status].some((value) => String(value || "").toLowerCase().includes(keyword)))
    .forEach((node, index) => {
      const card = document.createElement("article");
      card.className = "node-card";
      card.append(
        makeInput("节点编号", node.number, (value) => { node.number = value; }),
        makeInput("节点名称", node.title, (value) => { node.title = value; }),
        makeSelect("节点类型", node.type, NODE_TYPES, (value) => { node.type = value; }),
        makeInput("节点目标", node.goal, (value) => { node.goal = value; }, { multiline: true }),
        makeInput("核心冲突", node.conflict, (value) => { node.conflict = value; }, { multiline: true }),
        makeInput("参与人物", node.participants, (value) => { node.participants = value; }),
        makeSelect("节点状态", node.status, NODE_STATUSES, (value) => { node.status = value; }),
      );
      const actions = document.createElement("div");
      actions.className = "node-card-actions";
      actions.append(
        actionButton("进入节点", "primary-button wide", () => openNode(node.id)),
        actionButton("前移", "", () => moveNode(index, -1)),
        actionButton("后移", "", () => moveNode(index, 1)),
        actionButton("删除节点", "danger-button wide", () => deleteNode(node.id)),
      );
      card.appendChild(actions);
      map.appendChild(card);
    });
}

function actionButton(text, className, handler) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.textContent = text;
  button.addEventListener("click", handler);
  return button;
}

function addNode() {
  const part = getCurrentPart();
  part.nodes.push(createBlankNode(part.nodes.length + 1));
  saveProject("已新增节点");
  renderPart();
}

function moveNode(index, direction) {
  const part = getCurrentPart();
  const target = index + direction;
  if (target < 0 || target >= part.nodes.length) return;
  [part.nodes[index], part.nodes[target]] = [part.nodes[target], part.nodes[index]];
  saveProject("已调整排序");
  renderPart();
}

function deleteNode(nodeId) {
  const part = getCurrentPart();
  part.nodes = part.nodes.filter((node) => node.id !== nodeId);
  saveProject("已删除节点");
  renderPart();
}

function openNode(nodeId) {
  currentNodeId = nodeId;
  renderNode();
  showView("node");
}

function renderNode() {
  const node = getCurrentNode();
  if (!node) return;
  $("#node-title").textContent = node.title || "节点创作页";
  const form = $("#node-form");
  form.innerHTML = "";
  form.append(
    nodeSection("基础信息", [
      makeInput("节点编号", node.number, (value) => { node.number = value; }),
      makeInput("节点名称", node.title, (value) => { node.title = value; }),
      makeSelect("节点类型", node.type, NODE_TYPES, (value) => { node.type = value; }),
      makeSelect("节点状态", node.status, NODE_STATUSES, (value) => { node.status = value; }),
    ]),
    nodeSection("A. 节点骨架", [
      makeInput("节点目标", node.goal, (value) => { node.goal = value; }, { multiline: true }),
      makeInput("剧情摘要", node.summary, (value) => { node.summary = value; }, { multiline: true }),
      makeInput("核心冲突", node.conflict, (value) => { node.conflict = value; }, { multiline: true }),
      makeInput("主角选择", node.protagonistChoice, (value) => { node.protagonistChoice = value; }, { multiline: true }),
      makeInput("结果", node.result, (value) => { node.result = value; }, { multiline: true }),
      makeInput("对下一节点的推动", node.nextPush, (value) => { node.nextPush = value; }, { multiline: true }),
    ]),
    repeaterSection("B. 人物行动", node.characters, ["人物", "此节点目标", "做了什么", "得到了什么", "失去了什么", "是否推动人物弧光"], ["name", "goal", "action", "gain", "loss", "arcPush"]),
    repeaterSection("C. 场景列表", node.scenes, ["场景编号", "场景地点", "出场人物", "场景目标", "冲突", "选择", "后果", "伏笔"], ["number", "location", "characters", "goal", "conflict", "choice", "consequence", "foreshadowing"]),
    nodeSection("D. 正文草稿", [
      makeInput("本节点正文", node.draft, (value) => { node.draft = value; }, { multiline: true, large: true, wide: true }),
      makeInput("关键对白", node.keyDialogue, (value) => { node.keyDialogue = value; }, { multiline: true }),
      makeInput("氛围描写", node.atmosphere, (value) => { node.atmosphere = value; }, { multiline: true }),
      makeInput("下一节点钩子", node.nextHook, (value) => { node.nextHook = value; }, { multiline: true }),
    ]),
    repeaterSection("E. 伏笔与回收", node.foreshadowing, ["伏笔内容", "埋设位置", "回收位置", "状态", "关联人物", "关联节点"], ["content", "setupPosition", "payoffPosition", "status", "relatedCharacters", "relatedNodes"], { statusChoices: FORESHADOWING_STATUSES }),
    checkSection(node),
    repeaterSection("G. 审稿记录", node.reviews, ["问题类型", "具体问题", "修改建议", "是否已解决"], ["type", "issue", "suggestion", "resolved"]),
  );
}

function nodeSection(title, fields) {
  const section = document.createElement("section");
  section.className = "node-section";
  const h2 = document.createElement("h2");
  h2.textContent = title;
  const grid = document.createElement("div");
  grid.className = "section-fields";
  fields.forEach((field) => grid.appendChild(field));
  section.append(h2, grid);
  return section;
}

function repeaterSection(title, list, labels, keys, options = {}) {
  const section = document.createElement("section");
  section.className = "node-section";
  const h2 = document.createElement("h2");
  h2.textContent = title;
  const items = document.createElement("div");
  items.className = "repeater-list";
  list.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "repeater-item";
    keys.forEach((key, keyIndex) => {
      if (key === "status" && options.statusChoices) {
        row.appendChild(makeSelect(labels[keyIndex], item[key], options.statusChoices, (value) => { item[key] = value; }));
      } else {
        row.appendChild(makeInput(labels[keyIndex], item[key], (value) => { item[key] = value; }, { multiline: keyIndex > 0 }));
      }
    });
    const actions = document.createElement("div");
    actions.className = "repeater-actions";
    actions.append(
      actionButton("上移", "", () => moveListItem(list, index, -1)),
      actionButton("下移", "", () => moveListItem(list, index, 1)),
      actionButton("删除", "danger-button", () => removeListItem(list, index)),
    );
    row.appendChild(actions);
    items.appendChild(row);
  });
  const add = actionButton("新增一条", "primary-button", () => {
    const item = {};
    keys.forEach((key) => { item[key] = ""; });
    list.push(item);
    saveProject("已新增条目");
    renderNode();
  });
  section.append(h2, items, add);
  return section;
}

function moveListItem(list, index, direction) {
  const target = index + direction;
  if (target < 0 || target >= list.length) return;
  [list[index], list[target]] = [list[target], list[index]];
  saveProject("已调整排序");
  renderNode();
}

function removeListItem(list, index) {
  list.splice(index, 1);
  saveProject("已删除条目");
  renderNode();
}

function checkSection(node) {
  const section = document.createElement("section");
  section.className = "node-section";
  const h2 = document.createElement("h2");
  h2.textContent = "F. 审稿检查";
  const grid = document.createElement("div");
  grid.className = "check-grid";
  [
    ["servesPartGoal", "是否服务本部目标"],
    ["servesTrilogyEnding", "是否服务三部曲终局"],
    ["characterActionsReasonable", "人物行动是否合理"],
    ["forcedPlot", "是否有强推剧情"],
    ["overExplained", "是否解释太多"],
    ["foreshadowingRecorded", "伏笔是否记录"],
  ].forEach(([key, label]) => {
    const wrapper = document.createElement("label");
    wrapper.className = "check-field";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = Boolean(node.checks[key]);
    checkbox.addEventListener("change", () => {
      node.checks[key] = checkbox.checked;
      saveProject("已自动保存");
    });
    const span = document.createElement("span");
    span.textContent = label;
    wrapper.append(checkbox, span);
    grid.appendChild(wrapper);
  });
  grid.appendChild(makeInput("修改建议", node.checks.suggestions, (value) => { node.checks.suggestions = value; }, { multiline: true, wide: true }));
  section.append(h2, grid);
  return section;
}

function renderLibrary() {
  const form = $("#library-form");
  form.innerHTML = "";
  form.append(
    libraryCard("写作标准", project.standards, "writingStandards"),
    libraryCard("三部曲总纲", project.standards, "trilogyOutline"),
    listLibraryCard("人物库", project.library.characters, ["名称", "备注"], ["name", "note"]),
    listLibraryCard("世界观", project.library.worldbuilding, ["条目", "备注"], ["name", "note"]),
    listLibraryCard("组织关系", project.library.organizations, ["组织", "备注"], ["name", "note"]),
    listLibraryCard("历史年表", project.library.timeline, ["时间", "事件"], ["time", "event"]),
    listLibraryCard("灵感碎片", project.library.ideas, ["标题", "内容"], ["title", "content"]),
    listLibraryCard("创作决策记录", project.library.decisions, ["决策", "原因"], ["decision", "reason"]),
  );
}

function libraryCard(title, target, key) {
  const card = document.createElement("section");
  card.className = "library-card";
  const h2 = document.createElement("h2");
  h2.textContent = title;
  card.append(h2, makeInput(title, target[key], (value) => { target[key] = value; }, { multiline: true, large: true }));
  return card;
}

function listLibraryCard(title, list, labels, keys) {
  const card = document.createElement("section");
  card.className = "library-card";
  const h2 = document.createElement("h2");
  h2.textContent = title;
  const container = document.createElement("div");
  container.className = "repeater-list";
  list.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "repeater-item";
    keys.forEach((key, keyIndex) => row.appendChild(makeInput(labels[keyIndex], item[key], (value) => { item[key] = value; }, { multiline: keyIndex > 0 })));
    row.appendChild(actionButton("删除", "danger-button", () => {
      list.splice(index, 1);
      saveProject("已删除条目");
      renderLibrary();
    }));
    container.appendChild(row);
  });
  const add = actionButton("新增空条目", "primary-button", () => {
    const item = {};
    keys.forEach((key) => { item[key] = ""; });
    list.push(item);
    saveProject("已新增条目");
    renderLibrary();
  });
  card.append(h2, container, add);
  return card;
}

function exportJSON() {
  saveProject("正在导出 JSON");
  downloadFile("trilogy-workbench.json", JSON.stringify(project, null, 2), "application/json");
}

function importJSON(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      project = normalizeProject(JSON.parse(reader.result));
      saveProject("已导入 JSON");
      currentPartId = null;
      currentNodeId = null;
      renderHome();
      showView("home");
    } catch (error) {
      setStatus("导入失败：JSON 格式无效");
    }
  };
  reader.readAsText(file);
}

function exportMarkdown() {
  saveProject("正在导出 Markdown");
  downloadFile("trilogy-workbench.md", buildMarkdown(), "text/markdown");
}

function buildMarkdown() {
  const lines = [`# ${project.projectTitle || "三部曲小说工作台"}`, ""];
  project.trilogy.forEach((part) => {
    lines.push(`## ${part.title || ""}`, "");
    const nodes = part.nodes.length ? part.nodes : [createBlankNode(1)];
    nodes.forEach((node, index) => {
      lines.push(`### 节点 ${node.number || index + 1}`, "", "#### 节点骨架", "");
      lines.push(`- 节点目标：${node.goal || ""}`);
      lines.push(`- 剧情摘要：${node.summary || ""}`);
      lines.push(`- 核心冲突：${node.conflict || ""}`);
      lines.push(`- 主角选择：${node.protagonistChoice || ""}`);
      lines.push(`- 结果：${node.result || ""}`);
      lines.push(`- 对下一节点的推动：${node.nextPush || ""}`, "");
      lines.push("#### 人物行动", "");
      appendList(lines, node.characters, ["人物", "此节点目标", "做了什么", "得到了什么", "失去了什么", "是否推动人物弧光"], ["name", "goal", "action", "gain", "loss", "arcPush"]);
      lines.push("#### 场景列表", "");
      appendList(lines, node.scenes, ["场景编号", "场景地点", "出场人物", "场景目标", "冲突", "选择", "后果", "伏笔"], ["number", "location", "characters", "goal", "conflict", "choice", "consequence", "foreshadowing"]);
      lines.push("#### 正文草稿", "");
      lines.push(node.draft || "", "");
      lines.push("#### 伏笔与回收", "");
      appendList(lines, node.foreshadowing, ["伏笔内容", "埋设位置", "回收位置", "状态", "关联人物", "关联节点"], ["content", "setupPosition", "payoffPosition", "status", "relatedCharacters", "relatedNodes"]);
      lines.push("#### 审稿记录", "");
      appendList(lines, node.reviews, ["问题类型", "具体问题", "修改建议", "是否已解决"], ["type", "issue", "suggestion", "resolved"]);
    });
  });
  return lines.join("\n");
}

function appendList(lines, list, labels, keys) {
  if (!list.length) {
    lines.push("");
    return;
  }
  list.forEach((item, index) => {
    lines.push(`${index + 1}.`);
    keys.forEach((key, keyIndex) => lines.push(`   - ${labels[keyIndex]}：${item[key] || ""}`));
  });
  lines.push("");
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

$("#project-title").addEventListener("input", () => saveProject("已自动保存"));
$("#home-btn").addEventListener("click", () => { renderHome(); showView("home"); });
$("#library-btn").addEventListener("click", () => { renderLibrary(); showView("library"); });
$("#save-btn").addEventListener("click", () => saveProject("已保存"));
$("#export-json-btn").addEventListener("click", exportJSON);
$("#import-json-input").addEventListener("change", (event) => importJSON(event.target.files[0]));
$("#export-md-btn").addEventListener("click", exportMarkdown);
$("#back-home-from-part").addEventListener("click", () => { renderHome(); showView("home"); });
$("#back-home-from-library").addEventListener("click", () => { renderHome(); showView("home"); });
$("#back-part-from-node").addEventListener("click", () => { renderPart(); showView("part"); });
$("#add-node-btn").addEventListener("click", addNode);
$("#node-search").addEventListener("input", renderNodeMap);

renderHome();
showView("home");
saveProject("已加载");
