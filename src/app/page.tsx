"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { MusicButton } from "@/components/MusicControl";
import { Star } from "lucide-react";
import { FLOW } from "@/content/story";
import { t } from "@/lib/i18n";
import {
  clearPlay,
  loadPlay,
  loadProfile,
  markResumeIntent,
  savePlay,
  saveProfile,
  type PlaySave,
} from "@/lib/storage";
import type { Lang } from "@/lib/types";

type Step = "cover" | "lang";

export default function CoverPage() {
  const router = useRouter();
  const [lang, setLang] = useState<Lang>("th");
  const [name, setName] = useState("");
  const [step, setStep] = useState<Step>("cover");
  const [existing, setExisting] = useState<PlaySave | null>(null);
  const [checked, setChecked] = useState(false);
  const [starting, setStarting] = useState(false);

  useEffect(() => {
    const profile = loadProfile();
    if (profile) {
      setLang(profile.lang);
      setName(profile.name);
    }
    const save = loadPlay();
    if (save && save.sceneIndex > 0 && save.sceneIndex < FLOW.length) {
      setExisting(save);
      setLang(save.lang ?? profile?.lang ?? "th");
    }
    setChecked(true);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const beginFresh = () => {
    clearPlay();
    setExisting(null);
    setStep("lang");
  };

  const resume = () => {
    if (starting) return;
    setStarting(true);
    markResumeIntent();
    router.push("/play/");
  };

  const start = () => {
    if (starting) return;
    setStarting(true);
    const cleanName = name.trim().slice(0, 40);
    saveProfile({ name: cleanName, lang });
    clearPlay();
    savePlay({ sceneIndex: 0, answers: {}, name: cleanName, lang });
    router.push("/play/");
  };

  return (
    <main className="hifi">
      <MusicButton className="music-fixed" />
      <div className="snow" aria-hidden="true">
        {FLAKES.map((flake) => (
          <i
            key={flake.id}
            style={{
              left: `${flake.left}%`,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              opacity: flake.opacity,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
            }}
          />
        ))}
      </div>

      {step === "cover" ? (
        <button type="button" className="hifi-stage hifi-cover" onClick={() => setStep("lang")}>
          <span className="hifi-title">
            <span className="hifi-title-main">Your Christmas</span>
            <span className="hifi-title-script">Soul</span>
          </span>
          <span className="hifi-tap">Tap to start a journey</span>
        </button>
      ) : (
        <div className="hifi-stage hifi-lang">
          <h1 className="hifi-heading">Please select your language</h1>
          <div className="mt-5 space-y-3" role="radiogroup" aria-label="Language">
            {(["en", "th"] as const).map((code) => (
              <button
                key={code}
                type="button"
                role="radio"
                aria-checked={lang === code}
                data-selected={lang === code}
                className="hifi-option"
                onClick={() => setLang(code)}
              >
                <Star className="size-6" aria-hidden="true" />
                <span>{code === "en" ? "English" : "ไทย"}</span>
              </button>
            ))}
          </div>
          <button type="button" className="hifi-confirm" onClick={start} disabled={starting}>
            Confirm
          </button>
          {checked && existing && (
            <button type="button" className="hifi-link" onClick={resume} disabled={starting}>
              {lang === "th" ? "เล่นต่อจากจุดที่หยุดไว้" : "Continue where you left off"}
            </button>
          )}
          <p className="hifi-footer">
            <a href="/privacy/">{t("privacy", lang)}</a>
            <a href="/credits/">{t("credits", lang)}</a>
          </p>
        </div>
      )}
    </main>
  );
}

const FLAKES = Array.from({ length: 34 }, (_, index) => ({
  id: index,
  left: (index * 37 + 11) % 100,
  size: 2 + ((index * 7) % 6) * 1.6,
  duration: 9 + ((index * 13) % 12),
  delay: -((index * 17) % 20),
  opacity: 0.45 + ((index * 11) % 50) / 100,
}));
