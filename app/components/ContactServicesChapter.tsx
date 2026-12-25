"use client";

import { useState, useCallback } from "react";

interface ContactServicesChapterProps {
  onCopyEmail: () => void;
  onNotify?: (message: string, tone?: "success" | "error") => void;
}

const SERVICES = [
  {
    code: "01",
    title: "BACKEND & REST APIS",
    desc: "Clean, well-documented APIs with JWT RBAC/PBAC, database modeling, and production-ready architecture.",
    stack: ["LARAVEL 12", "NESTJS 11", "GO / GIN", "POSTGRESQL", "PRISMA"],
  },
  {
    code: "02",
    title: "REAL-TIME & GIS SYSTEMS",
    desc: "Spatial validation pipelines, interactive web maps, MQTT IoT telemetry ingestion, and high-throughput queues.",
    stack: ["POSTGIS", "LEAFLET", "MQTT IOT", "KAFKA & REDIS", "GEOJSON"],
  },
  {
    code: "03",
    title: "FULLSTACK WEB APPS",
    desc: "Fast, responsive storefronts, executive analytics dashboards, offline-first POS, and Midtrans payment flows.",
    stack: ["NEXT.JS 16", "TYPESCRIPT", "TAILWIND V4", "MIDTRANS", "DOCKER"],
  },
];

const SCOPE_OPTIONS = [
  "Backend API",
  "Fullstack Web",
  "GIS / IoT System",
  "Freelance / Collab",
] as const;

