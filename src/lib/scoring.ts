import { QUESTION_BY_ID, QUESTION_IDS } from "@/content/questions.generated";
import { SOUL_IDS } from "@/content/souls";
import type { AnswerMap, SoulId } from "@/lib/types";

export const LATE_QUESTION_IDS = ["Q10", "Q11", "Q12", "Q13"] as const;
export const MID_QUESTION_IDS = ["Q7", "Q8", "Q9"] as const;
export const TIEBREAK_QUESTION_ID = "Q13" as const;

const emptyScores = (): Record<SoulId, number> =>
  Object.fromEntries(SOUL_IDS.map((soul) => [soul, 0])) as Record<SoulId, number>;

export const isComplete = (answers: AnswerMap): boolean =>
  QUESTION_IDS.every((id) => Boolean(answers[id]));

export function scoreAnswers(answers: AnswerMap, fallbackOrder: SoulId[]): {
  primary: SoulId;
  secondary: SoulId;
  total: Record<SoulId, number>;
  late: Record<SoulId, number>;
  mid: Record<SoulId, number>;
  q13: SoulId | null;
  ranking: SoulId[];
  fallbackUsed: boolean;
} {
  if (!isComplete(answers)) {
    throw new Error("Cannot score an incomplete quiz");
  }
  if (fallbackOrder.length !== SOUL_IDS.length) {
    throw new Error("Fallback order must include every soul");
  }

  const total = emptyScores();
  const late = emptyScores();
  const mid = emptyScores();

  for (const questionId of QUESTION_IDS) {
    const question = QUESTION_BY_ID[questionId];
    const optionId = answers[questionId];
    const option = question.options.find((candidate) => candidate.id === optionId);
    if (!option) throw new Error(`Missing or invalid answer for ${questionId}`);

    total[option.soul] += question.points;
    if ((LATE_QUESTION_IDS as readonly string[]).includes(questionId)) {
      late[option.soul] += question.points;
    }
    if ((MID_QUESTION_IDS as readonly string[]).includes(questionId)) {
      mid[option.soul] += question.points;
    }
  }

  const q13Option = QUESTION_BY_ID[TIEBREAK_QUESTION_ID].options.find(
    (option) => option.id === answers[TIEBREAK_QUESTION_ID],
  );
  const q13 = q13Option?.soul ?? null;
  const fallbackIndex = new Map(fallbackOrder.map((soul, index) => [soul, index]));
  const key = (soul: SoulId) => ({
    total: total[soul],
    late: late[soul],
    q13: soul === q13,
    mid: mid[soul],
  });
  const sameKey = (a: SoulId, b: SoulId) => {
    const ka = key(a);
    const kb = key(b);
    return (
      ka.total === kb.total &&
      ka.late === kb.late &&
      ka.q13 === kb.q13 &&
      ka.mid === kb.mid
    );
  };

  const ranking = [...SOUL_IDS].sort((a, b) => {
    const byTotal = total[b] - total[a];
    if (byTotal) return byTotal;
    const byLate = late[b] - late[a];
    if (byLate) return byLate;
    const byQ13 = Number(b === q13) - Number(a === q13);
    if (byQ13) return byQ13;
    const byMid = mid[b] - mid[a];
    if (byMid) return byMid;
    return fallbackIndex.get(a)! - fallbackIndex.get(b)!;
  });

  const fallbackUsed = ranking
    .slice(0, -1)
    .some((soul, index) => sameKey(soul, ranking[index + 1]));

  return {
    primary: ranking[0],
    secondary: ranking[1],
    total,
    late,
    mid,
    q13,
    ranking,
    fallbackUsed,
  };
}
