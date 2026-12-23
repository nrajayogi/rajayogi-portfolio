"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

type LoaderPhase = "idle" | "retro" | "blend" | "done";

const TOTAL_BLOCKS = 16;
const MOBILE_BLOCKS = 14;

// Module-scoped flag: resets on every real browser load/reload, stays true across in-app Next.js Link navigation
let hasPlayedThisLoad = false;

const LOADING_STEPS = [
  {
    blocks: 3,
    mobileBlocks: 3,
    percent: 18,
    year: 1999,
    status: "Connecting to host (56.6k)...",
    mobileStatus: "Dialing WAP gateway...",
    url: "http://www.rajayogi.portfolio/index.html",
    wapPath: "wap://rajayogi/index.wml",
  },
  {
    blocks: 7,
    mobileBlocks: 6,
    percent: 44,
    year: 2002,
    status: "Loading HTML layout and style sheet...",
    mobileStatus: "Loading index.wml...",
    url: "http://www.rajayogi.portfolio/index.html",
    wapPath: "wap://rajayogi/index.wml",
  },
  {
    blocks: 11,
    mobileBlocks: 10,
    percent: 71,
    year: 2011,
    status: "Rendering typography and case studies...",
    mobileStatus: "Loading portfolio pages...",
    url: "https://rajayogi-portfolio.vercel.app",
    wapPath: "m.rajayogi-portfolio",
  },
  {
    blocks: 14,
    mobileBlocks: 12,
    percent: 89,
    year: 2019,
    status: "Refining interface for 2026...",
    mobileStatus: "Upgrading to 2026 UI...",
    url: "https://rajayogi-portfolio.vercel.app",
    wapPath: "rajayogi-portfolio.vercel.app",
  },
  {
    blocks: 16,
    mobileBlocks: 14,
    percent: 100,
    year: 2026,
    status: "Ready.",
    mobileStatus: "Connected.",
    url: "https://rajayogi-portfolio.vercel.app",
    wapPath: "rajayogi-portfolio.vercel.app",
  },
] as const;

function RetroGlobeIcon({ spinning }: { spinning: boolean }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-10 h-10 shrink-0"
      aria-hidden="true"
    >
      <rect x="1" y="1" width="38" height="38" fill="#FFFFFF" stroke="#7E7B73" strokeWidth="1" />
      <rect x="2" y="2" width="36" height="36" fill="#F4F2EC" />
      <circle cx="20" cy="20" r="13" fill="#E8EEFF" stroke="#18389C" strokeWidth="1.5" />
      <path d="M8.5 15H31.5" stroke="#18389C" strokeWidth="1" />
      <path d="M7 20H33" stroke="#18389C" strokeWidth="1.2" />
      <path d="M8.5 25H31.5" stroke="#18389C" strokeWidth="1" />
      <motion.ellipse
        cx="20"
        cy="20"
        ry="13"
        stroke="#244BFF"
        strokeWidth="1.3"
        fill="none"
        initial={{ rx: 4 }}
        animate={spinning ? { rx: [3, 10, 3] } : { rx: 6.5 }}
        transition={{
          duration: 1.1,
          repeat: spinning ? Infinity : 0,
          ease: "easeInOut",
        }}
      />
      <motion.ellipse
        cx="20"
        cy="20"
        ry="13"
        stroke="#18389C"
        strokeWidth="1"
        fill="none"
        initial={{ rx: 9 }}
        animate={spinning ? { rx: [10, 2, 10] } : { rx: 10 }}
        transition={{
          duration: 1.1,
          repeat: spinning ? Infinity : 0,
          ease: "easeInOut",
        }}
      />
      <line x1="20" y1="7" x2="20" y2="33" stroke="#18389C" strokeWidth="1" />
    </svg>
  );
}

