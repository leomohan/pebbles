import {
  createInitialBoard,
  applyMove,
  getVariant,
  legalMoves,
  legalMovesFrom,
} from "./solution.mjs";

const VARIANT_KEYS = [
  "classic", "octagon", "square", "galaxy", "diamond", "diamond41", "skull", "arrow", "pyramid", "plus", "cross",
  "french", "german", "asymmetric",
];
const MODES = ["learn", "play"];
const PLAY_JUMP_DURATION = 380;
const THEME_COLORS = { dark: "#17162f", light: "#fbf5ee" };

const boardElement = document.querySelector("#board");
const boardFrame = document.querySelector("#board-frame");
const pegCount = document.querySelector("#peg-count");
const moveCount = document.querySelector("#move-count");
const moveTotal = document.querySelector("#move-total");
const moveTotalWrap = document.querySelector("#move-total-wrap");
const moveUnit = document.querySelector("#move-unit");
const moveCountLabel = document.querySelector("#move-count-label");
const marbleLabel = document.querySelector(".count-label");
const moveList = document.querySelector("#move-list");
const status = document.querySelector("#status");
const boardEyebrow = document.querySelector("#board-eyebrow");
const titlePrefix = document.querySelector("#title-prefix");
const titleSuffix = document.querySelector("#title-suffix");
const introCopy = document.querySelector("#intro-copy");
const gameSection = document.querySelector("#game");
const solutionSummary = document.querySelector("#solution-summary");
const playButton = document.querySelector("#play");
const playLabel = document.querySelector("#play-label");
const resetButton = document.querySelector("#reset");
const backButton = document.querySelector("#back");
const forwardButton = document.querySelector("#forward");
const speedSelect = document.querySelector("#speed");
const undoButton = document.querySelector("#undo");
const playResetButton = document.querySelector("#play-reset");
const showSolutionButton = document.querySelector("#show-solution");
const modeButtons = [...document.querySelectorAll("[data-mode]")];
const variantLinks = [...document.querySelectorAll("[data-variant]")];
const themeToggle = document.querySelector("#theme-toggle");
const themeLabel = document.querySelector("#theme-label");
const themeMeta = document.querySelector('meta[name="theme-color"]');

const initialRoute = readRoute();
let variant = getVariant(initialRoute.variant);
let mode = initialRoute.mode;

// Learn mode state
let board = createInitialBoard(variant);
let step = 0;
let playing = false;
let playbackToken = 0;

// Play mode state
let playBoard = createInitialBoard(variant);
let playHistory = [];
let selected = null;
let lastPlayMove = null;

let transitioning = false;
const holes = new Map();

/* ---------- Routing ---------- */

function readRoute() {
  const [key, modeKey] = window.location.hash.slice(1).split("/");
  return {
    variant: VARIANT_KEYS.includes(key) ? key : "classic",
    mode: MODES.includes(modeKey) ? modeKey : "learn",
  };
}

function routeHash(key = variant.key, modeKey = mode) {
  return modeKey === "play" ? `#${key}/play` : `#${key}`;
}

function pushRoute() {
  const hash = routeHash();
  if (window.location.hash !== hash) window.history.pushState(null, "", hash);
}

/* ---------- Theme ---------- */

