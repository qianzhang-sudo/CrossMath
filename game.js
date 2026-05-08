"use strict";

const ASSET_ROOT = "./物料-egil";
const GRID_IMAGE = `${ASSET_ROOT}/图片/网格2.png`;
const SYMBOL_ROOT = `${ASSET_ROOT}/图片/数字`;

const CONFIG = {
  cols: 8,
  rows: 10,
  jumpWinCount: 5,
  storeUrl: "https://play.google.com/store/apps/details?id=math.puzzle.games.crossmath.number.puzzles.free&hl=en",
  modalAutoInstallDelay: 1000,
  guideDelay: 1400,
  idleGuideDelay: 5000,
  // Drag token size and guide pacing can be tuned here.
  dragGhostScaleSingle: 0.58,
  dragGhostScaleDouble: 0.66,
  dragGhostHeightSingle: 0.6,
  dragHoverReach: 0.84,
  guideStartHold: 180,
  guideMoveDuration: 1120,
  guideMoveScale: 0.82,
  guideFadeInDuration: 220,
  guideMoveEasing: "cubic-bezier(0.42, 0, 0.58, 1)",
  guideFadeDuration: 240,
  guideEndScale: 1.1,
  guideLoopDelay: 1200,
  breakFrameCount: 49,
  breakFps: 30,
  tones: {
    white: [255, 253, 242],
    light: [255, 249, 223],
    yellow: [255, 239, 166],
  },
};

const GRID = [
  [
    { text: "10", tone: "yellow" },
    { text: "6", tone: "light" },
    { text: "3", tone: "yellow" },
    { text: "+", tone: "yellow" },
    { answer: 32, tone: "yellow" },
    { text: "=", tone: "yellow" },
    { text: "35", tone: "yellow" },
    { answer: 6, tone: "light" },
  ],
  [
    { text: "+", tone: "yellow" },
    { text: "-", tone: "light" },
    { answer: 9, tone: "white" },
    { text: "-", tone: "white" },
    { text: "5", tone: "white" },
    { text: "=", tone: "white" },
    { text: "4", tone: "white" },
    { text: "+", tone: "light" },
  ],
  [
    { text: "5", tone: "yellow" },
    { answer: 2, tone: "light" },
    { text: "18", tone: "yellow" },
    { text: "÷", tone: "yellow" },
    { answer: 3, tone: "yellow" },
    { text: "=", tone: "yellow" },
    { text: "6", tone: "yellow" },
    { text: "10", tone: "light" },
  ],
  [
    { text: "=", tone: "yellow" },
    { text: "=", tone: "light" },
    { text: "5", tone: "light" },
    { text: "×", tone: "light" },
    { answer: 4, tone: "light" },
    { text: "=", tone: "light" },
    { text: "20", tone: "light" },
    { text: "=", tone: "light" },
  ],
  [
    { answer: 15, tone: "yellow" },
    { text: "4", tone: "light" },
    { text: "2", tone: "yellow" },
    { answer: 6, tone: "white" },
    { text: "28", tone: "yellow" },
    { text: "7", tone: "white" },
    { answer: 12, tone: "yellow" },
    { text: "16", tone: "light" },
  ],
  [
    { answer: 8, tone: "light" },
    { text: "7", tone: "white" },
    { text: "+", tone: "yellow" },
    { text: "-", tone: "white" },
    { text: "÷", tone: "yellow" },
    { text: "×", tone: "white" },
    { text: "×", tone: "yellow" },
    { text: "4", tone: "white" },
  ],
  [
    { text: "×", tone: "light" },
    { text: "+", tone: "white" },
    { answer: 2, tone: "yellow" },
    { text: "4", tone: "white" },
    { answer: 7, tone: "yellow" },
    { text: "3", tone: "white" },
    { text: "3", tone: "yellow" },
    { text: "×", tone: "white" },
  ],
  [
    { text: "2", tone: "light" },
    { answer: 17, tone: "white" },
    { text: "=", tone: "yellow" },
    { text: "=", tone: "white" },
    { text: "=", tone: "yellow" },
    { text: "=", tone: "white" },
    { text: "=", tone: "yellow" },
    { answer: 9, tone: "white" },
  ],
  [
    { text: "=", tone: "light" },
    { text: "=", tone: "white" },
    { text: "4", tone: "yellow" },
    { text: "2", tone: "white" },
    { text: "4", tone: "yellow" },
    { answer: 21, tone: "white" },
    { text: "36", tone: "yellow" },
    { text: "=", tone: "white" },
  ],
  [
    { text: "16", tone: "light" },
    { text: "24", tone: "white" },
    { text: "1", tone: "light" },
    { text: "+", tone: "light" },
    { text: "9", tone: "light" },
    { text: "=", tone: "light" },
    { answer: 10, tone: "light" },
    { text: "36", tone: "white" },
  ],
];

