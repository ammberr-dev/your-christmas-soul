export type Lang = "th" | "en";
export type Localized = Record<Lang, string>;

export type SoulId =
  | "fairy"
  | "gingerbread"
  | "nutcracker"
  | "reindeer"
  | "santa"
  | "snowman"
  | "elf"
  | "tree";

export type OptionId = "A" | "B" | "C" | "D" | "E";

export type ChapterId =
  | "prologue"
  | "echo"
  | "hearth"
  | "hush"
  | "final"
  | "epilogue";

export type Question = {
  id: string;
  displayNo: string;
  chapter: ChapterId;
  title: Localized;
  question: Localized;
  scene: Localized;
  points: 1 | 2;
  options: Array<{
    id: OptionId;
    soul: SoulId;
    text: Localized;
  }>;
};

export type Soul = {
  id: SoulId;
  emoji: string;
  name: Localized;
  tagline: Localized;
  description: Localized[];
  gift: {
    name: Localized;
    message: Localized;
  };
  personalMessage: Localized;
  closingNote: Localized;
  palette: {
    ink: string;
    soft: string;
    glow: string;
  };
};

export type SceneLayout =
  | "language"
  | "cover"
  | "title"
  | "narrative"
  | "phone"
  | "letter"
  | "question"
  | "reveal";

export type Scene = {
  id: string;
  chapter: ChapterId;
  layout: SceneLayout;
  title?: Localized;
  body?: Localized;
  note?: Localized;
  art?: string;
  audio?: string;
  interaction?: "tap" | "hold" | "flip" | "snowflake";
  questionId?: string;
};

export type AnswerMap = Record<string, OptionId>;

export type SaveState = {
  version: 1;
  lang: Lang;
  name: string;
  sound: boolean;
  sceneIndex: number;
  answers: AnswerMap;
};

export type ScoreResult = {
  primary: SoulId;
  secondary: SoulId;
  total: Record<SoulId, number>;
  late: Record<SoulId, number>;
  mid: Record<SoulId, number>;
  q13: SoulId | null;
  ranking: SoulId[];
  fallbackUsed: boolean;
};
