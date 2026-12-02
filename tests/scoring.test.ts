import test from "node:test";
import assert from "node:assert/strict";
import { QUESTION_BY_ID, QUESTION_IDS, TOTAL_POINTS } from "../src/content/questions.generated";
import { SOUL_IDS } from "../src/content/souls";
import { isComplete, scoreAnswers } from "../src/lib/scoring";
import type { AnswerMap, SoulId } from "../src/lib/types";

const FALLBACK: SoulId[] = [
  "fairy",
  "gingerbread",
  "nutcracker",
  "reindeer",
  "santa",
  "snowman",
  "elf",
  "tree",
];

const pick = (qid: string, soul: SoulId) => {
  const option = QUESTION_BY_ID[qid].options.find((candidate) => candidate.soul === soul);
  if (!option) throw new Error(`No ${soul} option in ${qid}`);
  return option.id;
};

const baseAnswers = () => {
  const answers: AnswerMap = {};
  for (const qid of QUESTION_IDS) answers[qid] = QUESTION_BY_ID[qid].options[0].id;
  return answers;
};

const withChoices = (assign: Partial<Record<string, SoulId>>) => {
  const answers = baseAnswers();
  for (const [qid, soul] of Object.entries(assign)) {
    answers[qid] = pick(qid, soul as SoulId);
  }
  return answers;
};

test("content constants match 13Q spec", () => {
  assert.equal(QUESTION_IDS.length, 13);
  assert.equal(TOTAL_POINTS, 17);
  const all = QUESTION_IDS.reduce((sum, qid) => sum + QUESTION_BY_ID[qid].points, 0);
  assert.equal(all, 17);
  for (const lateId of ["Q10", "Q11", "Q12", "Q13"]) {
    assert.equal(QUESTION_BY_ID[lateId].points, 2);
  }
  for (const earlyId of ["Q1", "Q2", "Q3", "Q4", "Q5", "Q6", "Q7", "Q8", "Q9"]) {
    assert.equal(QUESTION_BY_ID[earlyId].points, 1);
  }
});

test("every soul can be primary with a valid fixture", () => {
  for (const soul of SOUL_IDS) {
    const answers: AnswerMap = {};
    for (const qid of QUESTION_IDS) {
      const question = QUESTION_BY_ID[qid];
      answers[qid] = question.options.find((option) => option.soul === soul)?.id ?? question.options[0].id;
    }
    assert.equal(isComplete(answers), true);
    const result = scoreAnswers(answers, FALLBACK);
    assert.equal(result.primary, soul, `expected ${soul} to be primary`);
    assert.notEqual(result.primary, result.secondary);
  }
});

test("incomplete answers cannot be scored", () => {
  const answers = baseAnswers();
  delete answers.Q13;
  assert.equal(isComplete(answers), false);
  assert.throws(() => scoreAnswers(answers, FALLBACK), /incomplete/i);
});

test("total then late subtotal controls ranking", () => {
  // Fairy: early Q1=1, late Q10+Q12=4 => 5. Nutcracker: early Q3=1, late Q11=2 => 3.
  // Add Q11 nutcracker (2) and Q13 gingerbread (2); fairy wins on late subtotal (4 vs 2)
  // while total is still close enough to test ordering after score.
  const answers = withChoices({
    Q1: "fairy",
    Q3: "nutcracker",
    Q10: "fairy",
    Q11: "nutcracker",
    Q12: "fairy",
    Q13: "gingerbread",
  });
  const result = scoreAnswers(answers, FALLBACK);
  assert.ok(result.late.fairy > result.late.nutcracker);
  assert.equal(result.ranking.indexOf("fairy") < result.ranking.indexOf("nutcracker"), true);
});

test("q13 outranks mid subtotal even when mid is lower", () => {
  // snowman vs tree: total 4 each, late 2 each, snowman is Q13 but has lower mid.
  const answers: AnswerMap = {
    Q1: "E",
    Q2: "E",
    Q3: "D",
    Q4: "E",
    Q5: "C",
    Q6: "A",
    Q7: "A",
    Q8: "E",
    Q9: "A",
    Q10: "A",
    Q11: "D",
    Q12: "C",
    Q13: "E",
  };
  const result = scoreAnswers(answers, FALLBACK);
  assert.equal(result.total.snowman, result.total.tree);
  assert.equal(result.late.snowman, result.late.tree);
  assert.equal(result.q13, "snowman");
  assert.ok(result.mid.snowman < result.mid.tree);
  assert.equal(result.ranking.indexOf("snowman") < result.ranking.indexOf("tree"), true);
});

test("mid subtotal breaks a remaining tie", () => {
  // gingerbread vs reindeer: total 4 each, late 2 each, neither is Q13, reindeer mid higher.
  const answers: AnswerMap = {
    Q1: "B",
    Q2: "D",
    Q3: "D",
    Q4: "D",
    Q5: "C",
    Q6: "E",
    Q7: "B",
    Q8: "A",
    Q9: "B",
    Q10: "B",
    Q11: "E",
    Q12: "C",
    Q13: "E",
  };
  const result = scoreAnswers(answers, FALLBACK);
  assert.equal(result.total.gingerbread, result.total.reindeer);
  assert.equal(result.late.gingerbread, result.late.reindeer);
  assert.notEqual(result.q13, "gingerbread");
  assert.notEqual(result.q13, "reindeer");
  assert.ok(result.mid.reindeer > result.mid.gingerbread);
  assert.equal(result.ranking.indexOf("reindeer") < result.ranking.indexOf("gingerbread"), true);
});

test("fallback resolves a full tie using canonical order", () => {
  // reindeer vs snowman tie on total, late, Q13, and mid.
  const answers: AnswerMap = {
    Q1: "A",
    Q2: "A",
    Q3: "A",
    Q4: "D",
    Q5: "D",
    Q6: "B",
    Q7: "B",
    Q8: "D",
    Q9: "D",
    Q10: "D",
    Q11: "B",
    Q12: "E",
    Q13: "C",
  };
  const result = scoreAnswers(answers, FALLBACK);
  assert.equal(result.total.reindeer, result.total.snowman);
  assert.equal(result.late.reindeer, result.late.snowman);
  assert.notEqual(result.q13, "reindeer");
  assert.notEqual(result.q13, "snowman");
  assert.equal(result.mid.reindeer, result.mid.snowman);
  assert.equal(result.fallbackUsed, true);
  assert.equal(result.ranking.indexOf("reindeer") < result.ranking.indexOf("snowman"), true);
});

test("fallback is deterministic and primary differs from secondary", () => {
  const answers = baseAnswers();
  const first = scoreAnswers(answers, FALLBACK);
  assert.notEqual(first.primary, first.secondary);
  assert.deepEqual(scoreAnswers(answers, FALLBACK), first);
});