const TOKENS = [6, 15, 4, 6, 9, 2, 3, 32, 10, 12, 17, 9, 2, 7, 8, 21];

const GOALS = [
  { id: "r0", cells: ["0-2", "0-3", "0-4", "0-5", "0-6"], expr: ["0-2", "+", "0-4", "=", "0-6"] },
  { id: "r1", cells: ["1-2", "1-3", "1-4", "1-5", "1-6"], expr: ["1-2", "-", "1-4", "=", "1-6"] },
  { id: "r2", cells: ["2-2", "2-3", "2-4", "2-5", "2-6"], expr: ["2-2", "÷", "2-4", "=", "2-6"] },
  { id: "r3", cells: ["3-2", "3-3", "3-4", "3-5", "3-6"], expr: ["3-2", "×", "3-4", "=", "3-6"] },
  { id: "r9", cells: ["9-2", "9-3", "9-4", "9-5", "9-6"], expr: ["9-2", "+", "9-4", "=", "9-6"] },
  { id: "c0a", cells: ["0-0", "1-0", "2-0", "3-0", "4-0"], expr: ["0-0", "+", "2-0", "=", "4-0"] },
  { id: "c0b", cells: ["5-0", "6-0", "7-0", "8-0", "9-0"], expr: ["5-0", "×", "7-0", "=", "9-0"] },
  { id: "c1a", cells: ["0-1", "1-1", "2-1", "3-1", "4-1"], expr: ["0-1", "-", "2-1", "=", "4-1"] },
  { id: "c1b", cells: ["5-1", "6-1", "7-1", "8-1", "9-1"], expr: ["5-1", "+", "7-1", "=", "9-1"] },
  { id: "c2", cells: ["4-2", "5-2", "6-2", "7-2", "8-2"], expr: ["4-2", "+", "6-2", "=", "8-2"] },
  { id: "c3", cells: ["4-3", "5-3", "6-3", "7-3", "8-3"], expr: ["4-3", "-", "6-3", "=", "8-3"] },
  { id: "c4", cells: ["4-4", "5-4", "6-4", "7-4", "8-4"], expr: ["4-4", "÷", "6-4", "=", "8-4"] },
  { id: "c5", cells: ["4-5", "5-5", "6-5", "7-5", "8-5"], expr: ["4-5", "×", "6-5", "=", "8-5"] },
  { id: "c6", cells: ["4-6", "5-6", "6-6", "7-6", "8-6"], expr: ["4-6", "×", "6-6", "=", "8-6"] },
  { id: "c7a", cells: ["0-7", "1-7", "2-7", "3-7", "4-7"], expr: ["0-7", "+", "2-7", "=", "4-7"] },
  { id: "c7b", cells: ["5-7", "6-7", "7-7", "8-7", "9-7"], expr: ["5-7", "×", "7-7", "=", "9-7"] },
];

const AUDIO = {
  cell: `${ASSET_ROOT}/音效/点击格子.mp3`,
  token: `${ASSET_ROOT}/音效/选择数字.ogg`,
  correct: `${ASSET_ROOT}/音效/完成题目.ogg`,
  clear: `${ASSET_ROOT}/音效/完成.mp3`,
  error: `${ASSET_ROOT}/音效/回答错误.ogg`,
  button: `${ASSET_ROOT}/音效/点击待填数字.ogg`,
};

const state = {
  selectedKey: null,
  firstSuccess: false,
  resolvedGoals: new Set(),
  clearedCells: new Set(),
  goalCount: 0,
  modalShown: false,
  guideTimer: 0,
  idleTimer: 0,
  guideStepTimers: [],
  modalAutoInstallTimer: 0,
  drag: null,
  breakFrames: {},
  frameReady: false,
  audioUnlocked: false,
};

const refs = {
  board: document.getElementById("board"),
  fxLayer: document.getElementById("fxLayer"),
  tokens: document.getElementById("tokens"),
  guide: document.getElementById("guide"),
  toast: document.getElementById("toast"),
  modal: document.getElementById("modal"),
  installButton: document.getElementById("installButton"),
  modalInstall: document.getElementById("modalInstall"),
};