function PixelSignalBars({ bars }: { bars: number }) {
  return (
    <svg viewBox="0 0 26 14" className="w-[26px] h-[14px]" fill="none" aria-hidden="true">
      {/* Classic antenna Y glyph */}
      <rect x="0" y="1" width="2" height="2" fill="#182414" />
      <rect x="4" y="1" width="2" height="2" fill="#182414" />
      <rect x="2" y="3" width="2" height="10" fill="#182414" />
      {/* 4 ascending signal strength bars */}
      {[0, 1, 2, 3].map((i) => {
        const h = 4 + i * 3;
        const active = i < bars;
        return (
          <rect
            key={i}
            x={9 + i * 4}
            y={13 - h}
            width="2.6"
            height={h}
            fill={active ? "#182414" : "rgba(24, 36, 20, 0.22)"}
          />
        );
      })}
    </svg>
  );
}

function PixelBatteryIcon() {
  return (
    <svg viewBox="0 0 24 12" className="w-[24px] h-[12px]" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="19" height="10" stroke="#182414" strokeWidth="1.5" />
      <rect x="20.5" y="3.5" width="2.5" height="5" fill="#182414" />
      <rect x="3.5" y="3.5" width="3" height="5" fill="#182414" />
      <rect x="7.8" y="3.5" width="3" height="5" fill="#182414" />
      <rect x="12.1" y="3.5" width="3" height="5" fill="#182414" />
      <rect x="16.4" y="3.5" width="1.6" height="5" fill="#182414" />
    </svg>
  );
}

function PixelWapAntenna({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 36 36" className="w-12 h-12 shrink-0" fill="none" aria-hidden="true">
      {/* Pixelated early-mobile WAP globe / signal glyph */}
      <rect x="1" y="1" width="34" height="34" stroke="#182414" strokeWidth="2" />
      <rect x="12" y="8" width="12" height="2" fill="#182414" />
      <rect x="8" y="10" width="4" height="2" fill="#182414" />
      <rect x="24" y="10" width="4" height="2" fill="#182414" />
      <rect x="6" y="12" width="2" height="12" fill="#182414" />
      <rect x="28" y="12" width="2" height="12" fill="#182414" />
      <rect x="8" y="24" width="4" height="2" fill="#182414" />
      <rect x="24" y="24" width="4" height="2" fill="#182414" />
      <rect x="12" y="26" width="12" height="2" fill="#182414" />
      {/* Center crosshair + pulsing pixel center */}
      <rect x="8" y="17" width="20" height="2" fill="#182414" />
      <rect x="17" y="10" width="2" height="16" fill="#182414" />
      <motion.rect
        x="14"
        y="14"
        width="8"
        height="8"
        fill="#182414"
        animate={active ? { opacity: [1, 0.2, 1] } : { opacity: 1 }}
        transition={{ duration: 0.7, repeat: active ? Infinity : 0, ease: "linear" }}
      />
      <rect x="16" y="16" width="4" height="4" fill="#A7BC90" />
    </svg>
  );
}