function currentTheme() {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function applyTheme(theme, persist) {
  document.documentElement.dataset.theme = theme;
  const next = theme === "light" ? "dark" : "light";
  const label = `Switch to ${next} theme`;
  themeToggle.setAttribute("aria-label", label);
  themeToggle.title = label;
  themeLabel.textContent = next === "light" ? "Light" : "Dark";
  themeMeta?.setAttribute("content", THEME_COLORS[theme]);
  if (persist) {
    try { localStorage.setItem("pebbles-theme", theme); } catch { /* storage unavailable */ }
  }
}

themeToggle.addEventListener("click", () => {
  applyTheme(currentTheme() === "light" ? "dark" : "light", true);
});

/* ---------- Board ---------- */

function coordinateLabel(move) {
  return `${move.from} jumps ${move.over} to ${move.to}`;
}

function targetPhrase() {
  return `${variant.target}, ${variant.targetLabel}`;
}

function makeBoard() {
  boardElement.innerHTML = "";
  holes.clear();
  const { columns, boardSize } = variant;
  boardElement.dataset.variant = variant.key;
  boardElement.style.setProperty("--board-columns", columns.length);
  const corner = document.createElement("span");
  corner.className = "corner-label";
  corner.setAttribute("aria-hidden", "true");
  boardElement.append(corner);

  for (const column of columns) {
    const label = document.createElement("span");
    label.className = "column-label";
    label.textContent = column;
    label.setAttribute("aria-hidden", "true");
    boardElement.append(label);
  }

  for (let row = 1; row <= boardSize; row += 1) {
    const rowLabel = document.createElement("span");
    rowLabel.className = "row-label";
    rowLabel.textContent = row;
    rowLabel.setAttribute("aria-hidden", "true");
    boardElement.append(rowLabel);

    for (const column of columns) {
      const coordinate = `${column}${row}`;
      const cell = document.createElement("div");
      if (variant.playableHoles.includes(coordinate)) {
        const isStartingEmpty = variant.emptyHoles.includes(coordinate);
        cell.className = isStartingEmpty ? "hole starting-empty" : "hole";
        cell.dataset.hole = coordinate;
        const marble = document.createElement("span");
        marble.className = "marble";
        marble.setAttribute("aria-hidden", "true");
        cell.append(marble);
        holes.set(coordinate, cell);
      } else {
        cell.className = "void";
        cell.setAttribute("aria-hidden", "true");
      }
      boardElement.append(cell);
    }
  }
}

function makeMoveList() {
  moveList.innerHTML = "";
  variant.solution.forEach((move, index) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "move-step";
    button.dataset.step = String(index + 1);
    button.setAttribute("aria-label", `Go to step ${index + 1}: ${coordinateLabel(move)}`);
    const number = document.createElement("span");
    number.className = "step-number";
    number.textContent = String(index + 1).padStart(2, "0");
    const description = document.createElement("span");
    description.className = "step-description";
    description.textContent = coordinateLabel(move);
    button.append(number, description);
    button.addEventListener("click", () => seek(index + 1));
    item.append(button);
    moveList.append(item);
  });
}

/* ---------- Rendering ---------- */

function render() {
  document.body.dataset.mode = mode;
  for (const button of modeButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
  }
  for (const link of variantLinks) link.href = routeHash(link.dataset.variant);
  if (mode === "play") renderPlay();
  else renderLearn();
}

function renderCounts(currentBoard, jumps, total) {
  pegCount.textContent = String(currentBoard.size);
  marbleLabel.textContent = currentBoard.size === 1 ? "marble left" : "marbles left";
  moveCount.textContent = String(jumps);
  moveTotalWrap.hidden = total === null;
  if (total !== null) moveTotal.textContent = String(total);
  moveUnit.textContent = total === null && jumps === 1 ? "jump" : "jumps";
  moveCountLabel.setAttribute(
    "aria-label",
    total === null ? `${jumps} ${jumps === 1 ? "jump" : "jumps"} made` : `${jumps} of ${total} jumps`,
  );
}

