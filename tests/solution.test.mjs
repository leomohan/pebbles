import assert from "node:assert/strict";
import test from "node:test";
import { CENTER, COLUMNS, SOLUTION, applyMove, createInitialBoard, isPlayable, playSolution } from "../solution.mjs";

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

test("all 31 listed jumps are legal and finish with one marble at D4", () => {
  const finalBoard = playSolution();
  assert.equal(SOLUTION.length, 31);
  assert.equal(finalBoard.size, 1);
  assert.deepEqual([...finalBoard], [CENTER]);
});

test("rejects a jump from an empty source or onto an occupied hole", () => {
  const board = createInitialBoard();
  assert.throws(() => applyMove(board, { from: "D4", over: "D5", to: "D6" }), /Illegal jump/);
  assert.throws(() => applyMove(board, { from: "D3", over: "D2", to: "D1" }), /Illegal jump/);
});
