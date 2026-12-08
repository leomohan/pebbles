import assert from "node:assert/strict";
import test from "node:test";
import {
  ARROW_SOLUTION,
  CENTER,
  COLUMNS,
  CROSS_SOLUTION,
  DIAMOND_SOLUTION,
  FRENCH_SOLUTION,
  GERMAN_SOLUTION,
  GALAXY_SOLUTION,
  OCTAGON_SOLUTION,
  PLUS_SOLUTION,
  PYRAMID_SOLUTION,
  SKULL_SOLUTION,
  SQUARE_SOLUTION,
  ASYMMETRIC_SOLUTION,
  SOLUTION,
  VARIANTS,
  applyMove,
  createInitialBoard,
  isPlayable,
  playSolution,
} from "../solution.mjs";

test("the English cross has 33 holes and starts with 32 marbles", () => {
  const board = createInitialBoard();
  let playableHoles = 0;
  for (let row = 1; row <= 7; row += 1) {
    for (const column of COLUMNS) {
      if (isPlayable(`${column}${row}`)) playableHoles += 1;
    }
  }
  assert.equal(playableHoles, 33);
  assert.equal(board.size, 32);
  assert.equal(board.has(CENTER), false);
});

test("every starting vacancy is part of its variant's board", () => {
  for (const [key, variant] of Object.entries(VARIANTS)) {
    assert.ok(
      variant.emptyHoles.every((hole) => variant.playableHoles.includes(hole)),
      `${key} has a starting vacancy outside its board`,
    );
  }
});

test("all 31 listed jumps are legal and finish with one marble at D4", () => {
  const finalBoard = playSolution();
  assert.equal(SOLUTION.length, 31);
  assert.equal(finalBoard.size, 1);
  assert.deepEqual([...finalBoard], [CENTER]);
});

test("the Octagon setup has 37 holes and solves its 29-marble start in 28 jumps", () => {
  const initialBoard = createInitialBoard("octagon");
  const finalBoard = playSolution("octagon");
  assert.equal(VARIANTS.octagon.playableHoles.length, 37);
  assert.equal(initialBoard.size, 29);
  assert.deepEqual(
    VARIANTS.octagon.playableHoles.filter((hole) => !initialBoard.has(hole)).sort(),
    ["A3", "A5", "C1", "C7", "E1", "E7", "G3", "G5"],
  );
  assert.equal(OCTAGON_SOLUTION.length, 28);
  assert.equal(finalBoard.size, 1);
  assert.deepEqual([...finalBoard], [CENTER]);
});

test("the Square setup has 25 marbles and solves in 24 jumps at the center", () => {
  const initialBoard = createInitialBoard("square");
  const finalBoard = playSolution("square");
  assert.equal(VARIANTS.square.playableHoles.length, 37);
  assert.equal(initialBoard.size, 25);
  assert.deepEqual(
    VARIANTS.square.playableHoles.filter((hole) => !initialBoard.has(hole)).sort(),
    ["A3", "A4", "A5", "C1", "C7", "D1", "D7", "E1", "E7", "G3", "G4", "G5"],
  );
  assert.equal(SQUARE_SOLUTION.length, 24);
  assert.equal(finalBoard.size, 1);
  assert.deepEqual([...finalBoard], [CENTER]);
});

test("the Galaxy setup has 33 holes and solves its 25-marble start in 24 jumps", () => {
  const initialBoard = createInitialBoard("galaxy");
  const finalBoard = playSolution("galaxy");
  assert.equal(VARIANTS.galaxy.playableHoles.length, 33);
  assert.equal(initialBoard.size, 25);
  assert.deepEqual(
    VARIANTS.galaxy.playableHoles.filter((hole) => !initialBoard.has(hole)).sort(),
    ["A3", "B5", "C2", "C7", "E1", "E6", "F3", "G5"],
  );
  assert.equal(GALAXY_SOLUTION.length, 24);
  assert.equal(finalBoard.size, 1);
  assert.deepEqual([...finalBoard], [CENTER]);
});

