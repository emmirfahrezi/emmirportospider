"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useMemo, useCallback } from "react";
import {
  PROJECTS,
  PROJECT_FILTERS,
  pad2,
  type ProjectFilterType,
  type ProjectPrint,
} from "../data/projects";
import ProjectDetailModal from "../components/ProjectDetailModal";

export default function ProjectsArchiveClient() {
  const [filter, setFilter] = useState<ProjectFilterType>("ALL");
  const [query, setQuery] = useState("");
  const [detailProjectId, setDetailProjectId] = useState<number | null>(null);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (filter !== "ALL" && p.category !== filter) return false;
      if (!q) return true;
      return (
        p.fullTitle.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.role.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [filter, query]);

  const counts = useMemo(() => {
    const map: Record<ProjectFilterType, number> = {
      ALL: PROJECTS.length,
      BACKEND: 0,
      "BACKEND & GIS": 0,
      FULLSTACK: 0,
      "AI & GAME": 0,
    };
    for (const p of PROJECTS) {
      map[p.category] += 1;
    }
    return map;
  }, []);

  const detailIdx =
    detailProjectId === null
      ? -1
      : filteredProjects.findIndex((p) => p.id === detailProjectId);
  const detailProject: ProjectPrint | null =
    detailIdx >= 0
      ? filteredProjects[detailIdx]
      : detailProjectId !== null
        ? (PROJECTS.find((p) => p.id === detailProjectId) ?? null)
        : null;

  const stepDetail = useCallback(
    (dir: 1 | -1) => {
      if (filteredProjects.length <= 1 || detailIdx < 0) return;
      const next = Math.max(
        0,
        Math.min(filteredProjects.length - 1, detailIdx + dir)
      );
      const nextProj = filteredProjects[next];
      if (nextProj) setDetailProjectId(nextProj.id);
    },
    [detailIdx, filteredProjects]
  );

  const closeDetail = useCallback(() => {
    setDetailProjectId(null);
  }, []);

  return (
    <div className="relative min-h-dvh w-full overflow-x-clip bg-[#0E0708] text-[#F4F1EE]">
      {/* Lightweight Studio Ambient Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 90% 80% at 50% 10%, #1A0A0D 0%, #100608 50%, #090405 100%)",
        }}
      >
        <div
          className="absolute right-[4%] top-[-6%] h-[520px] w-[560px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(217,56,50,0.2) 0%, rgba(122,13,16,0.06) 52%, rgba(0,0,0,0) 76%)",
          }}
        />
        <div className="studio-dot-grid absolute inset-0" />
      </div>

      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-30 w-full border-b border-white/15 bg-[#0E0708]/95 md:bg-[#0E0708]/75 md:backdrop-blur-sm">
        <div className="mx-auto flex h-16 md:h-[80px] w-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="flex min-h-[44px] items-center gap-3 group"
          >
            <svg
              width="30"
              height="30"
              viewBox="0 0 34 34"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0 transition-transform duration-300 group-hover:scale-105"
              aria-hidden="true"
            >
              <path
                d="M4 2H31L27 9H12V25H27L31 32H4L2 30V4L4 2Z"
                fill="#E4BE5C"
              />
              <path d="M12 13.5H26L23 20.5H12V13.5Z" fill="#D93832" />
            </svg>
            <span className="h-7 w-px bg-white/25" aria-hidden="true" />
            <span className="flex flex-col leading-tight">
              <span className="text-[14px] font-extrabold tracking-[0.12em] text-[#F4F1EE]">
                EMMIR
              </span>
              <span className="text-[9px] font-medium tracking-[0.14em] uppercase text-[#B8B0B2]">
                Project Archive
              </span>
            </span>
          </Link>

          <Link
            href="/"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-[8px] border border-white/18 bg-[#181113] px-3.5 sm:px-4 text-[10.5px] sm:text-[11px] font-bold tracking-[0.14em] text-[#F4F1EE] transition-colors hover:border-[#D93832] hover:bg-[#D93832]/15"
          >
            <span aria-hidden="true">←</span>
            <span>BACK TO HOME</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 py-8 sm:py-12">
        {/* Hero Header */}
        <section className="css-enter flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[680px] min-w-0">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#F05650]">
              COMPLETE INDEX &nbsp;/&nbsp; {pad2(PROJECTS.length)} WORKS
            </p>
            <h1 className="mt-2 text-[28px] sm:text-[38px] lg:text-[46px] font-extrabold leading-[1.06] tracking-[0.02em] text-[#F4F1EE]">
              PROJECT <span className="text-[#D93832]">ARCHIVE</span>
            </h1>
            <p className="mt-3 text-[14px] sm:text-[15px] leading-[1.6] text-[#C9C1C3]">
              Every backend platform, geospatial system, fullstack product, and
              applied engineering project — searchable by stack or category.
            </p>
          </div>

          {/* Search Input */}
          <div className="w-full lg:w-[340px] shrink-0">
            <label htmlFor="archive-search" className="sr-only">
              Search projects by name or tech stack
            </label>
            <div className="relative">
              <input
                id="archive-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search NestJS, Go, PostGIS, Laravel..."
                className="min-h-[44px] w-full rounded-[8px] border border-white/18 bg-[#181113] px-4 pr-10 text-[13px] text-[#F4F1EE] placeholder:text-[#8F878A] focus:border-[#D93832] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-[6px] text-[12px] text-[#A69EA0] hover:text-[#F4F1EE] cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Category Filter Strip with Counts */}
        <div className="css-enter css-enter-d1 mt-6 flex flex-wrap items-center gap-2 border-y border-white/12 py-4">
          {PROJECT_FILTERS.map((f) => {
            const isSel = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-[8px] border px-3.5 text-[10.5px] sm:text-[11px] font-bold tracking-[0.12em] transition-colors cursor-pointer ${
                  isSel
                    ? "border-[#D93832] bg-[#D93832] text-[#F4F1EE]"
                    : "border-white/15 bg-[#181113] text-[#C9C1C3] hover:border-white/35 hover:text-[#F4F1EE]"
                }`}
              >
                <span>{f}</span>
                <span
                  className={`rounded-[4px] px-1.5 py-0.5 text-[9.5px] ${
                    isSel
                      ? "bg-black/25 text-[#F4F1EE]"
                      : "bg-white/10 text-[#A69EA0]"
                  }`}
                >
                  {counts[f]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        {filteredProjects.length === 0 ? (
          <div className="mt-10 flex flex-col items-center gap-4 rounded-[8px] border border-white/14 bg-[#181113]/90 p-10 text-center">
            <p className="text-[18px] font-extrabold text-[#F4F1EE]">
              No matching projects found
            </p>
            <p className="max-w-[44ch] text-[13.5px] text-[#C9C1C3]">
              Try another keyword (like Laravel, NestJS, Go, PostGIS, or MQTT)
              or reset the filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter("ALL");
                setQuery("");
              }}
              className="min-h-[44px] rounded-[8px] bg-[#D93832] px-6 text-[11px] font-bold tracking-[0.16em] text-[#F4F1EE] hover:bg-[#E6453F] cursor-pointer"
            >
              RESET FILTERS
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map((project, idx) => (
              <article
                key={project.id}
                className="css-scroll-reveal group flex min-w-0 flex-col overflow-hidden rounded-[8px] border border-white/14 bg-[#181113]/92 shadow-[0_14px_34px_rgba(0,0,0,0.55)] transition-colors hover:border-[#D93832]/55"
              >
                {/* Preview Thumbnail */}
                <button
                  type="button"
                  onClick={() => setDetailProjectId(project.id)}
                  aria-label={`View details for ${project.fullTitle}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden bg-[#0E0708] text-left cursor-pointer"
                >
                  <Image
                    src={project.image}
                    alt={project.fullTitle}
                    fill
                    sizes="(max-width: 768px) 94vw, (max-width: 1280px) 46vw, 31vw"
                    className={`object-cover transition-transform duration-500 group-hover:scale-[1.04] ${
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
                        "linear-gradient(180deg, rgba(14,7,8,0.12) 0%, rgba(14,7,8,0) 45%, rgba(14,7,8,0.8) 100%)",
                    }}
                  />
                  <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                    <span className="rounded-[4px] bg-[#D93832] px-2 py-0.5 text-[10px] font-bold tracking-[0.14em] text-[#F4F1EE]">
                      {pad2(idx + 1)} / {pad2(filteredProjects.length)}
                    </span>
                    <span className="rounded-[4px] border border-white/20 bg-[#0E0708]/85 px-2 py-0.5 text-[9.5px] font-bold tracking-[0.12em] text-[#F4F1EE]">
                      {project.category}
                    </span>
                  </div>
                </button>

                {/* Card Body */}
                <div className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-5">
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-2 text-[10px] font-bold tracking-[0.14em]">
                      <span className="truncate text-[#F05650]">
                        {project.role}
                      </span>
                      <span className="shrink-0 text-[#A69EA0]">
                        {project.year}
                      </span>
                    </div>
                    <h2 className="mt-1.5 text-[18px] sm:text-[20px] font-extrabold leading-tight text-[#F4F1EE] break-words">
                      {project.fullTitle}
                    </h2>
                    <p className="mt-2 text-[13px] leading-[1.55] text-[#C9C1C3] break-words">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 5).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-[4px] border border-white/14 bg-[#0E0708] px-2.5 py-1 text-[9.5px] font-semibold tracking-[0.1em] text-[#D6CFD1]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setDetailProjectId(project.id)}
                      className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#D93832] px-5 text-[11px] font-bold tracking-[0.15em] text-[#F4F1EE] transition-colors hover:bg-[#E6453F] cursor-pointer"
                    >
                      <span>VIEW PROJECT DETAILS</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {/* Clean Synced Footer */}
      <footer className="relative z-10 mt-10 border-t border-white/12 bg-[#0A0405] px-4 sm:px-8 lg:px-12 py-8">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] font-medium tracking-[0.06em] text-[#A69EA0]">
            © 2026 EMMIR FAHREZI &nbsp;•&nbsp; FULLSTACK DEVELOPER &nbsp;•&nbsp;
            BANDUNG, ID
          </p>
          <div className="flex flex-wrap items-center gap-4 text-[11px] font-bold tracking-[0.14em] text-[#C9C1C3]">
            <Link href="/" className="transition-colors hover:text-[#F05650]">
              HOME
            </Link>
            <a
              href="https://github.com/emmirfahrezi"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F4F1EE]"
            >
              GITHUB ↗
            </a>
            <a
              href="https://www.linkedin.com/in/emmir-fahrezi-a939b9281/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F4F1EE]"
            >
              LINKEDIN ↗
            </a>
            <a
              href="https://www.instagram.com/_emmir0/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F4F1EE]"
            >
              IG ↗
            </a>
          </div>
        </div>
      </footer>

      <ProjectDetailModal
        project={detailProject}
        currentIndex={detailIdx}
        totalCount={filteredProjects.length}
        onClose={closeDetail}
        onStep={stepDetail}
      />
    </div>
  );
}