const audioPool = Object.fromEntries(
  Object.entries(AUDIO).map(([key, src]) => {
    const audio = new Audio(src);
    audio.preload = "metadata";
    return [key, audio];
  }),
);

init();

function init() {
  buildBoard();
  buildTokens();
  bindGlobalActions();
  scheduleGuide(CONFIG.guideDelay);
}

function buildBoard() {
  refs.board.innerHTML = "";

  GRID.forEach((row, r) => {
    row.forEach((cellData, c) => {
      const cell = document.createElement("button");
      const key = toKey(r, c);
      const isSlot = typeof cellData.answer === "number";
      cell.className = "cell";
      cell.type = "button";
      cell.dataset.key = key;
      cell.dataset.row = String(r);
      cell.dataset.col = String(c);
      cell.dataset.tone = cellData.tone || "white";
      cell.dataset.kind = isSlot ? "slot" : "static";
      cell.style.backgroundImage = `url("${GRID_IMAGE}")`;
      cell.style.backgroundSize = `${CONFIG.cols * 100}% ${CONFIG.rows * 100}%`;
      cell.style.backgroundPosition = `${(c / (CONFIG.cols - 1)) * 100}% ${(r / (CONFIG.rows - 1)) * 100}%`;
      cell.setAttribute("aria-label", isSlot ? `Empty cell ${r + 1}, ${c + 1}` : String(cellData.text));

      if (isSlot) {
        cell.addEventListener("click", () => selectCell(key));
      } else {
        setSymbol(cell, cellData.text, "cell-symbol");
      }

      refs.board.appendChild(cell);
    });
  });
}

function buildTokens() {
  refs.tokens.innerHTML = "";

  TOKENS.forEach((value, index) => {
    const token = document.createElement("button");
    token.className = "token";
    token.type = "button";
    token.dataset.value = String(value);
    token.dataset.index = String(index);
    token.setAttribute("aria-label", `Number ${value}`);
    setSymbol(token, value, "token-symbol");
    token.addEventListener("pointerdown", (event) => beginTokenDrag(event, token));
    refs.tokens.appendChild(token);
  });
}

function bindGlobalActions() {
  refs.installButton.addEventListener("click", handleInstall);
  refs.modalInstall.addEventListener("click", handleInstall);

  document.addEventListener("pointerdown", () => {
    unlockAudio();
    resetIdleGuide();
  });
}

function selectCell(key) {
  const data = getCellData(key);
  if (!data || typeof data.answer !== "number" || state.clearedCells.has(key)) return;
  if (typeof data.value === "number") return;

  playSound("cell");
  stopGuide();
  clearSelection();

  state.selectedKey = key;
  getCellEl(key).classList.add("selected");
}

function clearSelection() {
  if (!state.selectedKey) return;
  const previous = getCellEl(state.selectedKey);
  if (previous) previous.classList.remove("selected");
  state.selectedKey = null;
}

function placeToken(token) {
  if (token.classList.contains("used")) return;
  playSound("token");
  stopGuide();

  if (!state.selectedKey) {
    token.classList.add("bump");
    showToast("Pick an empty square first");
    setTimeout(() => token.classList.remove("bump"), 230);
    return;
  }

  const key = state.selectedKey;
  const cellData = getCellData(key);
  const cellEl = getCellEl(key);
  const value = Number(token.dataset.value);

  if (value !== cellData.answer) {
    showWrong(cellEl, value);
    return;
  }

  cellData.value = value;
  setSymbol(cellEl, value, "cell-symbol");
  cellEl.classList.add("correct");
  cellEl.classList.remove("selected");
  token.classList.add("used");
  state.selectedKey = null;
  state.firstSuccess = true;

  setTimeout(() => cellEl.classList.remove("correct"), 450);
  resolveCompletedGoals(key);
  resetIdleGuide();
}

function beginTokenDrag(event, token) {
  if (token.classList.contains("used")) return;

  event.preventDefault();
  stopGuide();

  state.drag = {
    token,
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    x: event.clientX,
    y: event.clientY,
    targetX: event.clientX,
    targetY: event.clientY,
    renderX: event.clientX,
    renderY: event.clientY,
    moved: false,
    ghost: null,
    rafId: 0,
    hoverKey: null,
  };

  token.setPointerCapture?.(event.pointerId);
  token.addEventListener("pointermove", handleTokenMove);
  token.addEventListener("pointerup", handleTokenUp);
  token.addEventListener("pointercancel", cancelTokenDrag);
}

