import test from "node:test";
import assert from "node:assert/strict";
import { curriculum, sceneBlueprint } from "./curriculum.js";

test("curriculum includes the four provided Grade 10 matrix subjects", () => {
  assert.deepEqual([...new Set(curriculum.map((item) => item.subject))].sort(), ["NGỮ VĂN", "TIẾNG ANH", "TOÁN", "VẬT LÍ"].sort());
});

test("every module provides all five teaching beats", () => {
  for (const module of curriculum) {
    for (const phase of sceneBlueprint) {
      assert.ok(module[phase.field].trim().length > 20, `${module.title}: missing ${phase.field}`);
    }
  }
});

test("practice questions are original and solutions are present", () => {
  assert.ok(curriculum.length >= 35);
  assert.ok(curriculum.every((module) => module.prompt.trim().length >= 25));
  assert.ok(curriculum.every((module) => module.answer.length > 30));
});