function renderLearn() {
  boardElement.classList.remove("is-interactive");
  status.classList.remove("is-win");
  renderCounts(board, step, variant.solution.length);
  const activeMove = variant.solution[Math.min(step, variant.solution.length - 1)];

  for (const [coordinate, cell] of holes) {
    cell.classList.toggle("occupied", board.has(coordinate));
    cell.classList.toggle("from-hole", activeMove.from === coordinate);
    cell.classList.toggle("over-hole", activeMove.over === coordinate);
    cell.classList.toggle("to-hole", activeMove.to === coordinate);
    cell.classList.remove("is-selected", "is-landing", "can-move");
    cell.setAttribute("role", "img");
    cell.removeAttribute("tabindex");
    const state = board.has(coordinate) ? "marble" : "empty";
    const startingHole = cell.classList.contains("starting-empty") ? ", starting empty hole" : "";
    cell.setAttribute("aria-label", `${coordinate}, ${state}${startingHole}`);
  }

  for (const button of moveList.querySelectorAll(".move-step")) {
    const moveNumber = Number(button.dataset.step);
    button.disabled = transitioning;
    button.classList.toggle("is-current", moveNumber === Math.min(step + 1, variant.solution.length));
    button.classList.toggle("is-complete", moveNumber <= step);
    if (moveNumber === Math.min(step + 1, variant.solution.length)) {
      button.setAttribute("aria-current", "step");
    } else {
      button.removeAttribute("aria-current");
    }
  }

  playLabel.textContent = playing ? "Pause" : step === variant.solution.length ? "Play again" : "Play solution";
  playButton.setAttribute("aria-label", playing ? "Pause solution" : step === variant.solution.length ? "Play again" : "Play solution");
  playButton.querySelector(".play-icon").textContent = playing ? "Ⅱ" : "▶";
  playButton.disabled = transitioning;
  backButton.disabled = transitioning || step === 0;
  forwardButton.disabled = transitioning || step === variant.solution.length;
  resetButton.disabled = transitioning || (step === 0 && !playing);
  status.textContent = board.size === 1 && board.has(variant.target)
    ? `Solved: one marble remains at ${targetPhrase()}.`
    : playing
      ? `Playing jump ${Math.min(step + 1, variant.solution.length)} of ${variant.solution.length}.`
      : step === 0
        ? `Ready when you are. The goal is one marble at ${targetPhrase()}.`
        : `${step} of ${variant.solution.length} jumps complete. Next: ${coordinateLabel(activeMove)}.`;
}

function renderPlay() {
  boardElement.classList.add("is-interactive");
  renderCounts(playBoard, playHistory.length, null);
  const movable = new Set(legalMoves(playBoard, variant).map((move) => move.from));
  const landings = selected ? legalMovesFrom(playBoard, selected, variant) : [];
  const landingHoles = new Set(landings.map((move) => move.to));

  for (const [coordinate, cell] of holes) {
    const occupied = playBoard.has(coordinate);
    const canMove = movable.has(coordinate);
    const isLanding = landingHoles.has(coordinate);
    cell.classList.toggle("occupied", occupied);
    cell.classList.remove("from-hole", "over-hole", "to-hole");
    cell.classList.toggle("can-move", canMove);
    cell.classList.toggle("is-selected", coordinate === selected);
    cell.classList.toggle("is-landing", isLanding);
    cell.setAttribute("role", "button");
    cell.tabIndex = canMove || isLanding ? 0 : -1;
    let label = `${coordinate}, ${occupied ? "marble" : "empty"}`;
    if (coordinate === selected) label += ", selected";
    else if (isLanding) label += `, jump ${selected} here`;
    else if (canMove) label += ", can jump";
    cell.setAttribute("aria-label", label);
  }

  undoButton.disabled = transitioning || playHistory.length === 0;
  playResetButton.disabled = transitioning || playHistory.length === 0;
  showSolutionButton.disabled = transitioning;

  const outcome = movable.size === 0 ? playOutcome() : null;
  status.classList.toggle("is-win", outcome === "win");
  if (outcome === "win") {
    status.textContent = `Solved! One marble left at ${targetPhrase()}. Brilliant.`;
  } else if (outcome === "one") {
    const [last] = playBoard;
    status.textContent = `So close: one marble left, but at ${last} instead of ${variant.target}. Undo or start a new game.`;
  } else if (outcome === "stuck") {
    status.textContent = `No jumps left with ${playBoard.size} marbles on the board. Undo a few jumps or start a new game.`;
  } else if (selected) {
    status.textContent = `${selected} selected. Tap a glowing hole to land, or pick another marble.`;
  } else if (lastPlayMove) {
    status.textContent = `${coordinateLabel(lastPlayMove)}. ${movable.size} ${movable.size === 1 ? "marble can" : "marbles can"} jump next.`;
  } else {
    status.textContent = `Your turn. Tap a marble that can jump. Goal: one marble at ${targetPhrase()}.`;
  }
}

function playOutcome() {
  if (playBoard.size === 1) return playBoard.has(variant.target) ? "win" : "one";
  return "stuck";
}

/* ---------- Animation ---------- */