function handleTokenMove(event) {
  const drag = state.drag;
  if (!drag || drag.pointerId !== event.pointerId) return;

  drag.x = event.clientX;
  drag.y = event.clientY;
  drag.targetX = event.clientX;
  drag.targetY = event.clientY;

  const dx = event.clientX - drag.startX;
  const dy = event.clientY - drag.startY;
  if (!drag.moved && Math.hypot(dx, dy) > 8) {
    drag.moved = true;
    drag.ghost = createTokenGhost(drag.token);
    drag.token.classList.add("dragging");
    drag.rafId = requestAnimationFrame(stepDragGhost);
  }

  if (drag.moved) {
    updateDragHover(event.clientX, event.clientY);
  }
}

function handleTokenUp(event) {
  const drag = state.drag;
  if (!drag || drag.pointerId !== event.pointerId) return;
  const hoverKey = drag.hoverKey;

  cleanupTokenDrag();

  if (!drag.moved) {
    placeToken(drag.token);
    return;
  }

  const targetCell = (hoverKey && canUseCell(hoverKey) ? getCellEl(hoverKey) : null)
    || document
      .elementFromPoint(event.clientX, event.clientY)
      ?.closest?.('.cell[data-kind="slot"]');

  if (!targetCell || !canUseCell(targetCell.dataset.key)) {
    drag.token.classList.add("bump");
    setTimeout(() => drag.token.classList.remove("bump"), 230);
    return;
  }

  clearSelection();
  state.selectedKey = targetCell.dataset.key;
  targetCell.classList.add("selected");
  placeToken(drag.token);
}

function cancelTokenDrag(event) {
  if (!state.drag || state.drag.pointerId !== event.pointerId) return;
  cleanupTokenDrag();
}

function cleanupTokenDrag() {
  const drag = state.drag;
  if (!drag) return;

  try {
    drag.token.releasePointerCapture?.(drag.pointerId);
  } catch { }
  drag.token.removeEventListener("pointermove", handleTokenMove);
  drag.token.removeEventListener("pointerup", handleTokenUp);
  drag.token.removeEventListener("pointercancel", cancelTokenDrag);
  drag.token.classList.remove("dragging");
  if (drag.hoverKey) {
    getCellEl(drag.hoverKey)?.classList.remove("drag-hover");
    drag.hoverKey = null;
  }
  if (drag.rafId) cancelAnimationFrame(drag.rafId);
  drag.ghost?.remove();
  state.drag = null;
}

function createTokenGhost(token) {
  const rect = token.getBoundingClientRect();
  const ghost = document.createElement("div");
  ghost.className = "token drag-ghost";
  ghost.dataset.value = token.dataset.value;
  ghost.style.width = `${rect.width}px`;
  ghost.style.height = `${rect.height}px`;
  ghost.style.transform = `translate(${rect.left}px, ${rect.top}px)`;

  const sourceSymbol = token.querySelector(".token-symbol");
  if (sourceSymbol) {
    const symbolClone = sourceSymbol.cloneNode(true);
    const sourceRect = sourceSymbol.getBoundingClientRect();
    const isDouble = sourceSymbol.classList.contains("is-double");
    const natW = sourceSymbol.naturalWidth || sourceRect.width || 1;
    const natH = sourceSymbol.naturalHeight || sourceRect.height || 1;
    const aspect = Math.max(0.6, Math.min(2.2, natW / natH));
    const targetW = isDouble
      ? rect.width * CONFIG.dragGhostScaleDouble
      : rect.height * CONFIG.dragGhostHeightSingle * aspect;
    const finalH = isDouble
      ? targetW / aspect
      : rect.height * CONFIG.dragGhostHeightSingle;

    symbolClone.style.width = `${targetW}px`;
    symbolClone.style.height = `${finalH}px`;
    symbolClone.style.maxWidth = "none";
    symbolClone.style.maxHeight = "none";
    symbolClone.style.objectFit = "contain";
    symbolClone.style.transform = "translate(-50%, -50%)";
    symbolClone.style.position = "absolute";
    symbolClone.style.left = "50%";
    symbolClone.style.top = "50%";
    ghost.appendChild(symbolClone);
  }

  // 兼容 fallback（万一图片加载失败显示文字的情况）
  if (token.classList.contains("symbol-missing")) {
    ghost.classList.add("symbol-missing");
    ghost.setAttribute("data-fallback-symbol", token.getAttribute("data-fallback-symbol"));
  }

  document.body.appendChild(ghost);
  return ghost;
}

