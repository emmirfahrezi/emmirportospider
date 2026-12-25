"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useState,
  useRef,
  useCallback,
  useEffect,
  useSyncExternalStore,
  type MouseEvent,
} from "react";
import AboutChapter from "./AboutChapter";
import ExperienceChapter from "./ExperienceChapter";
import SkillsChapter from "./SkillsChapter";
import ProjectsWebGallery from "./ProjectsWebGallery";
import ContactServicesChapter from "./ContactServicesChapter";
import VercelStudiosIntro from "./VercelStudiosIntro";
import PortfolioFooter from "./PortfolioFooter";

interface ChapterMeta {
  id: number;
  code: string;
  shortCode: string;
  label: string;
  navLabel: string;
  subtitle: string;
  mobileLabel: string;
  activeImage: string;
  inactiveImage: string;
  progress: number;
  metaRight: string;
  bgCamera: { x: number; y: number; scale: number };
}

interface ToastState {
  id: number;
  message: string;
  tone: "success" | "error";
}

const CHAPTERS: ChapterMeta[] = [
  {
    id: 0,
    code: "01 / 06",
    shortCode: "01",
    label: "INTRO",
    navLabel: "INTRO",
    subtitle: "Hero Stage",
    mobileLabel: "INTRO",
    activeImage: "/images/card-01-spider.jpg",
    inactiveImage: "/images/card-01-spider.jpg",
    progress: 8,
    metaRight: "360° • 2026",
    bgCamera: { x: 0, y: 0, scale: 1.04 },
  },
  {
    id: 1,
    code: "02 / 06",
    shortCode: "02",
    label: "ABOUT ME",
    navLabel: "ABOUT",
    subtitle: "Behind The Mask",
    mobileLabel: "ABOUT",
    activeImage: "/images/card-02-real.jpg",
    inactiveImage: "/images/card-02-real.jpg",
    progress: 26,
    metaRight: "ABOUT • 2026",
    bgCamera: { x: -24, y: -12, scale: 1.1 },
  },
  {
    id: 2,
    code: "03 / 06",
    shortCode: "03",
    label: "EXPERIENCE",
    navLabel: "EXPERIENCE",
    subtitle: "Career & Leadership",
    mobileLabel: "EXP",
    activeImage: "/images/card-03-experience.jpg",
    inactiveImage: "/images/card-03-experience.jpg",
    progress: 44,
    metaRight: "CAREER • 2026",
    bgCamera: { x: 16, y: 12, scale: 1.12 },
  },
  {
    id: 3,
    code: "04 / 06",
    shortCode: "04",
    label: "SKILLS & STACK",
    navLabel: "SKILLS",
    subtitle: "Backend & Fullstack",
    mobileLabel: "SKILLS",
    activeImage: "/images/card-03-stack.jpg",
    inactiveImage: "/images/card-03-stack.jpg",
    progress: 62,
    metaRight: "STACK • 2026",
    bgCamera: { x: 20, y: -22, scale: 1.15 },
  },
  {
    id: 4,
    code: "05 / 06",
    shortCode: "05",
    label: "PROJECTS",
    navLabel: "PROJECTS",
    subtitle: "3D Web Gallery",
    mobileLabel: "WORKS",
    activeImage: "/images/card-04-projects.jpg",
    inactiveImage: "/images/card-04-projects.jpg",
    progress: 80,
    metaRight: "WORKS • 2026",
    bgCamera: { x: -14, y: 18, scale: 1.08 },
  },
  {
    id: 5,
    code: "06 / 06",
    shortCode: "06",
    label: "SERVICES & CONTACT",
    navLabel: "CONTACT",
    subtitle: "What I Build & Hire",
    mobileLabel: "HIRE",
    activeImage: "/images/card-01-spider.jpg",
    inactiveImage: "/images/card-01-spider.jpg",
    progress: 96,
    metaRight: "COLLAB • 2026",
    bgCamera: { x: 12, y: -14, scale: 1.09 },
  },
];

const HERO_MASKED_SRC = "/images/hero-masked.png";

const subscribeDesktopQuery = (callback: () => void) => {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(min-width: 768px)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
};

const getDesktopSnapshot = () =>
  typeof window !== "undefined"
    ? window.matchMedia("(min-width: 768px)").matches
    : true;

const getDesktopServerSnapshot = () => true;

