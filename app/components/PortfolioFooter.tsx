"use client";

import Image from "next/image";
import Link from "next/link";

interface FooterChapterLink {
  id: number;
  shortCode: string;
  label: string;
}

interface PortfolioFooterProps {
  chapters: FooterChapterLink[];
  activeChapterIdx: number;
  onSelectChapter: (idx: number) => void;
  onCopyEmail: () => void;
  onReplayIntro: () => void;
  variant?: "mobile" | "desktop-drawer";
  onClose?: () => void;
}

const SOCIAL_LINKS = [
  {
    label: "GITHUB",
    handle: "@emmirfahrezi",
    href: "https://github.com/emmirfahrezi",
  },
  {
    label: "LINKEDIN",
    handle: "Emmir Fahrezi",
    href: "https://www.linkedin.com/in/emmir-fahrezi-a939b9281/",
  },
  {
    label: "INSTAGRAM",
    handle: "@_emmir0",
    href: "https://www.instagram.com/_emmir0/",
  },
];

export default function PortfolioFooter({
  chapters,
  activeChapterIdx,
  onSelectChapter,
  onCopyEmail,
  onReplayIntro,
  variant = "mobile",
  onClose,
}: PortfolioFooterProps) {
  const isDrawer = variant === "desktop-drawer";

  return (
    <footer
      className={`${
        !isDrawer ? "css-scroll-reveal " : ""
      }relative w-full overflow-hidden border-t border-white/15 bg-[#0A0405] ${
        isDrawer
          ? "rounded-t-[12px] border-x border-white/15 px-8 py-7 shadow-[0_-24px_70px_rgba(0,0,0,0.9)]"
          : "px-4 pt-12 pb-28"
      }`}
    >
      {/* Subtle Crimson Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[280px] w-[280px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(217,56,50,0.22) 0%, rgba(122,13,16,0.06) 52%, rgba(0,0,0,0) 75%)",
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-5 right-4 select-none text-[84px] sm:text-[116px] font-extrabold leading-none tracking-[-0.04em] text-[#F4F1EE]/[0.03]"
      >
        EMMIR
      </span>

      <div className="relative z-10 mx-auto max-w-[1360px]">
        {/* Top Brand + CTA Row */}
        <div
          className={`flex flex-col gap-6 ${
            isDrawer ? "lg:flex-row lg:items-end lg:justify-between" : ""
          }`}
        >
          <div className="max-w-[520px]">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 34 34"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="shrink-0"
                  aria-hidden="true"
                >
                  <path
                    d="M4 2H31L27 9H12V25H27L31 32H4L2 30V4L4 2Z"
                    fill="#E4BE5C"
                  />
                  <path d="M12 13.5H26L23 20.5H12V13.5Z" fill="#D93832" />
                </svg>
                <p className="text-[10.5px] font-bold tracking-[0.22em] text-[#F05650]">
                  END CREDITS &nbsp;/&nbsp; OPEN FOR COLLAB
                </p>
              </div>

              {isDrawer && onClose && (
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close footer credits"
                  className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-white/15 bg-[#181113] text-[13px] font-bold text-[#C9C1C3] transition-colors hover:border-[#D93832] hover:text-[#F4F1EE] cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>

            <h2
              className={`mt-3 font-extrabold leading-[1.08] tracking-[0.02em] text-[#F4F1EE] ${
                isDrawer ? "text-[26px] xl:text-[32px]" : "text-[26px]"
              }`}
            >
              LET&apos;S BUILD{" "}
              <span className="text-[#D93832]">SOMETHING GREAT.</span>
            </h2>
            <p className="mt-2 text-[13px] leading-[1.6] text-[#C9C1C3]">
              Have a backend system, web app, or fullstack product in mind?
              Reach out anytime — based in Bandung, Indonesia.
            </p>

            {/* Primary Contact Actions */}
            <div className="mt-4 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5">
              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-[8px] bg-[#D93832] px-5 text-[11px] font-bold tracking-[0.16em] text-[#F4F1EE] shadow-[0_6px_18px_rgba(217,56,50,0.32)] transition-colors hover:bg-[#E6453F] cursor-pointer"
              >
                <span>COPY EMAIL</span>
                <span aria-hidden="true" className="text-[12px]">
                  ↗
                </span>
              </button>
              <a
                href="mailto:emmirfahrezi@gmail.com"
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center rounded-[8px] border border-white/18 bg-[#181113] px-4 text-[11px] font-semibold tracking-[0.08em] text-[#E6E1E3] transition-colors hover:border-[#D93832]/70 hover:text-[#F4F1EE] break-all"
              >
                emmirfahrezi@gmail.com
              </a>
            </div>
          </div>

          {/* Right Navigation & Social Grid */}
          <div
            className={`grid gap-4 sm:gap-5 ${
              isDrawer
                ? "grid-cols-2 lg:min-w-[420px] lg:gap-8"
                : "grid-cols-2 border-t border-white/10 pt-5"
            }`}
          >
            {/* Chapters Column */}
            <div className="min-w-0">
              <p className="text-[10px] font-bold tracking-[0.22em] text-[#A69EA0]">
                CHAPTERS
              </p>
              <ul className="mt-2.5 flex flex-col gap-1.5">
                {chapters.map((ch) => {
                  const isActive = ch.id === activeChapterIdx;
                  return (
                    <li key={ch.id} className="min-w-0">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectChapter(ch.id);
                          onClose?.();
                        }}
                        className={`inline-flex max-w-full items-center gap-2 py-0.5 text-[11.5px] sm:text-[12px] tracking-[0.06em] transition-colors cursor-pointer ${
                          isActive
                            ? "font-bold text-[#F05650]"
                            : "font-medium text-[#C9C1C3] hover:text-[#F4F1EE]"
                        }`}
                      >
                        <span className="shrink-0 text-[10px] font-bold text-[#A69EA0]">
                          {ch.shortCode}
                        </span>
                        <span className="truncate">{ch.label}</span>
                      </button>
                    </li>
                  );
                })}
                <li className="min-w-0 pt-1.5">
                  <Link
                    href="/projects"
                    onClick={() => onClose?.()}
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.12em] text-[#F05650] transition-colors hover:text-[#FF8A85]"
                  >
                    <span>ALL PROJECTS PAGE</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Socials Column */}
            <div className="min-w-0">
              <p className="text-[10px] font-bold tracking-[0.22em] text-[#A69EA0]">
                CONNECT
              </p>
              <ul className="mt-2.5 flex flex-col gap-2">
                {SOCIAL_LINKS.map((item) => (
                  <li key={item.label} className="min-w-0">
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-w-0 items-center justify-between gap-2 rounded-[6px] border border-white/10 bg-[#140B0D] px-2.5 sm:px-3 py-2 transition-colors hover:border-[#D93832]/60"
                    >
                      <span className="flex min-w-0 flex-col leading-tight">
                        <span className="truncate text-[10px] sm:text-[10.5px] font-bold tracking-[0.12em] text-[#F4F1EE]">
                          {item.label}
                        </span>
                        <span className="mt-0.5 truncate text-[9.5px] sm:text-[10px] text-[#A69EA0]">
                          {item.handle}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="shrink-0 text-[12px] text-[#A69EA0] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F05650]"
                      >
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Studio Credit & Copyright Strip */}
        <div className="mt-6 flex flex-col gap-3 border-t border-white/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onClose?.();
                onReplayIntro();
              }}
              className="group inline-flex min-h-[36px] items-center gap-2 rounded-[6px] border border-[#E4BE5C]/25 bg-black/70 px-3 py-1.5 transition-colors hover:border-[#E4BE5C]/70 cursor-pointer"
            >
              <Image
                src="/images/vercel-studios-logo.png"
                alt="Vercel Studios"
                width={1217}
                height={273}
                className="h-[14px] w-auto object-contain opacity-90"
              />
              <span className="text-[9px] font-bold tracking-[0.18em] text-[#D8CA72]">
                ↻ REPLAY
              </span>
            </button>

            <span className="text-[11px] font-medium tracking-[0.06em] text-[#A69EA0]">
              © 2026 EMMIR FAHREZI &nbsp;•&nbsp; FULLSTACK DEVELOPER
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <span className="text-[10px] font-semibold tracking-[0.16em] text-[#A69EA0]">
              BANDUNG, ID &nbsp;•&nbsp; NEXT.JS 16
            </span>
            {!isDrawer && (
              <button
                type="button"
                onClick={() => onSelectChapter(0)}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[6px] border border-white/15 bg-[#181113] px-3 text-[10px] font-bold tracking-[0.16em] text-[#F4F1EE] transition-colors hover:border-[#D93832] cursor-pointer"
              >
                <span>TOP</span>
                <span aria-hidden="true" className="text-[#F05650]">
                  ↑
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