function animateJump(move, backwards, duration) {
  const source = backwards ? move.to : move.from;
  const destination = backwards ? move.from : move.to;
  const sourceMarble = holes.get(source)?.querySelector(".marble");
  const targetCell = holes.get(destination);
  if (!sourceMarble || !targetCell) {
    throw new Error(`Cannot animate the jump from ${source} to ${destination}.`);
  }
  if (document.hidden || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return Promise.resolve();
  }

  const frameRect = boardFrame.getBoundingClientRect();
  const fromRect = sourceMarble.getBoundingClientRect();
  const toRect = targetCell.getBoundingClientRect();
  const flying = sourceMarble.cloneNode();
  flying.classList.add("flying-marble");
  flying.style.width = `${fromRect.width}px`;
  flying.style.height = `${fromRect.height}px`;
  flying.style.left = `${fromRect.left - frameRect.left}px`;
  flying.style.top = `${fromRect.top - frameRect.top}px`;
  boardFrame.append(flying);
  sourceMarble.classList.add("in-flight");
  const dx = toRect.left - fromRect.left;
  const dy = toRect.top - fromRect.top;
  const animation = flying.animate(
    [{ transform: "translate(0, 0) scale(1)" }, { transform: `translate(${dx}px, ${dy}px) scale(1.05)` }],
    { duration, easing: "cubic-bezier(.22,.75,.3,1)", fill: "forwards" },
  );
  return animation.finished.finally(() => {
    flying.remove();
    sourceMarble.classList.remove("in-flight");
  });
}

/* ---------- Learn mode ---------- */

async function changeStep(direction) {
  if (transitioning) return;
  const move = direction > 0 ? variant.solution[step] : variant.solution[step - 1];
  if (!move) return;
  transitioning = true;
  render();
  try {
    await animateJump(move, direction < 0, Number(speedSelect.value) * 0.62);
    board = direction > 0 ? applyMove(board, move, variant) : reverseMove(board, move);
    step += direction;
  } finally {
    transitioning = false;
    render();
  }
}

function reverseMove(current, move) {
  if (!current.has(move.to) || current.has(move.from) || current.has(move.over)) {
    throw new Error(`Cannot reverse jump ${move.from} over ${move.over} to ${move.to}`);
  }
  const previous = new Set(current);
  previous.delete(move.to);
  previous.add(move.from);
  previous.add(move.over);
  return previous;
}

async function seek(target) {
  if (transitioning) return;
  stopPlayback();
  while (step !== target && mode === "learn") {
    await changeStep(step < target ? 1 : -1);
  }
}

async function runPlayback(token) {
  while (playing && token === playbackToken && step < variant.solution.length) {
    await changeStep(1);
    if (playing && token === playbackToken && step < variant.solution.length) {
      await new Promise((resolve) => window.setTimeout(resolve, Number(speedSelect.value)));
    }
  }
  if (token === playbackToken) {
    playing = false;
    render();
  }
}

function stopPlayback() {
  playing = false;
  playbackToken += 1;
  render();
}

playButton.addEventListener("click", () => {
  if (playing) {
    stopPlayback();
  } else {
    if (step === variant.solution.length) {
      board = createInitialBoard(variant);
      step = 0;
    }
    playing = true;
    const token = ++playbackToken;
    render();
    runPlayback(token);
  }
});

resetButton.addEventListener("click", () => seek(0));
backButton.addEventListener("click", () => changeStep(-1));
forwardButton.addEventListener("click", () => changeStep(1));

/* ---------- Play mode ---------- */

async function makePlayMove(move) {
  transitioning = true;
  selected = null;
  render();
  try {
    await animateJump(move, false, PLAY_JUMP_DURATION);
    playBoard = applyMove(playBoard, move, variant);
    playHistory.push(move);
    lastPlayMove = move;
  } finally {
    transitioning = false;
    render();
  }
}

function handleHoleActivate(coordinate) {
  if (mode !== "play" || transitioning) return;
  if (selected) {
    const move = legalMovesFrom(playBoard, selected, variant).find((option) => option.to === coordinate);
    if (move) {
      makePlayMove(move).then(() => holes.get(move.to)?.focus({ preventScroll: true }));
      return;
    }
  }
  if (coordinate === selected) {
    selected = null;
  } else if (legalMovesFrom(playBoard, coordinate, variant).length > 0) {
    selected = coordinate;
  } else {
    selected = null;
  }
  render();
}

