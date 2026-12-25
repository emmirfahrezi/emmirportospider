"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useState,
  useCallback,
  useMemo,
} from "react";
import {
  PROJECTS,
  PROJECT_FILTERS,
  pad2,
  type ProjectFilterType,
  type ProjectPrint,
} from "../data/projects";
import ProjectDetailModal from "./ProjectDetailModal";

export type { ProjectPrint };

interface ProjectsWebGalleryProps {
  onNotify?: (message: string, tone?: "success" | "error") => void;
}

export default function ProjectsWebGallery({
  onNotify: _onNotify,
}: ProjectsWebGalleryProps) {
  void _onNotify;
  const [filter, setFilter] = useState<ProjectFilterType>("ALL");
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [loadedMap, setLoadedMap] = useState<Record<number, boolean>>({});
  const [errorMap, setErrorMap] = useState<Record<number, boolean>>({});
  const [detailProjectId, setDetailProjectId] = useState<number | null>(null);

  const visibleProjects = useMemo(
    () =>
      filter === "ALL"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === filter),
    [filter]
  );
  const visibleCount = visibleProjects.length;

  const safeIdx =
    visibleCount === 0 ? 0 : Math.min(activeIdx, visibleCount - 1);
  const activeProject = visibleProjects[safeIdx] ?? null;

  const detailProjectIdx =
    detailProjectId === null
      ? -1
      : visibleProjects.findIndex((p) => p.id === detailProjectId);
  const detailProject =
    detailProjectIdx >= 0
      ? visibleProjects[detailProjectIdx]
      : detailProjectId !== null
        ? (PROJECTS.find((p) => p.id === detailProjectId) ?? null)
        : null;

  const handleFilterChange = useCallback((next: ProjectFilterType) => {
    setFilter(next);
    setActiveIdx(0);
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

  const stepDetailProject = useCallback(
    (dir: 1 | -1) => {
      if (visibleCount <= 1 || detailProjectIdx < 0) return;
      const nextIdx = Math.max(
        0,
        Math.min(visibleCount - 1, detailProjectIdx + dir)
      );
      const nextProject = visibleProjects[nextIdx];
      if (nextProject) {
        setActiveIdx(nextIdx);
        setDetailProjectId(nextProject.id);
      }
    },
    [detailProjectIdx, visibleCount, visibleProjects]
  );

  const openDetails = useCallback((project: ProjectPrint) => {
    setDetailProjectId(project.id);
  }, []);

  const closeDetails = useCallback(() => {
    setDetailProjectId(null);
  }, []);

  return (
    <div className="relative w-full md:h-[calc(100svh-88px)] md:min-h-[760px] md:max-h-[920px] md:overflow-hidden">
      {/* 60% Neutral Dark Gallery Wash & Crimson Backlight */}
      <div
        className="pointer-events-none absolute inset-0"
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
        05
      </span>

      {/* =========================================================
          MOBILE LAYOUT (< md): Vertical Scrollable Project Stack
         ========================================================= */}
      <div className="relative z-20 flex flex-col gap-5 px-4 pt-10 pb-12 md:hidden">
        <div className="css-scroll-reveal flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[12px] font-bold tracking-[0.22em] text-[#F05650]">
              05 &nbsp;/&nbsp; SELECTED WORKS
            </p>
            <h1 className="mt-1 text-[26px] sm:text-[28px] font-extrabold leading-tight text-[#F4F1EE]">
              FEATURED PROJECTS
            </h1>
            <p className="mt-1.5 text-[13px] leading-[1.5] text-[#C9C1C3]">
              Scroll to explore all works, or tap any project to view full
              details.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[8px] border border-white/18 bg-[#181113] px-3 text-[10.5px] font-bold tracking-[0.14em] text-[#F4F1EE] transition-colors hover:border-[#D93832]"
          >
            <span>ARCHIVE PAGE</span>
            <span aria-hidden="true" className="text-[#F05650]">
              →
            </span>
          </Link>
        </div>

        {/* Category Filter Tabs */}
        <div className="css-scroll-reveal flex flex-wrap gap-2">
          {PROJECT_FILTERS.map((f) => {
            const isSel = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => handleFilterChange(f)}
                className={`min-h-[40px] rounded-[8px] border px-3 text-[10.5px] font-bold tracking-[0.1em] transition-colors cursor-pointer ${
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

        {/* Mobile Empty State vs Scrollable Cards List */}
        {visibleProjects.length === 0 ? (
          <div className="flex flex-col items-center gap-4 rounded-[8px] border border-white/15 bg-[#181113] p-8 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#241315] text-[20px] text-[#F05650]">
              ◌
            </span>
            <div>
              <p className="text-[16px] font-bold text-[#F4F1EE]">
                No {filter} projects published yet
              </p>
              <p className="mt-1 text-[14px] leading-[1.5] text-[#C9C1C3]">
                Case studies are currently in production. Reset the filter to
                view all projects.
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
          <div className="flex flex-col gap-5">
            {visibleProjects.map((project, idx) => (
              <article
                key={project.id}
                className="css-scroll-reveal relative w-full min-w-0 overflow-hidden rounded-[8px] border border-white/14 bg-[#181113]/92 shadow-[0_14px_34px_rgba(0,0,0,0.65)]"
              >
                {/* Clickable Image Preview */}
                <button
                  type="button"
                  onClick={() => {
                    setActiveIdx(idx);
                    openDetails(project);
                  }}
                  aria-label={`View details for ${project.fullTitle}`}
                  className="group relative block aspect-[16/10] w-full overflow-hidden bg-[#0E0708] text-left cursor-pointer"
                >
                  <Image
                    src={project.image}
                    alt={project.fullTitle}
                    fill
                    sizes="(max-width: 768px) 92vw, 360px"
                    className={`object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                      project.imagePosition === "top"
                        ? "object-top"
                        : project.imagePosition === "left"
                          ? "object-left-top"
                          : "object-center"
                    }`}
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(14,7,8,0.12) 0%, rgba(14,7,8,0) 45%, rgba(14,7,8,0.82) 100%)",
                    }}
                  />
                  <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                    <span className="rounded-[4px] bg-[#D93832] px-2 py-0.5 text-[10px] font-bold tracking-[0.14em] text-[#F4F1EE]">
                      {pad2(idx + 1)} / {pad2(visibleProjects.length)}
                    </span>
                    <span className="rounded-[4px] border border-white/20 bg-[#0E0708]/80 px-2 py-0.5 text-[9.5px] font-bold tracking-[0.12em] text-[#F4F1EE]">
                      {project.category}
                    </span>
                  </div>
                </button>

                {/* Project Info + Single Details Button */}
                <div className="min-w-0 p-4">
                  <p className="text-[10px] font-bold leading-snug tracking-[0.12em] text-[#F05650] break-words">
                    {project.meta}
                  </p>
                  <h2 className="mt-1 text-[18px] sm:text-[20px] font-extrabold leading-tight text-[#F4F1EE] break-words">
                    {project.fullTitle}
                  </h2>
                  <p className="mt-2 text-[13px] sm:text-[13.5px] leading-[1.55] text-[#C9C1C3] break-words">
                    {project.description}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[4px] border border-white/15 bg-[#0E0708] px-2.5 py-1 text-[10px] font-semibold tracking-[0.1em] text-[#D6CFD1]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveIdx(idx);
                      openDetails(project);
                    }}
                    className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#D93832] px-5 text-[11.5px] font-bold tracking-[0.14em] text-[#F4F1EE] shadow-[0_6px_18px_rgba(217,56,50,0.35)] transition-colors hover:bg-[#E6453F] cursor-pointer"
                  >
                    <span>VIEW PROJECT DETAILS</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* =========================================================
          DESKTOP LAYOUT (>= md): Left-Center Spotlight + Right 3D Web
         ========================================================= */}
      <section className="hidden md:flex flex-col absolute left-[256px] lg:left-[312px] xl:left-[368px] top-[24px] lg:top-[36px] xl:top-[44px] z-20 w-[330px] lg:w-[366px] xl:w-[392px]">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[12px] font-bold tracking-[0.22em] text-[#F05650]">
            05 &nbsp;/&nbsp; SELECTED WORKS
          </p>
          <Link
            href="/projects"
            className="text-[10px] font-bold tracking-[0.16em] text-[#C9C1C3] transition-colors hover:text-[#F05650]"
          >
            ARCHIVE PAGE →
          </Link>
        </div>
        <p className="mt-1.5 text-[28px] lg:text-[32px] font-light leading-[1.12] tracking-[0.04em] text-[#F4F1EE]">
          FEATURED
        </p>
        <h1 className="text-[32px] lg:text-[38px] xl:text-[42px] font-extrabold leading-[1.08] tracking-[0.02em] text-[#F4F1EE]">
          PROJECTS
        </h1>
        <span className="mt-3 h-[3px] w-12 rounded-full bg-[#D93832]" />

        {/* Progressive Filter Pills */}
        <div className="mt-4 flex flex-wrap gap-2">
          {PROJECT_FILTERS.map((f) => {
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
              Case studies for this category are currently in progress. Reset
              the filter to explore all projects.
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
              PRINT {activeProject.code} &nbsp;/&nbsp;{" "}
              {pad2(visibleProjects.length)} &nbsp;•&nbsp;{" "}
              {activeProject.category}
            </p>
            <h2 className="mt-2 text-[22px] xl:text-[26px] font-extrabold leading-tight tracking-[0.02em] text-[#F4F1EE]">
              {activeProject.fullTitle}
            </h2>
            <p className="mt-3 max-w-[52ch] text-[14px] leading-[1.6] text-[#C9C1C3]">
              {activeProject.description}
            </p>

            {/* Tech Stack Tags */}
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

            {/* Primary CTA + Prev/Next Print Controls */}
            <div className="mt-6 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => openDetails(activeProject)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-[8px] bg-[#D93832] px-6 text-[11px] font-bold tracking-[0.18em] text-[#F4F1EE] shadow-[0_6px_18px_rgba(217,56,50,0.35)] transition-all duration-200 hover:bg-[#E6453F] cursor-pointer"
              >
                <span>VIEW PROJECT DETAILS</span>
                <span aria-hidden="true" className="text-[13px] leading-none">
                  →
                </span>
              </button>

              {visibleProjects.length > 1 && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => stepProject(-1)}
                    disabled={safeIdx === 0}
                    aria-label="Previous project"
                    className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-white/18 bg-[#181113] text-[14px] font-bold text-[#F4F1EE] transition-colors hover:border-[#D93832] disabled:opacity-30 cursor-pointer disabled:cursor-default"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() => stepProject(1)}
                    disabled={safeIdx === visibleProjects.length - 1}
                    aria-label="Next project"
                    className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-white/18 bg-[#181113] text-[14px] font-bold text-[#F4F1EE] transition-colors hover:border-[#D93832] disabled:opacity-30 cursor-pointer disabled:cursor-default"
                  >
                    →
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        <p className="mt-6 xl:mt-8 text-[11px] font-medium tracking-[0.16em] text-[#A69EA0]">
          CLICK 3D CARDS OR ARROWS TO BROWSE PRINTS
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
              if (Math.abs(offset) > 3) return null;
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
                  onClick={() => {
                    if (isActive) {
                      openDetails(project);
                    } else {
                      setActiveIdx(idx);
                    }
                  }}
                  onMouseEnter={() => setHoveredId(project.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  aria-label={
                    isActive
                      ? `View details for ${project.fullTitle}`
                      : `Focus project ${project.fullTitle}`
                  }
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
                  {/* 3D Matte Gallery Sheet */}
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
                          className={`object-cover transition-all duration-500 group-hover:scale-105 ${
                            project.imagePosition === "top"
                              ? "object-top"
                              : project.imagePosition === "left"
                                ? "object-left-top"
                                : "object-center"
                          } ${isLoaded ? "opacity-100" : "opacity-0"}`}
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
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Desktop Far-Right Vertical Scroll Indicator */}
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

      {/* Project Detail Modal Portal */}
      <ProjectDetailModal
        project={detailProject}
        currentIndex={detailProjectIdx}
        totalCount={visibleCount}
        onClose={closeDetails}
        onStep={stepDetailProject}
      />
    </div>
  );
}
