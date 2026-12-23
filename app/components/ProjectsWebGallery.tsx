"use client";

import Image from "next/image";
import { useState, useRef, useCallback, type WheelEvent } from "react";

export interface ProjectPrint {
  id: number;
  code: string;
  shortTitle: string;
  fullTitle: string;
  meta: string;
  category: "FULLSTACK" | "3D & UI" | "MOBILE";
  description: string;
  tags: string[];
  image: string;
  demoUrl: string;
  repoUrl: string;
}

interface ProjectsWebGalleryProps {
  onNotify?: (message: string, tone?: "success" | "error") => void;
}

const FILTERS = ["ALL", "FULLSTACK", "3D & UI", "MOBILE"] as const;
type FilterType = (typeof FILTERS)[number];

const PROJECTS: ProjectPrint[] = [
  {
    id: 0,
    code: "01",
    shortTitle: "01 — WEDDING APP",
    fullTitle: "LUXURY WEDDING APP",
    meta: "NEXT.JS  •  SUPABASE  •  ADMIN",
    category: "FULLSTACK",
    description:
      "Mobile-first digital wedding invitation platform featuring realtime RSVP, PIN-protected admin dashboard, guest import, and WA/IG sharing.",
    tags: ["NEXT.JS", "SUPABASE", "TAILWIND"],
    image: "/images/proj-01-app.jpg",
    demoUrl: "#wedding-demo",
    repoUrl: "#wedding-code",
  },
  {
    id: 1,
    code: "02",
    shortTitle: "02 — EMMIR PORTO",
    fullTitle: "EMMIR PORTO",
    meta: "NEXT.JS 16  •  FULLSTACK  •  3D UI",
    category: "3D & UI",
    description:
      "Cinematic Spider-Man themed fullstack portfolio with interactive circular lens mask reveal, 3D chapter transitions, and spider-web gallery.",
    tags: ["NEXT.JS 16", "TYPESCRIPT", "TAILWIND"],
    image: "/images/proj-02-porto.jpg",
    demoUrl: "#porto-demo",
    repoUrl: "#porto-code",
  },
  {
    id: 2,
    code: "03",
    shortTitle: "03 — CLOUD SAAS",
    fullTitle: "CLOUD SAAS ANALYTICS",
    meta: "TYPESCRIPT  •  POSTGRESQL  •  API",
    category: "FULLSTACK",
    description:
      "High-throughput SaaS analytics dashboard with role-based access control, PostgreSQL telemetry pipelines, and sub-second edge caching.",
    tags: ["TYPESCRIPT", "POSTGRESQL", "NODE.JS"],
    image: "/images/proj-03-saas.jpg",
    demoUrl: "#saas-demo",
    repoUrl: "#saas-code",
  },
  {
    id: 3,
    code: "04",
    shortTitle: "04 — AI WORKSPACE",
    fullTitle: "AI AGENT WORKSPACE",
    meta: "NODE.JS  •  REALTIME  •  NEXT.JS",
    category: "3D & UI",
    description:
      "Collaborative AI productivity suite with streaming tool execution, real-time document sync, and modular plugin architecture.",
    tags: ["REACT 19", "NODE.JS", "REALTIME"],
    image: "/images/proj-04-ai.jpg",
    demoUrl: "#ai-demo",
    repoUrl: "#ai-code",
  },
];