export function RetroWebPreloader() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<LoaderPhase>("idle");
  const [stepIdx, setStepIdx] = useState(0);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearAllTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const finishImmediately = useCallback(() => {
    clearAllTimers();
    hasPlayedThisLoad = true;
    document.documentElement.removeAttribute("data-retro-boot");
    setPhase("done");
  }, [clearAllTimers]);

  const triggerBlendOut = useCallback(() => {
    clearAllTimers();
    hasPlayedThisLoad = true;
    setStepIdx(LOADING_STEPS.length - 1);
    document.documentElement.removeAttribute("data-retro-boot");
    setPhase("blend");
    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 680);
    timersRef.current.push(doneTimer);
  }, [clearAllTimers]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const params = new URLSearchParams(window.location.search);
    const forceIntro = params.get("intro") === "1";
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setIsMobileViewport(window.innerWidth < 768);

    if (reducedMotion && !forceIntro) {
      finishImmediately();
      return;
    }

    const shouldRun = (pathname === "/" && !hasPlayedThisLoad) || forceIntro;
    if (!shouldRun) {
      document.documentElement.removeAttribute("data-retro-boot");
      setPhase("done");
      return;
    }

    // Keep hasPlayedThisLoad false until blend/skip completes so React StrictMode remounts do not cancel it
    document.documentElement.setAttribute("data-retro-boot", "mounted");
    setStepIdx(0);
    setPhase("retro");

    // Authentic stepped late-90s / early-2000s loading cadence (~2.15s total including blend)
    const schedule: [number, () => void][] = [
      [260, () => setStepIdx(1)],
      [560, () => setStepIdx(2)],
      [900, () => setStepIdx(3)],
      [1220, () => setStepIdx(4)],
      [1480, () => triggerBlendOut()],
    ];

    timersRef.current = schedule.map(([ms, fn]) => window.setTimeout(fn, ms));

    return () => {
      clearAllTimers();
    };
  }, [pathname, clearAllTimers, finishImmediately, triggerBlendOut]);

  useEffect(() => {
    if (phase !== "retro") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        triggerBlendOut();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [phase, triggerBlendOut]);

  if (phase === "idle" || phase === "done") {
    return null;
  }

  const currentStep = LOADING_STEPS[stepIdx];
  const isBlending = phase === "blend";
  const retroBg = isMobileViewport ? "#A7BC90" : "#D9D6CE";

  return (
    <AnimatePresence>
      <motion.div
        role="status"
        aria-live="polite"
        aria-label="Loading portfolio"
        initial={{ opacity: 1, backgroundColor: retroBg }}
        animate={{
          opacity: isBlending ? 0 : 1,
          backgroundColor: isBlending ? "#F5F4EF" : retroBg,
        }}
        transition={{
          opacity: { duration: 0.52, delay: isBlending ? 0.16 : 0, ease: [0.2, 0.8, 0.2, 1] },
          backgroundColor: { duration: 0.42, ease: [0.2, 0.8, 0.2, 1] },
        }}
        className="fixed inset-0 z-[90] flex md:items-center md:justify-center md:p-4 select-none"
        style={{
          backgroundImage: isBlending
            ? "none"
            : isMobileViewport
            ? "linear-gradient(rgba(24, 36, 20, 0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(24, 36, 20, 0.07) 1px, transparent 1px)"
            : "radial-gradient(rgba(122, 118, 108, 0.34) 0.75px, transparent 0.75px)",
          backgroundSize: isMobileViewport ? "3px 3px" : "4px 4px",
        }}
      >
        {/* Expanding Cobalt Editorial Horizon Line bridging 1999 UI -> 2026 canvas */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={
            isBlending
              ? { scaleX: 1, opacity: [0, 1, 0] }
              : { scaleX: 0, opacity: 0 }
          }
          transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] bg-[#244BFF] origin-center"
        />

        {/* ================================================================
            MOBILE (< 768px): FULL-SCREEN EDGE-TO-EDGE 1999 MONOCHROME WAP LCD
           ================================================================ */}
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: isBlending ? 0 : 1 }}
          transition={{
            duration: isBlending ? 0.42 : 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="md:hidden w-full h-[100svh] flex flex-col justify-between px-6 py-6 text-[#182414] font-mono"
        >
          {/* Top Edge Monochrome Status Bar: Signal + WAP | Year | Battery */}
          <div className="flex items-center justify-between gap-3 pb-3.5 border-b-2 border-[#182414]">
            <div className="flex items-center gap-2.5">
              <PixelSignalBars bars={Math.min(4, stepIdx + 1)} />
              <span className="text-[12px] font-bold tracking-[0.06em]">WAP 1.1</span>
            </div>
            <span className="text-[12px] font-bold tracking-[0.08em]">
              {currentStep.year}
            </span>
            <PixelBatteryIcon />
          </div>

          {/* Center Full-Screen Monochrome LCD Boot Display */}
          <div className="flex-1 flex flex-col justify-center gap-6 max-w-[360px] w-full mx-auto">
            <div className="flex items-center gap-4">
              <PixelWapAntenna active={!isBlending && stepIdx < LOADING_STEPS.length - 1} />
              <div className="min-w-0 space-y-1">
                <p className="text-[16px] font-bold leading-tight tracking-[0.04em]">
                  RAJAYOGI NANDINA
                </p>
                <p className="text-[13px] leading-snug">
                  Between humans &amp; tech
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-[13px] font-bold">
                <span className="truncate">{currentStep.mobileStatus}</span>
                <span className="shrink-0">{currentStep.percent}%</span>
              </div>

              {/* Full-Width Monochrome LCD Segmented Block Progress Bar */}
              <div
                className="h-[26px] w-full border-2 border-[#182414] p-[3px] grid gap-[3px]"
                style={{
                  gridTemplateColumns: `repeat(${MOBILE_BLOCKS}, minmax(0, 1fr))`,
                }}
                aria-hidden="true"
              >
                {Array.from({ length: MOBILE_BLOCKS }).map((_, idx) => {
                  const filled = idx < currentStep.mobileBlocks;
                  return (
                    <span
                      key={idx}
                      className="block h-full"
                      style={{
                        backgroundColor: filled ? "#182414" : "transparent",
                      }}
                    />
                  );
                })}
              </div>

              <p className="text-[12px] truncate opacity-85 pt-0.5">
                {currentStep.wapPath}
              </p>
            </div>
          </div>

          {/* Bottom Edge Classic Soft-Key Bar */}
          <div className="pt-3.5 border-t-2 border-[#182414] flex items-center justify-between gap-3">
            <span className="text-[12px] font-bold tracking-[0.06em]">
              {currentStep.percent < 100 ? "GPRS · 56K" : "CONNECTED"}
            </span>

            <button
              type="button"
              onClick={triggerBlendOut}
              className="min-h-[44px] px-5 py-2 bg-[#182414] text-[#A7BC90] text-[13px] font-bold tracking-[0.08em] cursor-pointer active:opacity-80 focus-visible:outline-2 focus-visible:outline-[#244BFF]"
            >
              SKIP
            </button>
          </div>
        </motion.div>

        {/* ================================================================
            DESKTOP (>= 768px): LATE-1990s / EARLY-2000s BEVELED BROWSER WINDOW
           ================================================================ */}
        <motion.div
          initial={{ opacity: 1, scale: 1, borderRadius: "0px" }}
          animate={
            isBlending
              ? {
                  opacity: 0,
                  scale: 1.06,
                  borderRadius: "4px",
                }
              : {
                  opacity: 1,
                  scale: 1,
                  borderRadius: "0px",
                }
          }
          transition={{
            duration: isBlending ? 0.46 : 0.18,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="hidden md:block relative w-full max-w-[468px] text-[#171717]"
          style={{
            fontFamily: 'Verdana, Tahoma, Geneva, "Segoe UI", sans-serif',
            backgroundColor: isBlending ? "#F5F4EF" : "#DFDDD5",
            boxShadow: isBlending
              ? "0 0 0 1px #D8D7D1"
              : "inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #6E6C64, inset 2px 2px 0 #EFECE5, inset -2px -2px 0 #A5A298, 0 20px 44px rgba(23, 23, 23, 0.18)",
          }}
        >
          {/* Classic Blue Gradient Titlebar (1999 Royal Blue -> Portfolio Cobalt #244BFF) */}
          <div
            className="flex items-center justify-between gap-2 px-2.5 py-1.5 text-white"
            style={{
              background:
                "linear-gradient(90deg, #0E2A82 0%, #1C42B8 58%, #244BFF 100%)",
            }}
          >
            <div className="flex items-center gap-2 min-w-0">
              <svg
                viewBox="0 0 14 14"
                className="w-3.5 h-3.5 shrink-0"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 1H9L12 4V13H2V1Z"
                  fill="#FFFFFF"
                  stroke="#0C1C52"
                  strokeWidth="1"
                />
                <path d="M9 1V4H12" stroke="#0C1C52" strokeWidth="1" />
                <line x1="4" y1="7" x2="10" y2="7" stroke="#244BFF" strokeWidth="1.2" />
                <line x1="4" y1="9.5" x2="8.5" y2="9.5" stroke="#171717" strokeWidth="1" />
              </svg>
              <span className="text-[12px] font-bold tracking-[0.01em] truncate">
                Rajayogi Nandina - Portfolio
              </span>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <span
                aria-hidden="true"
                className="w-[18px] h-[18px] bg-[#DFDDD5] text-[#171717] text-[11px] font-bold inline-flex items-center justify-center leading-none"
                style={{
                  boxShadow:
                    "inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #6E6C64",
                }}
              >
                _
              </span>
              <span
                aria-hidden="true"
                className="w-[18px] h-[18px] bg-[#DFDDD5] text-[#171717] text-[10px] font-bold inline-flex items-center justify-center leading-none"
                style={{
                  boxShadow:
                    "inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #6E6C64",
                }}
              >
                □
              </span>
              <button
                type="button"
                onClick={triggerBlendOut}
                aria-label="Skip intro loader"
                className="w-[18px] h-[18px] bg-[#DFDDD5] text-[#171717] text-[12px] font-bold inline-flex items-center justify-center leading-none cursor-pointer active:translate-y-[0.5px]"
                style={{
                  boxShadow:
                    "inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #6E6C64",
                }}
              >
                ×
              </button>
            </div>
          </div>

          {/* Classic Browser Location Bar */}
          <div className="px-3 py-2 border-b border-[#B9B6AC] flex items-center gap-2 text-[11px] text-[#3A3934]">
            <span className="shrink-0">Location:</span>
            <div
              className="flex-1 bg-[#FFFFFF] px-2 py-0.5 font-mono text-[11px] text-[#171717] truncate"
              style={{
                boxShadow:
                  "inset 1px 1px 0 #7E7B73, inset -1px -1px 0 #FFFFFF",
              }}
            >
              {currentStep.url}
            </div>
          </div>

          {/* Main Retro Loader Content */}
          <div className="p-4 sm:p-5 space-y-4">
            <div className="flex items-start gap-3.5">
              <RetroGlobeIcon spinning={!isBlending && stepIdx < LOADING_STEPS.length - 1} />

              <div className="min-w-0 flex-1 pt-0.5 space-y-1">
                <p className="text-[13px] font-bold text-[#171717] leading-snug">
                  Between humans and technology.
                </p>
                <p className="font-mono text-[11px] sm:text-[12px] text-[#4E4C46] truncate">
                  {currentStep.status}
                </p>
              </div>
            </div>

            {/* Iconic 1999 / Early-2000s Segmented Block Progress Bar */}
            <div className="space-y-1.5">
              <div
                className="h-[24px] w-full bg-[#F1EFE9] p-[3px] grid gap-[3px]"
                style={{
                  gridTemplateColumns: `repeat(${TOTAL_BLOCKS}, minmax(0, 1fr))`,
                  boxShadow:
                    "inset 1px 1px 0 #7E7B73, inset -1px -1px 0 #FFFFFF, inset 2px 2px 0 #B5B2A8",
                }}
                aria-hidden="true"
              >
                {Array.from({ length: TOTAL_BLOCKS }).map((_, idx) => {
                  const filled = idx < currentStep.blocks;
                  return (
                    <span
                      key={idx}
                      className="block h-full transition-opacity duration-75"
                      style={{
                        backgroundColor: filled ? "#244BFF" : "transparent",
                        opacity: filled ? 1 : 0,
                      }}
                    />
                  );
                })}
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono text-[#4E4C46]">
                <span>{currentStep.percent < 100 ? "Transfer: 56.6 KB/s" : "Document: Done"}</span>
                <span>{currentStep.percent}%</span>
              </div>
            </div>

            {/* Bottom Beveled Status & Skip Action Bar */}
            <div className="pt-3 border-t border-[#C4C1B8] flex items-center justify-between gap-3">
              <div
                className="px-2 py-0.5 text-[11px] font-mono text-[#4E4C46]"
                style={{
                  boxShadow:
                    "inset 1px 1px 0 #8E8B82, inset -1px -1px 0 #FFFFFF",
                }}
              >
                Web {currentStep.year}
              </div>

              <button
                type="button"
                onClick={triggerBlendOut}
                className="px-4 py-1 text-[12px] text-[#171717] bg-[#DFDDD5] hover:bg-[#E7E5DE] cursor-pointer active:translate-y-[0.5px] focus-visible:outline-2 focus-visible:outline-[#244BFF]"
                style={{
                  boxShadow:
                    "inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #6E6C64, inset 2px 2px 0 #EFECE5, inset -2px -2px 0 #A5A298",
                }}
              >
                Skip
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
