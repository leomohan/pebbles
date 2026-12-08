export const COLUMNS = "ABCDEFGHI";
export const BOARD_SIZE = 9;
export const CENTER = "D4";

const STANDARD_COLUMNS = COLUMNS.slice(0, 7);
const STANDARD_BOARD_SIZE = 7;

const CLASSIC_STEPS = [
  ["D6", "D4"], ["D3", "D5"], ["D1", "D3"], ["F4", "D4"], ["D4", "D2"],
  ["F3", "D3"], ["E1", "E3"], ["C2", "E2"], ["C4", "C2"], ["C1", "C3"],
  ["C6", "C4"], ["E5", "C5"], ["C4", "C6"], ["A5", "C5"], ["A3", "A5"],
  ["E7", "E5"], ["C7", "E7"], ["D3", "F3"], ["B3", "D3"], ["G3", "E3"],
  ["D3", "F3"], ["G5", "G3"], ["G3", "E3"], ["E2", "E4"], ["E4", "E6"],
  ["E7", "E5"], ["F5", "D5"], ["D5", "B5"], ["A5", "C5"], ["C6", "C4"],
  ["B4", "D4"],
];

const OCTAGON_STEPS = [
  ["C3", "C1"], ["E3", "E1"], ["C5", "C7"], ["E5", "G5"],
  ["G5", "G3"], ["F3", "F5"], ["F6", "F4"], ["C7", "E7"],
  ["E7", "E5"], ["D5", "F5"], ["F5", "F3"], ["G3", "E3"],
  ["E4", "E2"], ["E1", "E3"], ["E3", "C3"], ["C4", "C2"],
  ["C1", "C3"], ["A4", "C4"], ["B2", "B4"], ["C4", "A4"],
  ["B6", "B4"], ["A4", "C4"], ["C4", "C2"], ["C2", "E2"],
  ["F2", "D2"], ["D1", "D3"], ["D3", "D5"], ["D6", "D4"],
];

const SQUARE_STEPS = [
  ["C3", "C1"], ["C5", "C3"], ["E5", "E7"], ["E3", "G3"],
  ["E4", "G4"], ["F6", "F4"], ["C6", "E6"], ["E7", "E5"],
  ["D5", "F5"], ["F5", "F3"], ["G3", "E3"], ["D3", "F3"],
  ["F2", "F4"], ["E2", "C2"], ["B2", "D2"], ["G4", "E4"],
  ["E4", "C4"], ["C4", "A4"], ["B6", "B4"], ["A4", "C4"],
  ["C4", "C2"], ["C1", "C3"], ["B3", "D3"], ["D2", "D4"],
];

const GALAXY_STEPS = [
  ["C3", "A3"], ["C1", "E1"], ["G3", "G5"], ["D3", "F3"],
  ["E2", "C2"], ["C6", "E6"], ["D5", "B5"], ["E7", "C7"],
  ["E5", "E3"], ["A5", "C5"], ["C4", "C6"], ["C7", "C5"],
  ["A4", "C4"], ["C5", "C3"], ["G5", "E5"], ["E6", "E4"],
  ["E4", "E2"], ["E1", "E3"], ["F3", "D3"], ["D3", "B3"],
  ["A3", "C3"], ["C2", "C4"], ["C4", "E4"], ["F4", "D4"],
];

const DIAMOND_STEPS = [
  ["D2", "D4"], ["B3", "D3"], ["C5", "A5"], ["E3", "E1"],
  ["E5", "E7"], ["E1", "C1"], ["A5", "A3"], ["C4", "A4"],
  ["A3", "A5"], ["E4", "C4"], ["G4", "E4"], ["E7", "C7"],
  ["C7", "C5"], ["D5", "B5"], ["A5", "C5"], ["C5", "C3"],
  ["C3", "E3"], ["F3", "D3"], ["C1", "C3"], ["C3", "E3"],
  ["E3", "E5"], ["F5", "D5"], ["D6", "D4"],
];

