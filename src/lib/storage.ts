import type { AnswerMap, Lang, SoulId } from "@/lib/types";

const PLAY_KEY = "tcw:play:v1";
const PROFILE_KEY = "tcw:profile:v1";
const RESULT_KEY = "tcw:result:v1";

export type Profile = {
  name: string;
  lang: Lang;
};

export type PlaySave = {
  version: 1;
  sceneIndex: number;
  answers: AnswerMap;
  name: string;
  lang: Lang;
  updatedAt: number;
};

export type ResultSave = {
  version: 1;
  name: string;
  lang: Lang;
  primary: SoulId;
  secondary: SoulId;
  answers: AnswerMap;
  createdAt: number;
};

const read = <T>(key: string): T | null => {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
};

const write = (key: string, value: unknown): boolean => {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
};

export const loadProfile = (): Profile | null => {
  const profile = read<Profile>(PROFILE_KEY);
  if (!profile) return null;
  return {
    name: typeof profile.name === "string" ? profile.name.slice(0, 40) : "",
    lang: profile.lang === "en" ? "en" : "th",
  };
};

export const saveProfile = (profile: Profile) => write(PROFILE_KEY, profile);

export const loadPlay = (): PlaySave | null => {
  const save = read<PlaySave>(PLAY_KEY);
  if (!save || save.version !== 1) return null;
  if (typeof save.sceneIndex !== "number" || !Number.isFinite(save.sceneIndex)) return null;
  const answers =
    save.answers && typeof save.answers === "object" && !Array.isArray(save.answers)
      ? save.answers
      : {};
  return {
    version: 1,
    sceneIndex: Math.min(Math.max(Math.trunc(save.sceneIndex), 0), 68),
    answers,
    name: typeof save.name === "string" ? save.name.slice(0, 40) : "",
    lang: save.lang === "en" ? "en" : "th",
    updatedAt: typeof save.updatedAt === "number" ? save.updatedAt : 0,
  };
};

export const savePlay = (save: Omit<PlaySave, "version" | "updatedAt">): boolean =>
  write(PLAY_KEY, { ...save, version: 1, updatedAt: Date.now() });

export const clearPlay = () => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(PLAY_KEY);
  } catch {
    /* ignore */
  }
};

export const loadResult = (): ResultSave | null => {
  const result = read<ResultSave>(RESULT_KEY);
  if (!result || result.version !== 1) return null;
  return result;
};

export const saveResult = (result: Omit<ResultSave, "version" | "createdAt">): boolean =>
  write(RESULT_KEY, { ...result, version: 1, createdAt: Date.now() });

const RESUME_INTENT_KEY = "tcw:resume:intent";

export const markResumeIntent = () => {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(RESUME_INTENT_KEY, "1");
  } catch {
    /* ignore */
  }
};

export const consumeResumeIntent = (): boolean => {
  if (typeof window === "undefined") return false;
  try {
    const value = window.sessionStorage.getItem(RESUME_INTENT_KEY) === "1";
    window.sessionStorage.removeItem(RESUME_INTENT_KEY);
    return value;
  } catch {
    return false;
  }
};

export const clearAll = () => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(PLAY_KEY);
    window.localStorage.removeItem(RESULT_KEY);
  } catch {
    /* ignore */
  }
};