test("the Diamond 7x7 setup solves its 24-marble start in 23 jumps", () => {
  const initialBoard = createInitialBoard("diamond");
  const finalBoard = playSolution("diamond");
  assert.equal(VARIANTS.diamond.playableHoles.length, 33);
  assert.equal(initialBoard.size, 24);
  assert.deepEqual(
    VARIANTS.diamond.playableHoles.filter((hole) => !initialBoard.has(hole)).sort(),
    ["A3", "A5", "C1", "C7", "D4", "E1", "E7", "G3", "G5"],
  );
  assert.equal(DIAMOND_SOLUTION.length, 23);
  assert.equal(finalBoard.size, 1);
  assert.deepEqual([...finalBoard], [CENTER]);
});

test("the Skull setup solves its 25-marble start in 24 jumps", () => {
  const initialBoard = createInitialBoard("skull");
  const finalBoard = playSolution("skull");
  assert.equal(VARIANTS.skull.playableHoles.length, 33);
  assert.equal(initialBoard.size, 25);
  assert.deepEqual(
    VARIANTS.skull.playableHoles.filter((hole) => !initialBoard.has(hole)).sort(),
    ["A3", "A4", "A5", "C4", "E4", "G3", "G4", "G5"],
  );
  assert.equal(SKULL_SOLUTION.length, 24);
  assert.equal(finalBoard.size, 1);
  assert.deepEqual([...finalBoard], [CENTER]);
});

test("the Arrow setup solves its 17-marble start in 16 jumps", () => {
  const initialBoard = createInitialBoard("arrow");
  const finalBoard = playSolution("arrow");
  assert.equal(VARIANTS.arrow.playableHoles.length, 33);
  assert.equal(initialBoard.size, 17);
  assert.deepEqual(
    VARIANTS.arrow.playableHoles.filter((hole) => !initialBoard.has(hole)).sort(),
    ["A3", "A4", "A5", "B4", "B5", "C1", "C4", "C5", "E1", "E4", "E5", "F4", "F5", "G3", "G4", "G5"],
  );
  assert.equal(ARROW_SOLUTION.length, 16);
  assert.equal(finalBoard.size, 1);
  assert.deepEqual([...finalBoard], [CENTER]);
});

test("the Pyramid setup solves its 16-marble start in 15 jumps", () => {
  const initialBoard = createInitialBoard("pyramid");
  const finalBoard = playSolution("pyramid");
  assert.deepEqual(VARIANTS.pyramid.playableHoles, [
    "D1",
    "D2", "E2",
    "C3", "D3", "E3",
    "B4", "C4", "D4", "E4", "F4",
    "A5", "B5", "C5", "D5", "E5", "F5", "G5",
    "C6", "E6",
  ]);
  assert.equal(initialBoard.size, 16);
  assert.deepEqual(
    VARIANTS.pyramid.playableHoles.filter((hole) => !initialBoard.has(hole)).sort(),
    ["C6", "D1", "E2", "E6"],
  );
  assert.equal(PYRAMID_SOLUTION.length, 15);
  assert.equal(finalBoard.size, 1);
  assert.deepEqual([...finalBoard], [CENTER]);
});

test("the Plus setup solves its 10-marble start in 9 jumps", () => {
  const initialBoard = createInitialBoard("plus");
  const finalBoard = playSolution("plus");
  assert.deepEqual(VARIANTS.plus.playableHoles, [
    "D2",
    "C3", "D3", "E3", "F3",
    "B4", "C4", "D4", "E4", "F4",
    "C5", "D5", "E5", "F5",
  ]);
  assert.equal(initialBoard.size, 10);
  assert.deepEqual(
    VARIANTS.plus.playableHoles.filter((hole) => !initialBoard.has(hole)).sort(),
    ["C5", "E5", "F3", "F5"],
  );
  assert.equal(PLUS_SOLUTION.length, 9);
  assert.equal(finalBoard.size, 1);
  assert.deepEqual([...finalBoard], [CENTER]);
});

