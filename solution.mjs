export const COLUMNS = "ABCDEFG";
export const BOARD_SIZE = 7;
export const CENTER = "D4";

export const SOLUTION = [
  ["D6", "D4"], ["D3", "D5"], ["D1", "D3"], ["F4", "D4"], ["D4", "D2"],
  ["F3", "D3"], ["E1", "E3"], ["C2", "E2"], ["C4", "C2"], ["C1", "C3"],
  ["C6", "C4"], ["E5", "C5"], ["C4", "C6"], ["A5", "C5"], ["A3", "A5"],
  ["E7", "E5"], ["C7", "E7"], ["D3", "F3"], ["B3", "D3"], ["G3", "E3"],
  ["D3", "F3"], ["G5", "G3"], ["G3", "E3"], ["E2", "E4"], ["E4", "E6"],
  ["E7", "E5"], ["F5", "D5"], ["D5", "B5"], ["A5", "C5"], ["C6", "C4"],
  ["B4", "D4"],
].map(([from, to]) => ({
  from,
  over: coordinateBetween(from, to),
  to,
}));

export function isPlayable(hole) {
  const { column, row } = parseCoordinate(hole);
  const x = COLUMNS.indexOf(column);
  return (x >= 2 && x <= 4) || (row >= 3 && row <= 5);
}

export function parseCoordinate(hole) {
  const match = /^([A-G])([1-7])$/.exec(hole);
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

export function createInitialBoard() {
  const board = new Set();
  for (let row = 1; row <= BOARD_SIZE; row += 1) {
    for (const column of COLUMNS) {
      const hole = `${column}${row}`;
      if (isPlayable(hole) && hole !== CENTER) board.add(hole);
    }
  }
  return board;
}

export function applyMove(board, move) {
  if (![move.from, move.over, move.to].every(isPlayable)) {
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

export function playSolution() {
  return SOLUTION.reduce((board, move) => applyMove(board, move), createInitialBoard());
}