export default function HeroPortfolio() {
  const isDesktop = useSyncExternalStore(
    subscribeDesktopQuery,
    getDesktopSnapshot,
    getDesktopServerSnapshot
  );
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(4);
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroHovered, setHeroHovered] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [showStudioIntro, setShowStudioIntro] = useState(true);
  const [studioIntroRunId, setStudioIntroRunId] = useState(0);

  const stageRef = useRef<HTMLElement>(null);
  const heroBoxRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const footerRef = useRef<HTMLDivElement>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const parallaxRafRef = useRef(0);
  const lensRafRef = useRef(0);
  const lensStateRef = useRef({
    targetX: 380,
    targetY: 250,
    currentX: 380,
    currentY: 250,
    targetR: 0,
    currentR: 0,
    active: false,
  });

  const chapter = CHAPTERS[activeChapterIdx] ?? CHAPTERS[0];

  // Accessible Success / Error Toast Feedback (Icon + Text, never color-only)
  const notify = useCallback(
    (message: string, tone: "success" | "error" = "success") => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      setToast({ id: Date.now(), message, tone });
      toastTimerRef.current = setTimeout(() => {
        setToast(null);
      }, 3200);
    },
    []
  );

  // Smooth native window scroll to any chapter on both Desktop & Mobile
  const goToChapter = useCallback((nextIdx: number) => {
    if (nextIdx < 0 || nextIdx >= CHAPTERS.length) return;
    setActiveChapterIdx(nextIdx);
    const target = sectionRefs.current[nextIdx];
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const scrollToFooter = useCallback(() => {
    if (footerRef.current) {
      footerRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  // Unified Scroll-Spy & Live Continuous Scroll Progress for Desktop + Mobile
  useEffect(() => {
    let rafId = 0;

    const updateOnScroll = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0
          ? Math.max(2, Math.min(100, (scrollY / docHeight) * 100))
          : 4;
      setScrollProgress(pct);

      const scrollMarker = scrollY + window.innerHeight * 0.36;
      const isDesk = window.innerWidth >= 768;
      const vh = Math.max(1, window.innerHeight - 88);
      let currentIdx = 0;

      for (let i = 0; i < CHAPTERS.length; i += 1) {
        const el = sectionRefs.current[i];
        if (el) {
          const rect = el.getBoundingClientRect();
          const top = rect.top + scrollY;
          if (top <= scrollMarker) {
            currentIdx = i;
          }
          if (isDesk) {
            const rawP = (rect.top - 88) / vh;
            const clampedP = Math.max(-1.15, Math.min(1.15, rawP));
            const absP = Math.min(1, Math.abs(clampedP));
            el.style.setProperty("--chapter-p", clampedP.toFixed(4));
            el.style.setProperty("--chapter-abs", absP.toFixed(4));
          }
        }
      }
      setActiveChapterIdx((prev) => (prev === currentIdx ? prev : currentIdx));
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(updateOnScroll);
    };

    updateOnScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (parallaxRafRef.current) cancelAnimationFrame(parallaxRafRef.current);
      if (lensRafRef.current) cancelAnimationFrame(lensRafRef.current);
    };
  }, []);

  // Keyboard shortcuts: 1-6 to jump chapters, Escape to close menu
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (e.key === "1") goToChapter(0);
      else if (e.key === "2") goToChapter(1);
      else if (e.key === "3") goToChapter(2);
      else if (e.key === "4") goToChapter(3);
      else if (e.key === "5") goToChapter(4);
      else if (e.key === "6") goToChapter(5);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goToChapter]);

  // On-demand 60fps lerp for Chapter 01 circular spotlight lens reveal (stops automatically when settled)
  const startLensLoop = useCallback(() => {
    if (lensRafRef.current) return;
    const tick = () => {
      const s = lensStateRef.current;
      s.currentX += (s.targetX - s.currentX) * 0.18;
      s.currentY += (s.targetY - s.currentY) * 0.18;
      s.currentR += (s.targetR - s.currentR) * 0.16;

      const settled =
        Math.abs(s.targetX - s.currentX) < 0.2 &&
        Math.abs(s.targetY - s.currentY) < 0.2 &&
        Math.abs(s.targetR - s.currentR) < 0.2;

      if (settled) {
        s.currentX = s.targetX;
        s.currentY = s.targetY;
        s.currentR = s.targetR;
      }

      if (heroBoxRef.current) {
        heroBoxRef.current.style.setProperty(
          "--mx",
          `${s.currentX.toFixed(1)}px`
        );
        heroBoxRef.current.style.setProperty(
          "--my",
          `${s.currentY.toFixed(1)}px`
        );
        heroBoxRef.current.style.setProperty(
          "--mr",
          `${s.currentR.toFixed(1)}px`
        );
        const ringOpacity = Math.min(1, s.currentR / 90);
        heroBoxRef.current.style.setProperty(
          "--ring-opacity",
          ringOpacity.toFixed(3)
        );
      }

      if (!settled) {
        lensRafRef.current = requestAnimationFrame(tick);
      } else {
        lensRafRef.current = 0;
      }
    };
    lensRafRef.current = requestAnimationFrame(tick);
  }, []);

  // Zero-re-render CSS custom property parallax on desktop mousemove
  const handleStageMouseMove = useCallback(
    (e: MouseEvent<HTMLElement>) => {
      if (!isDesktop || !stageRef.current) return;
      const clientX = e.clientX;
      const clientY = e.clientY;
      if (parallaxRafRef.current) return;
      parallaxRafRef.current = requestAnimationFrame(() => {
        parallaxRafRef.current = 0;
        const el = stageRef.current;
        if (!el) return;
        const nx = clientX / window.innerWidth - 0.5;
        const ny = clientY / window.innerHeight - 0.5;
        el.style.setProperty("--px", nx.toFixed(4));
        el.style.setProperty("--py", ny.toFixed(4));
      });
    },
    [isDesktop]
  );

  const handleStageMouseLeave = useCallback(() => {
    if (!stageRef.current) return;
    stageRef.current.style.setProperty("--px", "0");
    stageRef.current.style.setProperty("--py", "0");
  }, []);

  const handleHeroMouseEnter = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      const rect = (
        heroBoxRef.current ?? e.currentTarget
      ).getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const s = lensStateRef.current;
      s.targetX = px;
      s.targetY = py;
      if (s.currentR < 2) {
        s.currentX = px;
        s.currentY = py;
      }
      s.targetR = 148;
      s.active = true;
      setHeroHovered(true);
      startLensLoop();
    },
    [startLensLoop]
  );

  const handleHeroMouseMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      const rect = (
        heroBoxRef.current ?? e.currentTarget
      ).getBoundingClientRect();
      const s = lensStateRef.current;
      s.targetX = e.clientX - rect.left;
      s.targetY = e.clientY - rect.top;
      if (!s.active) {
        s.targetR = 148;
        s.active = true;
        setHeroHovered(true);
      }
      startLensLoop();
    },
    [startLensLoop]
  );

  const handleHeroMouseLeave = useCallback(() => {
    const s = lensStateRef.current;
    s.targetR = 0;
    s.active = false;
    setHeroHovered(false);
    startLensLoop();
  }, [startLensLoop]);

  const handleHeroClick = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      const rect = (
        heroBoxRef.current ?? e.currentTarget
      ).getBoundingClientRect();
      const s = lensStateRef.current;
      if (s.targetR > 10) {
        s.targetR = 0;
        s.active = false;
        setHeroHovered(false);
      } else {
        s.targetX = e.clientX - rect.left;
        s.targetY = e.clientY - rect.top;
        s.targetR = 135;
        s.active = true;
        setHeroHovered(true);
      }
      startLensLoop();
    },
    [startLensLoop]
  );

  const handleTimelineClick = useCallback((e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(
      0,
      Math.min(1, (e.clientX - rect.left) / rect.width)
    );
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: ratio * docHeight, behavior: "smooth" });
  }, []);

  const handleStudioIntroComplete = useCallback(() => {
    setShowStudioIntro(false);
  }, []);

  const replayStudioIntro = useCallback(() => {
    setMenuOpen(false);
    setStudioIntroRunId((n) => n + 1);
    setShowStudioIntro(true);
  }, []);

  const handleCopyEmail = useCallback(() => {
    const email = "emmirfahrezi@gmail.com";
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard
        .writeText(email)
        .then(() => notify(`Copied ${email} to clipboard`, "success"))
        .catch(() => notify(`Contact: ${email}`, "success"));
    } else {
      notify(`Contact: ${email}`, "success");
    }
  }, [notify]);

  return (
    <main
      ref={stageRef}
      onMouseMove={handleStageMouseMove}
      onMouseLeave={handleStageMouseLeave}
      className="relative min-h-dvh w-full overflow-x-clip bg-[#0E0708] select-none"
    >
      {/* 1. Fixed Natural Procedural Cinema Studio Backdrop (Follows Scroll Smoothly) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div
          className="pointer-events-none absolute -inset-8 transition-transform duration-700 ease-out"
          style={{
            transform: `translate3d(calc(${chapter.bgCamera.x}px + var(--px, 0) * -18px), calc(${chapter.bgCamera.y}px + var(--py, 0) * -14px), 0) scale(${chapter.bgCamera.scale})`,
            background:
              "radial-gradient(ellipse 95% 85% at 50% 45%, #1A0A0D 0%, #100608 48%, #090405 100%)",
          }}
        >
          {/* Warm Crimson Studio Rim Light */}
          <div
            className="studio-ambient-drift absolute left-[44%] top-[44%] -translate-x-1/2 -translate-y-1/2 h-[720px] w-[780px] rounded-full transition-opacity duration-700"
            style={{
              opacity: activeChapterIdx === 0 ? 1 : 0.6,
              background:
                "radial-gradient(circle, rgba(196, 36, 34, 0.28) 0%, rgba(122, 16, 20, 0.14) 38%, rgba(58, 8, 12, 0.04) 64%, rgba(0, 0, 0, 0) 78%)",
            }}
          />

          {/* Soft Deep-Garnet Ambient Fill */}
          <div
            className="absolute right-[4%] top-[8%] h-[560px] w-[620px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(154, 24, 28, 0.2) 0%, rgba(74, 10, 14, 0.08) 48%, rgba(0, 0, 0, 0) 76%)",
            }}
          />

          {/* Cool Deep Obsidian Counter-Shadow */}
          <div
            className="absolute -left-[8%] bottom-[-10%] h-[580px] w-[640px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(6, 3, 5, 0.92) 0%, rgba(10, 5, 7, 0.4) 55%, rgba(0, 0, 0, 0) 80%)",
            }}
          />
        </div>

        {/* Subtle Architectural Micro-Dot Grid */}
        <div
          aria-hidden="true"
          className="studio-dot-grid pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="studio-film-grain pointer-events-none hidden md:block absolute inset-0"
        />

        {/* Subtle Natural Edge Vignette */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 88% 84% at 50% 48%, rgba(0,0,0,0) 48%, rgba(8,3,4,0.72) 100%)",
          }}
        />

        {/* Interactive Hero Hover Rim-Light Bloom (Chapter 01) */}
        <div
          className="pointer-events-none absolute left-1/2 top-[48%] -translate-x-[54%] -translate-y-1/2 h-[640px] w-[640px] rounded-full transition-all duration-700"
          style={{
            opacity: activeChapterIdx === 0 ? 1 : 0,
            background: heroHovered
              ? "radial-gradient(circle, rgba(217,56,50,0.3) 0%, rgba(110,12,16,0.12) 50%, rgba(0,0,0,0) 72%)"
              : "radial-gradient(circle, rgba(168,24,26,0.14) 0%, rgba(92,10,12,0.05) 52%, rgba(0,0,0,0) 72%)",
          }}
        />
      </div>

      {/* 2. Sticky Top Navigation Bar (Desktop & Mobile) */}
      <header className="sticky top-0 z-40 w-full border-b border-white/20 bg-[#0E0708]/95 md:bg-[#0E0708]/75 md:backdrop-blur-md">
        <div className="relative mx-auto flex h-16 md:h-[84px] lg:h-[88px] w-full max-w-[1600px] items-center justify-between px-4 md:px-8 lg:px-12 xl:px-14">
          {/* Left: Custom Geometric "E" Monogram Brand */}
          <button
            type="button"
            onClick={() => goToChapter(0)}
            aria-label="Emmir Porto Home"
            className="flex min-h-[44px] items-center gap-3 text-left group cursor-pointer"
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 34 34"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0 md:h-[34px] md:w-[34px] transition-transform duration-300 group-hover:scale-105"
              aria-hidden="true"
            >
              <path
                d="M4 2H31L27 9H12V25H27L31 32H4L2 30V4L4 2Z"
                fill="#E4BE5C"
              />
              <path d="M12 13.5H26L23 20.5H12V13.5Z" fill="#D93832" />
            </svg>
            <span className="h-8 w-px bg-white/25" aria-hidden="true" />
            <span className="flex flex-col leading-tight">
              <span className="text-[14px] lg:text-[15px] font-extrabold tracking-[0.12em] text-[#F4F1EE]">
                EMMIR
              </span>
              <span className="text-[9.5px] font-medium tracking-[0.14em] uppercase text-[#B8B0B2]">
                Fullstack Dev
              </span>
            </span>
          </button>

          {/* Dead Center: 6-Chapter Numbered Editorial Nav (Scroll-Spy Synced) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex absolute left-1/2 top-0 h-full -translate-x-1/2 items-center gap-4 lg:gap-7"
          >
            {CHAPTERS.map((item, idx) => {
              const isActive = idx === activeChapterIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goToChapter(idx)}
                  className={`group relative flex h-full items-center gap-1.5 px-1 text-[12px] lg:text-[13px] tracking-[0.08em] transition-colors duration-300 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "font-bold text-[#F4F1EE]"
                      : "font-medium text-[#B8B0B2] hover:text-[#F4F1EE]"
                  }`}
                >
                  <span
                    className={`text-[10px] font-bold tracking-[0.12em] transition-colors duration-300 ${
                      isActive
                        ? "text-[#F05650]"
                        : "text-[#A69EA0]/70 group-hover:text-[#F05650]"
                    }`}
                  >
                    {item.shortCode}
                  </span>
                  <span>{item.navLabel}</span>
                  <span
                    className={`absolute -bottom-px left-0 h-[2px] bg-[#D93832] transition-all duration-300 ${
                      isActive
                        ? "w-full opacity-100 shadow-[0_0_10px_rgba(217,56,50,0.8)]"
                        : "w-0 opacity-0 group-hover:w-1/2 group-hover:opacity-60"
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right Action Cluster: Clean Hire Me Pill + Menu Button */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => goToChapter(5)}
              className="hidden sm:inline-flex min-h-[40px] items-center gap-2 rounded-[8px] border border-[#D93832]/55 bg-[#D93832]/12 px-4 text-[11px] font-bold tracking-[0.16em] text-[#F4F1EE] transition-all duration-300 hover:border-[#D93832] hover:bg-[#D93832] cursor-pointer"
            >
              <span>HIRE ME</span>
              <span aria-hidden="true" className="text-[12px] leading-none">
                ↗
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className="relative z-40 flex h-11 w-11 flex-col items-center justify-center gap-[6px] rounded-[8px] border border-white/12 bg-white/[0.03] transition-colors hover:border-white/30 hover:bg-white/10 cursor-pointer group"
            >
              <span
                className={`h-[2px] w-[22px] rounded-full bg-[#F4F1EE] transition-all duration-300 ${
                  menuOpen ? "translate-y-[8px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-[2px] w-[16px] self-end mr-[10px] rounded-full bg-[#F05650] transition-all duration-300 ${
                  menuOpen ? "opacity-0" : "group-hover:w-[22px]"
                }`}
              />
              <span
                className={`h-[2px] w-[22px] rounded-full bg-[#F4F1EE] transition-all duration-300 ${
                  menuOpen ? "-translate-y-[8px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* 3. UNIFIED CONTINUOUS VERTICAL SCROLL STAGE (All 6 Chapters — Desktop & Mobile) */}
      <div className="relative z-20 mx-auto w-full max-w-[1600px]">
        {/* Desktop Sticky Left Accordion Focus Rail (Scroll-Spy Synced, Releases Cleanly Before Footer) */}
        <div className="pointer-events-none hidden md:block absolute inset-y-0 left-8 lg:left-12 xl:left-14 z-30 w-[204px] lg:w-[238px] xl:w-[268px]">
          <aside
            aria-label="Portfolio chapters"
            className="pointer-events-auto sticky top-[104px] flex flex-col gap-2 pt-2 pb-16"
          >
            {CHAPTERS.map((item, idx) => {
              const isActive = idx === activeChapterIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goToChapter(idx)}
                  className={`group relative w-full shrink-0 overflow-hidden rounded-[8px] border text-left transition-[height,transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D93832] ${
                    isActive
                      ? "h-[clamp(118px,17vh,168px)] translate-x-2 border-[#D93832] shadow-[0_16px_38px_rgba(217,56,50,0.3)]"
                      : "h-[clamp(40px,5.4vh,50px)] translate-x-0 border-white/12 bg-[#140B0D] hover:translate-x-1 hover:border-white/30"
                  }`}
                >
                  <Image
                    src={isActive ? item.activeImage : item.inactiveImage}
                    alt={item.label}
                    fill
                    sizes="280px"
                    className={`object-cover object-center transition-all duration-500 ${
                      isActive
                        ? "scale-[1.04] brightness-105"
                        : "grayscale brightness-[0.42] group-hover:grayscale-[25%] group-hover:scale-[1.04] group-hover:brightness-[0.72]"
                    }`}
                  />

                  {/* Cinematic Scrim */}
                  <div
                    className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                    style={{
                      background: isActive
                        ? "linear-gradient(180deg, rgba(14,7,8,0.12) 0%, rgba(14,7,8,0.28) 42%, rgba(14,7,8,0.92) 100%)"
                        : "linear-gradient(90deg, rgba(14,7,8,0.92) 0%, rgba(14,7,8,0.68) 58%, rgba(14,7,8,0.45) 100%)",
                    }}
                  />

                  {isActive ? (
                    <>
                      <div className="absolute inset-x-3.5 top-3 flex items-center justify-between">
                        <span className="rounded-[4px] bg-[#D93832] px-2 py-0.5 text-[10px] font-bold tracking-[0.14em] text-[#F4F1EE]">
                          {item.shortCode}
                        </span>
                        <span className="rounded-[4px] border border-white/15 bg-[#0E0708]/70 px-1.5 py-0.5 text-[8.5px] font-bold tracking-[0.14em] text-[#F4F1EE]/85">
                          ACTIVE
                        </span>
                      </div>

                      <div className="absolute inset-x-3.5 bottom-3 flex flex-col">
                        <span className="text-[13px] xl:text-[14px] font-extrabold tracking-[0.08em] uppercase leading-tight text-[#F4F1EE]">
                          {item.label}
                        </span>
                        <span className="mt-1 text-[10.5px] font-medium tracking-[0.04em] text-[#FF8A85]">
                          {item.subtitle}
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="relative z-10 flex h-full items-center gap-2.5 px-3">
                      <span className="shrink-0 rounded-[4px] border border-white/15 bg-[#0E0708]/80 px-1.5 py-0.5 text-[9px] font-bold tracking-[0.14em] text-[#B8B0B2] transition-colors group-hover:border-[#D93832]/60 group-hover:text-[#F4F1EE]">
                        {item.shortCode}
                      </span>
                      <span className="truncate text-[10.5px] xl:text-[11px] font-semibold tracking-[0.09em] uppercase text-[#D6CFD1] transition-colors group-hover:text-[#F4F1EE]">
                        {item.label}
                      </span>
                    </div>
                  )}
                </button>
              );
            })}

            {/* Scroll Hint + Quick Step Controls */}
            <div className="mt-0.5 flex items-center justify-between px-1">
              <span className="text-[9px] font-semibold tracking-[0.18em] text-[#A69EA0]/80">
                ↕ SCROLL TO EXPLORE
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => goToChapter(Math.max(0, activeChapterIdx - 1))}
                  disabled={activeChapterIdx === 0}
                  aria-label="Previous chapter"
                  className="flex h-7 w-7 items-center justify-center rounded-[6px] border border-white/12 bg-[#140B0D]/80 text-[11px] font-bold text-[#C9C1C3] transition-colors hover:border-[#D93832]/60 hover:text-[#F4F1EE] disabled:opacity-25 cursor-pointer disabled:cursor-default"
                >
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() =>
                    goToChapter(
                      Math.min(CHAPTERS.length - 1, activeChapterIdx + 1)
                    )
                  }
                  disabled={activeChapterIdx === CHAPTERS.length - 1}
                  aria-label="Next chapter"
                  className="flex h-7 w-7 items-center justify-center rounded-[6px] border border-white/12 bg-[#140B0D]/80 text-[11px] font-bold text-[#C9C1C3] transition-colors hover:border-[#D93832]/60 hover:text-[#F4F1EE] disabled:opacity-25 cursor-pointer disabled:cursor-default"
                >
                  ↓
                </button>
              </div>
            </div>
          </aside>
        </div>

        {/* =====================================================
            SECTION 01: INTRO HERO (Scrollable Out of View)
           ===================================================== */}
        <section
          ref={(el) => {
            sectionRefs.current[0] = el;
          }}
          id="chapter-0"
          className="scroll-mt-16 md:scroll-mt-[88px] relative flex min-h-[calc(100svh-64px)] md:min-h-[calc(100svh-88px)] w-full flex-col justify-end md:block overflow-hidden px-4 pb-24 pt-6 md:p-0"
        >
          {/* Mobile Unmasked Hero Portrait */}
          <div className="md:hidden css-enter-fade mobile-hero-bottom-blend pointer-events-none absolute left-1/2 top-2 z-10 h-[58svh] max-h-[500px] aspect-[3/4] max-w-[92vw] -translate-x-1/2">
            <div className="hero-float relative h-full w-full">
              <Image
                src="/images/hero-unmasked.png"
                alt="Emmir Fahrezi portrait in red and black Spider-Man suit"
                fill
                priority
                sizes="90vw"
                className="object-contain object-bottom brightness-105 contrast-[1.03] drop-shadow-[0_12px_40px_rgba(0,0,0,0.78)]"
              />
            </div>
          </div>

          {/* Mobile Bottom Scrim for WCAG >= 7:1 Contrast */}
          <div
            aria-hidden="true"
            className="md:hidden pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[340px]"
            style={{
              background:
                "linear-gradient(180deg, rgba(14,7,8,0) 0%, rgba(14,7,8,0.88) 40%, rgba(14,7,8,0.98) 100%)",
            }}
          />

          {/* Desktop Standing Hero with 60fps Circular Spotlight Lens Reveal & Depth Parallax */}
          <div
            style={{ perspective: "1300px" }}
            className="hidden md:block parallax-hero-figure pointer-events-none absolute left-1/2 -bottom-[14%] z-20 -translate-x-[56%] lg:-translate-x-[58%] xl:-translate-x-[57%] h-[112%] aspect-[3/4] max-w-[780px]"
          >
            <div
              ref={heroBoxRef}
              className="relative h-full w-full"
              style={
                {
                  "--mx": "200px",
                  "--my": "180px",
                  "--mr": "0px",
                  "--ring-opacity": "0",
                } as React.CSSProperties
              }
            >
              {/* Interactive Spotlight Hitbox */}
              <div
                onMouseEnter={handleHeroMouseEnter}
                onMouseLeave={handleHeroMouseLeave}
                onMouseMove={handleHeroMouseMove}
                onClick={handleHeroClick}
                aria-label="Hover to reveal face beneath Spider-Man mask"
                className="pointer-events-auto absolute inset-x-[15%] top-[6%] bottom-[18%] z-30 cursor-crosshair"
              />
              <div
                className="relative h-full w-full transition-transform duration-300 ease-out"
                style={{
                  transform: `translate3d(calc(var(--px, 0) * 16px), calc(var(--py, 0) * 10px), 0) scale(${
                    heroHovered ? 1.018 : 1
                  })`,
                }}
              >
                <div className="hero-float relative h-full w-full">
                  {/* Masked Base Layer */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      maskImage:
                        "radial-gradient(circle var(--mr) at var(--mx) var(--my), transparent 58%, rgba(0,0,0,0.35) 80%, #000 100%)",
                      WebkitMaskImage:
                        "radial-gradient(circle var(--mr) at var(--mx) var(--my), transparent 58%, rgba(0,0,0,0.35) 80%, #000 100%)",
                    }}
                  >
                    <Image
                      src={HERO_MASKED_SRC}
                      alt="Masked Spider-Man hero default state"
                      fill
                      priority
                      sizes="780px"
                      className="object-contain object-bottom drop-shadow-[0_12px_40px_rgba(0,0,0,0.78)]"
                    />
                  </div>

                  {/* Unmasked Reveal Layer */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      maskImage:
                        "radial-gradient(circle var(--mr) at var(--mx) var(--my), #000 58%, rgba(0,0,0,0.65) 80%, transparent 100%)",
                      WebkitMaskImage:
                        "radial-gradient(circle var(--mr) at var(--mx) var(--my), #000 58%, rgba(0,0,0,0.65) 80%, transparent 100%)",
                    }}
                  >
                    <Image
                      src="/images/hero-unmasked.png"
                      alt="Emmir Fahrezi unmasked portrait revealed through hover spotlight"
                      fill
                      priority
                      sizes="780px"
                      className="object-contain object-bottom brightness-105 contrast-[1.03] drop-shadow-[0_12px_40px_rgba(217,56,50,0.3)]"
                    />
                  </div>

                  {/* Glowing Crimson Lens Ring */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute rounded-full border border-[#D93832]/50"
                    style={{
                      left: "var(--mx)",
                      top: "var(--my)",
                      width: "calc(var(--mr) * 1.85)",
                      height: "calc(var(--mr) * 1.85)",
                      transform: "translate(-50%, -50%)",
                      opacity: "var(--ring-opacity)",
                      boxShadow:
                        "0 0 28px rgba(217, 56, 50, 0.28), inset 0 0 24px rgba(217, 56, 50, 0.16)",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Hero Editorial Copy (Mobile bottom stack / Desktop right column with Counter-Parallax) */}
          <div className="parallax-hero-copy relative z-20 md:pointer-events-none md:absolute md:inset-y-0 md:right-10 lg:right-[4.5%] xl:right-[4.8%] flex flex-col justify-end md:justify-between w-full md:w-[360px] lg:w-[410px] xl:w-[444px]">
            <div className="css-enter css-enter-d1 md:mt-[17vh] lg:mt-[20vh] max-w-[440px]">
              <p className="text-[19px] sm:text-[26px] lg:text-[34px] xl:text-[38px] font-light leading-[1.16] tracking-[0.03em] text-[#F4F1EE]">
                &ldquo;WITH GREAT CODE
                <br />
                COMES GREAT
              </p>
              <p className="text-[21px] sm:text-[28px] lg:text-[36px] xl:text-[40px] font-extrabold leading-[1.14] tracking-[0.04em] text-[#D93832]">
                EXPERIENCE&rdquo;
              </p>
            </div>

            <div className="css-enter css-enter-d2 mt-4 md:mt-0 md:mb-[88px] lg:mb-[104px] md:pl-8 lg:pl-14 xl:pl-[72px]">
              <p className="text-[9.5px] lg:text-[10.5px] font-bold tracking-[0.22em] md:tracking-[0.26em] text-[#D8CA72]/90">
                VERCEL CODING UNIVERSE PRESENTS
              </p>
              <p className="mt-1 text-[12px] lg:text-[15px] xl:text-[16px] font-medium tracking-[0.08em] text-[#D0C9CB]">
                PERSONAL PORTFOLIO :
              </p>
              <h1 className="mt-0.5 text-[26px] sm:text-[34px] lg:text-[38px] xl:text-[42px] font-extrabold leading-[1.1] tracking-[0.02em] text-[#F4F1EE] whitespace-nowrap">
                EMMIR FAHREZI
              </h1>
              <p className="mt-1.5 flex items-center gap-2 text-[13px] lg:text-[14px] xl:text-[15px] tracking-[0.08em]">
                <span className="font-bold text-[#F05650]">FULLSTACK</span>
                <span className="font-normal text-[#F4F1EE]/90">DEVELOPER</span>
              </p>

              <button
                type="button"
                onClick={() => goToChapter(1)}
                className="pointer-events-auto css-enter css-enter-d3 mt-5 inline-flex min-h-[40px] items-center gap-2 rounded-[8px] border border-white/15 bg-[#181113]/80 px-3.5 text-[10.5px] font-bold tracking-[0.18em] text-[#D6CFD1] transition-colors hover:border-[#D93832] hover:text-[#F4F1EE] cursor-pointer"
              >
                <span>SCROLL TO EXPLORE</span>
                <span aria-hidden="true" className="text-[#F05650]">
                  ↓
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 02: ABOUT ME */}
        <section
          ref={(el) => {
            sectionRefs.current[1] = el;
          }}
          id="chapter-1"
          className="chapter-horizon-seam cinema-stage-perspective scroll-mt-16 md:scroll-mt-[88px] relative w-full overflow-x-clip"
        >
          <AboutChapter />
        </section>

        {/* SECTION 03: EXPERIENCE */}
        <section
          ref={(el) => {
            sectionRefs.current[2] = el;
          }}
          id="chapter-2"
          className="chapter-horizon-seam cinema-stage-perspective scroll-mt-16 md:scroll-mt-[88px] relative w-full overflow-x-clip"
        >
          <ExperienceChapter />
        </section>

        {/* SECTION 04: SKILLS & STACK */}
        <section
          ref={(el) => {
            sectionRefs.current[3] = el;
          }}
          id="chapter-3"
          className="chapter-horizon-seam cinema-stage-perspective scroll-mt-16 md:scroll-mt-[88px] relative w-full overflow-x-clip"
        >
          <SkillsChapter />
        </section>

        {/* SECTION 05: FEATURED PROJECTS (Sticky Runway — NO transform/overflow on ancestor) */}
        <section
          ref={(el) => {
            sectionRefs.current[4] = el;
          }}
          id="chapter-4"
          className="chapter-horizon-seam scroll-mt-16 md:scroll-mt-[88px] relative w-full"
        >
          <ProjectsWebGallery onNotify={notify} />
        </section>

        {/* SECTION 06: SERVICES & CONTACT */}
        <section
          ref={(el) => {
            sectionRefs.current[5] = el;
          }}
          id="chapter-5"
          className="chapter-horizon-seam cinema-stage-perspective scroll-mt-16 md:scroll-mt-[88px] relative w-full overflow-x-clip"
        >
          <ContactServicesChapter
            onCopyEmail={handleCopyEmail}
            onNotify={notify}
          />
        </section>
      </div>

      {/* 4. Full-Width Inline End-Credits Footer (Scrollable Bottom for Desktop & Mobile) */}
      <div ref={footerRef} className="relative z-20 w-full">
        <PortfolioFooter
          chapters={CHAPTERS}
          activeChapterIdx={activeChapterIdx}
          onSelectChapter={goToChapter}
          onCopyEmail={handleCopyEmail}
          onReplayIntro={replayStudioIntro}
          variant="inline"
        />
      </div>

      {/* 5A. Desktop Fixed Bottom Scroll Progress & Cinema Dock */}
      <div className="hidden md:block fixed bottom-0 inset-x-0 z-30 border-t border-white/12 bg-[#0E0708]/88 backdrop-blur-md">
        <div className="mx-auto w-full max-w-[1600px] px-8 lg:px-12 xl:px-14 pb-2.5 pt-1">
          {/* Interactive Live Scroll Progress Scrubber */}
          <div
            role="slider"
            tabIndex={0}
            aria-label="Page scroll progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(scrollProgress)}
            onClick={handleTimelineClick}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                goToChapter(Math.min(CHAPTERS.length - 1, activeChapterIdx + 1));
              } else if (e.key === "ArrowLeft") {
                goToChapter(Math.max(0, activeChapterIdx - 1));
              }
            }}
            className="relative flex h-6 w-full cursor-pointer items-center group"
          >
            <div className="h-[2px] w-full bg-white/30" />
            <div
              className="absolute left-0 h-[3px] bg-[#D93832] transition-[width] duration-150 ease-out"
              style={{ width: `${scrollProgress}%` }}
            />
            <div
              className="absolute h-[12px] w-[12px] -translate-x-1/2 rounded-full bg-[#D93832] shadow-[0_0_12px_rgba(217,56,50,0.85)] transition-[left,transform] duration-150 ease-out group-hover:scale-125"
              style={{ left: `${scrollProgress}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-[13px] lg:text-[14px] font-semibold tracking-[0.04em] text-[#F4F1EE]">
            <div className="flex items-center gap-3.5">
              <span>{chapter.code}</span>
              <span className="h-3.5 w-px bg-white/25" aria-hidden="true" />
              <button
                type="button"
                onClick={replayStudioIntro}
                title="Replay Vercel Studios Intro"
                className="group inline-flex items-center gap-2 rounded-[6px] px-2 py-0.5 transition-colors hover:bg-white/[0.08] cursor-pointer"
              >
                <Image
                  src="/images/vercel-studios-logo.png"
                  alt="Vercel Studios"
                  width={1217}
                  height={273}
                  className="h-[14px] lg:h-[16px] w-auto object-contain opacity-90 mix-blend-screen transition-opacity group-hover:opacity-100"
                />
                <span className="hidden lg:inline text-[9.5px] font-semibold tracking-[0.16em] text-[#A69EA0] transition-colors group-hover:text-[#E4BE5C]">
                  REPLAY
                </span>
              </button>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="hidden lg:flex items-center gap-3 text-[11px] font-semibold tracking-[0.14em] text-[#B8B0B2]">
                <a
                  href="https://github.com/emmirfahrezi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#F4F1EE]"
                >
                  GITHUB
                </a>
                <span className="text-white/25">/</span>
                <a
                  href="https://www.linkedin.com/in/emmir-fahrezi-a939b9281/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#F4F1EE]"
                >
                  LINKEDIN
                </a>
                <span className="text-white/25">/</span>
                <a
                  href="https://www.instagram.com/_emmir0/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#F4F1EE]"
                >
                  IG
                </a>
              </div>

              <span
                className="hidden lg:inline-block h-3.5 w-px bg-white/25"
                aria-hidden="true"
              />

              <button
                type="button"
                onClick={scrollToFooter}
                className="inline-flex items-center gap-1.5 rounded-[6px] border border-white/15 bg-[#140B0D]/80 px-2.5 py-1 text-[10px] font-bold tracking-[0.16em] text-[#D6CFD1] transition-colors hover:border-[#D93832]/70 hover:text-[#F4F1EE] cursor-pointer"
              >
                <span>CREDITS</span>
                <span aria-hidden="true">↓</span>
              </button>

              <span className="hidden xl:inline text-[13px] text-[#C9C1C3]">
                {chapter.metaRight}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 5B. Mobile Bottom Chapter Navigation Dock (6-Col Grid, 44px Tall Touch Targets) */}
      <nav
        aria-label="Mobile chapters"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-white/15 bg-[#0E0708]/[0.97] px-2 py-2"
      >
        <div className="grid grid-cols-6 gap-1">
          {CHAPTERS.map((item, idx) => {
            const isActive = idx === activeChapterIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => goToChapter(idx)}
                className={`flex min-h-[44px] flex-col items-center justify-center rounded-[8px] px-0.5 leading-tight transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#D93832] font-bold text-[#F4F1EE] shadow-[0_4px_14px_rgba(217,56,50,0.4)]"
                    : "bg-[#181113] font-semibold text-[#C9C1C3] hover:text-[#F4F1EE]"
                }`}
              >
                <span className="text-[8.5px] opacity-80">{item.shortCode}</span>
                <span className="text-[8.5px] tracking-[0.04em]">
                  {item.mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* 6. Accessible Success / Error Toast Notification */}
      {toast && (
        <div
          key={toast.id}
          role="status"
          aria-live="polite"
          className={`animate-chapter-in fixed bottom-20 md:bottom-20 right-4 md:right-8 z-50 flex items-center gap-3 rounded-[8px] border px-4 py-3 shadow-[0_16px_40px_rgba(0,0,0,0.75)] backdrop-blur-xl ${
            toast.tone === "success"
              ? "border-[#4ADE80]/50 bg-[#0C1F14]/95 text-[#D8F5E3]"
              : "border-[#F87171]/50 bg-[#240C0E]/95 text-[#FDE2E2]"
          }`}
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-[12px] font-bold">
            {toast.tone === "success" ? "✓" : "✕"}
          </span>
          <span className="text-[13px] font-medium">{toast.message}</span>
        </div>
      )}

      {/* 7. Slide-Over Navigation Drawer */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div
          onClick={() => setMenuOpen(false)}
          className="absolute inset-0 bg-black/75 md:backdrop-blur-sm"
        />
        <div
          className={`absolute right-0 top-0 flex h-full w-full max-w-[360px] flex-col justify-between border-l border-white/15 bg-[#140B0D]/[0.97] p-8 pt-24 transition-transform duration-300 ease-out ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
            className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-[8px] text-[#C9C1C3] transition-colors hover:bg-white/10 hover:text-[#F4F1EE] cursor-pointer"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>

          <div className="flex flex-col gap-2">
            <p className="mb-1 text-[11px] font-bold tracking-[0.22em] text-[#F05650]">
              CHAPTERS
            </p>
            {CHAPTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  goToChapter(item.id);
                  setMenuOpen(false);
                }}
                className={`flex min-h-[44px] items-center gap-4 rounded-[8px] px-3 text-left text-[17px] tracking-[0.04em] transition-colors cursor-pointer ${
                  activeChapterIdx === item.id
                    ? "bg-[#D93832]/15 font-semibold text-[#F05650]"
                    : "font-light text-[#F4F1EE] hover:bg-white/5 hover:text-[#F05650]"
                }`}
              >
                <span className="text-[11px] font-bold text-[#A69EA0]">
                  {item.shortCode}
                </span>
                <span>{item.label}</span>
              </button>
            ))}

            <div className="mt-2 border-t border-white/12 pt-3">
              <Link
                href="/projects"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center justify-between rounded-[8px] border border-white/15 bg-[#181113] px-3.5 text-[12px] font-bold tracking-[0.14em] text-[#F4F1EE] transition-colors hover:border-[#D93832] hover:text-[#FF8A85]"
              >
                <span>PROJECT ARCHIVE PAGE</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="border-t border-white/15 pt-5">
            <div className="mb-4 flex items-center justify-between rounded-[8px] border border-[#E4BE5C]/25 bg-black/70 px-3 py-2.5">
              <div className="flex flex-col">
                <Image
                  src="/images/vercel-studios-logo.png"
                  alt="Vercel Studios"
                  width={1217}
                  height={273}
                  className="h-[18px] w-auto object-contain"
                />
                <span className="mt-1 text-[8.5px] font-bold tracking-[0.2em] text-[#B8B09A]">
                  VERCEL CODING UNIVERSE
                </span>
              </div>
              <button
                type="button"
                onClick={replayStudioIntro}
                className="min-h-[36px] rounded-[6px] border border-white/15 bg-white/[0.04] px-2.5 text-[9.5px] font-bold tracking-[0.14em] text-[#F4F1EE] transition-colors hover:border-[#E4BE5C] hover:text-[#E4BE5C] cursor-pointer"
              >
                ↻ INTRO
              </button>
            </div>

            <p className="text-[13px] font-bold tracking-[0.06em] text-[#F4F1EE]">
              EMMIR FAHREZI
            </p>
            <p className="mt-1 text-[13px] text-[#C9C1C3]">
              Fullstack Developer
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2">
              <a
                href="https://github.com/emmirfahrezi"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[40px] items-center justify-center rounded-[8px] border border-white/15 bg-[#181113] text-[11px] font-semibold tracking-[0.08em] text-[#F4F1EE] transition-colors hover:border-[#D93832]"
              >
                GITHUB
              </a>
              <a
                href="https://www.linkedin.com/in/emmir-fahrezi-a939b9281/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[40px] items-center justify-center rounded-[8px] border border-white/15 bg-[#181113] text-[11px] font-semibold tracking-[0.08em] text-[#F4F1EE] transition-colors hover:border-[#D93832]"
              >
                LINKEDIN
              </a>
              <a
                href="https://www.instagram.com/_emmir0/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[40px] items-center justify-center rounded-[8px] border border-white/15 bg-[#181113] text-[11px] font-semibold tracking-[0.08em] text-[#F4F1EE] transition-colors hover:border-[#D93832]"
              >
                IG
              </a>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#D93832] px-4 text-[12px] font-bold tracking-[0.14em] text-[#F4F1EE] transition-colors hover:bg-[#E6453F] cursor-pointer"
            >
              COPY CONTACT EMAIL
            </button>
          </div>
        </div>
      </div>

      {/* 8. VERCEL STUDIOS — Vercel Coding Universe Opening Cinema Splash */}
      {showStudioIntro && (
        <VercelStudiosIntro
          key={studioIntroRunId}
          onComplete={handleStudioIntroComplete}
        />
      )}
    </main>
  );
}