test("the Cross setup solves its 6-marble start in 5 jumps", () => {
  const initialBoard = createInitialBoard("cross");
  const finalBoard = playSolution("cross");
  assert.deepEqual(VARIANTS.cross.playableHoles, ["D2", "C3", "D3", "E3", "F3", "D4", "D5"]);
  assert.equal(initialBoard.size, 6);
  assert.deepEqual(
    VARIANTS.cross.playableHoles.filter((hole) => !initialBoard.has(hole)).sort(),
    ["F3"],
  );
  assert.equal(CROSS_SOLUTION.length, 5);
  assert.equal(finalBoard.size, 1);
  assert.deepEqual([...finalBoard], [CENTER]);
});

test("the French setup solves its 36-marble start in 35 jumps at D5", () => {
  const initialBoard = createInitialBoard("french");
  const finalBoard = playSolution("french");
  assert.equal(VARIANTS.french.playableHoles.length, 37);
  assert.equal(VARIANTS.french.target, "D5");
  assert.equal(initialBoard.size, 36);
  assert.deepEqual(
    VARIANTS.french.playableHoles.filter((hole) => !initialBoard.has(hole)),
    ["D3"],
  );
  assert.equal(FRENCH_SOLUTION.length, 35);
  assert.equal(finalBoard.size, 1);
  assert.deepEqual([...finalBoard], ["D5"]);
});

test("the German setup solves its 44-marble start in 43 jumps at E5", () => {
  const initialBoard = createInitialBoard("german");
  const finalBoard = playSolution("german");
  assert.equal(VARIANTS.german.playableHoles.length, 45);
  assert.equal(initialBoard.size, 44);
  assert.deepEqual(
    VARIANTS.german.playableHoles.filter((hole) => !initialBoard.has(hole)),
    ["E5"],
  );
  assert.equal(GERMAN_SOLUTION.length, 43);
  assert.equal(finalBoard.size, 1);
  assert.deepEqual([...finalBoard], ["E5"]);
});

test("the Asymmetric setup solves its 38-marble start in 37 jumps at D5", () => {
  const initialBoard = createInitialBoard("asymmetric");
  const finalBoard = playSolution("asymmetric");
  assert.equal(VARIANTS.asymmetric.playableHoles.length, 39);
  assert.equal(initialBoard.size, 38);
  assert.deepEqual(
    VARIANTS.asymmetric.playableHoles.filter((hole) => !initialBoard.has(hole)),
    ["D5"],
  );
  assert.equal(ASYMMETRIC_SOLUTION.length, 37);
  assert.equal(finalBoard.size, 1);
  assert.deepEqual([...finalBoard], ["D5"]);
});


test("rejects a jump from an empty source or onto an occupied hole", () => {
  const board = createInitialBoard();
  assert.throws(() => applyMove(board, { from: "D4", over: "D5", to: "D6" }), /Illegal jump/);
  assert.throws(() => applyMove(board, { from: "D3", over: "D2", to: "D1" }), /Illegal jump/);
});

test("legal move finder matches the four opening jumps of the Classic board", async () => {
  const { legalMoves } = await import("../solution.mjs");
  const moves = legalMoves(createInitialBoard("classic"), "classic")
    .map((move) => `${move.from}-${move.to}`)
    .sort();
  assert.deepEqual(moves, ["B4-D4", "D2-D4", "D6-D4", "F4-D4"]);
});

test("every published solution step is among the legal moves at that point", async () => {
  const { legalMoves, getVariant } = await import("../solution.mjs");
  for (const key of Object.keys(VARIANTS)) {
    const variant = getVariant(key);
    let board = createInitialBoard(variant);
    for (const move of variant.solution) {
      const options = legalMoves(board, variant).map((m) => `${m.from}-${m.over}-${m.to}`);
      assert.ok(options.includes(`${move.from}-${move.over}-${move.to}`), `${key}: ${move.from}-${move.to}`);
      board = applyMove(board, move, variant);
    }
    assert.equal(legalMoves(board, variant).length, 0, `${key} ends with no moves left`);
  }
});

test("the 41-hole Diamond solves its 40-marble start in 39 jumps at C5", async () => {
  const { getVariant } = await import("../solution.mjs");
  const variant = getVariant("diamond41");
  assert.equal(variant.playableHoles.length, 41);
  assert.equal(createInitialBoard(variant).size, 40);
  assert.equal(variant.solution.length, 39);
  const finalBoard = playSolution(variant);
  assert.deepEqual([...finalBoard], ["C5"]);
});