function stepDragGhost() {
  const drag = state.drag;
  if (!drag || !drag.ghost) return;

  drag.renderX += (drag.targetX - drag.renderX) * 0.34;
  drag.renderY += (drag.targetY - drag.renderY) * 0.34;

  const x = drag.renderX - drag.ghost.offsetWidth / 2;
  const y = drag.renderY - drag.ghost.offsetHeight / 2;
  drag.ghost.style.transform = `translate(${x}px, ${y}px)`;
  drag.rafId = requestAnimationFrame(stepDragGhost);
}

function updateDragHover(pointerX, pointerY) {
  const drag = state.drag;
  if (!drag) return;

  let nextKey = null;
  let bestDistance = Number.POSITIVE_INFINITY;
  const slots = refs.board.querySelectorAll('.cell[data-kind="slot"]');

  slots.forEach((cell) => {
    const key = cell.dataset.key;
    if (!canUseCell(key)) return;

    const rect = cell.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = pointerX - centerX;
    const dy = pointerY - centerY;
    const distance = Math.hypot(dx, dy);
    const reach = Math.max(rect.width, rect.height) * CONFIG.dragHoverReach;

    if (distance > reach) return;
    if (distance < bestDistance) {
      bestDistance = distance;
      nextKey = key;
    }
  });

  if (drag.hoverKey === nextKey) return;

  if (drag.hoverKey) {
    getCellEl(drag.hoverKey)?.classList.remove("drag-hover");
  }

  drag.hoverKey = nextKey;

  if (nextKey) {
    getCellEl(nextKey)?.classList.add("drag-hover");
  }
}

function canUseCell(key) {
  const data = getCellData(key);
  return Boolean(data && typeof data.answer === "number" && typeof data.value !== "number" && !state.clearedCells.has(key));
}

function showWrong(cellEl, value) {
  playSound("error");
  const previous = getCurrentSymbol(cellEl);
  setSymbol(cellEl, value, "cell-symbol");
  cellEl.classList.add("wrong");
  setTimeout(() => {
    cellEl.classList.remove("wrong");
    if (previous) {
      setSymbol(cellEl, previous, "cell-symbol");
    } else {
      clearSymbol(cellEl);
    }
  }, 430);
}

function setSymbol(container, symbol, className) {
  clearSymbol(container);
  container.classList.remove("symbol-missing");
  container.removeAttribute("data-fallback-symbol");

  const img = document.createElement("img");
  img.className = className;
  if (isOperator(String(symbol))) img.classList.add("is-operator");
  if (/^\d{2,}$/.test(String(symbol))) img.classList.add("is-double");
  img.src = symbolSrc(symbol);
  img.alt = String(symbol);
  img.dataset.symbol = String(symbol);
  img.draggable = false;
  img.onerror = () => {
    img.remove();
    container.classList.add("symbol-missing");
    container.setAttribute("data-fallback-symbol", String(symbol));
  };
  container.appendChild(img);
}

function clearSymbol(container) {
  container.querySelectorAll(".cell-symbol, .token-symbol").forEach((img) => img.remove());
}

function getCurrentSymbol(container) {
  return container.querySelector(".cell-symbol, .token-symbol")?.dataset.symbol || "";
}

function symbolSrc(symbol) {
  return `${SYMBOL_ROOT}/${encodeURIComponent(String(symbol))}.png`;
}

function resolveCompletedGoals(changedKey) {
  const completed = GOALS.filter((goal) => {
    if (state.resolvedGoals.has(goal.id)) return false;
    if (!goal.cells.includes(changedKey)) return false;
    return isGoalComplete(goal) && isGoalTrue(goal);
  });

  completed.forEach((goal, index) => {
    if (index === 0) {
      resolveGoal(goal);
      return;
    }
    window.setTimeout(() => resolveGoal(goal), index * 70);
  });
}

function isGoalComplete(goal) {
  return goal.expr.every((part) => {
    if (isOperator(part)) return true;
    const value = valueAt(part);
    return typeof value === "number" && Number.isFinite(value);
  });
}

function isGoalTrue(goal) {
  const eq = goal.expr.indexOf("=");
  if (eq < 0) return false;
  const left = evalSimple(goal.expr.slice(0, eq));
  const right = evalSimple(goal.expr.slice(eq + 1));
  return Math.abs(left - right) < 0.001;
}

