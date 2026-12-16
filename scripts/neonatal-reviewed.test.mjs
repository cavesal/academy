import { test } from "node:test";
import assert from "node:assert/strict";
import { preserveReviewedNeonatal } from "./neonatal-reviewed.mjs";
const group = (id, cards) => ({ id, fichas: cards.map(id => ({ id })) });
const previous = { grupos: [group("neurodesarrollo", ["neurodesarrollo-plantilla-cdc"]), group("calculadora-pediatrica", ["reviewed"]), group("atencion", ["old"])] };
const incoming = { grupos: [group("neurodesarrollo", ["old"]), group("calculadora-pediatrica", ["old"]), group("atencion", ["new"])] };
test("an older source cannot restore licensed screening claims", () => {
  const result = preserveReviewedNeonatal(incoming, previous);
  assert.equal(result.retained, true);
  assert.deepEqual(result.data.grupos.slice(0, 2), previous.grupos.slice(0, 2));
  assert.deepEqual(result.data.grupos[2], incoming.grupos[2]);
});
test("a reviewed published source is imported normally", () => {
  assert.deepEqual(preserveReviewedNeonatal(previous, previous), { data: previous, retained: false });
});
test("a first import remains possible", () => {
  assert.deepEqual(preserveReviewedNeonatal(incoming, null), { data: incoming, retained: false });
});
test("a source without the CDC template card cannot replace the reviewed groups", () => {
  const partial = { grupos: [group("neurodesarrollo", ["neurodesarrollo-herramientas-externas"]), group("calculadora-pediatrica", ["old"]), group("atencion", ["new"])] };
  const result = preserveReviewedNeonatal(partial, previous);
  assert.equal(result.retained, true);
  assert.deepEqual(result.data.grupos[0], previous.grupos[0]);
});
