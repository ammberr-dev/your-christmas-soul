"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { QUESTION_BY_ID } from "@/content/questions.generated";
import { SOUL_IDS } from "@/content/souls";
import { CHAPTER_FLOW, CHAPTER_LABEL, FLOW, type PrologueScene } from "@/content/story";
import { scoreAnswers, isComplete } from "@/lib/scoring";
import { MusicButton } from "@/components/MusicControl";
import { t } from "@/lib/i18n";
import { playAlarm, playPing, playPop, unlockAudio, vibrate, VIBRATE_ALERT, VIBRATE_NOTIFY } from "@/lib/fx";
import {
  clearPlay,
  consumeResumeIntent,
  loadPlay,
  loadProfile,
  savePlay,
  saveResult,
  type PlaySave,
} from "@/lib/storage";
import type { AnswerMap, ChapterId, Lang, OptionId } from "@/lib/types";

const scene0Kind = (item: (typeof FLOW)[number] | undefined) =>
  item?.type === "scene" ? item.scene.kind : null;

const FEED_START = 500;
const FEED_STEP = 900;

const SEGMENTS: ChapterId[] = ["prologue", "echo", "hearth", "hush", "final"];

const RANGES = (() => {
  let cursor = 0;
  return CHAPTER_FLOW.map(({ chapter, items }) => {
    const range = { chapter, start: cursor, end: cursor + items.length };
    cursor += items.length;
    return range;
  });
})();

const chapterAt = (index: number): ChapterId =>
  RANGES.find((range) => index >= range.start && index < range.end)?.chapter ?? "epilogue";