const SKULL_STEPS = [
  ["C2", "C4"], ["E2", "C2"], ["C1", "C3"], ["E1", "C1"],
  ["C3", "A3"], ["E3", "G3"], ["C4", "E4"], ["B5", "B3"],
  ["A3", "C3"], ["F5", "F3"], ["G3", "E3"], ["E4", "E2"],
  ["D5", "F5"], ["C6", "C4"], ["C4", "C2"], ["C1", "C3"],
  ["C3", "E3"], ["E2", "E4"], ["E7", "E5"], ["E4", "E6"],
  ["C7", "E7"], ["E7", "E5"], ["F5", "D5"], ["D6", "D4"],
];

const ARROW_STEPS = [
  ["C2", "C4"], ["E2", "E4"], ["C7", "C5"], ["C5", "C3"],
  ["C3", "E3"], ["D1", "D3"], ["E3", "C3"], ["B3", "D3"],
  ["D4", "D2"], ["E6", "C6"], ["E7", "C7"], ["C7", "C5"],
  ["C5", "E5"], ["E5", "E3"], ["F3", "D3"], ["D2", "D4"],
];

const PYRAMID_STEPS = [
  ["D3", "D1"], ["C4", "C6"], ["E4", "E6"], ["A5", "C5"],
  ["D5", "D3"], ["G5", "E5"], ["C6", "C4"], ["B4", "D4"],
  ["D4", "D2"], ["D1", "D3"], ["E6", "E4"], ["E4", "E2"],
  ["C3", "E3"], ["E2", "E4"], ["F4", "D4"],
];

const PLUS_STEPS = [
  ["C3", "C5"], ["D3", "F3"], ["F3", "F5"], ["E4", "C4"],
  ["B4", "D4"], ["C5", "E5"], ["F5", "D5"], ["D5", "D3"],
  ["D2", "D4"],
];

const CROSS_STEPS = [
  ["D3", "F3"], ["D5", "D3"], ["C3", "E3"], ["F3", "D3"],
  ["D2", "D4"],
];

const ASYMMETRIC_STEPS = [
  ["D7", "D5"], ["F6", "D6"], ["H6", "F6"], ["C6", "E6"],
  ["C4", "C6"], ["A4", "C4"], ["G4", "G6"], ["C3", "C5"],
  ["E4", "C4"], ["C1", "C3"], ["A6", "A4"], ["C4", "C2"],
  ["B6", "B4"], ["A4", "C4"], ["H4", "H6"], ["E2", "E4"],
  ["C2", "E2"], ["E1", "C1"], ["F4", "D4"], ["D4", "D2"],
  ["D5", "B5"], ["F6", "D6"], ["F5", "D5"], ["C7", "C5"],
  ["C5", "E5"], ["E2", "C2"], ["C1", "C3"], ["E8", "E6"],
  ["C3", "C5"], ["B5", "D5"], ["H6", "F6"], ["C8", "E8"],
  ["E5", "E7"], ["D5", "D7"], ["E8", "E6"], ["F6", "D6"],
  ["D7", "D5"],
];

const FRENCH_STEPS = [
  ["D1", "D3"], ["B2", "D2"], ["C4", "C2"], ["A3", "C3"], ["D3", "D1"],
  ["F2", "D2"], ["E4", "E2"], ["G3", "E3"], ["F5", "F3"], ["F3", "D3"],
  ["D3", "B3"], ["D5", "F5"], ["F6", "F4"], ["E1", "E3"], ["E7", "E5"],
  ["A5", "A3"], ["A3", "C3"], ["B5", "B3"], ["B3", "D3"], ["D3", "F3"],
  ["D7", "D5"], ["D5", "B5"], ["G5", "G3"], ["G3", "E3"], ["C1", "C3"],
  ["C7", "C5"], ["B6", "B4"], ["D1", "D3"], ["D3", "F3"], ["F3", "F5"],
  ["F5", "D5"], ["D5", "B5"], ["B5", "B3"], ["B3", "D3"], ["D3", "D5"],
];

