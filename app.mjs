import { COLUMNS, BOARD_SIZE, CENTER, SOLUTION, createInitialBoard, applyMove } from "./solution.mjs";

const boardElement = document.querySelector("#board");
const boardFrame = document.querySelector("#board-frame");
const pegCount = document.querySelector("#peg-count");
const moveCount = document.querySelector("#move-count");
const moveCountLabel = document.querySelector("#move-count-label");
const marbleLabel = document.querySelector(".count-label");
const moveList = document.querySelector("#move-list");
const status = document.querySelector("#status");
const playButton = document.querySelector("#play");
const playLabel = document.querySelector("#play-label");
const resetButton = document.querySelector("#reset");
const backButton = document.querySelector("#back");
const forwardButton = document.querySelector("#forward");
const speedSelect = document.querySelector("#speed");

let board = createInitialBoard();
let step = 0;
let playing = false;
let transitioning = false;
let playbackToken = 0;
const holes = new Map();

function coordinateLabel(move) {
  return `${move.from} jumps ${move.over} to ${move.to}`;
}

function makeBoard() {
  boardElement.innerHTML = "";
  const corner = document.createElement("span");
  corner.className = "corner-label";
  corner.setAttribute("aria-hidden", "true");
  boardElement.append(corner);

  for (const column of COLUMNS) {
    const label = document.createElement("span");
    label.className = "column-label";
    label.textContent = column;
    label.setAttribute("aria-hidden", "true");
    boardElement.append(label);
  }

  for (let row = 1; row <= BOARD_SIZE; row += 1) {
    const rowLabel = document.createElement("span");
    rowLabel.className = "row-label";
    rowLabel.textContent = row;
    rowLabel.setAttribute("aria-hidden", "true");
    boardElement.append(rowLabel);

    for (const column of COLUMNS) {
      const coordinate = `${column}${row}`;
      const cell = document.createElement("div");
      if (isPlayable(coordinate)) {
        cell.className = "hole";
        cell.dataset.hole = coordinate;
        cell.setAttribute("role", "img");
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

function isPlayable(coordinate) {
  const column = COLUMNS.indexOf(coordinate[0]);
  const row = Number(coordinate.slice(1));
  return (column >= 2 && column <= 4) || (row >= 3 && row <= 5);
}

function makeMoveList() {
  moveList.innerHTML = "";
  SOLUTION.forEach((move, index) => {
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
  moveCountLabel.setAttribute("aria-label", `${step} of ${SOLUTION.length} jumps`);
  marbleLabel.textContent = board.size === 1 ? "marble left" : "marbles left";
  const activeMove = SOLUTION[Math.min(step, SOLUTION.length - 1)];

  for (const [coordinate, cell] of holes) {
    cell.classList.toggle("occupied", board.has(coordinate));
    cell.classList.toggle("from-hole", activeMove.from === coordinate);
    cell.classList.toggle("over-hole", activeMove.over === coordinate);
    cell.classList.toggle("to-hole", activeMove.to === coordinate);
    cell.setAttribute("aria-label", `${coordinate}, ${board.has(coordinate) ? "marble" : "empty"}`);
  }

  for (const button of moveList.querySelectorAll(".move-step")) {
    const moveNumber = Number(button.dataset.step);
    button.disabled = transitioning;
    button.classList.toggle("is-current", moveNumber === Math.min(step + 1, SOLUTION.length));
    button.classList.toggle("is-complete", moveNumber <= step);
    if (moveNumber === Math.min(step + 1, SOLUTION.length)) {
      button.setAttribute("aria-current", "step");
    } else {
      button.removeAttribute("aria-current");
    }
  }

  playLabel.textContent = playing ? "Pause" : step === SOLUTION.length ? "Play again" : "Play solution";
  playButton.setAttribute("aria-label", playing ? "Pause solution" : "Play solution");
  playButton.querySelector(".play-icon").textContent = playing ? "Ⅱ" : "▶";
  playButton.disabled = transitioning;
  backButton.disabled = transitioning || step === 0;
  forwardButton.disabled = transitioning || step === SOLUTION.length;
  resetButton.disabled = transitioning || (step === 0 && !playing);
  status.textContent = board.size === 1 && board.has(CENTER)
    ? "Solved: one marble remains at the center, D4."
    : playing
      ? `Playing jump ${Math.min(step + 1, SOLUTION.length)} of ${SOLUTION.length}.`
      : step === 0
        ? "Ready when you are. The center hole is empty."
        : `${step} of ${SOLUTION.length} jumps complete. Next: ${coordinateLabel(activeMove)}.`;
}

function animateJump(move, backwards) {
  const source = backwards ? move.to : move.from;
  const destination = backwards ? move.from : move.to;
  const sourceMarble = holes.get(source)?.querySelector(".marble");
  const targetCell = holes.get(destination);
  if (!sourceMarble || !targetCell) {
    throw new Error(`Cannot animate the jump from ${source} to ${destination}.`);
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
  const duration = matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : Number(speedSelect.value) * 0.62;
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
  const move = direction > 0 ? SOLUTION[step] : SOLUTION[step - 1];
  if (!move) return;
  transitioning = true;
  render();
  try {
    await animateJump(move, direction < 0);
    board = direction > 0 ? applyMove(board, move) : reverseMove(board, move);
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
  while (playing && token === playbackToken && step < SOLUTION.length) {
    await changeStep(1);
    if (playing && token === playbackToken && step < SOLUTION.length) {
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
    if (step === SOLUTION.length) {
      board = createInitialBoard();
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

makeBoard();
makeMoveList();
render();
