"use client";

import Image from "next/image";
import { useEffect } from "react";
import { createPortal } from "react-dom";
import { pad2, type ProjectPrint } from "../data/projects";

interface ProjectDetailModalProps {
  project: ProjectPrint | null;
  currentIndex: number;
  totalCount: number;
  onClose: () => void;
  onStep: (dir: 1 | -1) => void;
}

export default function ProjectDetailModal({
  project,
  currentIndex,
  totalCount,
  onClose,
  onStep,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        onStep(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        onStep(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose, onStep]);

  if (!project || typeof document === "undefined") return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      onWheel={(e) => e.stopPropagation()}
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 md:p-8"
    >
      {/* Dark Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#080304]/90 md:bg-[#080304]/82 md:backdrop-blur-sm"
      />

      {/* Modal Sheet (Clean Border, Zero Red Top Bar) */}
      <div className="css-enter relative z-10 flex max-h-[90dvh] w-full max-w-[920px] flex-col overflow-hidden rounded-[8px] border border-white/15 bg-[#140B0D] shadow-[0_28px_80px_rgba(0,0,0,0.9)]">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-white/12 bg-[#181113]/95 px-4 py-3.5 sm:px-6">
          <div className="flex min-w-0 flex-wrap items-center gap-2 sm:gap-3">
            <span className="rounded-[4px] bg-[#D93832] px-2 py-0.5 text-[10px] font-bold tracking-[0.16em] text-[#F4F1EE]">
              PRINT {project.code}
            </span>
            <span className="rounded-[4px] border border-white/15 bg-[#0E0708] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.14em] text-[#FF8A85]">
              {project.category}
            </span>
            <span className="text-[11px] font-semibold tracking-[0.14em] text-[#A69EA0]">
              {project.year}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] border border-white/15 bg-[#0E0708] text-[16px] font-bold text-[#C9C1C3] transition-colors hover:border-[#D93832] hover:bg-[#D93832]/15 hover:text-[#F4F1EE] cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Scrollable Detail Content */}
        <div className="subtle-scroll flex-1 overflow-y-auto p-4 sm:p-6">
          {/* Full Uncropped Project Showcase Frame */}
          <div className="relative overflow-hidden rounded-[8px] border border-white/12 bg-[#090405]">
            <div className="relative h-[220px] sm:h-[340px] md:h-[400px] w-full">
              <Image
                src={project.image}
                alt={project.fullTitle}
                fill
                sizes="(max-width: 960px) 95vw, 860px"
                className="object-contain object-center"
              />
            </div>
          </div>

          {/* Title & Role Header */}
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <p className="text-[10.5px] sm:text-[11px] font-bold tracking-[0.16em] text-[#F05650] break-words">
                {project.meta}
              </p>
              <h2
                id="project-detail-title"
                className="mt-1 text-[20px] sm:text-[28px] font-extrabold leading-tight tracking-[0.02em] text-[#F4F1EE] break-words"
              >
                {project.fullTitle}
              </h2>
              <p className="mt-1 text-[13px] sm:text-[14px] font-medium text-[#D6CFD1] break-words">
                {project.subtitle}
              </p>
            </div>

            <div className="shrink-0 rounded-[8px] border border-white/12 bg-[#181113] px-3.5 py-2">
              <p className="text-[9.5px] font-bold tracking-[0.18em] text-[#A69EA0]">
                ROLE
              </p>
              <p className="mt-0.5 text-[12px] font-semibold text-[#F4F1EE]">
                {project.role}
              </p>
            </div>
          </div>

          {/* Highlight Metrics Strip */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="min-w-0 rounded-[8px] border border-white/12 bg-[#181113]/90 px-4 py-3"
              >
                <p className="text-[16px] sm:text-[18px] font-extrabold tracking-[0.04em] text-[#F05650]">
                  {metric.value}
                </p>
                <p className="mt-0.5 text-[10px] font-bold tracking-[0.14em] text-[#C9C1C3]">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          {/* Overview */}
          <div className="mt-5">
            <p className="text-[10.5px] font-bold tracking-[0.22em] text-[#B8B0B2]">
              PROJECT OVERVIEW
            </p>
            <p className="mt-2 text-[14px] leading-[1.65] text-[#D6CFD1]">
              {project.overview}
            </p>
          </div>

          {/* Key Features & Architecture */}
          <div className="mt-5 rounded-[8px] border border-white/12 bg-[#181113]/85 p-4 sm:p-5">
            <p className="text-[10.5px] font-bold tracking-[0.22em] text-[#F05650]">
              KEY FEATURES &amp; ARCHITECTURE
            </p>
            <ul className="mt-3 flex flex-col gap-2.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex min-w-0 items-start gap-2.5 text-[13.5px] leading-[1.55] text-[#E6E1E3]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-[11px] font-bold text-[#F05650]"
                  >
                    ▸
                  </span>
                  <span className="min-w-0 break-words">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div className="mt-5">
            <p className="text-[10.5px] font-bold tracking-[0.22em] text-[#B8B0B2]">
              TECH STACK
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-[4px] border border-white/15 bg-[#0E0708] px-3 py-1.5 text-[10.5px] font-semibold tracking-[0.14em] text-[#E6E1E3]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Controls (Browse Details Only — No External Open Project Button) */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-white/12 bg-[#181113]/95 px-4 py-3 sm:px-6">
          {totalCount > 1 && currentIndex >= 0 ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onStep(-1)}
                disabled={currentIndex === 0}
                className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] border border-white/20 bg-[#0E0708] px-3 sm:px-3.5 text-[11px] font-bold tracking-[0.12em] text-[#F4F1EE] transition-colors hover:border-[#D93832] disabled:opacity-30 cursor-pointer disabled:cursor-default"
              >
                ← PREV
              </button>
              <span className="px-1 text-[11px] font-bold tracking-[0.14em] text-[#A69EA0]">
                {pad2(currentIndex + 1)} / {pad2(totalCount)}
              </span>
              <button
                type="button"
                onClick={() => onStep(1)}
                disabled={currentIndex === totalCount - 1}
                className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] border border-white/20 bg-[#0E0708] px-3 sm:px-3.5 text-[11px] font-bold tracking-[0.12em] text-[#F4F1EE] transition-colors hover:border-[#D93832] disabled:opacity-30 cursor-pointer disabled:cursor-default"
              >
                NEXT →
              </button>
            </div>
          ) : (
            <span className="text-[11px] font-semibold tracking-[0.16em] text-[#A69EA0]">
              PROJECT DOSSIER
            </span>
          )}

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] bg-[#D93832] px-4 sm:px-5 text-[11px] font-bold tracking-[0.16em] text-[#F4F1EE] transition-colors hover:bg-[#E6453F] cursor-pointer"
          >
            CLOSE DETAILS
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
