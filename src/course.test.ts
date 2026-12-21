import test from "node:test";
import assert from "node:assert/strict";
import { cards } from "./course.js";
import { CARD_SECONDS, CLOSING_SECONDS, OPENING_SECONDS, TOTAL_SECONDS, buildComposition } from "./build-video.js";

test("the course has balanced, matrix-aligned coverage across all four supplied subjects", () => {
  assert.equal(cards.length, 48);
  for (const subject of ["NGỮ VĂN", "TOÁN", "TIẾNG ANH", "VẬT LÍ"]) {
    assert.equal(cards.filter((card) => card.subject === subject).length, 12);
  }
  for (const card of cards) {
    assert.ok(card.title.length > 0 && card.idea.length > 30 && card.prompt.length > 10 && card.answer.length > 10 && card.takeaway.length > 5);
  }
});

test("runtime exceeds 90 minutes and opening/closing are included", () => {
  assert.equal(TOTAL_SECONDS, OPENING_SECONDS + cards.length * CARD_SECONDS + CLOSING_SECONDS);
  assert.ok(TOTAL_SECONDS > 90 * 60);
});

test("composition uses an exact timeline, local GSAP, original prompts and looped score", () => {
  const html = buildComposition();
  assert.match(html, /data-duration="5688"/);
  assert.match(html, /\.\.\/node_modules\/gsap\/dist\/gsap\.min\.js/);
  assert.match(html, /assets\/study-bed\.wav/);
  assert.match(html, /repeat:115/);
  assert.match(html, /câu luyện tập tự biên soạn/);
});