const GERMAN_STEPS = [
  ["E3", "E5"], ["C4", "E4"], ["D6", "D4"], ["D3", "D5"], ["D1", "D3"],
  ["B6", "D6"], ["D6", "D4"], ["D4", "D2"], ["A4", "C4"], ["C4", "C6"],
  ["F6", "D6"], ["D6", "B6"], ["D8", "D6"], ["F7", "D7"], ["F9", "F7"],
  ["H6", "F6"], ["F6", "F8"], ["D9", "F9"], ["F9", "F7"], ["G4", "G6"],
  ["I4", "G4"], ["F4", "H4"], ["I6", "I4"], ["I4", "G4"], ["A6", "C6"],
  ["C6", "E6"], ["F1", "D1"], ["D1", "D3"], ["F2", "D2"], ["D2", "D4"],
  ["D4", "F4"], ["F4", "F6"], ["F6", "F8"], ["F8", "D8"], ["D8", "D6"],
  ["D6", "F6"], ["F6", "H6"], ["H6", "H4"], ["H4", "F4"], ["F3", "F5"],
  ["F5", "D5"], ["A5", "C5"], ["C5", "E5"],
];
// 41-hole Diamond: vacate G5, finish at C5 (26 moves / 39 jumps). From George Bell's
// catalogue of all shortest solutions, gibell.net/pegsolitaire/Catalogs/Diamond41.
const DIAMOND41_STEPS = [
  ["G3", "G5"], ["G6", "G4"], ["E6", "G6"], ["F8", "F6"], ["D7", "F7"],
  ["E9", "E7"], ["D5", "D7"], ["B6", "D6"], ["C4", "C6"], ["C6", "E6"],
  ["E6", "E8"], ["E4", "C4"], ["D2", "D4"], ["F3", "D3"], ["D3", "D5"],
  ["D8", "D6"], ["G7", "E7"], ["E1", "E3"], ["B4", "D4"], ["F5", "F3"],
  ["F2", "F4"], ["D5", "D3"], ["D3", "F3"], ["F3", "F5"], ["F5", "F7"],
  ["F7", "D7"], ["H4", "F4"], ["A5", "C5"], ["I5", "G5"], ["H6", "F6"],
  ["C7", "E7"], ["E8", "E6"], ["E6", "G6"], ["G6", "G4"], ["G4", "E4"],
  ["E4", "E6"], ["E6", "C6"], ["C6", "C4"], ["C3", "C5"],
];
export const CLASSIC_SOLUTION = makeSolution(CLASSIC_STEPS);
export const OCTAGON_SOLUTION = makeSolution(OCTAGON_STEPS);
export const SQUARE_SOLUTION = makeSolution(SQUARE_STEPS);
export const GALAXY_SOLUTION = makeSolution(GALAXY_STEPS);
export const DIAMOND_SOLUTION = makeSolution(DIAMOND_STEPS);
export const SKULL_SOLUTION = makeSolution(SKULL_STEPS);
export const ARROW_SOLUTION = makeSolution(ARROW_STEPS);
export const PYRAMID_SOLUTION = makeSolution(PYRAMID_STEPS);
export const PLUS_SOLUTION = makeSolution(PLUS_STEPS);
export const CROSS_SOLUTION = makeSolution(CROSS_STEPS);
export const ASYMMETRIC_SOLUTION = makeSolution(ASYMMETRIC_STEPS);
export const FRENCH_SOLUTION = makeSolution(FRENCH_STEPS);
export const GERMAN_SOLUTION = makeSolution(GERMAN_STEPS);
export const DIAMOND41_SOLUTION = makeSolution(DIAMOND41_STEPS);
export const SOLUTION = CLASSIC_SOLUTION;

