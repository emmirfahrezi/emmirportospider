"use client";

import Image from "next/image";
import { useState, useCallback } from "react";

interface AboutChapterProps {
  parallax: { x: number; y: number };
}

interface PersonalPhoto {
  id: number;
  src: string;
  tag: string;
  caption: string;
}

const PERSONAL_PHOTOS: PersonalPhoto[] = [
  {
    id: 0,
    src: "/images/about-01-camera.jpg",
    tag: "01 / 05  •  VISUAL CREATOR",
    caption: "Photography & Media • TIF UNPAS",
  },
  {
    id: 1,
    src: "/images/about-02-campus.jpg",
    tag: "02 / 05  •  INFORMATICS",
    caption: "Teknik Informatika • Bandung",
  },
  {
    id: 2,
    src: "/images/about-03-volley.jpg",
    tag: "03 / 05  •  1ST PLACE WINNER",
    caption: "Volleyball Champion • Fakultas Teknik",
  },
  {
    id: 3,
    src: "/images/about-04-mountain.jpg",
    tag: "04 / 05  •  2084 MDPL",
    caption: "Mt. Upas Hill • Summit Explorer",
  },
  {
    id: 4,
    src: "/images/about-05-beach.jpg",
    tag: "05 / 05  •  OFF THE SCREEN",
    caption: "Coastal Escape • Recharge Mode",
  },
];

const CORE_ARSENAL_ROW_1 = [
  { label: "NEXT.JS", primary: true },
  { label: "TYPESCRIPT", primary: false },
  { label: "REACT", primary: false },
  { label: "TAILWIND", primary: false },
];

const CORE_ARSENAL_ROW_2 = [
  { label: "NODE.JS", primary: false },
  { label: "POSTGRESQL", primary: false },
  { label: "SUPABASE", primary: false },
  { label: "REST API", primary: false },
];

