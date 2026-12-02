import test from "node:test";
import assert from "node:assert/strict";
import { QUESTION_BY_ID, QUESTION_IDS } from "../src/content/questions.generated";
import { SOUL_IDS } from "../src/content/souls";
import { BEATS, CHAPTER_FLOW, FLOW, SCENE_BY_ID } from "../src/content/story";
import type { ChapterId } from "../src/lib/types";

test("flow is lowfi scenes plus 13 questions", () => {
  const scenes = FLOW.filter((item) => item.type === "scene").length;
  const beats = FLOW.filter((item) => item.type === "beat").length;
  const questions = FLOW.filter((item) => item.type === "question").length;
  assert.equal(questions, 13);
  assert.equal(beats, 0);
  assert.equal(scenes, Object.keys(SCENE_BY_ID).length);
  assert.equal(FLOW.length, scenes + questions);
  assert.equal(FLOW.length, 65);
});

test("every flow reference exists and is used once", () => {
  const used = new Set<string>();
  for (const entry of CHAPTER_FLOW.flatMap((chapter) => chapter.items)) {
    if (entry.startsWith("Q")) {
      assert.ok(QUESTION_BY_ID[entry], `unknown question ${entry}`);
    } else {
      assert.ok(SCENE_BY_ID[entry] || BEATS[entry], `unknown scene ${entry}`);
    }
    assert.equal(used.has(entry), false, `duplicate ${entry}`);
    used.add(entry);
  }
  for (const id of Object.keys(SCENE_BY_ID)) assert.ok(used.has(id), `scene ${id} unused`);
});

test("all beats have bilingual copy and a valid chapter", () => {
  const valid: ChapterId[] = ["prologue", "echo", "hearth", "hush", "final", "epilogue"];
  for (const beat of Object.values(BEATS)) {
    assert.ok(valid.includes(beat.chapter), `${beat.id}: invalid chapter`);
    assert.ok(beat.title.th.trim() && beat.title.en.trim(), `${beat.id}: missing title`);
    assert.ok(beat.body.th.trim() && beat.body.en.trim(), `${beat.id}: missing body`);
    if (beat.whisper) {
      assert.ok(beat.whisper.th.trim() && beat.whisper.en.trim(), `${beat.id}: missing whisper`);
    }
  }
});

test("chapter beat counts match the 13Q scene map", () => {
  const expected: Record<ChapterId, number> = {
    prologue: 13,
    echo: 11,
    hearth: 10,
    hush: 10,
    final: 8,
    epilogue: 4,
  };
  for (const [chapter, count] of Object.entries(expected)) {
    const beats = Object.values(BEATS).filter((beat) => beat.chapter === chapter);
    assert.equal(beats.length, count, `${chapter}: expected ${count} beats`);
  }
});

test("questions appear in chapter order", () => {
  const seen = QUESTION_IDS.filter((id) => FLOW.some((item) => item.type === "question" && item.questionId === id));
  assert.deepEqual(seen, QUESTION_IDS);
});

test("every soul appears in all four question chapters and has 8-9 options", () => {
  const counts = new Map(SOUL_IDS.map((soul) => [soul, 0]));
  const chapters = new Map<string, Set<string>>();
  for (const id of QUESTION_IDS) {
    const question = QUESTION_BY_ID[id];
    if (!chapters.has(question.chapter)) chapters.set(question.chapter, new Set());
    for (const option of question.options) {
      counts.set(option.soul, (counts.get(option.soul) ?? 0) + 1);
      chapters.get(question.chapter)!.add(option.soul);
    }
  }
  for (const [soul, count] of counts) {
    assert.ok(count >= 8 && count <= 9, `${soul}: ${count} options`);
  }
  for (const chapter of ["echo", "hearth", "hush", "final"]) {
    assert.equal(chapters.get(chapter)?.size, 8, `${chapter}: missing souls`);
  }
});