export default function PlayPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [lang, setLang] = useState<Lang>("th");
  const [name, setName] = useState("");
  const [sceneIndex, setSceneIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [pendingSave, setPendingSave] = useState<PlaySave | null>(null);
  const [resumePrompt, setResumePrompt] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const finishTimer = useRef<number | null>(null);

  useEffect(() => {
    const profile = loadProfile();
    if (profile) {
      setLang(profile.lang);
      setName(profile.name);
    }
    const save = loadPlay();
    if (save && save.sceneIndex > 0 && save.sceneIndex < FLOW.length) {
      if (consumeResumeIntent()) {
        setAnswers(save.answers);
        setLang(save.lang ?? profile?.lang ?? "th");
        setName(save.name ?? profile?.name ?? "");
        setSceneIndex(Math.min(save.sceneIndex, FLOW.length - 1));
        setReady(true);
        return;
      }
      setPendingSave(save);
      setResumePrompt(true);
      setReady(true);
      return;
    }
    if (save) {
      setAnswers(save.answers);
      setLang(save.lang ?? profile?.lang ?? "th");
      setName(save.name ?? profile?.name ?? "");
      setSceneIndex(Math.min(Math.max(save.sceneIndex, 0), FLOW.length - 1));
    }
    setReady(true);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (!ready || finishing || resumePrompt) return;
    savePlay({ sceneIndex, answers, name, lang });
  }, [ready, finishing, resumePrompt, sceneIndex, answers, name, lang]);

  useEffect(
    () => () => {
      if (finishTimer.current) window.clearTimeout(finishTimer.current);
    },
    [],
  );

  const item = FLOW[sceneIndex];
  const question = item?.type === "question" ? QUESTION_BY_ID[item.questionId] : null;
  const selected = question ? answers[question.id] : undefined;
  const needsName = scene0Kind(item) === "name";
  const canContinue = (!question || Boolean(selected)) && (!needsName || name.trim().length > 0);
  const isLast = sceneIndex >= FLOW.length - 1;
  const feedScene = item?.type === "scene" && (item.scene.kind === "news" || item.scene.kind === "chat");
  const [feedDone, setFeedDone] = useState(false);
  useEffect(() => {
    setFeedDone(false);
    if (!feedScene) return;
    const id = window.setTimeout(() => setFeedDone(true), FEED_START + 2 * FEED_STEP + 700);
    return () => window.clearTimeout(id);
  }, [sceneIndex, feedScene]);

  const progress = useMemo(() => {
    const current = chapterAt(sceneIndex);
    const currentIdx = SEGMENTS.indexOf(current === "epilogue" ? "final" : current);
    return SEGMENTS.map((_, index) => (index <= currentIdx ? 1 : 0));
  }, [sceneIndex]);

  const applyResume = () => {
    if (!pendingSave) return;
    setAnswers(pendingSave.answers);
    setLang(pendingSave.lang);
    setName(pendingSave.name);
    setSceneIndex(Math.min(pendingSave.sceneIndex, FLOW.length - 1));
    setPendingSave(null);
    setResumePrompt(false);
    setReady(true);
  };

  const reset = () => {
    clearPlay();
    router.push("/");
  };

  const finish = () => {
    if (!isComplete(answers)) return;
    const result = scoreAnswers(answers, SOUL_IDS);
    saveResult({
      name,
      lang,
      primary: result.primary,
      secondary: result.secondary,
      answers,
    });
    clearPlay();
    setFinishing(true);
    const cleanName = name.trim().slice(0, 40);
    const hash = cleanName ? `#n=${encodeURIComponent(cleanName)}` : "";
    finishTimer.current = window.setTimeout(() => {
      router.push(`/result/${result.primary}/${hash}`);
    }, 1400);
  };

  const next = () => {
    if (!canContinue || finishing) return;
    if (isLast) {
      finish();
      return;
    }
    setSceneIndex((index) => Math.min(index + 1, FLOW.length - 1));
  };

  const back = () => {
    setSceneIndex((index) => Math.max(index - 1, 0));
  };

  const select = (optionId: OptionId) => {
    if (!question) return;
    setAnswers((previous) => ({ ...previous, [question.id]: optionId }));
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!ready || resumePrompt || menuOpen || finishing) return;
      const target = event.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        back();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        next();
        return;
      }
      if (question && /^[1-5]$/.test(event.key)) {
        const option = question.options[Number(event.key) - 1];
        if (option) select(option.id);
        return;
      }
      if (question) {
        const letterIndex = ["A", "B", "C", "D", "E"].indexOf(event.key.toUpperCase());
        if (letterIndex >= 0) {
          const option = question.options[letterIndex];
          if (option) select(option.id);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  if (!ready) {
    return (
      <main className="screen">
        <div className="app-shell flex flex-1 flex-col items-center justify-center text-center">
          <p className="text-base">{lang === "th" ? "แสงเล็ก ๆ กำลังมา" : "A little light is on its way"}</p>
          <p className="note">{lang === "th" ? "กำลังโหลด…" : "Loading..."}</p>
        </div>
      </main>
    );
  }

  const currentChapter = chapterAt(sceneIndex);
  const chapterName = CHAPTER_LABEL[currentChapter][lang];
  const beatTitle = item?.type === "beat" ? item.beat.title[lang] : "";
  const scene = item?.type === "scene" ? item.scene : null;

  return (
    <main className="screen" onPointerDown={unlockAudio}>
      <div className="fade-in" aria-hidden="true" />
      <div className="app-shell flex flex-1 flex-col">
        <div className="status-row">
          <span className="flex items-center gap-2">11:47 <MusicButton /></span>
          <button type="button" onClick={() => setMenuOpen(true)} aria-label={t("menu", lang)}>
            •••
          </button>
        </div>

        <p className="chapter-tag">{chapterName}</p>
        <div className="progress-track" aria-hidden="true" style={currentChapter === "epilogue" ? { display: "none" } : undefined}>
          {progress.map((value, index) => (
            <div key={SEGMENTS[index]} className="progress-seg">
              <span style={{ width: `${Math.round(value * 100)}%` }} />
            </div>
          ))}
        </div>

        <section key={sceneIndex} className="flex flex-1 flex-col pb-4">
          {scene ? (
            <SceneView scene={scene} name={name} setName={setName} onAdvance={next} />
          ) : item?.type === "beat" ? (
            <>
              <h1 className="screen-title">{item.beat.title[lang]}</h1>
              <div className="placeholder">[ {beatTitle} ]</div>
              <p className="body-copy">{item.beat.body[lang]}</p>
              {item.beat.whisper && <p className="note">“{item.beat.whisper[lang]}”</p>}
            </>
          ) : question ? (
            <>
              <p className="chapter-tag" style={{ marginTop: "1rem" }}>
                REFLECTION {question.displayNo}
              </p>
              <h1 className="screen-title" style={{ marginTop: "0.4rem" }}>{question.title[lang]}</h1>
              <p className="body-copy">{question.question[lang]}</p>

              <div className="mt-4 space-y-2" role="radiogroup" aria-label={question.question[lang]}>
                {question.options.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={selected === option.id}
                    data-selected={selected === option.id}
                    className="option"
                    onClick={() => select(option.id)}
                  >
                    <span className="option-key">{option.id}</span>
                    <span>{option.text[lang]}</span>
                  </button>
                ))}
              </div>
            </>
          ) : null}
        </section>

        <div className="play-nav" hidden={scene?.kind === "alert"}>
          {question && (
            <div className="mb-3 flex items-center justify-between text-[0.7rem] text-[var(--muted)]">
              <button type="button" onClick={back}>{t("back", lang)}</button>
              <span>{lang === "th" ? "เลือกหนึ่งคำตอบ" : "Select one answer"}</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            {sceneIndex > 0 && !scene && !question && (
              <button type="button" className="btn-ghost" style={{ width: "auto" }} onClick={back}>
                {t("back", lang)}
              </button>
            )}
            <button
              type="button"
              className={`${scene?.kind === "chapter" ? "btn-ghost" : "btn-primary"} flex-1`}
              onClick={next}
              disabled={!canContinue || finishing}
              style={{
                ...(scene?.kind === "chapter" ? { borderColor: "var(--dark)" } : null),
                ...(feedScene && !feedDone ? { visibility: "hidden" } : null),
              }}
            >
              {scene?.button ?? (isLast ? t("reveal", lang) : scene ? "Tap to continue" : t("continue", lang))}
            </button>
          </div>
          <div className="home-bar" />
        </div>
      </div>

      {resumePrompt && pendingSave && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="resume-title">
          <div className="modal-card">
            <h2 id="resume-title" className="text-center text-xl">
              {t("resumeTitle", lang)}
            </h2>
            <p className="note text-center">{t("resumeBody", lang)}</p>
            <div className="mt-6 space-y-2">
              <button type="button" className="btn-primary" onClick={applyResume}>
                {t("resume", lang)}
              </button>
              <button type="button" className="btn-ghost" onClick={reset}>
                {t("restart", lang)}
              </button>
            </div>
          </div>
        </div>
      )}

      {menuOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="menu-title">
          <div className="modal-card">
            <h2 id="menu-title" className="text-xl">
              {lang === "th" ? "การเดินทางของคุณ" : "Your journey"}
            </h2>
            <div className="mt-6 space-y-2">
              <button type="button" className="btn-primary" onClick={() => setMenuOpen(false)}>
                {t("resume", lang)}
              </button>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => {
                  if (window.confirm(t("restartConfirm", lang))) reset();
                }}
              >
                {t("restart", lang)}
              </button>
              <button
                type="button"
                className="btn-ghost"
                style={{ justifyContent: "space-between" }}
                onClick={() => setLang(lang === "th" ? "en" : "th")}
              >
                <span>{t("langLabel", lang)}</span>
                <span>{lang === "th" ? "ไทย" : "EN"}</span>
              </button>
            </div>
            <button type="button" className="btn-ghost mt-10" onClick={() => setMenuOpen(false)}>
              {t("close", lang)}
            </button>
          </div>
        </div>
      )}

      {finishing && (
        <div className="modal-backdrop" role="status" aria-live="polite">
          <div className="text-center">
            <p className="text-base">{lang === "th" ? "แสงเล็ก ๆ กำลังมา" : "A little light is on its way"}</p>
            <p className="note">{lang === "th" ? "กำลังโหลด…" : "Loading..."}</p>
          </div>
        </div>
      )}

    </main>
  );
}