function evalSimple(parts) {
  let total = valueAt(parts[0]);

  for (let i = 1; i < parts.length; i += 2) {
    const op = parts[i];
    const next = valueAt(parts[i + 1]);
    if (op === "+") total += next;
    if (op === "-") total -= next;
    if (op === "×") total *= next;
    if (op === "÷") total /= next;
  }

  return total;
}

function resolveGoal(goal) {
  if (state.resolvedGoals.has(goal.id)) return;

  state.resolvedGoals.add(goal.id);
  state.goalCount += 1;
  playSound(state.goalCount === 1 ? "correct" : "clear");

  goal.cells.forEach((key) => {
    const cell = getCellEl(key);
    if (!cell || state.clearedCells.has(key)) return;
    state.clearedCells.add(key);
    playBreak(cell);
  });

  if (state.goalCount >= CONFIG.jumpWinCount && !state.modalShown) {
    state.modalShown = true;
    setTimeout(showModal, 760);
  }

  if (state.resolvedGoals.size === GOALS.length) {
    setTimeout(showModal, 900);
  }
}

function playBreak(cell) {
  if (cell.classList.contains("cleared")) return;
  cell.classList.remove("selected", "correct", "wrong");
  cell.classList.add("breaking");
  playFallbackBreak(cell);
  void cell.offsetWidth;
  cell.classList.add("cleared");
}

function playFallbackBreak(cell) {
  const box = getCellOverlayBox(cell);
  const tone = cell.dataset.tone || "white";
  const color = tone === "yellow" ? "#ffefa6" : tone === "light" ? "#fff9df" : "#fffdf2";
  const layer = document.createElement("div");
  layer.className = "fallback-break-layer";
  layer.style.left = `${box.left}px`;
  layer.style.top = `${box.top}px`;
  layer.style.width = `${box.size}px`;
  layer.style.height = `${box.size}px`;

  const cols = 9;
  const rows = 6;
  const pieceW = box.size / cols;
  const pieceH = box.size / rows;
  const centerX = (cols - 1) / 2;
  const centerY = (rows - 1) / 2;

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const shard = document.createElement("span");
      const rawX = c - centerX + (Math.random() - 0.5) * 0.55;
      const rawY = r - centerY + (Math.random() - 0.5) * 0.55;
      const length = Math.hypot(rawX, rawY) || 1;
      const dirX = rawX / length;
      const dirY = rawY / length;
      const burstDistance = box.size * (0.16 + Math.random() * 0.12);
      const burstX = dirX * burstDistance;
      const burstY = dirY * burstDistance;
      const arcX = burstX * (1.18 + Math.random() * 0.18) + (Math.random() - 0.5) * box.size * 0.03;
      const arcY = burstY * (1.08 + Math.random() * 0.16) - box.size * (0.04 + Math.random() * 0.03);
      const fallX = arcX + dirX * box.size * (0.04 + Math.random() * 0.06);
      const fallY = arcY + box.size * (0.62 + Math.random() * 0.34);
      const glideX = arcX + (fallX - arcX) * (0.42 + Math.random() * 0.08);
      const glideY = arcY + (fallY - arcY) * (0.34 + Math.random() * 0.08);
      const endRot = `${(Math.random() - 0.5) * 130}deg`;
      const burstRot = `${(Math.random() - 0.5) * 36}deg`;
      const arcRot = `${(Math.random() - 0.5) * 72}deg`;
      const glideRot = `${(Math.random() - 0.5) * 98}deg`;
      shard.className = "fallback-shard";
      shard.style.background = color;
      shard.style.setProperty("--w", `${pieceW + 0.5}px`);
      shard.style.setProperty("--h", `${pieceH + 0.5}px`);
      shard.style.setProperty("--sx", `${c * pieceW}px`);
      shard.style.setProperty("--sy", `${r * pieceH}px`);
      shard.style.setProperty("--bx", `${burstX}px`);
      shard.style.setProperty("--by", `${burstY}px`);
      shard.style.setProperty("--mx", `${arcX}px`);
      shard.style.setProperty("--my", `${arcY}px`);
      shard.style.setProperty("--gx", `${glideX}px`);
      shard.style.setProperty("--gy", `${glideY}px`);
      shard.style.setProperty("--dx", `${fallX}px`);
      shard.style.setProperty("--dy", `${fallY}px`);
      shard.style.setProperty("--rot-burst", burstRot);
      shard.style.setProperty("--rot-mid", arcRot);
      shard.style.setProperty("--rot-glide", glideRot);
      shard.style.setProperty("--rot", endRot);
      shard.style.animationDuration = `${760 + Math.random() * 180}ms`;
      layer.appendChild(shard);
    }
  }
  (refs.fxLayer || refs.board).appendChild(layer);

  setTimeout(() => {
    layer.remove();
  }, 980);
}