const CLASSIC_HOLES = makeHoles(STANDARD_COLUMNS, STANDARD_BOARD_SIZE, (column, row) => (
  (column >= 2 && column <= 4) || (row >= 3 && row <= 5)
));
const OCTAGON_HOLES = makeHoles(STANDARD_COLUMNS, STANDARD_BOARD_SIZE, (column, row) => {
  if (row === 1 || row === 7) return column >= 2 && column <= 4;
  if (row === 2 || row === 6) return column >= 1 && column <= 5;
  return true;
});
const GALAXY_HOLES = makeHoles(STANDARD_COLUMNS, STANDARD_BOARD_SIZE, (column, row) => (
  (row === 1 || row === 2 || row === 6 || row === 7)
    ? column >= 2 && column <= 4
    : true
));
const PLUS_HOLES = [
  "D2",
  "C3", "D3", "E3", "F3",
  "B4", "C4", "D4", "E4", "F4",
  "C5", "D5", "E5", "F5",
];
const CROSS_HOLES = ["D2", "C3", "D3", "E3", "F3", "D4", "D5"];
const PYRAMID_HOLES = [
  "D1",
  "D2", "E2",
  "C3", "D3", "E3",
  "B4", "C4", "D4", "E4", "F4",
  "A5", "B5", "C5", "D5", "E5", "F5", "G5",
  "C6", "E6",
];
const FRENCH_HOLES = makeHoles(STANDARD_COLUMNS, STANDARD_BOARD_SIZE, (column, row) => {
  if (row === 1 || row === 7) return column >= 2 && column <= 4;
  if (row === 2 || row === 6) return column >= 1 && column <= 5;
  return true;
});
const GERMAN_HOLES = makeHoles(COLUMNS, 9, (column, row) => (
  (row <= 3 || row >= 7) ? column >= 3 && column <= 5 : true
));
const DIAMOND41_HOLES = makeHoles(COLUMNS, 9, (column, row) => (
  Math.abs(column - 4) + Math.abs(row - 5) <= 4
));
const ASYMMETRIC_COLUMNS = "ABCDEFGH";
const ASYMMETRIC_HOLES = makeHoles(ASYMMETRIC_COLUMNS, 8, (column, row) => (
  (row <= 3 || row >= 7) ? column >= 2 && column <= 4 : true
));

