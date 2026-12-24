"use client";

import Image from "next/image";
import { useEffect, useState, useCallback } from "react";

interface VercelStudiosIntroProps {
  onComplete: () => void;
}

const FLIPBOOK_PANELS = [
  { code: "VCU // 01", title: "LARAVEL & NESTJS", accent: "#C9B94E" },
  { code: "VCU // 02", title: "POSTGIS SPATIAL", accent: "#6C8E3E" },
  { code: "VCU // 03", title: "URBAN DIGITAL TRIPLET", accent: "#D93832" },
  { code: "VCU // 04", title: "NEXT.JS 16 + REACT 19", accent: "#E4BE5C" },
  { code: "VCU // 05", title: "POSTGRESQL + PRISMA", accent: "#7EA446" },
  { code: "VCU // 06", title: "DOCKER & CLOUD EDGE", accent: "#C9B94E" },
  { code: "VCU // 07", title: "GDG ON CAMPUS UNPAS", accent: "#D93832" },
  { code: "VCU // 08", title: "EMMIR FAHREZI", accent: "#E4BE5C" },
];

export default function VercelStudiosIntro({
  onComplete,
}: VercelStudiosIntroProps) {
  const [phase, setPhase] = useState<"flipbook" | "reveal" | "exit">(
    "flipbook"
  );
  const [panelIdx, setPanelIdx] = useState(0);

  const finishIntro = useCallback(() => {
    setPhase("exit");
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      const showLogoTimer = setTimeout(() => {
        setPhase("reveal");
      }, 20);
      const exitTimer = setTimeout(() => {
        setPhase("exit");
      }, 2100);
      const doneTimer = setTimeout(() => {
        onComplete();
      }, 2580);
      return () => {
        clearTimeout(showLogoTimer);
        clearTimeout(exitTimer);
        clearTimeout(doneTimer);
      };
    }

    const flipInterval = setInterval(() => {
      setPanelIdx((prev) => (prev + 1) % FLIPBOOK_PANELS.length);
    }, 105);

    const revealTimer = setTimeout(() => {
      clearInterval(flipInterval);
      setPhase("reveal");
    }, 880);

    const exitTimer = setTimeout(() => {
      setPhase("exit");
    }, 2750);

    const doneTimer = setTimeout(() => {
      onComplete();
    }, 3250);

    return () => {
      clearInterval(flipInterval);
      clearTimeout(revealTimer);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  useEffect(() => {
    if (phase !== "exit") return;
    const t = setTimeout(onComplete, 480);
    return () => clearTimeout(t);
  }, [phase, onComplete]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === " " || e.key === "Enter") {
        finishIntro();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [finishIntro]);

  const activePanel = FLIPBOOK_PANELS[panelIdx];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Vercel Studios cinematic intro"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#030303] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        phase === "exit"
          ? "pointer-events-none opacity-0 scale-[1.06]"
          : "opacity-100 scale-100"
      }`}
    >
      {/* Subtle Film Grain + Ambient Olive-Gold / Crimson Cinema Rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            phase === "flipbook"
              ? "radial-gradient(ellipse 70% 55% at 50% 50%, rgba(164, 152, 54, 0.22) 0%, rgba(120, 22, 24, 0.1) 48%, rgba(3, 3, 3, 0.98) 82%)"
              : "radial-gradient(ellipse 68% 48% at 50% 50%, rgba(182, 174, 72, 0.16) 0%, rgba(74, 96, 36, 0.08) 45%, rgba(3, 3, 3, 1) 78%)",
        }}
      />
      <div
        aria-hidden="true"
        className="studio-film-grain pointer-events-none absolute inset-0 mix-blend-overlay"
      />

      {/* Widescreen Cinema Letterbox Bars */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[8vh] border-b border-white/[0.06] bg-black"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[8vh] border-t border-white/[0.06] bg-black"
      />

      {/* Center Stage: Phase 1 Flipbook -> Phase 2 VERCEL STUDIOS Logo Lockup */}
      <div className="relative z-10 flex w-full max-w-[920px] flex-col items-center px-6">
        {phase === "flipbook" ? (
          <div className="relative flex h-[160px] sm:h-[210px] w-full max-w-[680px] flex-col items-center justify-center overflow-hidden rounded-[6px] border border-white/15 bg-[#080807] px-6">
            {/* Rapid Code & Comic Panel Grid Lines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />
            <span
              className="text-[11px] font-bold tracking-[0.34em]"
              style={{ color: activePanel.accent }}
            >
              {activePanel.code}
            </span>
            <p className="vcu-flip-pulse mt-2 text-center text-[24px] sm:text-[38px] md:text-[46px] font-extrabold tracking-[0.12em] text-[#F4F1EE]">
              {activePanel.title}
            </p>
            <div className="mt-4 flex items-center gap-2">
              {FLIPBOOK_PANELS.map((p, i) => (
                <span
                  key={p.code}
                  className="h-[3px] w-5 rounded-full transition-colors duration-75"
                  style={{
                    backgroundColor:
                      i === panelIdx ? activePanel.accent : "rgba(255,255,255,0.14)",
                  }}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="flex w-full flex-col items-center">
            {/* VERCEL STUDIOS Official Brushed Metal Logo with Sheen Sweep */}
            <div className="vcu-logo-pullback relative w-full max-w-[640px] sm:max-w-[740px] overflow-hidden">
              <Image
                src="/images/vercel-studios-logo.png"
                alt="VERCEL STUDIOS — Vercel Coding Universe"
                width={1217}
                height={273}
                priority
                className="h-auto w-full select-none object-contain"
              />
              {/* Metallic Specular Light Sweep */}
              <div
                aria-hidden="true"
                className="vcu-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-[34%]"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,250,210,0.45) 50%, rgba(255,255,255,0) 100%)",
                }}
              />
            </div>

            {/* Universe Caption */}
            <p className="vcu-caption-fade mt-5 text-center text-[10px] sm:text-[12px] font-bold uppercase text-[#D8D3B8]">
              VERCEL CODING UNIVERSE &nbsp;•&nbsp; PHASE 01
            </p>
            <p className="vcu-caption-fade mt-1.5 text-center text-[9px] sm:text-[10.5px] font-medium uppercase tracking-[0.24em] text-[#8E8B7E]">
              EMMIR FAHREZI — SPIDER EDITION
            </p>
          </div>
        )}
      </div>

      {/* Skip Intro Button (Fitts 44px Touch Target, Clean Non-Glowing Style) */}
      <button
        type="button"
        onClick={finishIntro}
        className="absolute bottom-[calc(8vh+16px)] right-5 sm:right-10 z-20 inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-white/20 bg-white/[0.04] px-4 text-[11px] font-bold tracking-[0.18em] text-[#D6CFD1] transition-colors hover:border-[#E4BE5C]/70 hover:bg-white/10 hover:text-[#F4F1EE] cursor-pointer"
      >
        <span>SKIP INTRO</span>
        <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}
