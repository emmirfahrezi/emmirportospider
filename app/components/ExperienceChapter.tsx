"use client";

import { useState } from "react";

interface ExperienceEntry {
  id: number;
  code: string;
  kind: "WORK" | "COMMUNITY" | "ORGANIZATION" | "EDUCATION";
  period: string;
  role: string;
  organization: string;
  location: string;
  projectFocus: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

const EXPERIENCES: ExperienceEntry[] = [
  {
    id: 0,
    code: "01",
    kind: "WORK",
    period: "INTERNSHIP",
    role: "Backend Developer Intern",
    organization: "UrbanSolv",
    location: "Indonesia",
    projectFocus: "Urban Digital Triplet Platform",
    summary:
      "Building resilient backend architecture, REST APIs, and spatial data pipelines powering the Urban Digital Triplet geospatial platform.",
    highlights: [
      "Develop scalable REST APIs and modular backend services using Laravel, NestJS, and Express.js.",
      "Implement JWT authentication, authorization flows, and role-based access permissions.",
      "Design relational & spatial database schemas with PostgreSQL, Prisma ORM, and PostGIS.",
      "Maintain API documentation (Swagger / Postman), code reviews, testing, and debugging.",
    ],
    stack: [
      "LARAVEL",
      "NESTJS",
      "TYPESCRIPT",
      "POSTGRESQL",
      "POSTGIS",
      "PRISMA ORM",
      "SWAGGER",
    ],
  },
  {
    id: 1,
    code: "02",
    kind: "WORK",
    period: "INTERNSHIP",
    role: "Software Developer Intern",
    organization: "Kodingin.id",
    location: "Indonesia",
    projectFocus: "Laravel BE Guidelines, POS & Web Apps",
    summary:
      "Contributed as a software engineering intern at Kodingin.id, building cafe POS backend APIs following standardized Laravel BE Guidelines alongside client web features.",
    highlights: [
      "Built Cafe POS & table-ordering backend APIs adhering strictly to Kodingin.id's Laravel BE Guidelines (Controller–Service–Repository & FormRequest validation).",
      "Collaborated across engineering sprints on relational schemas, migrations, debugging, and REST API documentation.",
      "Delivered clean, maintainable fullstack implementations tailored to real business and SME workflows.",
    ],
    stack: [
      "LARAVEL",
      "TYPESCRIPT",
      "NEXT.JS",
      "REST API",
      "POSTGRESQL",
      "GIT",
    ],
  },
  {
    id: 2,
    code: "03",
    kind: "COMMUNITY",
    period: "CORE TEAM LEADERSHIP",
    role: "Co-Lead",
    organization: "GDG on Campus — Universitas Pasundan",
    location: "Bandung, Indonesia",
    projectFocus: "Developer Community & Tech Workshops",
    summary:
      "Co-leading the Google Developer Groups on Campus chapter at Universitas Pasundan to foster hands-on software engineering and peer collaboration.",
    highlights: [
      "Coordinate core team execution across developer study jams, workshops, and tech talks.",
      "Bridge campus engineering students with industry-ready backend, web, and cloud practices.",
      "Mentor members on clean Git workflows, API design, and collaborative software building.",
    ],
    stack: [
      "TECH LEADERSHIP",
      "COMMUNITY",
      "WORKSHOPS",
      "GOOGLE DEV",
      "MENTORSHIP",
    ],
  },
  {
    id: 3,
    code: "04",
    kind: "ORGANIZATION",
    period: "STUDENT ASSOCIATION",
    role: "Communication & Information (Kominfo)",
    organization: "HMTIF — Universitas Pasundan",
    location: "Bandung, Indonesia",
    projectFocus: "Digital Media, Web & PKKMB TIF 2025",
    summary:
      "Active administrator in the Informatics Engineering Student Association handling digital communication, web initiatives, and major campus events.",
    highlights: [
      "Manage visual communication, documentation, and digital presence for HMTIF-UNPAS.",
      "Served as Kadiv HDD for PKKMB TIF UNPAS 2025 overseeing event media & design direction.",
      "Contributed to campus web development initiatives including HMTIF-UNPAS Kartala.",
    ],
    stack: [
      "KOMINFO",
      "KADIV HDD",
      "LARAVEL BLADE",
      "MEDIA & DESIGN",
      "TEAMWORK",
    ],
  },
  {
    id: 4,
    code: "05",
    kind: "EDUCATION",
    period: "UNDERGRADUATE",
    role: "Informatics Engineering (Teknik Informatika)",
    organization: "Universitas Pasundan (UNPAS)",
    location: "Bandung, Indonesia",
    projectFocus: "Software Engineering, GIS & Fullstack Systems",
    summary:
      "Pursuing a degree in Informatics Engineering with strong focus on backend architecture, spatial databases, fullstack web, and applied AI.",
    highlights: [
      "Built end-to-end systems across web (Laravel, Next.js), mobile (Flutter/Dart), and REST APIs.",
      "Conducted machine learning research on stock price prediction using K-Nearest Neighbor (Python).",
      "Engineered interactive 3D Educational Ecosystem Game using Unity, C#, and Blender.",
    ],
    stack: [
      "SOFTWARE ARCH",
      "SPATIAL DB",
      "FLUTTER / DART",
      "PYTHON ML",
      "UNITY C#",
    ],
  },
];

export default function ExperienceChapter() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = EXPERIENCES[selectedIdx] ?? EXPERIENCES[0];