export const VARIANTS = {
  classic: {
    key: "classic",
    label: "Classic",
    title: "Peg solitaire",
    eyebrow: "The English board",
    intro: "Start with the center empty. Follow the jumps and bring the last marble home.",
    playableHoles: CLASSIC_HOLES,
    emptyHoles: ["D4"],
    solution: CLASSIC_SOLUTION,
  },
  octagon: {
    key: "octagon",
    label: "Octagon",
    title: "Octagon solitaire",
    eyebrow: "The Octagon board",
    intro: "Start with the eight corner holes empty. Follow the jumps to leave one marble at the center.",
    playableHoles: OCTAGON_HOLES,
    emptyHoles: ["C1", "E1", "A3", "G3", "A5", "G5", "C7", "E7"],
    solution: OCTAGON_SOLUTION,
  },
  square: {
    key: "square",
    label: "Square",
    title: "Square solitaire",
    eyebrow: "The Square board",
    intro: "Start with a solid 5-by-5 block of marbles. Follow the jumps to leave one at the center.",
    playableHoles: OCTAGON_HOLES,
    emptyHoles: ["C1", "D1", "E1", "A3", "G3", "A4", "G4", "A5", "G5", "C7", "D7", "E7"],
    solution: SQUARE_SOLUTION,
  },
  galaxy: {
    key: "galaxy",
    label: "Galaxy",
    title: "Galaxy solitaire",
    eyebrow: "The Galaxy board",
    intro: "Start with eight open holes. Follow the jumps to leave one marble at the center.",
    playableHoles: GALAXY_HOLES,
    emptyHoles: ["E1", "C2", "A3", "F3", "B5", "G5", "E6", "C7"],
    solution: GALAXY_SOLUTION,
  },
  diamond: {
    key: "diamond",
    label: "Diamond 7x7",
    title: "Diamond 7x7",
    eyebrow: "The Diamond 7x7 board",
    intro: "Start with the center empty. Follow 23 jumps to finish with one marble at D4.",
    playableHoles: GALAXY_HOLES,
    emptyHoles: ["C1", "E1", "A3", "G3", "D4", "A5", "G5", "C7", "E7"],
    solution: DIAMOND_SOLUTION,
  },
  diamond41: {
    key: "diamond41",
    label: "Diamond 41",
    title: "Diamond solitaire",
    eyebrow: "The 41-hole Diamond board",
    intro: "With the center empty this board can never end on one marble, so start at G5. Follow 39 jumps to finish at C5.",
    target: "C5",
    targetLabel: "the mirror of the starting hole",
    playableHoles: DIAMOND41_HOLES,
    columns: COLUMNS,
    boardSize: 9,
    center: "E5",
    emptyHoles: ["G5"],
    solution: DIAMOND41_SOLUTION,
  },
  skull: {
    key: "skull",
    label: "Skull",
    title: "Skull solitaire",
    eyebrow: "The Skull board",
    intro: "Start with eight open holes. Follow 24 jumps to finish with one marble at D4.",
    playableHoles: GALAXY_HOLES,
    emptyHoles: ["A3", "A4", "A5", "C4", "E4", "G3", "G4", "G5"],
    solution: SKULL_SOLUTION,
  },
  arrow: {
    key: "arrow",
    label: "Arrow",
    title: "Arrow solitaire",
    eyebrow: "The Arrow board",
    intro: "Follow 16 jumps to finish with one marble at D4.",
    playableHoles: CLASSIC_HOLES,
    emptyHoles: [
      "C1", "E1", "A3", "G3",
      "A4", "B4", "C4", "E4", "F4", "G4",
      "A5", "B5", "C5", "E5", "F5", "G5",
    ],
    solution: ARROW_SOLUTION,
  },
  pyramid: {
    key: "pyramid",
    label: "Pyramid",
    title: "Pyramid solitaire",
    eyebrow: "The Pyramid board",
    intro: "Follow 15 jumps to finish with one marble at D4.",
    playableHoles: PYRAMID_HOLES,
    emptyHoles: ["D1", "E2", "C6", "E6"],
    solution: PYRAMID_SOLUTION,
  },
  plus: {
    key: "plus",
    label: "Plus",
    title: "Plus solitaire",
    eyebrow: "The Plus board",
    intro: "Follow 9 jumps to finish with one marble at D4.",
    playableHoles: PLUS_HOLES,
    emptyHoles: ["F3", "C5", "E5", "F5"],
    solution: PLUS_SOLUTION,
  },
  cross: {
    key: "cross",
    label: "Cross",
    title: "Cross solitaire",
    eyebrow: "The Cross board",
    intro: "Follow 5 jumps to finish with one marble at D4.",
    playableHoles: CROSS_HOLES,
    emptyHoles: ["F3"],
    solution: CROSS_SOLUTION,
  },
  french: {
    key: "french",
    label: "French",
    title: "French solitaire",
    eyebrow: "The French board",
    intro: "Start at D3. Follow 35 jumps to finish at D5, the nearest reachable hole to the center.",
    target: "D5",
    targetLabel: "the nearest reachable hole to the center",
    playableHoles: FRENCH_HOLES,
    emptyHoles: ["D3"],
    solution: FRENCH_SOLUTION,
  },
  german: {
    key: "german",
    label: "German",
    title: "German solitaire",
    eyebrow: "The German board",
    intro: "Start at E5. Follow 43 jumps to finish with one marble at E5.",
    playableHoles: GERMAN_HOLES,
    columns: COLUMNS,
    boardSize: 9,
    center: "E5",
    emptyHoles: ["E5"],
    solution: GERMAN_SOLUTION,
  },
  asymmetric: {
    key: "asymmetric",
    label: "Asymmetric",
    title: "Asymmetric solitaire",
    eyebrow: "The Asymmetric board",
    intro: "Start at D5. Follow 37 jumps to finish with one marble at D5.",
    playableHoles: ASYMMETRIC_HOLES,
    columns: ASYMMETRIC_COLUMNS,
    boardSize: 8,
    center: "D5",
    emptyHoles: ["D5"],
    solution: ASYMMETRIC_SOLUTION,
  },
};