function SceneView({
  scene,
  name,
  setName,
  onAdvance,
}: {
  scene: PrologueScene;
  name: string;
  setName: (value: string) => void;
  onAdvance: () => void;
}) {
  useEffect(() => {
    const timers: number[] = [];
    if (scene.kind === "phone") {
      timers.push(
        window.setTimeout(() => {
          playPing();
          vibrate(VIBRATE_NOTIFY);
        }, 700),
      );
    } else if (scene.kind === "alert") {
      timers.push(
        window.setTimeout(() => {
          playAlarm();
          vibrate(VIBRATE_ALERT);
        }, 300),
      );
    } else if (scene.kind === "chat" || scene.kind === "news") {
      [1, 2, 3].forEach((n) => timers.push(window.setTimeout(playPop, FEED_START + (n - 1) * FEED_STEP)));
      timers.push(window.setTimeout(() => vibrate(VIBRATE_NOTIFY), FEED_START));
    }
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      vibrate(0);
    };
  }, [scene]);

  const noteBox = scene.note ? (
    <div className="wf-note" style={{ marginTop: "auto" }}>
      <b>Direction / wireframe note</b>
      <span style={{ whiteSpace: "pre-line" }}>{scene.note}</span>
    </div>
  ) : null;

  const copy = (
    <>
      <p className="note">[Narrative copy]</p>
      <div className="bar" />
      <div className="bar" style={{ width: "65%" }} />
    </>
  );

  return (
    <div className="flex flex-1 flex-col">
      {scene.kind === "chapter" ? (
        <div className="chapter-card my-auto pt-24">
          <p className="label">{scene.label}</p>
          <p className="name">{scene.title}</p>
          <p className="sub">{scene.sub}</p>
        </div>
      ) : (
        <h1 className="screen-title">{scene.title}</h1>
      )}

      {scene.kind === "phone" && (
        <>
          <p className="my-12 text-center text-5xl font-medium">11:47 PM</p>
          <div className="wf-card notif-banner" style={{ minHeight: "8rem" }}>
            <p className="font-medium">New notification</p>
            <p className="note">[Notification preview]</p>
          </div>
        </>
      )}

      {scene.kind === "news" && (
        <div className="mt-6 space-y-2">
          {[1, 2, 3].map((n) => (
            <div key={n} className="wf-card shadow chat-in" style={{ marginTop: 0, animationDelay: `${(FEED_START + (n - 1) * FEED_STEP) / 1000}s` }}>
              <div className="flex items-center gap-3">
                <span className="inline-block size-10 rounded-full bg-black" />
                <div>
                  <p>News update</p>
                  <p>@news</p>
                </div>
              </div>
              <p className="mt-3">[News headline {n}]</p>
              <p className="mt-1 text-[0.6rem]">11:47 PM</p>
            </div>
          ))}
        </div>
      )}

      {scene.kind === "chat" && (
        <div className="mt-4">
          <p className="text-sm">Friends</p>
          {[1, 2, 3].map((n) => (
            <div key={n} className="mt-6 chat-in" style={{ animationDelay: `${(FEED_START + (n - 1) * FEED_STEP) / 1000}s` }}>
              <p className="text-xs">Friend {n}</p>
              <span className="bubble">[Message {n}]</span>
            </div>
          ))}
        </div>
      )}

      {scene.kind === "alert" && (
        <div className="wf-card alert-card" style={{ marginTop: "4rem", padding: "1.25rem" }}>
          <p className="text-xs">EMERGENCY ALERT</p>
          <p className="mt-5 text-xl font-semibold">[Alert headline]</p>
          <div className="bar" style={{ marginTop: "1.2rem" }} />
          <div className="bar" />
          <div className="bar" style={{ width: "65%" }} />
          <button type="button" className="btn-primary mt-8" onClick={onAdvance}>
            OK
          </button>
        </div>
      )}

      {scene.kind === "art" && (
        <>
          <div className="placeholder">[ {scene.label} ]</div>
          {scene.caption ? <p className="mt-6 text-sm font-semibold">{scene.caption}</p> : copy}
        </>
      )}

      {scene.kind === "ticket" && (
        <div className="wf-card" style={{ marginTop: "7rem", padding: "1.25rem" }}>
          <p className="text-xs">ONE WAY</p>
          <p className="mt-5 text-2xl font-semibold leading-snug">
            DESTINATION
            <br />
            UNKNOWN
          </p>
          <p className="note" style={{ marginTop: "1.5rem" }}>
            {scene.passenger ? `Passenger · ${name.trim() || "[player name]"}` : "[Destination to be written]"}
          </p>
        </div>
      )}

      {scene.kind === "clock" && (
        <>
          <p className="my-6 text-center text-5xl font-medium">{scene.time ?? "11:47 PM"}</p>
          <div className="placeholder" style={{ marginTop: 0 }}>[ {scene.label} ]</div>
        </>
      )}

      {scene.kind === "ornaments" && (
        <>
          <div className="placeholder" style={{ minHeight: "14rem" }}>[ {scene.label} ]</div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {scene.tiles?.map((tile) => (
              <div key={tile} className="placeholder" style={{ marginTop: 0, minHeight: "5.5rem", padding: 0 }}>
                {tile}
              </div>
            ))}
          </div>
        </>
      )}

      {scene.kind === "reveal" && (
        <>
          <div className="placeholder small" style={{ marginTop: "2rem", width: "12.5rem", minHeight: "14rem" }}>
            [ {scene.label} ]
          </div>
          <p className="mt-12 text-center text-xl leading-snug">{scene.sub}</p>
        </>
      )}

      {scene.kind === "tiles" && (
        <div className="mt-6 grid grid-cols-2 gap-2">
          {scene.tiles?.map((tile) => (
            <div key={tile} className="placeholder" style={{ marginTop: 0, minHeight: "7rem" }}>
              [ {tile} ]
            </div>
          ))}
        </div>
      )}

      {scene.kind === "name" && (
        <>
          <div className="placeholder" style={{ minHeight: "9rem" }}>
            [ {scene.label} ]
          </div>
          <h2 className="mt-8 text-base font-normal">Who is this letter for?</h2>
          <input
            className="name-input"
            style={{ marginTop: "0.6rem" }}
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your name"
            required
            aria-required="true"
            maxLength={40}
            autoComplete="given-name"
          />
          <p className="note" style={{ fontSize: "0.7rem" }}>Your name will appear on the envelope. (required)</p>
        </>
      )}

      {scene.kind === "letter" && (
        <div className="wf-card" style={{ minHeight: "19rem" }}>
          <p className="text-base font-medium">Dear {name.trim() || "[player name]"},</p>
          <p className="note" style={{ marginTop: "1.2rem" }}>[Letter copy]</p>
          {[0, 1, 2, 3].map((n) => (
            <div key={n} className="bar" style={{ marginTop: "0.7rem" }} />
          ))}
          <div className="bar" style={{ width: "65%", marginTop: "0.7rem" }} />
          <p className="note" style={{ marginTop: "4rem" }}>{scene.signature ?? "[Closing signature]"}</p>
        </div>
      )}

      {noteBox}
    </div>
  );
}