function getCellOverlayBox(cell) {
  const boardRect = refs.board.getBoundingClientRect();
  const cellRect = cell.getBoundingClientRect();
  return {
    left: cellRect.left - boardRect.left,
    top: cellRect.top - boardRect.top,
    size: Math.max(cellRect.width, cellRect.height),
  };
}

async function preloadBreakFrames() {
  try {
    const whiteFrames = [];

    for (let i = 0; i < CONFIG.breakFrameCount; i += 1) {
      const name = `白块_${String(i).padStart(3, "0")}.png`;
      const src = `${ASSET_ROOT}/图片/破碎/白块/${name}`;
      whiteFrames.push(await loadImage(src));
    }

    state.breakFrames.white = whiteFrames.map((img) => cropFrame(img));
    state.breakFrames.light = tintFramesSafely(whiteFrames, CONFIG.tones.light);
    state.breakFrames.yellow = tintFramesSafely(whiteFrames, CONFIG.tones.yellow);
    state.frameReady = true;
  } catch (error) {
    console.warn("Break frames could not be prepared.", error);
    state.frameReady = false;
  }
}

function tintFramesSafely(frames, color) {
  try {
    return frames.map((img) => tintFrame(img, color));
  } catch (error) {
    console.warn("Tinted break frames unavailable; using white frames.", error);
    return frames.map((img) => cropFrame(img));
  }
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function tintFrame(img, color) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;

  ctx.drawImage(img, 0, 0);
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;
  const [targetR, targetG, targetB] = color;

  for (let i = 0; i < data.length; i += 4) {
    const alpha = data[i + 3];
    if (!alpha) continue;

    const shade = Math.max(data[i], data[i + 1], data[i + 2]) / 255;
    data[i] = Math.round(targetR * shade);
    data[i + 1] = Math.round(targetG * shade);
    data[i + 2] = Math.round(targetB * shade);
  }

  ctx.putImageData(imageData, 0, 0);
  return cropCanvasByAlpha(canvas);
}

function cropFrame(img) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  ctx.drawImage(img, 0, 0);
  return cropCanvasByAlpha(canvas);
}

function cropCanvasByAlpha(canvas) {
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const { width, height } = canvas;
  const data = ctx.getImageData(0, 0, width, height).data;

  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const alpha = data[(y * width + x) * 4 + 3];
      if (!alpha) continue;
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }
  }

  if (maxX < minX || maxY < minY) return canvas.toDataURL("image/png");

  const pad = 4;
  const cropW = maxX - minX + 1;
  const cropH = maxY - minY + 1;
  const out = document.createElement("canvas");
  out.width = cropW + pad * 2;
  out.height = cropH + pad * 2;
  const outCtx = out.getContext("2d");
  outCtx.drawImage(canvas, minX, minY, cropW, cropH, pad, pad, cropW, cropH);
  return out.toDataURL("image/png");
}

function scheduleGuide(delay) {
  clearTimeout(state.guideTimer);
  clearGuideStepTimers();
  if (state.firstSuccess) return;
  state.guideTimer = window.setTimeout(runGuide, delay);
}

function resetIdleGuide() {
  clearTimeout(state.idleTimer);
  if (state.firstSuccess) return;
  state.idleTimer = window.setTimeout(() => runGuide(), CONFIG.idleGuideDelay);
}

