"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";

interface LiveActionLink {
  label: string;
  href: string;
}

interface LiveProjectSlide {
  slug: string;
  name: string;
  liveStatus: string;
  summary: string;
  caseStudyHref: string;
  coverSrc: string;
  coverAlt: string;
  logoSrc: string;
  logoAlt: string;
  tileClassName: string;
  imageClassName: string;
  accentColor: string;
  liveLinks: LiveActionLink[];
}

const SLIDE_DURATION_MS = 6500;

const LIVE_PROJECTS: LiveProjectSlide[] = [
  {
    slug: "homemade",
    name: "Homemade",
    liveStatus: "Live on Apple App Store & Google Play",
    summary:
      "Redesigned consumer mobile marketplace connecting Dutch households with local home chefs, backed by Figma ordering flows, React Native prototyping, and moderated pickup-incentive research.",
    caseStudyHref: "/work/homemade",
    coverSrc: "/images/covers/cover-homemade.webp",
    coverAlt: "Homemade architectural editorial cover with official emblem",
    logoSrc: "/images/homemade/homemade-mark.png",
    logoAlt: "Homemade official logo",
    tileClassName: "bg-[#F26E38]",
    imageClassName: "w-full h-full object-cover",
    accentColor: "#F26E38",
    liveLinks: [
      {
        label: "App Store",
        href: "https://apps.apple.com/nl/app/homemade-b-v/id6547853214",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.customer.homemademeals",
      },
    ],
  },
  {
    slug: "axal-power",
    name: "AXAL Power",
    liveStatus: "Live public website at axalpower.com",
    summary:
      "Public website structure, responsive navigation, and technical visual hierarchy designed for AXAL Power B.V. so prospective customers can evaluate EV charging technology with clarity.",
    caseStudyHref: "/work/axal-power",
    coverSrc: "/images/covers/cover-axal-power.webp",
    coverAlt: "AXAL Power architectural editorial cover with official AP emblem",
    logoSrc: "/images/axal/axal-power-logo.png",
    logoAlt: "AXAL Power official emblem",
    tileClassName: "bg-[#FFFFFF] p-2",
    imageClassName: "w-full h-full object-contain",
    accentColor: "#7596FF",
    liveLinks: [
      {
        label: "Visit axalpower.com",
        href: "https://axalpower.com/",
      },
    ],
  },
  {
    slug: "nadi-pulse",
    name: "Nadi Pulse",
    liveStatus: "Connected Ayurvedic healthcare ecosystem",
    summary:
      "Dual-role mobile architecture spanning 60+ Figma screens, FigJam ecosystem mapping, and optional Bluetooth wristband onboarding uniting patient Dosha diagnostics with doctor workflows.",
    caseStudyHref: "/work/nadi-pulse",
    coverSrc: "/images/covers/cover-nadi-pulse.webp",
    coverAlt: "Nadi Pulse architectural editorial cover with official lotus emblem",
    logoSrc: "/images/nadi-pulse/nadi-pulse-logo.png",
    logoAlt: "Nadi Pulse official emblem",
    tileClassName: "bg-[#FFFFFF] p-1.5",
    imageClassName: "w-full h-full object-contain",
    accentColor: "#26B5A5",
    liveLinks: [],
  },
];

