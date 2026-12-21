import {cards, FPS, TARGET_SECONDS} from '../src/content';

const minimumSeconds = 90 * 60;
const subjects = ['VĂN HỌC', 'TOÁN', 'VẬT LÝ', 'TIẾNG ANH'];
const problems: string[] = [];

if (TARGET_SECONDS <= minimumSeconds) problems.push(`Runtime is ${(TARGET_SECONDS / 60).toFixed(1)} minutes; it must be longer than 90 minutes.`);
if (FPS < 1) problems.push('FPS must be positive.');
for (const subject of subjects) {
  const subset = cards.filter((card) => card.subject === subject);
  if (subset.length < 10) problems.push(`${subject}: expected at least 10 review cards, found ${subset.length}.`);
}
for (const [index, card] of cards.entries()) {
  for (const field of ['chapter', 'title', 'prompt', 'explanation', 'takeaway'] as const) {
    if (!card[field].trim()) problems.push(`Card ${index + 1} is missing ${field}.`);
  }
  if (!Number.isInteger(card.seconds) || card.seconds < 16) problems.push(`Card ${index + 1} has an invalid duration.`);
}
if (problems.length) {
  console.error(problems.map((problem) => `- ${problem}`).join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Validated ${cards.length} original review cards across ${subjects.length} subjects.`);
  console.log(`Target duration: ${(TARGET_SECONDS / 60).toFixed(1)} minutes at ${FPS} fps.`);
  console.log('Content note: these are matrix-aligned practice prompts, not official exam papers.');
}
