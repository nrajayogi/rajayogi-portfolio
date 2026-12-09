"use client";

import { useEffect, useRef } from "react";
import { TypographicField, type TypographicFieldHandle } from "./typographic-field";

const WORD_BETWEEN = "Between".split("");
const WORD_HUMANS = "humans".split("");
const WORD_TECHNOLOGY = "technology".split("");

// Art-directed resting variable weights for "humans" so the static composition has calligraphic ink rhythm
const HUMANS_REST_WEIGHTS = [370, 395, 425, 415, 385, 360];

export function HeroTypographic() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const desktopFieldRef = useRef<TypographicFieldHandle | null>(null);
  const mobileFieldRef = useRef<TypographicFieldHandle | null>(null);

  const betweenCharRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const humansCharRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const techCharRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const techPeriodRef = useRef<HTMLSpanElement | null>(null);
  const andWordRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const state = {
      active: false,
      tx: 0.54,
      ty: 0.5,
      cx: 0.54,
      cy: 0.5,
      tEnergy: 0,
      cEnergy: 0,
      phase: 0.42,
      rafId: 0,
      running: false,
    };

    const applyVisuals = () => {
      const { cx, cy, cEnergy, phase } = state;

      // 1. Update integrated computational SVG field (seam glides continuously with pointer x)
      const seam = 0.54 + (cx - 0.54) * 0.56 * cEnergy;
      desktopFieldRef.current?.update(seam, 0.5 + (cy - 0.5) * cEnergy, phase);
      mobileFieldRef.current?.update(seam, 0.5 + (cy - 0.5) * cEnergy, phase);

      // 2. "humans" — continuous organic variable-serif ink modulation (Newsreader wght + opsz + gentle wave)
      //    Strongest when pointer is on the upper/middle zone or left/center human pole
      const humanAffinity = 0.65 + 0.35 * (1 - cx);
      for (let i = 0; i < WORD_HUMANS.length; i++) {
        const el = humansCharRefs.current[i];
        if (!el) continue;

        // Character normalized x across Row 2 right-aligned span (~0.36..0.82)
        const charX = 0.38 + (i / (WORD_HUMANS.length - 1)) * 0.44;
        const dx = cx - charX;
        const dy = (cy - 0.5) * 0.85;
        const proximity = Math.exp(-(dx * dx * 8.5 + dy * dy * 4.5));

        const restW = HUMANS_REST_WEIGHTS[i];
        const targetW = restW + (proximity * 245 * humanAffinity + (1 - cx) * 35) * cEnergy;
        const wght = Math.round(Math.max(300, Math.min(680, targetW)));

        // Optical size shifts inversely with ink weight (72 -> 24) for tactile stroke richness
        const opsz = Math.round(Math.max(22, Math.min(72, 72 - proximity * 46 * cEnergy)));

        // Subtle organic float & expressive italic breath (keeps complete legibility)
        const liftY =
          (Math.sin(phase * 1.4 + i * 0.72) * 2.4 - proximity * 5.2 * (cy - 0.5) * 2) *
          cEnergy;
        const shear = ((cx - 0.5) * -2.2 + Math.sin(phase + i * 0.5) * 0.9) * cEnergy;

        el.style.fontVariationSettings = `"wght" ${wght}, "opsz" ${opsz}`;
        el.style.transform = `translate3d(0, ${liftY.toFixed(2)}px, 0) skewX(${shear.toFixed(2)}deg)`;
      }

      // 3. "and" — quiet hinge smoothly adapting opacity/weight between human and geometric poles
      if (andWordRef.current) {
        const andWght = Math.round(310 + cx * 70 * cEnergy);
        andWordRef.current.style.fontVariationSettings = `"wght" ${andWght}`;
      }

      // 4. "Between" — crisp quantized architectural Geist weight modulation
      for (let i = 0; i < WORD_BETWEEN.length; i++) {
        const el = betweenCharRefs.current[i];
        if (!el) continue;

        const charX = 0.04 + (i / (WORD_BETWEEN.length - 1)) * 0.36;
        const dist = Math.abs(cx - charX);
        const raw = Math.max(0, 1 - dist * 2.8) * cEnergy;
        // Discrete algorithmic quantization (5 precise weight steps) contrasting "humans"
        const quantized = Math.round(raw * 5) / 5;
        const wght = Math.round(470 + quantized * 170);
        el.style.fontVariationSettings = `"wght" ${wght}`;
      }

      // 5. "technology." — precision quantized geometric response along full-width row 3
      const techAffinity = 0.65 + 0.35 * cx;
      for (let i = 0; i < WORD_TECHNOLOGY.length; i++) {
        const el = techCharRefs.current[i];
        if (!el) continue;

        const charX = 0.04 + (i / (WORD_TECHNOLOGY.length - 1)) * 0.76;
        const dist = Math.abs(cx - charX);
        const raw = Math.max(0, 1 - dist * 2.6) * techAffinity * cEnergy;
        const quantized = Math.round(raw * 6) / 6;
        const wght = Math.round(500 + quantized * 190);
        const microShift = ((quantized - 0.3) * 1.4 * (cx > charX ? -1 : 1)) * cEnergy;

        el.style.fontVariationSettings = `"wght" ${wght}`;
        el.style.transform = `translate3d(${microShift.toFixed(2)}px, 0, 0)`;
      }

      if (techPeriodRef.current) {
        const periodScale = 1 + Math.max(0, cx - 0.55) * 0.16 * cEnergy;
        techPeriodRef.current.style.transform = `scale(${periodScale.toFixed(3)})`;
      }
    };

    const tick = () => {
      const ease = 0.085;
      state.cx += (state.tx - state.cx) * ease;
      state.cy += (state.ty - state.cy) * ease;
      state.cEnergy += (state.tEnergy - state.cEnergy) * 0.075;

      // Advance organic phase gently only while actively interacting
      if (state.cEnergy > 0.01) {
        state.phase += 0.016 * state.cEnergy;
      }

      applyVisuals();

      const settled =
        !state.active &&
        Math.abs(state.tx - state.cx) < 0.001 &&
        Math.abs(state.ty - state.cy) < 0.001 &&
        state.cEnergy < 0.002;

      if (settled) {
        state.cx = 0.54;
        state.cy = 0.5;
        state.cEnergy = 0;
        applyVisuals();
        state.running = false;
        return;
      }

      state.rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (state.running) return;
      state.running = true;
      state.rafId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = section.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      state.active = true;
      state.tx = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      state.ty = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
      state.tEnergy = 1;
      startLoop();
    };

    const onPointerLeave = () => {
      state.active = false;
      state.tx = 0.54;
      state.ty = 0.5;
      state.tEnergy = 0;
      startLoop();
    };

    section.addEventListener("pointermove", onPointerMove, { passive: true });
    section.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerleave", onPointerLeave);
      if (state.rafId) window.cancelAnimationFrame(state.rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative min-h-[100svh] flex flex-col justify-between bg-[#F5F4EF] text-[#171717] overflow-x-clip"
    >
      {/* Top spacer matching the fixed integrated navigation bar */}
      <div className="h-[72px] shrink-0" aria-hidden="true" />

      {/* Center stage: Full-width expressive typographic composition */}
      <div className="flex-1 flex flex-col justify-center editorial-container py-6 md:py-8">
        <div className="relative w-full">
          <h1
            id="hero-heading"
            className="hero-display-type w-full font-normal text-[#171717] select-text"
          >
            <span className="sr-only">Between humans and technology.</span>
            {/* Row 1: Flush-left geometric "Between" paired with integrated organic-to-geometric field */}
            <span className="flex items-center justify-between gap-6 lg:gap-10">
              <span
                aria-hidden="true"
                className="inline-flex shrink-0"
                style={{ fontVariationSettings: '"wght" 470' }}
              >
                {WORD_BETWEEN.map((ch, i) => (
                  <span
                    key={`b-${i}`}
                    ref={(el) => {
                      betweenCharRefs.current[i] = el;
                    }}
                    className="inline-block will-change-[font-variation-settings]"
                    style={{ fontVariationSettings: '"wght" 470' }}
                  >
                    {ch}
                  </span>
                ))}
              </span>

              <span
                aria-hidden="true"
                className="hidden md:block flex-1 min-w-[160px] h-[0.62em] translate-y-[0.06em]"
              >
                <TypographicField ref={desktopFieldRef} className="h-full" />
              </span>
            </span>

            {/* Row 2: Asymmetric right-weighted expressive serif "humans" + quiet geometric bridge "and" */}
            <span className="flex items-baseline justify-start pl-[11%] md:pl-0 md:justify-end gap-[0.18em] md:gap-[0.22em] pt-[0.12em] pb-[0.05em] md:pt-[0.09em] md:pb-[0.05em]">
              <span
                aria-hidden="true"
                className="font-expressive-serif italic text-[1.09em] leading-[0.88] tracking-[-0.022em] text-[#171717] inline-flex"
              >
                {WORD_HUMANS.map((ch, i) => (
                  <span
                    key={`h-${i}`}
                    ref={(el) => {
                      humansCharRefs.current[i] = el;
                    }}
                    className="inline-block origin-bottom will-change-transform"
                    style={{
                      fontVariationSettings: `"wght" ${HUMANS_REST_WEIGHTS[i]}, "opsz" 72`,
                    }}
                  >
                    {ch}
                  </span>
                ))}
              </span>

              <span
                ref={andWordRef}
                aria-hidden="true"
                className="text-[0.46em] leading-none tracking-[-0.02em] text-[#4F4F4C] inline-block"
                style={{ fontVariationSettings: '"wght" 320' }}
              >
                and
              </span>
            </span>

            {/* Row 3: Commanding flush-left geometric "technology." spanning nearly full width */}
            <span className="block tracking-[-0.048em]">
              <span aria-hidden="true" className="inline-flex items-baseline">
                {WORD_TECHNOLOGY.map((ch, i) => (
                  <span
                    key={`t-${i}`}
                    ref={(el) => {
                      techCharRefs.current[i] = el;
                    }}
                    className="inline-block will-change-transform"
                    style={{ fontVariationSettings: '"wght" 500' }}
                  >
                    {ch}
                  </span>
                ))}
                <span
                  ref={techPeriodRef}
                  className="inline-block text-[#244BFF] origin-bottom-left will-change-transform"
                  style={{ fontVariationSettings: '"wght" 540' }}
                >
                  .
                </span>
              </span>
            </span>
          </h1>

          {/* Supporting statement: sits naturally after headline on mobile/tablet,
              and inhabits Row 2's open left architectural counterform on desktop (lg+) */}
          <p className="mt-6 md:mt-7 lg:mt-0 lg:absolute lg:left-0 lg:top-1/2 lg:-translate-y-1/2 text-[19px] sm:text-[20px] xl:text-[22px] font-medium leading-[1.32] tracking-[-0.015em] text-[#171717] lg:max-w-[250px]">
            Research-driven.
            <br className="hidden lg:inline" />{" "}
            Interaction-focused.
          </p>

          {/* Compact mobile computational seam woven beneath headline and statement */}
          <div className="md:hidden mt-6 h-[48px] w-full" aria-hidden="true">
            <TypographicField ref={mobileFieldRef} compact className="h-full" />
          </div>
        </div>
      </div>

      {/* Bottom editorial colophon: clear identity and direct actions anchored inside 100svh */}
      <div className="editorial-container pb-7 md:pb-10 shrink-0">
        <div className="pt-5 md:pt-6 border-t border-[#D8D7D1] flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-0.5">
            <p className="text-[17px] font-medium leading-[1.35] tracking-[-0.01em] text-[#171717]">
              Rajayogi Nandina
            </p>
            <p className="text-[16px] leading-[1.45] text-[#555555]">
              Product Designer &amp; Interaction Technologist
            </p>
            <p className="text-[16px] leading-[1.45] text-[#555555]">
              Almere, the Netherlands
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href="#work"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[4px] bg-[#244BFF] hover:bg-[#1A3CD6] text-white text-[16px] font-medium transition-colors duration-150"
            >
              <span>Explore my work</span>
              <span aria-hidden="true" className="text-[15px] leading-none">
                ↓
              </span>
            </a>

            <a
              href="/Rajayogi_Nandina_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              data-track-action="RESUME_VIEW"
              data-track-title="Hero Résumé Link"
              className="inline-flex items-center min-h-[44px] text-[16px] font-medium text-[#171717] editorial-link"
            >
              View résumé
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
