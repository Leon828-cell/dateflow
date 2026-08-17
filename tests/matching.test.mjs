import assert from "node:assert/strict";
import test from "node:test";
import { calculateMatchScores } from "../lib/matching.mjs";

test("perfect matches rank above other choices", () => {
  const result = calculateMatchScores(["a", "b"], [
    { optionId: "a", value: "like" }, { optionId: "a", value: "like" },
    { optionId: "b", value: "like" }, { optionId: "b", value: "neutral" },
  ]);
  assert.deepEqual(result.map((item) => item.optionId), ["a", "b"]);
  assert.equal(result[0].score, 4);
  assert.equal(result[0].perfect, true);
});

test("like neutral and dislike receive 2 1 and 0 points", () => {
  const [result] = calculateMatchScores(["a"], [
    { optionId: "a", value: "like" }, { optionId: "a", value: "neutral" }, { optionId: "a", value: "dislike" },
  ], 3);
  assert.equal(result.score, 3);
  assert.equal(result.perfect, false);
});
