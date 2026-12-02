"use client";

import { useEffect, useRef, useState } from "react";
import { SOUL_BY_ID } from "@/content/souls";
import { t } from "@/lib/i18n";
import { clearAll, loadResult, type ResultSave } from "@/lib/storage";
import type { Lang, SoulId } from "@/lib/types";

export function ResultView({ soulId }: { soulId: SoulId }) {
  const soul = SOUL_BY_ID[soulId];
  const [lang, setLang] = useState<Lang>("th");
  const [saved, setSaved] = useState<ResultSave | null>(null);
  const [hashName, setHashName] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [step, setStep] = useState<"card" | "share" | "closing">("card");
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const result = loadResult();
    let fromHash = "";
    try {
      fromHash = decodeURIComponent(window.location.hash.replace(/^#n=/, ""))
        .slice(0, 40)
        .replace(/[\u0000-\u001f\u007f]/g, "");
    } catch {
      fromHash = "";
    }
    setHashName(fromHash);
    if (result && result.primary === soulId) {
      setSaved({ ...result, name: result.name || fromHash });
      setLang(result.lang);
    }
    setLoaded(true);
  }, [soulId]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const personalized = Boolean(saved);
  const name = (saved?.name?.trim() || hashName).slice(0, 40);
  const secondaryId =
    personalized && saved && saved.secondary !== soulId ? saved.secondary : null;
  const secondary = secondaryId ? SOUL_BY_ID[secondaryId] : null;

  const shareText =
    lang === "th"
      ? `คริสต์มาสที่อยู่ในตัวฉันคือ ${soul.emoji} ${soul.name.th} — ${soul.tagline.th}\nแล้ว Christmas Soul ของคุณล่ะ?`
      : `My Christmas Soul is ${soul.emoji} ${soul.name.en} — ${soul.tagline.en}\nWhat is yours?`;

  const share = async () => {
    const url = `${window.location.origin}/result/${soul.id}/`;
    const copy = async () => {
      await navigator.clipboard.writeText(`${shareText}\n${url}`);
      setToast(t("shareCopied", lang));
    };
    try {
      if (navigator.share) {
        try {
          await navigator.share({
            title: `The Christmas Within · ${soul.name[lang]}`,
            text: shareText,
            url,
          });
          return;
        } catch (error) {
          if ((error as Error)?.name === "AbortError") return;
        }
      }
      await copy();
    } catch {
      setToast(t("shareFailed", lang));
    }
  };

  const saveImage = async () => {
    if (!cardRef.current) return;
    try {
      const { toPng } = await import("html-to-image");
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 1,
        backgroundColor: "#ffffff",
      });
      const link = document.createElement("a");
      link.download = `christmas-soul-${soul.id}.png`;
      link.href = dataUrl;
      link.click();
    } catch {
      setToast(t("shareFailed", lang));
    }
  };

  const playAgain = () => {
    clearAll();
    window.location.assign("/play/");
  };

  return (
    <main className="screen">
      <div className="app-shell flex flex-1 flex-col">
        <div className="status-row">
          <span>11:47</span>
          <button type="button" onClick={() => setLang(lang === "th" ? "en" : "th")} aria-label={t("langLabel", lang)}>
            {lang === "th" ? "ไทย · EN" : "EN · ไทย"}
          </button>
        </div>

        <p className="chapter-tag">EPILOGUE</p>

        {step === "card" && (
          <>
            <h1 className="screen-title">Result card</h1>
            <section className="result-card mt-4">
              <p className="text-[0.6rem] tracking-[0.06em] text-[var(--muted)] uppercase">{t("resultKicker", lang)}</p>
              <h2 className="mt-2 text-2xl">{soul.name[lang]}</h2>
              <div className="placeholder small">[ Result portrait ]</div>
              <p className="mt-3 text-sm font-medium">{soul.tagline[lang]}</p>

              {loaded && !personalized && <p className="note">{t("resultGeneric", lang)}</p>}
              {name && (
                <p className="note">
                  {t("sharedBy", lang)} {name}
                </p>
              )}

              <div className="mt-4 space-y-1 text-left">
                {soul.description.map((paragraph, index) => (
                  <p key={index} className="text-xs leading-relaxed">
                    {paragraph[lang]}
                  </p>
                ))}
              </div>

              {secondary && (
                <p className="note text-left">
                  {t("resultAlso", lang)} {secondary.name[lang]} {t("resultAlsoTail", lang)}
                </p>
              )}

              <div className="mt-5 text-left">
                <p className="text-[0.6rem] tracking-[0.06em] text-[var(--muted)] uppercase">Your gift</p>
                <p className="mt-1 text-sm font-medium">{soul.gift.name[lang]}</p>
                <p className="note" style={{ marginTop: "0.25rem" }}>{soul.gift.message[lang]}</p>
                <p className="note">{soul.personalMessage[lang]}</p>
                <p className="note">{soul.closingNote[lang]}</p>
              </div>
            </section>
            <div className="mt-auto pt-6">
              <button type="button" className="btn-primary" onClick={() => setStep("share")}>
                Continue
              </button>
              <div className="home-bar" />
            </div>
          </>
        )}

        {step === "share" && (
          <>
            <h1 className="screen-title">Share and action bar</h1>
            <div className="placeholder" style={{ width: "16.5rem", minHeight: "16.5rem", marginInline: "auto", marginTop: "2rem" }}>
              [ Shareable result card ]
            </div>
            <div className="mt-10 space-y-2">
              <div className="flex gap-2">
                <button type="button" className="btn-primary" onClick={saveImage}>
                  Save
                </button>
                <button type="button" className="btn-primary" onClick={share}>
                  Share
                </button>
              </div>
              <button type="button" className="btn-ghost" onClick={share}>
                Invite a friend
              </button>
              <button type="button" className="btn-ghost" onClick={playAgain}>
                Play again
              </button>
              <p className="note text-center" style={{ fontSize: "0.7rem" }}>Play again clears progress.</p>
            </div>
            <div className="mt-auto pt-6">
              <button type="button" className="btn-ghost" onClick={() => setStep("closing")}>
                Continue
              </button>
              <div className="home-bar" />
            </div>
          </>
        )}

        {step === "closing" && (
          <>
            <h1 className="screen-title">Closing scene</h1>
            <div className="placeholder" style={{ minHeight: "15rem" }}>[ Bookshop / market / platform ]</div>
            <p className="mt-10 text-center text-xl">Your Christmas Within</p>
            <div className="wf-note" style={{ marginTop: "auto" }}>
              <b>Direction / wireframe note</b>
              อยู่ท้ายสุดของหน้าผลลัพธ์ · หิมะค่อย ๆ หยุดตก
            </div>
            <div className="pt-4">
              <button type="button" className="btn-primary" onClick={playAgain}>
                Play again
              </button>
              <div className="home-bar" />
            </div>
          </>
        )}
      </div>

      <div className="share-stage" aria-hidden="true">
        <div ref={cardRef} className="share-card">
          <div style={{ fontSize: 28 }}>The Christmas Within · 2026</div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 24, color: "#777" }}>{lang === "th" ? "คริสต์มาสโซลของฉัน" : "My Christmas Soul"}</div>
            <div style={{ fontSize: 88, fontWeight: 600, marginTop: 24 }}>{soul.name[lang]}</div>
            <div style={{ fontSize: 34, marginTop: 24 }}>{soul.tagline[lang]}</div>
            {name && <div style={{ fontSize: 26, marginTop: 24, color: "#777" }}>{name}</div>}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#777" }}>
            <span>thechristmaswithin</span>
            <span>{lang === "th" ? "แล้วของคุณล่ะ?" : "What is yours?"}</span>
          </div>
        </div>
      </div>

      {toast && (
        <div className="fixed inset-x-0 bottom-8 z-[95] flex justify-center px-6" role="status" aria-live="polite">
          <p className="border border-[var(--line)] bg-white px-4 py-2 text-xs">{toast}</p>
        </div>
      )}
    </main>
  );
}