export default function ContactServicesChapter({
  onCopyEmail,
  onNotify,
}: ContactServicesChapterProps) {
  const [selectedScope, setSelectedScope] = useState<string>("Fullstack Web");
  const [senderName, setSenderName] = useState("");
  const [brief, setBrief] = useState("");

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[Portfolio Inquiry — ${selectedScope}] from ${senderName.trim() || "Client"}`
    );
    const body = encodeURIComponent(
      `Hi Emmir,\n\nProject Scope: ${selectedScope}\nName: ${senderName.trim() || "-"}\n\nBrief:\n${brief.trim() || "I would like to discuss a project collaboration."}\n`
    );
    return `mailto:emmirfahrezi@gmail.com?subject=${subject}&body=${body}`;
  };

  const handleCopyBrief = useCallback(() => {
    const text = `Scope: ${selectedScope} | Name: ${senderName.trim() || "-"} | Brief: ${brief.trim() || "Let's collaborate!"} | Email: emmirfahrezi@gmail.com`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard
        .writeText(text)
        .then(() =>
          onNotify?.("Copied project brief & contact email", "success")
        )
        .catch(() => onCopyEmail());
    } else {
      onCopyEmail();
    }
  }, [brief, onCopyEmail, onNotify, selectedScope, senderName]);

  return (
    <div className="relative w-full md:flex md:min-h-[calc(100svh-88px)] md:items-center">
      {/* Atmospheric Dark Wash + Soft Crimson Studio Rim */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(14,7,8,0.88) 0%, rgba(16,7,9,0.68) 46%, rgba(14,7,8,0.88) 100%)",
        }}
      />
      <div
        className="parallax-glow pointer-events-none hidden md:block absolute right-[12%] top-[12%] h-[480px] w-[540px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(217,56,50,0.2) 0%, rgba(122,13,16,0.08) 52%, rgba(0,0,0,0) 76%)",
        }}
      />

      {/* Giant Watermark (Desktop Deep Parallax) */}
      <span
        aria-hidden="true"
        className="parallax-watermark pointer-events-none hidden lg:block absolute right-[5%] top-[-16px] text-[180px] xl:text-[210px] font-extrabold leading-none tracking-[-0.04em] text-[#F4F1EE]/[0.035]"
      >
        06
      </span>

      <div className="cinema-plate relative z-20 flex w-full flex-col justify-center px-4 md:pl-[256px] lg:pl-[312px] xl:pl-[368px] md:pr-8 lg:pr-12 xl:pr-14 py-12 md:py-16 xl:py-20">
        {/* Header Bar */}
        <div className="css-scroll-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-2.5">
          <div className="min-w-0">
            <p className="text-[11px] xl:text-[12px] font-bold tracking-[0.22em] text-[#F05650]">
              06 &nbsp;/&nbsp; SERVICES &amp; COLLABORATION
            </p>
            <h1 className="mt-1 flex flex-wrap items-baseline gap-x-2.5 text-[24px] sm:text-[28px] lg:text-[32px] xl:text-[38px] leading-tight">
              <span className="font-light tracking-[0.03em] text-[#F4F1EE]">
                WHAT I BUILD &amp;
              </span>
              <span className="font-extrabold tracking-[0.02em] text-[#F4F1EE]">
                CONTACT
              </span>
            </h1>
          </div>
          <p className="max-w-[42ch] text-[13px] xl:text-[14px] leading-[1.5] text-[#C9C1C3] lg:text-right">
            Available for freelance builds, fullstack collaborations, and
            scalable backend engineering.
          </p>
        </div>

        {/* Main 2-Column Split: Services (Left 7 Cols) + Interactive Brief Hub (Right 5 Cols) */}
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 xl:gap-5 items-stretch">
          {/* Left: 3 Concrete Service Cards */}
          <div className="parallax-col-left lg:col-span-7 flex flex-col gap-3">
            {SERVICES.map((svc) => (
              <article
                key={svc.code}
                className="css-scroll-reveal min-w-0 rounded-[8px] border border-white/14 bg-[#181113]/92 p-4 xl:p-4.5 transition-colors hover:border-[#D93832]/50"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] bg-[#D93832]/18 border border-[#D93832]/45 text-[10px] font-bold tracking-[0.12em] text-[#FF8A85]">
                    {svc.code}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-[15px] xl:text-[16px] font-extrabold tracking-[0.04em] text-[#F4F1EE] break-words">
                      {svc.title}
                    </h2>
                    <p className="mt-1 text-[12.5px] xl:text-[13px] leading-[1.5] text-[#C9C1C3] break-words">
                      {svc.desc}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {svc.stack.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-[4px] border border-white/12 bg-[#0E0708] px-2 py-0.5 text-[9.5px] font-semibold tracking-[0.1em] text-[#D6CFD1]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Right: Quick Project Brief & Direct Channels */}
          <section className="css-scroll-reveal parallax-col-right lg:col-span-5 flex min-w-0 flex-col justify-between rounded-[8px] border border-white/14 bg-[#181113]/92 p-4 xl:p-5">
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[10.5px] font-bold tracking-[0.2em] text-[#F05650]">
                  START A PROJECT
                </p>
                <span className="rounded-[4px] border border-[#4ADE80]/35 bg-[#0C1F14]/80 px-2 py-0.5 text-[9px] font-bold tracking-[0.12em] text-[#D8F5E3]">
                  ✓ AVAILABLE
                </span>
              </div>

              <h2 className="mt-1.5 text-[19px] xl:text-[21px] font-extrabold leading-tight text-[#F4F1EE]">
                QUICK INQUIRY BRIEF
              </h2>

              {/* Scope Selector */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {SCOPE_OPTIONS.map((scope) => {
                  const active = selectedScope === scope;
                  return (
                    <button
                      key={scope}
                      type="button"
                      onClick={() => setSelectedScope(scope)}
                      className={`rounded-[6px] border px-2.5 py-1.5 text-[10px] font-bold tracking-[0.1em] transition-colors cursor-pointer ${
                        active
                          ? "border-[#D93832] bg-[#D93832] text-[#F4F1EE]"
                          : "border-white/15 bg-[#0E0708] text-[#C9C1C3] hover:border-white/35"
                      }`}
                    >
                      {scope}
                    </button>
                  );
                })}
              </div>

              {/* Lightweight Inputs */}
              <div className="mt-3.5 flex flex-col gap-2.5">
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your name or company"
                  aria-label="Your name or company"
                  className="min-h-[42px] w-full rounded-[6px] border border-white/15 bg-[#0E0708] px-3 text-[12.5px] text-[#F4F1EE] placeholder:text-[#8F878A] focus:border-[#D93832] focus:outline-none"
                />
                <textarea
                  rows={3}
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  placeholder="Tell me briefly about your project, stack, or timeline..."
                  aria-label="Project brief"
                  className="w-full resize-none rounded-[6px] border border-white/15 bg-[#0E0708] p-3 text-[12.5px] leading-[1.5] text-[#F4F1EE] placeholder:text-[#8F878A] focus:border-[#D93832] focus:outline-none"
                />
              </div>

              <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                <a
                  href={buildMailtoHref()}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[8px] bg-[#D93832] px-4 text-[10.5px] font-bold tracking-[0.14em] text-[#F4F1EE] transition-colors hover:bg-[#E6453F]"
                >
                  <span>SEND EMAIL</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] border border-white/20 bg-[#0E0708] px-4 text-[10.5px] font-bold tracking-[0.14em] text-[#F4F1EE] transition-colors hover:border-[#D93832] cursor-pointer"
                >
                  COPY BRIEF
                </button>
              </div>
            </div>

            {/* Direct Info Strip */}
            <div className="mt-4 border-t border-white/12 pt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#B8B0B2]">
              <button
                type="button"
                onClick={onCopyEmail}
                className="truncate font-semibold text-[#F4F1EE] transition-colors hover:text-[#F05650] cursor-pointer"
              >
                emmirfahrezi@gmail.com
              </button>
              <span className="shrink-0 text-[10px] tracking-[0.1em] text-[#A69EA0]">
                BANDUNG • WIB (UTC+7)
              </span>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
