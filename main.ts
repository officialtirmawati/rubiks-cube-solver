// Entry for rubiks-cube-solver-01-run-20261129 (make.fun @irma).
// Same Kociemba two-phase solver as the house baseline (cubejs 1.3.2, MIT —
// see LICENSE / NOTICE), but instead of stopping at the first solution of
// at most 22 moves, it keeps searching for shorter ones within a fixed
// NODE BUDGET per cube (20,000,000 nodes). The budget is counted in search
// nodes, never wall-clock time, so both graded runs produce byte-identical
// output. Local practice-set results (10 cubes, Node 24, ~12 s wall):
//   score 658,020 vs house baseline 564,967 (+93,053).
//   solutions: 16, 21, 20, 21, 19, 20, 20, 19, 20, 20 moves (par 14-16).
// Repo size: ~30 KB total, far under the 1 MiB limit.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const NODES_PER_CUBE = 20000000;
const MAX_LENGTH = 22;

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
initTables();
for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  const { moves } = solve(cube, { maxLength: MAX_LENGTH, nodes: NODES_PER_CUBE, first: false });
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (moves ?? []).map(moveName).join(' ') + '\n');
}