export function LiveProjectsStrip() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isPausedByInteraction, setIsPausedByInteraction] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const touchStartX = useRef<number | null>(null);

  const activeProject = LIVE_PROJECTS[activeIndex];
  const isAnimatingTimer = isAutoPlaying && !isPausedByInteraction;

  const goTo = useCallback((index: number) => {
    setActiveIndex((index + LIVE_PROJECTS.length) % LIVE_PROJECTS.length);
  }, []);

  // Gentle auto-advance across live projects (respects reduced motion, hover, focus, and pause)
  useEffect(() => {
    if (!isAnimatingTimer) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % LIVE_PROJECTS.length);
    }, SLIDE_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex, isAnimatingTimer]);

  const handleDeckPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 4.5).toFixed(2)),
      ry: Number((nx * 5.5).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 44) {
      goTo(delta < 0 ? activeIndex + 1 : activeIndex - 1);
    }
  };

  return (
    <section
      aria-labelledby="live-projects-heading"
      aria-roledescription="carousel"
      className="bg-[#141518] text-[#F5F4EF] border-t border-[#26282E] overflow-x-clip"
      onMouseEnter={() => setIsPausedByInteraction(true)}
      onMouseLeave={() => {
        setIsPausedByInteraction(false);
        resetTilt();
      }}
      onFocusCapture={() => setIsPausedByInteraction(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsPausedByInteraction(false);
        }
      }}
    >
      <div className="editorial-container py-16 sm:py-20 md:py-24">
        {/* Top stage bar: title left, tactile deck controls right */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 md:pb-12 border-b border-[#2A2C33]">
          <div className="flex items-center gap-3">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0 transition-colors duration-300"
              style={{ backgroundColor: activeProject.accentColor }}
              aria-hidden="true"
            />
            <h2
              id="live-projects-heading"
              className="text-[20px] sm:text-[22px] font-medium tracking-[-0.015em] text-[#F5F4EF]"
            >
              Live projects
            </h2>
            <span className="hidden sm:inline text-[16px] text-[#8E9099]">
              Shipped across web, iOS, and Android
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Previous live project"
              className="w-11 h-11 rounded-[4px] border border-[#2E3038] bg-[#1C1E23] text-[#F5F4EF] inline-flex items-center justify-center hover:border-[#F5F4EF]/60 hover:bg-[#24272E] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D73FF]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              aria-label="Next live project"
              className="w-11 h-11 rounded-[4px] border border-[#2E3038] bg-[#1C1E23] text-[#F5F4EF] inline-flex items-center justify-center hover:border-[#F5F4EF]/60 hover:bg-[#24272E] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D73FF]"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              aria-label={isAutoPlaying ? "Pause showcase" : "Play showcase"}
              aria-pressed={!isAutoPlaying}
              className="w-11 h-11 rounded-[4px] border border-[#2E3038] bg-[#1C1E23] text-[#A9ABB4] inline-flex items-center justify-center hover:border-[#F5F4EF]/60 hover:text-[#F5F4EF] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D73FF]"
            >
              {isAutoPlaying ? (
                <Pause className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Play className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Main Asymmetric Kinetic Folio Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 md:pt-14 items-start">
          {/* LEFT (5 cols): Expressive interactive brand chapter rail */}
          <div
            role="tablist"
            aria-label="Live projects selector"
            className="lg:col-span-5 flex flex-col divide-y divide-[#2A2C33] border-b border-[#2A2C33]"
          >
            {LIVE_PROJECTS.map((project, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={project.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => goTo(idx)}
                  className="group relative w-full text-left py-6 sm:py-7 flex items-center gap-5 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#4D73FF]"
                >
                  {/* Official brand emblem scaling smoothly on activation */}
                  <span
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-[4px] border overflow-hidden flex items-center justify-center shrink-0 transition-all duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
                      project.tileClassName
                    } ${
                      isActive
                        ? "border-[#F5F4EF]/35 scale-100 opacity-100"
                        : "border-[#2E3038] scale-[0.92] opacity-55 group-hover:opacity-90 group-hover:scale-100"
                    }`}
                  >
                    <Image
                      src={project.logoSrc}
                      alt={project.logoAlt}
                      width={56}
                      height={56}
                      className={project.imageClassName}
                    />
                  </span>

                  {/* Expressive variable typography shifting from Geist to italic Newsreader when active */}
                  <span className="min-w-0 flex-1">
                    <span
                      className={`block leading-[1.06] tracking-[-0.025em] transition-all duration-300 ${
                        isActive
                          ? "font-expressive-serif italic text-[34px] sm:text-[42px] md:text-[46px] text-[#F5F4EF]"
                          : "font-normal text-[28px] sm:text-[34px] md:text-[36px] text-[#7D808A] group-hover:text-[#D7D7D2]"
                      }`}
                    >
                      {project.name}
                    </span>
                    <span
                      className={`block text-[15px] mt-1.5 transition-colors duration-200 ${
                        isActive ? "text-[#C5C7CE]" : "text-[#6B6E77] group-hover:text-[#9FA2AC]"
                      }`}
                    >
                      {project.liveStatus}
                    </span>
                  </span>

                  {/* Active indicator arrow */}
                  <ArrowRight
                    className={`w-5 h-5 shrink-0 transition-all duration-300 ${
                      isActive
                        ? "opacity-100 translate-x-0 text-[#F5F4EF]"
                        : "opacity-0 -translate-x-2 text-[#7D808A] group-hover:opacity-60 group-hover:translate-x-0"
                    }`}
                    aria-hidden="true"
                  />

                  {/* Animated progress hairline along bottom edge of active brand row */}
                  {isActive && (
                    <span
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#2A2C33] overflow-hidden"
                      aria-hidden="true"
                    >
                      <span
                        key={`${project.slug}-${activeIndex}-${isAnimatingTimer ? "run" : "hold"}`}
                        className={`block h-full origin-left ${
                          isAnimatingTimer ? "live-progress-bar" : "w-full"
                        }`}
                        style={{
                          backgroundColor: project.accentColor,
                          animationDuration: `${SLIDE_DURATION_MS}ms`,
                        }}
                      />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* RIGHT (7 cols): Depth-stacked interactive 3D-tilting editorial folio deck */}
          <div className="lg:col-span-7 space-y-7">
            <div className="pr-8 sm:pr-12 pb-6 sm:pb-8">
              <div
                className="relative w-full aspect-[16/9] select-none [perspective:1200px]"
                onPointerMove={handleDeckPointerMove}
                onPointerLeave={resetTilt}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                {LIVE_PROJECTS.map((project, idx) => {
                  // Relative deck position: 0 = front active, 1 = peeking behind right, 2 = deep behind
                  const rel = (idx - activeIndex + LIVE_PROJECTS.length) % LIVE_PROJECTS.length;
                  const isFront = rel === 0;
                  const isSecond = rel === 1;

                  const transformStyle = isFront
                    ? `translate3d(0px, 0px, 0px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(1)`
                    : isSecond
                    ? "translate3d(26px, 16px, -40px) scale(0.975)"
                    : "translate3d(48px, 30px, -80px) scale(0.95)";

                  return (
                    <div
                      key={project.slug}
                      role={isFront ? "tabpanel" : undefined}
                      aria-hidden={!isFront}
                      onClick={() => {
                        if (!isFront) goTo(idx);
                      }}
                      style={{
                        transform: transformStyle,
                        zIndex: isFront ? 30 : isSecond ? 20 : 10,
                        opacity: isFront ? 1 : isSecond ? 0.58 : 0.28,
                      }}
                      className={`absolute inset-0 rounded-[4px] overflow-hidden border transition-[transform,opacity,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                        isFront
                          ? "border-[#F5F4EF]/25 shadow-[0_24px_60px_rgba(0,0,0,0.48)]"
                          : "border-[#F5F4EF]/15 cursor-pointer"
                      }`}
                    >
                      <Image
                        src={project.coverSrc}
                        alt={project.coverAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 56vw"
                        className="object-cover"
                        priority={idx === 0}
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Active project narrative + direct live links cleanly beneath the deck */}
            <div className="pt-4 sm:pt-5 space-y-5">
              <p className="text-[17px] sm:text-[18px] text-[#C8CAD0] leading-[1.6] max-w-[640px]">
                {activeProject.summary}
              </p>

              <div className="flex flex-wrap items-center gap-x-7 gap-y-2 pt-1">
                <Link
                  href={activeProject.caseStudyHref}
                  className="inline-flex items-center gap-2 min-h-[44px] text-[16px] font-medium text-[#F5F4EF] underline decoration-[#F5F4EF]/40 underline-offset-[6px] hover:decoration-[#F5F4EF] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D73FF] rounded-[2px]"
                >
                  Explore {activeProject.name} case study
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                {activeProject.liveLinks.map((live) => (
                  <a
                    key={live.href}
                    href={live.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track-action="EXTERNAL_LINK"
                    data-track-title={`Live Stage: ${activeProject.name} (${live.label})`}
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-[16px] font-medium underline underline-offset-[6px] transition-opacity duration-150 hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D73FF] rounded-[2px]"
                    style={{
                      color: activeProject.accentColor,
                      textDecorationColor: `${activeProject.accentColor}80`,
                    }}
                  >
                    {live.label}
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