export default function ProjectsWebGallery({
  onNotify,
}: ProjectsWebGalleryProps) {
  const [filter, setFilter] = useState<FilterType>("ALL");
  const [activeIdx, setActiveIdx] = useState(1);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [loadedMap, setLoadedMap] = useState<Record<number, boolean>>({});
  const [errorMap, setErrorMap] = useState<Record<number, boolean>>({});
  const wheelLockRef = useRef(0);

  const visibleProjects =
    filter === "ALL"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);
  const visibleCount = visibleProjects.length;

  const safeIdx =
    visibleCount === 0 ? 0 : Math.min(activeIdx, visibleCount - 1);
  const activeProject = visibleProjects[safeIdx] ?? null;

  const handleFilterChange = useCallback((next: FilterType) => {
    setFilter(next);
    setActiveIdx(next === "ALL" ? 1 : 0);
  }, []);

  const stepProject = useCallback(
    (dir: 1 | -1) => {
      if (visibleCount <= 1) return;
      setActiveIdx((prev) => {
        const clamped = Math.min(prev, visibleCount - 1);
        return Math.max(0, Math.min(visibleCount - 1, clamped + dir));
      });
    },
    [visibleCount]
  );

  const handleWheel = useCallback(
    (e: WheelEvent<HTMLDivElement>) => {
      if (visibleCount <= 1) return;
      const now = Date.now();
      if (now - wheelLockRef.current < 260) return;
      if (Math.abs(e.deltaY) < 12) return;
      wheelLockRef.current = now;
      stepProject(e.deltaY > 0 ? 1 : -1);
    },
    [stepProject, visibleCount]
  );

  return (
    <div
      onWheel={handleWheel}
      className="animate-chapter-in relative h-full w-full overflow-y-auto md:overflow-hidden"
    >
      {/* 60% Neutral Dark Gallery Wash & Crimson Backlight */}
      <div
        className="pointer-events-none fixed md:absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(14,7,8,0.88) 0%, rgba(16,7,9,0.66) 50%, rgba(14,7,8,0.82) 100%)",
        }}
      />
      <div
        className="pointer-events-none hidden md:block absolute right-[10%] top-[12%] h-[540px] w-[580px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(217,56,50,0.24) 0%, rgba(122,13,16,0.1) 50%, rgba(0,0,0,0) 75%)",
        }}
      />

      <span
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute left-[29%] top-[-6px] text-[200px] xl:text-[220px] font-extrabold leading-none tracking-[-0.04em] text-[#F4F1EE]/[0.035]"
      >
        04
      </span>

      {/* Desktop Diagonal Spider-Web Clothesline SVG */}
      <svg
        viewBox="0 0 1440 760"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute inset-0 z-10 h-full w-full"
      >
        <g stroke="rgba(244,241,238,0.15)" strokeWidth="1">
          <path d="M1200 0 L1440 0" />
          <path d="M1440 0 L1240 160" />
          <path d="M1440 0 L1310 240" />
          <path d="M1440 0 L1395 290" />
          <path d="M1360 0 Q1375 52 1440 82" />
          <path d="M1295 0 Q1325 98 1440 156" />
          <path d="M1230 0 Q1282 148 1440 232" />
        </g>
        <g stroke="rgba(244,241,238,0.13)" strokeWidth="1">
          <path d="M975 130 Q1210 115 1440 148" />
          <path d="M1115 320 Q1280 308 1440 344" />
          <path d="M1240 495 Q1345 492 1440 520" />
        </g>
        <path
          d="M875 0 Q1040 185 1170 355 Q1275 500 1375 660"
          stroke="rgba(244,241,238,0.2)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M875 0 Q1040 185 1170 355 Q1275 500 1375 660"
          stroke="rgba(244,241,238,0.88)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>

      {/* =========================================================
          MOBILE LAYOUT (< md): 4-Col Stack with 3D Web Card + Details
         ========================================================= */}
      <div className="relative z-20 flex flex-col gap-6 px-4 pt-6 pb-28 md:hidden">
        <div>
          <p className="text-[12px] font-bold tracking-[0.22em] text-[#F05650]">
            04 &nbsp;/&nbsp; SELECTED WORKS
          </p>
          <h1 className="mt-1 text-[28px] font-extrabold leading-tight text-[#F4F1EE]">
            FEATURED PROJECTS
          </h1>
        </div>

        {/* Category Filter Tabs (44px Touch Height) */}
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const isSel = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => handleFilterChange(f)}
                className={`min-h-[44px] rounded-[8px] border px-3.5 text-[11px] font-bold tracking-[0.12em] transition-colors cursor-pointer ${
                  isSel
                    ? "border-[#D93832] bg-[#D93832] text-[#F4F1EE]"
                    : "border-white/15 bg-[#181113] text-[#C9C1C3] hover:border-white/35"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>

        {/* Mobile Empty State vs Active 3D Hanging Card */}
        {!activeProject ? (
          <div className="flex flex-col items-center gap-4 rounded-[8px] border border-white/15 bg-[#181113] p-8 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#241315] text-[20px] text-[#F05650]">
              ◌
            </span>
            <div>
              <p className="text-[16px] font-bold text-[#F4F1EE]">
                No {filter} projects published yet
              </p>
              <p className="mt-1 text-[14px] leading-[1.5] text-[#C9C1C3]">
                Mobile case studies are currently in production. Reset the
                filter to view all live builds.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleFilterChange("ALL")}
              className="min-h-[44px] rounded-[8px] bg-[#D93832] px-6 text-[12px] font-bold tracking-[0.14em] text-[#F4F1EE] cursor-pointer"
            >
              RESET FILTER
            </button>
          </div>
        ) : (
          <>
            {/* Mobile Spider-Web Hanging Sheet Preview */}
            <div className="relative py-4">
              <svg
                viewBox="0 0 360 80"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 inset-x-0 w-full h-20"
              >
                <path
                  d="M0 16 Q180 42 360 66"
                  stroke="rgba(244,241,238,0.75)"
                  strokeWidth="1.5"
                />
              </svg>

              <div
                style={{ perspective: "900px" }}
                className="relative mx-auto w-full max-w-[320px]"
              >
                <div
                  className="relative rounded-[8px] bg-[#F6F3EF] p-3 ring-2 ring-[#D93832]/80 shadow-[0_20px_44px_rgba(0,0,0,0.8)]"
                  style={{ transform: "rotateY(-8deg) rotateX(3deg)" }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 -top-2.5 h-3.5 w-3.5 -translate-x-1/2 rounded-full border border-white bg-[#D93832] shadow-[0_0_12px_rgba(217,56,50,0.9)]"
                  />
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#140B0C]">
                    <Image
                      src={activeProject.image}
                      alt={activeProject.fullTitle}
                      fill
                      sizes="320px"
                      className="object-cover"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between px-1">
                    <div>
                      <p className="text-[12px] font-extrabold text-[#140D0F]">
                        {activeProject.shortTitle}
                      </p>
                      <p className="text-[9px] font-bold tracking-[0.12em] text-[#C82E29]">
                        {activeProject.meta}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile 44x44px Next/Prev Controls */}
              {visibleProjects.length > 1 && (
                <div className="mt-5 flex items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => stepProject(-1)}
                    disabled={safeIdx === 0}
                    aria-label="Previous project"
                    className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-white/20 bg-[#181113] text-[#F4F1EE] disabled:opacity-30 cursor-pointer"
                  >
                    ←
                  </button>
                  <span className="text-[12px] font-bold tracking-[0.16em] text-[#C9C1C3]">
                    0{safeIdx + 1} / 0{visibleProjects.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => stepProject(1)}
                    disabled={safeIdx === visibleProjects.length - 1}
                    aria-label="Next project"
                    className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-white/20 bg-[#181113] text-[#F4F1EE] disabled:opacity-30 cursor-pointer"
                  >
                    →
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Project Info & 44px Primary/Secondary CTAs */}
            <div className="rounded-[8px] border border-white/12 bg-[#181113]/90 p-5">
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#F05650]">
                PRINT {activeProject.code} &nbsp;/&nbsp; 0
                {visibleProjects.length} &nbsp;•&nbsp; FOCUSED
              </p>
              <h2 className="mt-1.5 text-[22px] font-extrabold text-[#F4F1EE]">
                {activeProject.fullTitle}
              </h2>
              <p className="mt-2.5 text-[14px] leading-[1.6] text-[#C9C1C3]">
                {activeProject.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {activeProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-[4px] border border-white/15 bg-[#0E0708] px-2.5 py-1.5 text-[11px] font-semibold tracking-[0.1em] text-[#D6CFD1]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onNotify?.(
                      `Opening live preview for ${activeProject.fullTitle}`,
                      "success"
                    )
                  }
                  className="min-h-[44px] rounded-[8px] bg-[#D93832] px-4 text-[12px] font-bold tracking-[0.12em] text-[#F4F1EE] shadow-[0_6px_18px_rgba(217,56,50,0.35)] cursor-pointer"
                >
                  LIVE DEMO ↗
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onNotify?.(
                      `Repository link ready for ${activeProject.fullTitle}`,
                      "success"
                    )
                  }
                  className="min-h-[44px] rounded-[8px] border border-white/25 bg-transparent px-4 text-[12px] font-semibold tracking-[0.12em] text-[#F4F1EE] cursor-pointer"
                >
                  SOURCE CODE
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* =========================================================
          DESKTOP LAYOUT (>= md): Left-Center Spotlight + Right 3D Web
         ========================================================= */}
      <section className="hidden md:flex flex-col absolute left-[256px] lg:left-[312px] xl:left-[368px] top-[24px] lg:top-[36px] xl:top-[44px] z-20 w-[330px] lg:w-[366px] xl:w-[392px]">
        <p className="text-[12px] font-bold tracking-[0.22em] text-[#F05650]">
          04 &nbsp;/&nbsp; SELECTED WORKS
        </p>
        <p className="mt-1.5 text-[28px] lg:text-[32px] font-light leading-[1.12] tracking-[0.04em] text-[#F4F1EE]">
          FEATURED
        </p>
        <h1 className="text-[32px] lg:text-[38px] xl:text-[42px] font-extrabold leading-[1.08] tracking-[0.02em] text-[#F4F1EE]">
          PROJECTS
        </h1>
        <span className="mt-3 h-[3px] w-12 rounded-full bg-[#D93832]" />

        {/* Progressive Filter Pills (Minimal Cognitive Load, 8pt Spacing) */}
        <div className="mt-4 flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const isSel = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => handleFilterChange(f)}
                className={`rounded-[4px] border px-2.5 py-1.5 text-[10px] font-bold tracking-[0.14em] transition-colors cursor-pointer ${
                  isSel
                    ? "border-[#D93832] bg-[#D93832]/20 text-[#F4F1EE]"
                    : "border-white/15 bg-[#181113] text-[#B8B0B2] hover:border-white/35 hover:text-[#F4F1EE]"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>

        <div className="my-4 h-px w-full bg-white/12" />

        {/* Empty State vs Active Project Spotlight */}
        {!activeProject ? (
          <div className="animate-chapter-in rounded-[8px] border border-white/15 bg-[#181113]/90 p-6">
            <p className="text-[12px] font-bold tracking-[0.18em] text-[#F05650]">
              ◌ &nbsp;EMPTY CATEGORY
            </p>
            <h2 className="mt-2 text-[20px] font-extrabold text-[#F4F1EE]">
              No {filter} builds yet
            </h2>
            <p className="mt-2 text-[14px] leading-[1.6] text-[#C9C1C3]">
              Native mobile apps are currently in progress. Reset the filter to
              explore published fullstack &amp; 3D web projects.
            </p>
            <button
              type="button"
              onClick={() => handleFilterChange("ALL")}
              className="mt-5 min-h-[44px] rounded-[8px] bg-[#D93832] px-5 text-[11px] font-bold tracking-[0.16em] text-[#F4F1EE] transition-colors hover:bg-[#E6453F] cursor-pointer"
            >
              RESET FILTER
            </button>
          </div>
        ) : (
          <div key={activeProject.id} className="animate-chapter-in">
            <p className="text-[11px] font-bold tracking-[0.2em] text-[#F05650]">
              PRINT {activeProject.code} &nbsp;/&nbsp; 0{visibleProjects.length}{" "}
              &nbsp;•&nbsp; FOCUSED
            </p>
            <h2 className="mt-2 text-[22px] xl:text-[26px] font-extrabold leading-tight tracking-[0.02em] text-[#F4F1EE]">
              {activeProject.fullTitle}
            </h2>
            <p className="mt-3 max-w-[52ch] text-[14px] leading-[1.6] text-[#C9C1C3]">
              {activeProject.description}
            </p>

            {/* Tech Stack Tags (4px Consistent Tag Radius) */}
            <div className="mt-4 flex flex-wrap gap-2">
              {activeProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-[4px] border border-white/15 bg-[#181113] px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#D6CFD1]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Clear Hierarchy: 1 Solid Primary CTA + 1 Outline Secondary (44px Tall, 8px Radius) */}
            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onNotify?.(
                    `Opening live preview for ${activeProject.fullTitle}`,
                    "success"
                  )
                }
                className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] bg-[#D93832] px-5 text-[11px] font-bold tracking-[0.18em] text-[#F4F1EE] shadow-[0_6px_18px_rgba(217,56,50,0.35)] transition-all duration-200 hover:bg-[#E6453F] cursor-pointer"
              >
                LIVE DEMO ↗
              </button>
              <button
                type="button"
                onClick={() =>
                  onNotify?.(
                    `Source repository ready for ${activeProject.fullTitle}`,
                    "success"
                  )
                }
                className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] border border-white/25 bg-[#181113]/60 px-5 text-[11px] font-semibold tracking-[0.18em] text-[#F4F1EE] transition-all duration-200 hover:border-white/45 hover:bg-white/10 cursor-pointer"
              >
                SOURCE CODE
              </button>
            </div>
          </div>
        )}

        <p className="mt-6 xl:mt-8 text-[11px] font-medium tracking-[0.16em] text-[#A69EA0]">
          ↕ &nbsp;SCROLL WEB LINE OR CLICK PRINTS
        </p>
      </section>

      {/* Desktop Right 3D Perspective Diagonal Spider-Web Hanging Sheets */}
      {visibleProjects.length > 0 && (
        <div
          className="hidden md:block absolute inset-y-0 right-0 z-20 w-[46%] lg:w-[44%] pointer-events-none"
          style={{
            perspective: "1100px",
            perspectiveOrigin: "30% 45%",
          }}
        >
          <div
            className="relative h-full w-full"
            style={{ transformStyle: "preserve-3d" }}
          >
            {visibleProjects.map((project, idx) => {
              const offset = idx - safeIdx;
              const isActive = offset === 0;
              const isHovered = hoveredId === project.id;
              const isLoaded = Boolean(loadedMap[project.id]);
              const hasError = Boolean(errorMap[project.id]);

              const translateX = offset * 102 + (isActive ? -28 : 0);
              const translateY = offset * 158;
              const translateZ = isActive
                ? isHovered
                  ? 95
                  : 70
                : -Math.abs(offset) * 95 + (isHovered ? 35 : 0);

              const rotateY = isActive
                ? isHovered
                  ? -14
                  : -24
                : isHovered
                  ? -22
                  : -34;
              const rotateX = isActive ? 3 : 6;
              const rotateZ = offset * -1.8 + (isActive ? 1.2 : 0);
              const scale = isActive
                ? 1.06
                : Math.max(0.76, 0.94 - Math.abs(offset) * 0.08);
              const opacity =
                Math.abs(offset) > 2
                  ? 0
                  : isActive
                    ? 1
                    : Math.max(0.42, 0.84 - Math.abs(offset) * 0.22);
              const zIndex = 30 - Math.abs(offset) * 5 + (isHovered ? 2 : 0);

              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setHoveredId(project.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  aria-label={`Focus project ${project.fullTitle}`}
                  className="pointer-events-auto group absolute left-[18%] lg:left-[22%] top-[28%] w-[260px] lg:w-[300px] xl:w-[330px] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D93832]"
                  style={{
                    zIndex,
                    opacity,
                    transform: `translate3d(${translateX}px, ${translateY}px, ${translateZ}px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) rotateZ(${rotateZ}deg) scale(${scale})`,
                    transition:
                      "transform 650ms cubic-bezier(0.22, 1, 0.36, 1), opacity 500ms ease, filter 400ms ease",
                    transformStyle: "preserve-3d",
                  }}
                >
                  {/* Spider-Silk Knot Pin */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-1/2 -top-2.5 z-20 -translate-x-1/2 rounded-full border transition-all duration-300 ${
                      isActive
                        ? "h-3.5 w-3.5 border-[#F4F1EE] bg-[#D93832] shadow-[0_0_16px_rgba(217,56,50,0.95)]"
                        : "h-2.5 w-2.5 border-white/60 bg-[#F4F1EE] shadow-[0_0_8px_rgba(255,255,255,0.6)]"
                    }`}
                  />

                  {/* 3D Matte Gallery Sheet (Consistent 8px Radius) */}
                  <div
                    className={`relative overflow-hidden rounded-[8px] p-2.5 lg:p-3 transition-all duration-500 ${
                      isActive
                        ? "bg-[#F4F1EE] ring-2 ring-[#D93832]/85 shadow-[-18px_24px_48px_rgba(0,0,0,0.85)]"
                        : "bg-[#DFDAD3] ring-1 ring-white/25 shadow-[-12px_16px_32px_rgba(0,0,0,0.72)] brightness-[0.82] group-hover:brightness-95"
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#140B0C]">
                      {!isLoaded && !hasError && (
                        <div className="skeleton-shimmer absolute inset-0" />
                      )}
                      {hasError ? (
                        <div className="flex h-full w-full items-center justify-center text-[12px] font-semibold text-[#F87171]">
                          ✕ Preview unavailable
                        </div>
                      ) : (
                        <Image
                          src={project.image}
                          alt={project.fullTitle}
                          fill
                          sizes="340px"
                          onLoad={() =>
                            setLoadedMap((prev) => ({
                              ...prev,
                              [project.id]: true,
                            }))
                          }
                          onError={() =>
                            setErrorMap((prev) => ({
                              ...prev,
                              [project.id]: true,
                            }))
                          }
                          className={`object-cover object-center transition-all duration-500 group-hover:scale-105 ${
                            isLoaded ? "opacity-100" : "opacity-0"
                          }`}
                        />
                      )}
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(90deg, rgba(255,255,255,0.06) 0%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.22) 100%)",
                        }}
                      />
                    </div>

                    <div className="mt-2.5 flex items-baseline justify-between px-0.5">
                      <div>
                        <p className="text-[11px] xl:text-[12px] font-extrabold tracking-[0.06em] text-[#181113]">
                          {project.shortTitle}
                        </p>
                        <p
                          className={`mt-0.5 text-[8.5px] font-bold tracking-[0.14em] ${
                            isActive ? "text-[#C82E29]" : "text-[#5C5356]"
                          }`}
                        >
                          {project.meta}
                        </p>
                      </div>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-[#D93832]" />
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Desktop Far-Right Vertical Scroll Indicator (Fitts 44x44px Buttons) */}
      {visibleProjects.length > 1 && (
        <div className="hidden md:flex absolute right-2 lg:right-4 top-1/2 z-30 -translate-y-1/2 flex-col items-center gap-2">
          <button
            type="button"
            onClick={() => stepProject(-1)}
            disabled={safeIdx === 0}
            aria-label="Previous project print"
            className="flex h-11 w-11 items-center justify-center rounded-[8px] text-[14px] font-bold text-[#C9C1C3] transition-colors hover:bg-white/10 hover:text-[#F4F1EE] disabled:opacity-25 cursor-pointer disabled:cursor-default"
          >
            ↑
          </button>

          <div className="relative h-[144px] w-[2px] rounded-full bg-white/20">
            <div
              className="absolute left-1/2 w-[3px] -translate-x-1/2 rounded-full bg-[#D93832] shadow-[0_0_10px_rgba(217,56,50,0.85)] transition-all duration-500 ease-out"
              style={{
                height: `${100 / visibleProjects.length}%`,
                top: `${(safeIdx / visibleProjects.length) * 100}%`,
              }}
            />
          </div>

          <button
            type="button"
            onClick={() => stepProject(1)}
            disabled={safeIdx === visibleProjects.length - 1}
            aria-label="Next project print"
            className="flex h-11 w-11 items-center justify-center rounded-[8px] text-[14px] font-bold text-[#C9C1C3] transition-colors hover:bg-white/10 hover:text-[#F4F1EE] disabled:opacity-25 cursor-pointer disabled:cursor-default"
          >
            ↓
          </button>
        </div>
      )}
    </div>
  );
}