boardElement.addEventListener("click", (event) => {
  const cell = event.target.closest(".hole");
  if (cell) handleHoleActivate(cell.dataset.hole);
});

boardElement.addEventListener("keydown", (event) => {
  if (mode !== "play") return;
  const cell = event.target.closest(".hole");
  if (!cell) return;
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    handleHoleActivate(cell.dataset.hole);
  } else if (event.key === "Escape" && selected) {
    selected = null;
    render();
  }
});

undoButton.addEventListener("click", async () => {
  if (transitioning || playHistory.length === 0) return;
  const move = playHistory.at(-1);
  selected = null;
  transitioning = true;
  render();
  try {
    await animateJump(move, true, PLAY_JUMP_DURATION);
    playBoard = reverseMove(playBoard, move);
    playHistory.pop();
    lastPlayMove = playHistory.at(-1) ?? null;
  } finally {
    transitioning = false;
    render();
  }
});

function resetPlay() {
  playBoard = createInitialBoard(variant);
  playHistory = [];
  selected = null;
  lastPlayMove = null;
}

playResetButton.addEventListener("click", () => {
  if (transitioning) return;
  resetPlay();
  render();
});

showSolutionButton.addEventListener("click", () => setMode("learn"));

/* ---------- Mode and variant switching ---------- */

function updateVariantPresentation() {
  boardEyebrow.textContent = variant.eyebrow;
  titlePrefix.textContent = `${variant.title},`;
  titleSuffix.textContent = mode === "play" ? "your move." : "solved.";
  introCopy.textContent = mode === "play"
    ? `Tap a marble, then tap the glowing hole where it should land. Finish with one marble at ${targetPhrase()}.`
    : variant.intro;
  gameSection.setAttribute(
    "aria-label",
    mode === "play" ? `Playable ${variant.label} peg solitaire board` : `Animated ${variant.label} peg solitaire solution`,
  );
  boardElement.setAttribute(
    "aria-label",
    `${variant.label} board, rows 1 through ${variant.boardSize} and columns ${variant.columns[0]} through ${variant.columns.at(-1)}`,
  );
  const startingMarbles = createInitialBoard(variant).size;
  const jumpCount = variant.solution.length;
  solutionSummary.textContent = `A ${jumpCount}-jump finish. Each legal jump removes one marble, so ${jumpCount} jumps is the fewest possible from this ${startingMarbles}-marble start. The final marble lands at ${targetPhrase()}.`;
  document.title = `${variant.label} · ${mode === "play" ? "Play" : "Learn"} — Pebbles`;
  for (const link of variantLinks) {
    if (link.dataset.variant === variant.key) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

function applyRoute(route) {
  if (transitioning) {
    window.setTimeout(() => applyRoute(route), 80);
    return;
  }
  const nextVariant = getVariant(route.variant);
  const variantChanged = nextVariant.key !== variant.key;
  const modeChanged = route.mode !== mode;
  if (!variantChanged && !modeChanged) return;
  playing = false;
  playbackToken += 1;
  if (variantChanged) {
    variant = nextVariant;
    board = createInitialBoard(variant);
    step = 0;
    resetPlay();
  }
  mode = route.mode;
  selected = null;
  updateVariantPresentation();
  if (variantChanged) {
    makeBoard();
    makeMoveList();
  }
  render();
}

function setMode(nextMode) {
  applyRoute({ variant: variant.key, mode: nextMode });
  pushRoute();
}

for (const button of modeButtons) {
  button.addEventListener("click", () => setMode(button.dataset.mode));
}

for (const link of variantLinks) {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const route = { variant: link.dataset.variant, mode };
    const hash = routeHash(route.variant, route.mode);
    if (window.location.hash !== hash) window.history.pushState(null, "", hash);
    applyRoute(route);
  });
}

window.addEventListener("hashchange", () => applyRoute(readRoute()));
window.addEventListener("popstate", () => applyRoute(readRoute()));

applyTheme(currentTheme(), false);
updateVariantPresentation();
makeBoard();
makeMoveList();
render();