  return (
    <div className="relative w-full md:flex md:min-h-[calc(100svh-88px)] md:items-center">
      {/* 60% Neutral Dark Atmospheric Wash + Subtle Crimson Backlight */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(14,7,8,0.88) 0%, rgba(16,7,9,0.68) 46%, rgba(14,7,8,0.88) 100%)",
        }}
      />
      <div
        className="parallax-glow pointer-events-none hidden md:block absolute right-[18%] top-[10%] h-[480px] w-[560px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(217,56,50,0.2) 0%, rgba(122,13,16,0.08) 52%, rgba(0,0,0,0) 76%)",
        }}
      />

      {/* Giant Subtle Background Watermark (Desktop Deep Parallax) */}
      <span
        aria-hidden="true"
        className="parallax-watermark pointer-events-none hidden lg:block absolute right-[5%] top-[-16px] text-[180px] xl:text-[210px] font-extrabold leading-none tracking-[-0.04em] text-[#F4F1EE]/[0.035]"
      >
        03
      </span>

      {/* Main 8pt Grid Container with 3D Depth Plate */}
      <div className="cinema-plate relative z-20 flex w-full flex-col justify-center px-4 md:pl-[256px] lg:pl-[312px] xl:pl-[368px] md:pr-8 lg:pr-12 xl:pr-14 py-12 md:py-16 xl:py-20">
        {/* Header Bar */}
        <div className="css-scroll-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-2.5">
          <div>
            <p className="text-[11px] xl:text-[12px] font-bold tracking-[0.22em] text-[#F05650]">
              03 &nbsp;/&nbsp; CAREER &amp; LEADERSHIP
            </p>
            <h1 className="mt-1 flex flex-wrap items-baseline gap-x-3 text-[26px] lg:text-[30px] xl:text-[38px] leading-tight">
              <span className="font-light tracking-[0.03em] text-[#F4F1EE]">
                EXPERIENCE &amp;
              </span>
              <span className="font-extrabold tracking-[0.02em] text-[#F4F1EE]">
                JOURNEY
              </span>
            </h1>
          </div>
          <p className="max-w-[42ch] text-[13px] xl:text-[14px] leading-[1.5] text-[#C9C1C3] lg:text-right">
            Industry backend engineering, campus developer leadership, and
            continuous fullstack growth.
          </p>
        </div>

        {/* Mobile Vertical Scrollable Experience Cards (No Tap-Only Switching Needed) */}
        <div className="mt-5 flex flex-col gap-4 md:hidden">
          {EXPERIENCES.map((item) => (
            <article
              key={item.id}
              className="css-scroll-reveal relative w-full min-w-0 overflow-hidden rounded-[8px] border border-white/14 bg-[#181113]/92 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <span className="max-w-full rounded-[4px] border border-[#D93832]/50 bg-[#D93832]/15 px-2 py-0.5 text-[9.5px] font-bold leading-snug tracking-[0.1em] text-[#FF8A85] break-words">
                  {item.code} &nbsp;•&nbsp; {item.kind} &nbsp;/&nbsp; {item.period}
                </span>
                <span className="text-[10.5px] font-medium text-[#B8B0B2]">
                  {item.location}
                </span>
              </div>

              <h2 className="mt-2.5 text-[17px] sm:text-[18px] font-extrabold leading-tight text-[#F4F1EE] break-words">
                {item.role}
              </h2>
              <p className="mt-0.5 text-[12.5px] font-semibold leading-snug text-[#F05650] break-words">
                {item.organization} &nbsp;—&nbsp;{" "}
                <span className="font-medium text-[#D6CFD1]">
                  {item.projectFocus}
                </span>
              </p>

              <p className="mt-2 text-[13px] leading-[1.55] text-[#C9C1C3] break-words">
                {item.summary}
              </p>

              <ul className="mt-3 flex flex-col gap-1.5 border-t border-white/10 pt-3">
                {item.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex min-w-0 items-start gap-2 text-[12.5px] leading-[1.45] text-[#E6E1E3]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-[11px] font-bold text-[#F05650]"
                    >
                      ▸
                    </span>
                    <span className="min-w-0 break-words">{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {item.stack.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-[4px] border border-white/14 bg-[#0E0708] px-2 py-1 text-[9.5px] font-semibold tracking-[0.08em] text-[#D6CFD1]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}

          <a
            href="https://www.linkedin.com/in/emmir-fahrezi-a939b9281/"
            target="_blank"
            rel="noopener noreferrer"
            className="css-scroll-reveal inline-flex min-h-[44px] w-full items-center justify-center rounded-[8px] border border-[#D93832]/60 bg-[#D93832]/15 px-4 text-[11px] font-bold tracking-[0.14em] text-[#F4F1EE] transition-colors hover:bg-[#D93832]"
          >
            LINKEDIN PROFILE ↗
          </a>
        </div>

        {/* Desktop Interactive Split Dossier: Left Timeline Selector + Right Role Detail */}
        <div className="mt-3.5 xl:mt-5 hidden md:grid grid-cols-1 lg:grid-cols-12 gap-3.5 xl:gap-6 items-stretch">
          {/* Left Column (5 Cols): Clean Vertical Track Selector */}
          <div className="parallax-col-left lg:col-span-5 flex flex-col gap-1.5 xl:gap-2">
            {EXPERIENCES.map((item, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`group relative flex min-h-[56px] xl:min-h-[64px] w-full items-start gap-3 overflow-hidden rounded-[8px] border px-3 py-2.5 xl:px-3.5 xl:py-3 text-left transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D93832] ${
                    isSelected
                      ? "border-[#D93832]/70 bg-[#200D10]/92 shadow-[0_10px_28px_rgba(217,56,50,0.16)]"
                      : "border-white/12 bg-[#181113]/88 hover:border-white/28 hover:bg-[#1E1315]"
                  }`}
                >
                  <span
                    className={`absolute left-0 top-0 h-full w-[3px] transition-colors duration-300 ${
                      isSelected
                        ? "bg-[#D93832]"
                        : "bg-white/15 group-hover:bg-white/35"
                    }`}
                  />

                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] text-[10px] font-bold tracking-[0.12em] transition-colors duration-300 ${
                      isSelected
                        ? "bg-[#D93832] text-[#F4F1EE]"
                        : "border border-white/15 bg-[#0E0708] text-[#B8B0B2] group-hover:text-[#F4F1EE]"
                    }`}
                  >
                    {item.code}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`text-[9.5px] font-bold tracking-[0.16em] ${
                          isSelected ? "text-[#FF8A85]" : "text-[#A69EA0]"
                        }`}
                      >
                        {item.kind} &nbsp;•&nbsp; {item.period}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-[14px] xl:text-[15px] font-bold text-[#F4F1EE]">
                      {item.role}
                    </p>
                    <p className="mt-0.5 truncate text-[12px] font-medium text-[#C9C1C3]">
                      {item.organization}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column (7 Cols): Focused Role Dossier */}
          <section
            key={current.id}
            className="animate-chapter-in parallax-col-right lg:col-span-7 relative flex flex-col justify-between overflow-hidden rounded-[8px] border border-white/14 bg-[#181113]/92 p-4 xl:p-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-[4px] border border-[#D93832]/50 bg-[#D93832]/15 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.16em] text-[#FF8A85]">
                  {current.kind} &nbsp;/&nbsp; {current.period}
                </span>
                <span className="text-[11px] font-medium tracking-[0.08em] text-[#B8B0B2]">
                  {current.location}
                </span>
              </div>

              <h2 className="mt-2 xl:mt-3 text-[20px] xl:text-[26px] font-extrabold leading-tight tracking-[0.01em] text-[#F4F1EE]">
                {current.role}
              </h2>
              <p className="mt-0.5 xl:mt-1 text-[12.5px] xl:text-[14px] font-semibold tracking-[0.04em] text-[#F05650]">
                {current.organization} &nbsp;—&nbsp;{" "}
                <span className="font-medium text-[#D6CFD1]">
                  {current.projectFocus}
                </span>
              </p>

              <p className="mt-2 xl:mt-3 max-w-[62ch] text-[13px] xl:text-[14px] leading-[1.5] text-[#C9C1C3]">
                {current.summary}
              </p>

              <div className="my-3 xl:my-4 h-px w-full bg-white/12" />

              <p className="text-[10px] font-bold tracking-[0.2em] text-[#B8B0B2]">
                KEY CONTRIBUTIONS
              </p>
              <ul className="mt-2 flex flex-col gap-1.5 xl:gap-2">
                {current.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2 text-[12.5px] xl:text-[13.5px] leading-[1.45] text-[#E6E1E3]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 text-[11px] font-bold text-[#F05650]"
                    >
                      ▸
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer Stack & LinkedIn CTA */}
            <div className="mt-3.5 xl:mt-5 pt-3 xl:pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {current.stack.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-[4px] border border-white/14 bg-[#0E0708] px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-[#D6CFD1]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href="https://www.linkedin.com/in/emmir-fahrezi-a939b9281/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-[8px] border border-[#D93832]/60 bg-[#D93832]/15 px-4 text-[11px] font-bold tracking-[0.14em] text-[#F4F1EE] transition-colors hover:bg-[#D93832]"
              >
                LINKEDIN PROFILE ↗
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
