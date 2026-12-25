"use client";

import { useState } from "react";

interface SkillItem {
  name: string;
  focus: string;
}

interface Pillar {
  id: number;
  tag: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

const PILLARS: Pillar[] = [
  {
    id: 0,
    tag: "01  /  SERVER & API",
    title: "BACKEND",
    subtitle: "REST APIs, Auth & High-Throughput Services",
    skills: [
      { name: "Laravel & PHP", focus: "REST APIs, Sanctum, Midtrans & Clean Arch" },
      { name: "NestJS & TypeScript", focus: "Modular Services, JWT RBAC & Swagger" },
      { name: "Go (Gin & GORM)", focus: "Telematics, PBAC & High-Concurrency APIs" },
      { name: "Node.js, Express & MQTT", focus: "Real-Time IoT Ingestion & Web Services" },
    ],
  },
  {
    id: 1,
    tag: "02  /  DATA & SPATIAL",
    title: "DATABASE & GIS",
    subtitle: "Relational, Streaming & Geospatial Pipelines",
    skills: [
      { name: "PostgreSQL & MySQL", focus: "Relational Modeling, Indexing & Queries" },
      { name: "Prisma ORM", focus: "Type-Safe Schemas, Migrations & Seeders" },
      { name: "PostGIS & GeoJSON", focus: "RDTR Validation, SHP & Geofencing" },
      { name: "Kafka, Redis & Leaflet", focus: "Event Streams, Caching & Interactive Maps" },
    ],
  },
  {
    id: 2,
    tag: "03  /  FULLSTACK & OPS",
    title: "UI & DEVOPS",
    subtitle: "Modern Web UI, Containers & API Docs",
    skills: [
      { name: "React & Next.js", focus: "App Router, TypeScript & Analytics UI" },
      { name: "Tailwind CSS & UI", focus: "Responsive Design Systems & PWA" },
      { name: "Docker, Linux & Git", focus: "Containerization & Sprint Workflows" },
      { name: "Swagger, Postman & Figma", focus: "OpenAPI Specs, Testing & UI Handoff" },
    ],
  },
];

const WORKFLOW_STEPS = [
  { num: "01. SCHEMA", desc: "PostgreSQL & PostGIS Design" },
  { num: "02. API CORE", desc: "Laravel / NestJS / Go + Auth" },
  { num: "03. INTERFACE", desc: "React, Next.js & Tailwind UI" },
  { num: "04. SHIP", desc: "Docker, Swagger & Vercel" },
];

export default function SkillsChapter() {
  const [activePillar, setActivePillar] = useState(0);

  return (
    <div className="relative w-full md:flex md:min-h-[calc(100svh-88px)] md:items-center">
      {/* 60% Neutral Dark Wash + Subtle Crimson Glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(14,7,8,0.88) 0%, rgba(16,7,9,0.68) 45%, rgba(14,7,8,0.86) 100%)",
        }}
      />
      <div
        className="parallax-glow pointer-events-none hidden md:block absolute left-[35%] top-[8%] h-[460px] w-[620px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(217,56,50,0.2) 0%, rgba(122,13,16,0.08) 50%, rgba(0,0,0,0) 75%)",
        }}
      />

      <span
        aria-hidden="true"
        className="parallax-watermark pointer-events-none hidden lg:block absolute right-[6%] top-[-16px] text-[180px] xl:text-[210px] font-extrabold leading-none tracking-[-0.04em] text-[#F4F1EE]/[0.035]"
      >
        04
      </span>

      {/* 8pt Grid Main Container with 3D Depth Plate */}
      <div className="cinema-plate relative z-20 flex w-full flex-col justify-center px-4 md:pl-[256px] lg:pl-[312px] xl:pl-[368px] md:pr-8 lg:pr-12 xl:pr-14 py-12 md:py-16 xl:py-20">
        {/* Header Bar */}
        <div className="css-scroll-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[12px] font-bold tracking-[0.22em] text-[#F05650]">
              04 &nbsp;/&nbsp; TECH STACK &amp; CAPABILITIES
            </p>
            <h1 className="mt-2 flex flex-wrap items-baseline gap-x-2.5 text-[24px] sm:text-[28px] lg:text-[34px] xl:text-[38px] leading-tight">
              <span className="font-light tracking-[0.03em] text-[#F4F1EE]">
                SKILLS &amp;
              </span>
              <span className="font-extrabold tracking-[0.02em] text-[#F4F1EE]">
                ARCHITECTURE
              </span>
            </h1>
          </div>
          <p className="max-w-[44ch] text-[14px] leading-[1.55] text-[#C9C1C3] lg:text-right">
            Strong backend &amp; PostGIS foundation — actively expanding across
            Next.js, Docker, and system design.
          </p>
        </div>

        {/* 3-Column Interactive Fullstack Matrix (Staggered Waterfall Parallax on Desktop) */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-4 xl:gap-6">
          {PILLARS.map((pillar, idx) => {
            const isActive = activePillar === pillar.id;
            const staggerClass =
              idx === 0
                ? "parallax-stagger-0"
                : idx === 1
                  ? "parallax-stagger-1"
                  : "parallax-stagger-2";
            return (
              <button
                key={pillar.id}
                type="button"
                onMouseEnter={() => setActivePillar(pillar.id)}
                onClick={() => setActivePillar(pillar.id)}
                className={`css-scroll-reveal ${staggerClass} relative w-full min-w-0 overflow-hidden rounded-[8px] border p-4 sm:p-6 text-left transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D93832] ${
                  isActive
                    ? "border-[#D93832]/60 bg-[#200D10]/90 shadow-[0_12px_36px_rgba(217,56,50,0.14)]"
                    : "border-white/12 bg-[#181113]/90 hover:border-white/25"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p
                    className={`min-w-0 text-[10.5px] sm:text-[11px] font-bold tracking-[0.16em] sm:tracking-[0.2em] transition-colors duration-300 ${
                      isActive ? "text-[#F05650]" : "text-[#B8B0B2]"
                    }`}
                  >
                    {pillar.tag}
                  </p>
                  {isActive && (
                    <span className="shrink-0 rounded-[4px] bg-[#D93832]/20 px-2 py-0.5 text-[9px] font-bold tracking-[0.14em] text-[#FF8A85]">
                      ACTIVE
                    </span>
                  )}
                </div>

                <h2 className="mt-2 text-[19px] sm:text-[20px] xl:text-[22px] font-extrabold tracking-[0.04em] text-[#F4F1EE]">
                  {pillar.title}
                </h2>
                <p className="mt-1 text-[13px] text-[#C9C1C3] break-words">
                  {pillar.subtitle}
                </p>

                <div className="my-4 h-px w-full bg-white/12" />

                <div className="flex flex-col gap-2.5">
                  {pillar.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className={`min-w-0 rounded-[6px] border px-3 py-2.5 transition-colors duration-300 ${
                        isActive
                          ? "border-[#D93832]/30 bg-[#0E0708]/80"
                          : "border-white/10 bg-[#0E0708]/65"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-2 text-[13px]">
                        <span
                          aria-hidden="true"
                          className={`shrink-0 text-[10px] font-bold transition-colors duration-300 ${
                            isActive ? "text-[#F05650]" : "text-[#A69EA0]"
                          }`}
                        >
                          ▸
                        </span>
                        <span className="min-w-0 font-semibold tracking-[0.02em] text-[#F4F1EE] break-words">
                          {skill.name}
                        </span>
                      </div>
                      <p className="mt-0.5 pl-4 text-[11.5px] leading-[1.4] text-[#B8B0B2] break-words">
                        {skill.focus}
                      </p>
                    </div>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom End-to-End Engineering Workflow Bar */}
        <div className="css-scroll-reveal relative mt-6 overflow-hidden rounded-[8px] border border-white/12 bg-[#181113]/90 p-4 sm:p-5 xl:px-6 xl:py-5">
          <span className="absolute left-0 top-0 h-full w-1 bg-[#D93832]" />
          <p className="pl-1.5 text-[11px] font-bold tracking-[0.2em] text-[#F05650]">
            HOW I BUILD END-TO-END
          </p>
          <div className="mt-3 grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-between gap-3.5 sm:gap-4 pl-1.5">
            {WORKFLOW_STEPS.map((step, i) => (
              <div key={step.num} className="flex min-w-0 items-center gap-4 xl:gap-10">
                <div className="min-w-0">
                  <p className="text-[12.5px] sm:text-[13px] font-bold tracking-[0.05em] text-[#F4F1EE]">
                    {step.num}
                  </p>
                  <p className="mt-0.5 text-[11.5px] sm:text-[12px] leading-snug text-[#C9C1C3] break-words">
                    {step.desc}
                  </p>
                </div>
                {i < WORKFLOW_STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline text-[15px] font-bold text-[#F05650]"
                  >
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