export default function AboutChapter({ parallax }: AboutChapterProps) {
  const [photoIdx, setPhotoIdx] = useState(0);
  const [loadedMap, setLoadedMap] = useState<Record<number, boolean>>({});
  const [errorMap, setErrorMap] = useState<Record<number, boolean>>({});

  const nextPhoto = useCallback(() => {
    setPhotoIdx((prev) => (prev + 1) % PERSONAL_PHOTOS.length);
  }, []);

  const prevPhoto = useCallback(() => {
    setPhotoIdx(
      (prev) => (prev - 1 + PERSONAL_PHOTOS.length) % PERSONAL_PHOTOS.length
    );
  }, []);

  const retryPhoto = useCallback((id: number) => {
    setErrorMap((prev) => ({ ...prev, [id]: false }));
    setLoadedMap((prev) => ({ ...prev, [id]: false }));
  }, []);

  return (
    <div className="animate-chapter-in subtle-scroll relative h-full md:h-[calc(100%-96px)] w-full overflow-y-auto">
      {/* 60% Dark Atmospheric Wash + Soft Crimson Backlight */}
      <div
        className="pointer-events-none fixed md:absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(14,7,8,0.82) 0%, rgba(14,7,8,0.4) 42%, rgba(14,7,8,0.86) 72%, rgba(14,7,8,0.94) 100%)",
        }}
      />
      <div
        className="pointer-events-none hidden md:block absolute left-[26%] top-[14%] h-[520px] w-[520px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(217,56,50,0.24) 0%, rgba(120,14,16,0.1) 48%, rgba(0,0,0,0) 72%)",
        }}
      />

      {/* Giant Subtle Background Watermarks (Desktop) */}
      <span
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute left-[28.5%] top-[12px] text-[180px] xl:text-[220px] font-extrabold leading-none tracking-[-0.04em] text-[#F4F1EE]/[0.035]"
      >
        02
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute left-[27.5%] top-[235px] text-[88px] xl:text-[110px] font-extrabold leading-none tracking-[0.12em] text-[#D93832]/[0.055]"
      >
        ABOUT
      </span>

      {/* Responsive Proximity Container (Tight, Balanced Pairing at 1280px, 1440px, 1920px+ & Mobile!) */}
      <div className="about-proximity-layout relative z-20">
        {/* Interactive 3D Personal Photo Card Stack (Height-Adaptive so it NEVER hits bottom timeline!) */}
        <div className="flex shrink-0 flex-col items-center">
          <div
            style={{ perspective: "1100px" }}
            className="relative h-[330px] w-[254px] sm:h-[360px] sm:w-[276px] md:h-[clamp(270px,48vh,432px)] md:w-auto md:aspect-[3/4]"
          >
            <div
              className="relative h-full w-full transition-transform duration-500 ease-out will-change-transform"
              style={{
                transformStyle: "preserve-3d",
                transform: `rotateY(${parallax.x * 10}deg) rotateX(${
                  parallax.y * -8
                }deg)`,
              }}
            >
              {PERSONAL_PHOTOS.map((photo, idx) => {
                const rel =
                  (idx - photoIdx + PERSONAL_PHOTOS.length) %
                  PERSONAL_PHOTOS.length;
                const isFront = rel === 0;
                const isLoaded = Boolean(loadedMap[photo.id]);
                const hasError = Boolean(errorMap[photo.id]);

                const fanConfigs = [
                  { x: 0, y: 0, z: 40, rot: 0, scale: 1, opacity: 1 },
                  { x: 20, y: 12, z: -20, rot: 5, scale: 0.94, opacity: 0.72 },
                  { x: -18, y: 18, z: -55, rot: -5, scale: 0.9, opacity: 0.56 },
                  { x: 12, y: 24, z: -90, rot: 3, scale: 0.86, opacity: 0.35 },
                  { x: -10, y: 28, z: -120, rot: -2.5, scale: 0.82, opacity: 0.18 },
                ];
                const cfg = fanConfigs[rel] ?? fanConfigs[4];

                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={isFront ? nextPhoto : () => setPhotoIdx(idx)}
                    aria-label={`View photo ${photo.caption}`}
                    className="group absolute inset-0 overflow-hidden rounded-[8px] border bg-[#181113] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D93832]"
                    style={{
                      zIndex: 20 - rel * 3,
                      opacity: cfg.opacity,
                      borderColor: isFront
                        ? "rgba(217, 56, 50, 0.6)"
                        : "rgba(255, 255, 255, 0.16)",
                      boxShadow: isFront
                        ? "0 24px 55px rgba(0,0,0,0.82), 0 0 36px rgba(217,56,50,0.16)"
                        : "0 14px 32px rgba(0,0,0,0.68)",
                      transform: `translate3d(${cfg.x}px, ${cfg.y}px, ${cfg.z}px) rotateZ(${cfg.rot}deg) scale(${cfg.scale})`,
                      transition:
                        "transform 600ms cubic-bezier(0.22, 1, 0.36, 1), opacity 500ms ease, border-color 350ms ease",
                    }}
                  >
                    {/* Loading Skeleton State */}
                    {!isLoaded && !hasError && (
                      <div className="skeleton-shimmer absolute inset-0" />
                    )}

                    {/* Error Fallback State (Icon + Label + Retry) */}
                    {hasError ? (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2A1012] text-[#F87171] font-bold">
                          ✕
                        </span>
                        <p className="text-[13px] font-semibold text-[#F4F1EE]">
                          Photo failed to load
                        </p>
                        <span
                          onClick={(e) => {
                            e.stopPropagation();
                            retryPhoto(photo.id);
                          }}
                          className="rounded-[8px] border border-[#F87171]/50 px-3 py-1.5 text-[11px] font-semibold text-[#F87171]"
                        >
                          ↻ Tap to Retry
                        </span>
                      </div>
                    ) : (
                      <Image
                        src={photo.src}
                        alt={photo.caption}
                        fill
                        priority={idx === 0}
                        sizes="(max-width: 768px) 300px, 360px"
                        onLoad={() =>
                          setLoadedMap((prev) => ({ ...prev, [photo.id]: true }))
                        }
                        onError={() =>
                          setErrorMap((prev) => ({ ...prev, [photo.id]: true }))
                        }
                        className={`object-cover object-center transition-all duration-500 ${
                          isLoaded ? "opacity-100" : "opacity-0"
                        } ${
                          isFront
                            ? "group-hover:scale-[1.03]"
                            : "grayscale-[35%] brightness-[0.65] group-hover:brightness-90"
                        }`}
                      />
                    )}

                    {/* Cinema Bottom Scrim for WCAG >= 7:1 Caption Contrast */}
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(14,7,8,0.08) 0%, rgba(14,7,8,0) 46%, rgba(14,7,8,0.94) 100%)",
                      }}
                    />

                    {isFront && (
                      <span className="absolute left-0 top-0 h-[3px] w-full bg-[#D93832]" />
                    )}

                    <div className="absolute inset-x-0 bottom-0 p-4 lg:p-5">
                      <p className="text-[10px] font-bold tracking-[0.18em] text-[#FF6B66]">
                        {photo.tag}
                      </p>
                      <p className="mt-1 text-[14px] font-semibold tracking-[0.02em] text-[#F4F1EE]">
                        {photo.caption}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Fitts's Law Compliant 44x44px Deck Controls */}
          <div className="mt-5 flex items-center gap-3">
            <button
              type="button"
              onClick={prevPhoto}
              aria-label="Previous photo"
              className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-white/20 bg-[#181113] text-[14px] font-semibold text-[#F4F1EE] transition-colors hover:border-[#D93832] hover:bg-[#D93832]/15 cursor-pointer"
            >
              ←
            </button>

            <div className="flex items-center gap-1">
              {PERSONAL_PHOTOS.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPhotoIdx(idx)}
                  aria-label={`Select photo ${idx + 1} of ${PERSONAL_PHOTOS.length}`}
                  className="flex h-11 min-w-[28px] items-center justify-center cursor-pointer"
                >
                  <span
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === photoIdx
                        ? "w-6 bg-[#D93832] shadow-[0_0_8px_rgba(217,56,50,0.85)]"
                        : "w-2 bg-[#A69EA0]/50 hover:bg-[#F4F1EE]"
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={nextPhoto}
              aria-label="Next photo"
              className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-white/20 bg-[#181113] text-[14px] font-semibold text-[#F4F1EE] transition-colors hover:border-[#D93832] hover:bg-[#D93832]/15 cursor-pointer"
            >
              →
            </button>
          </div>
        </div>

        {/* Right Editorial About Dossier (8pt Grid, Compact Vertical Fit for All Zoom Levels) */}
        <section className="about-dossier-col relative z-20 flex flex-col">
          <p className="text-[11px] xl:text-[12px] font-bold tracking-[0.22em] text-[#F05650]">
            02 &nbsp;/&nbsp; BEHIND THE MASK
          </p>
          <p className="mt-1 text-[24px] lg:text-[28px] xl:text-[34px] font-light leading-[1.12] tracking-[0.03em] text-[#F4F1EE]">
            WHO IS
          </p>
          <h1 className="text-[28px] lg:text-[34px] xl:text-[40px] font-extrabold leading-[1.08] tracking-[0.02em] text-[#F4F1EE]">
            EMMIR FAHREZI?
          </h1>
          <span className="mt-3 h-[3px] w-12 rounded-full bg-[#D93832]" />

          {/* Readable 14-15px Paragraph (line-height 1.55, <= 56ch) */}
          <p className="mt-4 max-w-[56ch] text-[14px] xl:text-[15px] font-normal leading-[1.55] text-[#C9C1C3]">
            Fullstack Developer from Bandung, Indonesia focused on building
            fast, scalable web applications and cinematic digital interfaces.
            Combining clean backend architecture with high-craft frontend
            engineering.
          </p>

          {/* 3-Column Editorial Stats Strip */}
          <div className="mt-4 grid grid-cols-3 gap-4 rounded-[8px] border border-white/12 bg-[#181113]/85 p-3.5 xl:p-4">
            <div>
              <p className="text-[20px] xl:text-[24px] font-extrabold tracking-[0.02em] text-[#F4F1EE]">
                3+
              </p>
              <p className="mt-0.5 text-[9.5px] xl:text-[10px] font-semibold tracking-[0.14em] text-[#B8B0B2]">
                YEARS CODING
              </p>
            </div>
            <div>
              <p className="text-[20px] xl:text-[24px] font-extrabold tracking-[0.02em] text-[#F05650]">
                20+
              </p>
              <p className="mt-0.5 text-[9.5px] xl:text-[10px] font-semibold tracking-[0.14em] text-[#B8B0B2]">
                PROJECTS SHIPPED
              </p>
            </div>
            <div>
              <p className="text-[20px] xl:text-[24px] font-extrabold tracking-[0.02em] text-[#F4F1EE]">
                FULL
              </p>
              <p className="mt-0.5 text-[9.5px] xl:text-[10px] font-semibold tracking-[0.14em] text-[#B8B0B2]">
                END-TO-END
              </p>
            </div>
          </div>

          {/* Core Arsenal Tech Tags */}
          <div className="mt-4">
            <p className="text-[10px] xl:text-[11px] font-bold tracking-[0.22em] text-[#B8B0B2]">
              CORE ARSENAL
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {CORE_ARSENAL_ROW_1.map((item) => (
                <span
                  key={item.label}
                  className={`inline-flex items-center gap-2 rounded-[4px] border px-2.5 py-1.5 text-[10.5px] xl:text-[11px] tracking-[0.12em] transition-colors duration-200 ${
                    item.primary
                      ? "border-[#D93832]/60 bg-[#D93832]/15 font-bold text-[#F4F1EE]"
                      : "border-white/15 bg-[#181113] font-medium text-[#D6CFD1] hover:border-[#D93832]/60"
                  }`}
                >
                  {item.primary && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#D93832]"
                    />
                  )}
                  {item.label}
                </span>
              ))}
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {CORE_ARSENAL_ROW_2.map((item) => (
                <span
                  key={item.label}
                  className="inline-flex items-center rounded-[4px] border border-white/15 bg-[#181113] px-2.5 py-1.5 text-[10.5px] xl:text-[11px] font-medium tracking-[0.12em] text-[#D6CFD1] transition-colors duration-200 hover:border-[#D93832]/60"
                >
                  {item.label}
                </span>
              ))}
            </div>
          </div>

          {/* Availability Status */}
          <div className="mt-4 inline-flex w-fit items-center gap-2.5 rounded-[8px] border border-[#4ADE80]/30 bg-[#0C1F14]/70 px-3.5 py-2">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ADE80] opacity-65" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#4ADE80]" />
            </span>
            <span className="text-[10.5px] xl:text-[11px] font-semibold tracking-[0.12em] text-[#D8F5E3]">
              ✓ AVAILABLE FOR FULLSTACK &amp; FREELANCE
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