function runGuide() {
  if (state.firstSuccess) return;
  clearGuideStepTimers();

  const targetCell = getCellEl("0-4");
  const targetToken = [...refs.tokens.querySelectorAll(".token")].find(
    (token) => token.dataset.value === "32" && !token.classList.contains("used"),
  );

  if (!targetCell || !targetToken) return;

  resetGuideVisual();
  positionGuideAt(targetToken, 1, true);
  refs.guide.classList.add("active");
  refs.guide.style.transition = `opacity ${CONFIG.guideFadeInDuration}ms ease-out`;
  refs.guide.style.opacity = "0";
  requestAnimationFrame(() => {
    refs.guide.style.opacity = "1";
  });
  targetToken.classList.add("highlight");

  state.guideStepTimers.push(setTimeout(() => {
    targetToken.classList.remove("highlight");
    targetCell.classList.add("selected");
    positionGuideAt(
      targetCell,
      CONFIG.guideMoveScale,
      false,
      CONFIG.guideMoveDuration,
      CONFIG.guideMoveEasing,
    );
  }, CONFIG.guideStartHold));

  state.guideStepTimers.push(setTimeout(() => {
    refs.guide.style.transition =
      `transform ${CONFIG.guideFadeDuration}ms ${CONFIG.guideMoveEasing}, opacity ${CONFIG.guideFadeDuration}ms ease-out`;
    refs.guide.style.transform = refs.guide.style.transform.replace(
      /scale\([^)]+\)/,
      `scale(${CONFIG.guideEndScale})`,
    );
    refs.guide.style.opacity = "0";
    targetCell.classList.remove("selected");
  }, CONFIG.guideStartHold + CONFIG.guideMoveDuration));

  state.guideStepTimers.push(setTimeout(() => {
    refs.guide.classList.remove("active");
    refs.guide.style.opacity = "";
    scheduleGuide(CONFIG.guideLoopDelay);
  }, CONFIG.guideStartHold + CONFIG.guideMoveDuration + CONFIG.guideFadeDuration));
}

function stopGuide() {
  clearTimeout(state.guideTimer);
  clearGuideStepTimers();
  resetGuideVisual();
  refs.guide.classList.remove("active");
  refs.board.querySelectorAll(".selected").forEach((cell) => {
    if (cell.dataset.key !== state.selectedKey) cell.classList.remove("selected");
  });
  refs.tokens.querySelectorAll(".highlight").forEach((token) => token.classList.remove("highlight"));
}

function clearGuideStepTimers() {
  state.guideStepTimers.forEach((timer) => clearTimeout(timer));
  state.guideStepTimers = [];
}

function resetGuideVisual() {
  refs.guide.style.transition = "none";
  refs.guide.style.transform = "translate(-200px, -200px) scale(1)";
  refs.guide.style.opacity = "";
}

function positionGuideAt(element, scale = 1, immediate = false, duration = 320, easing = "ease-in-out") {
  const rect = element.getBoundingClientRect();
  const x = rect.left + rect.width / 2 - 29;
  const y = rect.top + rect.height / 2 - 29;
  refs.guide.style.transition = immediate ? "none" : `transform ${duration}ms ${easing}, opacity 170ms ease`;
  refs.guide.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
}

function showModal() {
  refs.modal.classList.add("show");
  refs.modal.setAttribute("aria-hidden", "false");
  playSound("button");
  clearTimeout(state.modalAutoInstallTimer);
  state.modalAutoInstallTimer = window.setTimeout(() => {
    handleInstall();
  }, CONFIG.modalAutoInstallDelay);
}

function handleInstall() {
  clearTimeout(state.modalAutoInstallTimer);
  playSound("button");

  if (CONFIG.storeUrl && CONFIG.storeUrl !== "#") {
    window.location.href = CONFIG.storeUrl;
    return;
  }

  showToast("Install action placeholder");
}

function showToast(message) {
  refs.toast.textContent = message;
  refs.toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => refs.toast.classList.remove("show"), 1300);
}

function playSound(name) {
  unlockAudio();
  const source = audioPool[name];
  if (!source) return;

  const sound = source.cloneNode(true);
  sound.volume = name === "clear" ? 0.42 : 0.78;
  sound.play().catch(() => { });
}

function unlockAudio() {
  if (state.audioUnlocked) return;
  state.audioUnlocked = true;
  Object.values(audioPool).forEach((audio) => {
    audio.volume = 0;
    audio.play().then(() => {
      audio.pause();
      audio.currentTime = 0;
      audio.volume = 1;
    }).catch(() => { });
  });
}

function valueAt(part) {
  const data = getCellData(part);
  if (!data) return Number.NaN;
  if (typeof data.value === "number") return data.value;
  if (typeof data.answer === "number") return undefined;
  return Number(data.text);
}

function isOperator(part) {
  return part === "+" || part === "-" || part === "×" || part === "÷" || part === "=";
}

function getCellData(key) {
  const [r, c] = key.split("-").map(Number);
  return GRID[r]?.[c];
}

function getCellEl(key) {
  return refs.board.querySelector(`[data-key="${key}"]`);
}

function toKey(row, col) {
  return `${row}-${col}`;
}
