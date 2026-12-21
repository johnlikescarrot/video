import test from "node:test";
import assert from "node:assert/strict";
import { courses, totalLessonCards } from "./course.js";
import sharp from "sharp";
import { parseArgs, svgFor } from "./render.js";

test("the default project is longer than 90 minutes", () => {
  const options = parseArgs([]);
  assert.equal(options.minutes, 104);
  assert.ok(options.minutes > 90);
});

test("rejects durations that do not satisfy the requested minimum", () => {
  assert.throws(() => parseArgs(["--minutes", "90"]), /from 91 to 240/);
  assert.throws(() => parseArgs(["--minutes", "91.5"]), /whole number/);
});

test("covers all four assessment matrices with original lesson cards", () => {
  assert.deepEqual(courses.map((course) => course.id), ["literature", "math", "physics", "english"]);
  assert.equal(totalLessonCards, courses.reduce((n, course) => n + course.topics.length * 4, 0));
  assert.ok(totalLessonCards >= 90);
});

test("creates valid full-HD Vietnamese SVG cards with a changing motion beat", async () => {
  const course = courses[0];
  const topic = course.topics[0];
  const card = { course, topic, beat: "idea" as const, text: topic.idea };
  const first = svgFor(card, 0, totalLessonCards, 0, 6240);
  const next = svgFor(card, 0, totalLessonCards, 1, 6240);
  assert.match(first, /NHỊP 01 \/ 60/);
  assert.match(next, /NHỊP 02 \/ 60/);
  const image = sharp(Buffer.from(first));
  const metadata = await image.metadata();
  assert.equal(metadata.width, 1280);
  assert.equal(metadata.height, 720);
  assert.equal(metadata.format, "svg");
});