export function getVariant(variant = "classic") {
  const config = typeof variant === "object" && variant?.playableHoles
    ? variant
    : VARIANTS[variant];
  if (!config) throw new Error(`Unknown board variant: ${variant}`);
  return {
    columns: STANDARD_COLUMNS,
    boardSize: STANDARD_BOARD_SIZE,
    center: CENTER,
    target: config.target ?? config.center ?? CENTER,
    targetLabel: config.targetLabel ?? "the center",
    ...config,
  };
}

export function isPlayable(hole, variant = "classic") {
  return getVariant(variant).playableHoles.includes(hole);
}

export function parseCoordinate(hole) {
  const match = /^([A-I])([1-9])$/.exec(hole);
  if (!match) throw new Error(`Invalid board coordinate: ${hole}`);
  return { column: match[1], row: Number(match[2]) };
}

export function coordinateBetween(from, to) {
  const a = parseCoordinate(from);
  const b = parseCoordinate(to);
  if (a.column === b.column && Math.abs(a.row - b.row) === 2) {
    return `${a.column}${(a.row + b.row) / 2}`;
  }
  if (a.row === b.row && Math.abs(COLUMNS.indexOf(a.column) - COLUMNS.indexOf(b.column)) === 2) {
    return `${COLUMNS[(COLUMNS.indexOf(a.column) + COLUMNS.indexOf(b.column)) / 2]}${a.row}`;
  }
  throw new Error(`Jump must be exactly two holes in a straight line: ${from} to ${to}`);
}

export function createInitialBoard(variant = "classic") {
  const config = getVariant(variant);
  return new Set(config.playableHoles.filter((hole) => !config.emptyHoles.includes(hole)));
}

export function applyMove(board, move, variant = "classic") {
  if (![move.from, move.over, move.to].every((hole) => isPlayable(hole, variant))) {
    throw new Error("A jump must use three playable holes.");
  }
  if (!board.has(move.from) || !board.has(move.over) || board.has(move.to)) {
    throw new Error(`Illegal jump: ${move.from} over ${move.over} to ${move.to}`);
  }
  const next = new Set(board);
  next.delete(move.from);
  next.delete(move.over);
  next.add(move.to);
  return next;
}

export function playSolution(variant = "classic") {
  const config = getVariant(variant);
  return config.solution.reduce(
    (board, move) => applyMove(board, move, config),
    createInitialBoard(config),
  );
}

function makeSolution(steps) {
  return steps.map(([from, to]) => ({
    from,
    over: coordinateBetween(from, to),
    to,
  }));
}

function makeHoles(columns, boardSize, isHole) {
  const holes = [];
  for (let row = 1; row <= boardSize; row += 1) {
    for (let column = 0; column < columns.length; column += 1) {
      if (isHole(column, row)) holes.push(`${columns[column]}${row}`);
    }
  }
  return holes;
}

const DIRECTIONS = [[0, -2], [0, 2], [-2, 0], [2, 0]];

export function legalMovesFrom(board, from, variant = "classic") {
  const config = getVariant(variant);
  if (!board.has(from)) return [];
  const { column, row } = parseCoordinate(from);
  const columnIndex = COLUMNS.indexOf(column);
  const moves = [];
  for (const [dc, dr] of DIRECTIONS) {
    const toColumn = COLUMNS[columnIndex + dc];
    const toRow = row + dr;
    if (!toColumn || toRow < 1 || toRow > 9) continue;
    const to = `${toColumn}${toRow}`;
    const over = `${COLUMNS[columnIndex + dc / 2]}${row + dr / 2}`;
    if (
      config.playableHoles.includes(to)
      && config.playableHoles.includes(over)
      && board.has(over)
      && !board.has(to)
    ) {
      moves.push({ from, over, to });
    }
  }
  return moves;
}

export function legalMoves(board, variant = "classic") {
  return [...board].flatMap((hole) => legalMovesFrom(board, hole, variant));
}
