import {
  createInitialBoard,
  applyMove,
  getVariant,
} from "./solution.mjs";

const boardElement = document.querySelector("#board");
const boardFrame = document.querySelector("#board-frame");
const pegCount = document.querySelector("#peg-count");
const moveCount = document.querySelector("#move-count");
const moveTotal = document.querySelector("#move-total");
const moveCountLabel = document.querySelector("#move-count-label");
const marbleLabel = document.querySelector(".count-label");
const moveList = document.querySelector("#move-list");
const status = document.querySelector("#status");
const boardEyebrow = document.querySelector("#board-eyebrow");
const titlePrefix = document.querySelector("#title-prefix");
const introCopy = document.querySelector("#intro-copy");
const gameSection = document.querySelector("#game");
const solutionSummary = document.querySelector("#solution-summary");
const playButton = document.querySelector("#play");
const playLabel = document.querySelector("#play-label");
const resetButton = document.querySelector("#reset");
const backButton = document.querySelector("#back");
const forwardButton = document.querySelector("#forward");
const speedSelect = document.querySelector("#speed");
const variantLinks = [...document.querySelectorAll("[data-variant]")];

let variant = getVariant(readVariantFromHash());
let board = createInitialBoard(variant);
let step = 0;
let playing = false;
let transitioning = false;
let playbackToken = 0;
const holes = new Map();

function readVariantFromHash() {
  const key = window.location.hash.slice(1);
  return [
    "octagon", "square", "galaxy", "diamond", "skull", "arrow", "pyramid", "plus", "cross",
    "french", "german", "asymmetric",
  ].includes(key) ? key : "classic";
}

function coordinateLabel(move) {
  return `${move.from} jumps ${move.over} to ${move.to}`;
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
        cell.setAttribute("role", "img");
        cell.setAttribute(
          "aria-label",
          `${coordinate}, ${isStartingEmpty ? "starting empty hole" : "marble"}`,
        );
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

function render() {
  pegCount.textContent = String(board.size);
  moveCount.textContent = String(step);
  moveTotal.textContent = String(variant.solution.length);
  moveCountLabel.setAttribute("aria-label", `${step} of ${variant.solution.length} jumps`);
  marbleLabel.textContent = board.size === 1 ? "marble left" : "marbles left";
  const activeMove = variant.solution[Math.min(step, variant.solution.length - 1)];

  for (const [coordinate, cell] of holes) {
    cell.classList.toggle("occupied", board.has(coordinate));
    cell.classList.toggle("from-hole", activeMove.from === coordinate);
    cell.classList.toggle("over-hole", activeMove.over === coordinate);
    cell.classList.toggle("to-hole", activeMove.to === coordinate);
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
    ? `Solved: one marble remains at ${variant.target}, ${variant.targetLabel}.`
    : playing
      ? `Playing jump ${Math.min(step + 1, variant.solution.length)} of ${variant.solution.length}.`
      : step === 0
        ? `Ready when you are. The goal is one marble at ${variant.target}, ${variant.targetLabel}.`
        : `${step} of ${variant.solution.length} jumps complete. Next: ${coordinateLabel(activeMove)}.`;
}

function animateJump(move, backwards) {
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
  const duration = Number(speedSelect.value) * 0.62;
  const animation = flying.animate(
    [{ transform: "translate(0, 0) scale(1)" }, { transform: `translate(${dx}px, ${dy}px) scale(1.05)` }],
    { duration, easing: "cubic-bezier(.22,.75,.3,1)", fill: "forwards" },
  );
  return animation.finished.finally(() => {
    flying.remove();
    sourceMarble.classList.remove("in-flight");
  });
}

async function changeStep(direction) {
  if (transitioning) return;
  const move = direction > 0 ? variant.solution[step] : variant.solution[step - 1];
  if (!move) return;
  transitioning = true;
  render();
  try {
    await animateJump(move, direction < 0);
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
  while (step !== target) {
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

function updateVariantPresentation() {
  boardEyebrow.textContent = variant.eyebrow;
  titlePrefix.textContent = `${variant.title},`;
  introCopy.textContent = variant.intro;
  gameSection.setAttribute("aria-label", `Animated ${variant.label} peg solitaire solution`);
  boardElement.setAttribute(
    "aria-label",
    `${variant.label} board, rows 1 through ${variant.boardSize} and columns ${variant.columns[0]} through ${variant.columns.at(-1)}`,
  );
  const startingMarbles = createInitialBoard(variant).size;
  const jumpCount = variant.solution.length;
  solutionSummary.textContent = `A ${jumpCount}-jump finish. Each legal jump removes one marble, so ${jumpCount} jumps is the fewest possible from this ${startingMarbles}-marble start. The final marble lands at ${variant.target}, ${variant.targetLabel}.`;
  document.title = `${variant.label} — Pebbles`;
  for (const link of variantLinks) {
    if (link.dataset.variant === variant.key) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

function selectVariant(key) {
  if (transitioning) {
    window.setTimeout(() => selectVariant(key), 80);
    return;
  }
  const nextVariant = getVariant(key);
  if (nextVariant.key === variant.key) return;
  playing = false;
  playbackToken += 1;
  variant = nextVariant;
  board = createInitialBoard(variant);
  step = 0;
  updateVariantPresentation();
  makeBoard();
  makeMoveList();
  render();
}

for (const link of variantLinks) {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const key = link.dataset.variant;
    if (window.location.hash !== `#${key}`) {
      window.history.pushState(null, "", `#${key}`);
    }
    selectVariant(key);
  });
}

window.addEventListener("hashchange", () => selectVariant(readVariantFromHash()));

updateVariantPresentation();
makeBoard();
makeMoveList();
render();
