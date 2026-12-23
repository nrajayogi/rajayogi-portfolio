"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";

type VisualSlot = "cover" | "primary" | "secondary";

interface ToolRole {
  name: string;
  emphasis?: boolean;
  description: string;
}

interface AntigravityStage {
  id: string;
  label: string;
  heading: string;
  summary: string;
  contextIn: string;
  execution: string;
  designGate: string;
  outcome: string;
}

interface FormulaPart {
  id: string;
  term: string;
  roleSummary: string;
  whyItMatters: string;
  vagueExample: string;
  structuredExample: string;
  toolOwner: string;
}

interface SampleBuild {
  id: "manduwa" | "jemara";
  name: string;
  tagline: string;
  contextLine: string;
  domainLabel: string;
  liveUrl: string;
  narrative: string;
  accentHex: string;
  visuals: {
    key: VisualSlot;
    label: string;
    src: string;
    alt: string;
  }[];
  specs: {
    label: string;
    value: string;
  }[];
  palette: string[];
  typePairing: string;
}

const TOOL_ROLES: ToolRole[] = [
  {
    name: "ChatGPT",
    description:
      "I use ChatGPT for research notes, wording checks, and reviewing early ideas before I start designing layouts.",
  },
  {
    name: "Claude",
    description:
      "I use Claude when a project has complicated requirements, multiple user roles, or edge cases that need to be mapped out clearly.",
  },
  {
    name: "Google Antigravity",
    emphasis: true,
    description:
      "This is where I build and test working prototypes. It reads my actual repository and Figma files, writes Next.js and React code, checks desktop and mobile screens in the browser, and helps verify clean builds.",
  },
];

const ANTIGRAVITY_STAGES: AntigravityStage[] = [
  {
    id: "context",
    label: "Start from real files",
    heading: "Point Antigravity to the actual project instead of pasting snippets",
    summary:
      "Before generating any UI, I give Google Antigravity access to the real codebase, styles, assets, and written brief so it works inside the actual design system.",
    contextIn:
      "Repository files, existing CSS tokens, font setup, real project images, and clear rules on what to avoid.",
    execution:
      "Reads existing components, layout structure, and styling rules before making any changes.",
    designGate:
      "I check the structure, factual accuracy, and visual direction before building.",
    outcome:
      "New pages match the existing typography, colours, and spacing right away.",
  },
  {
    id: "build",
    label: "Build working pages",
    heading: "Turn structured prompts into interactive prototypes",
    summary:
      "Using my prompt structure, I use Antigravity to write working TypeScript, React, Tailwind, and Framer Motion components that people can actually click through.",
    contextIn:
      "A clear five-part prompt covering users, page order, factual limits, visual tokens, and interaction states.",
    execution:
      "Writes responsive layouts, keyboard-accessible controls, and smooth state transitions directly in the repo.",
    designGate:
      "I review technical feasibility, copy clarity, and interaction pacing using both my computer science and UX background.",
    outcome:
      "Real working prototypes ready for review instead of static screens that hide edge cases.",
  },
  {
    id: "qa",
    label: "Check in the browser",
    heading: "Review live desktop and mobile views on localhost",
    summary:
      "Code compiling without errors does not mean the design is right. I inspect desktop (1440px) and mobile (390px) views on localhost, test interactive tabs, and check for layout or wrapping issues.",
    contextIn:
      "Live localhost preview, interactive checks, and desktop (1440px) and mobile (390px) screenshots.",
    execution:
      "Clicks through interactive controls, checks console and network status, tests horizontal overflow, and captures screenshots.",
    designGate:
      "I review every screenshot myself and fix spacing, contrast, copy, or structure problems before moving on.",
    outcome:
      "Layout, responsiveness, and interaction quality verified in a real browser before merging.",
  },
  {
    id: "ship",
    label: "Build and deploy",
    heading: "Run clean production builds and check the live deployment",
    summary:
      "Once the browser review passes, Antigravity runs clean TypeScript and Next.js builds, commits only the intended files, and confirms the live Vercel deployment is ready.",
    contextIn:
      "Clean git branch, TypeScript check, Next.js production build, and live deployment status.",
    execution:
      "Compiles production pages, keeps temporary files out of git, pushes updates, and confirms deployment health.",
    designGate:
      "I stay responsible for privacy boundaries, factual claims, accessibility, and the final experience.",
    outcome:
      "Reliable, fast web builds shipped cleanly across Manduwa, Jemara, and this portfolio.",
  },
];

const FORMULA_PARTS: FormulaPart[] = [
  {
    id: "context",
    term: "Context",
    roleSummary: "Start with who the users are and what the real-world setup looks like.",
    whyItMatters:
      "If you do not explain the real domain and users, AI tools fall back to generic copy and stock layouts. Giving clear background up front keeps the output relevant to the actual product.",
    vagueExample:
      "Build a modern website for Manduwa, a new Indian restaurant in Amsterdam.",
    structuredExample:
      "Audience: Amsterdam-region diners and hospitality partners. Base the story on East Godavari courtyard homes: a 200 m² limestone courtyard, a central glass tandoor kitchen, and a barefoot arrival area.",
    toolOwner: "Worked out in ChatGPT first",
  },
  {
    id: "structure",
    term: "Structure",
    roleSummary: "Set the page order, hierarchy, and sections before generating UI.",
    whyItMatters:
      "Asking a tool to design a full page without a structure usually produces repetitive card grids. Writing down the exact sequence of sections keeps the layout clear and easy to follow.",
    vagueExample:
      "Add a hero section, features grid, about section, and contact form.",
    structuredExample:
      "Page order: full-bleed pavilion hero -> four-step build story -> Familiar and Godavari menus -> interactive 200 m² seven-zone floorplan -> material gallery -> waitlist signup API.",
    toolOwner: "Mapped out in Claude",
  },
  {
    id: "constraints",
    term: "Constraints",
    roleSummary: "State factual limits, what to leave out, and accessibility rules clearly.",
    whyItMatters:
      "AI tools easily invent partner logos, metrics, or extra UI decorations if you do not set hard limits. Writing down what must be excluded keeps early projects honest and the interface clean.",
    vagueExample:
      "Make it look trustworthy with partner logos, impact metrics, and highlights.",
    structuredExample:
      "Follow CONTENT_NEEDED.md strictly: hide unconfirmed KVK and VAT numbers, show no placeholder partner logos, do not invent pilot metrics, do not claim drone manufacturing, and meet WCAG 2.2 AA contrast.",
    toolOwner: "Checked in Claude against source documents",
  },
  {
    id: "design-rules",
    term: "Design rules",
    roleSummary: "Provide exact colours, fonts, spacing rules, and motion limits.",
    whyItMatters:
      "Visual consistency breaks quickly when a tool guesses styling on its own. Naming the exact surface colours, font pairing, border rules, and reduced-motion behaviour keeps new work aligned with the rest of the product.",
    vagueExample:
      "Use nice colours, clean fonts, and smooth animations.",
    structuredExample:
      "Colours: #FCF7F2 warm plaster, #512607 Godavari brown, #C86F3D terracotta, #66723D olive. Fonts: Newsreader and Plus Jakarta Sans. Keep transitions light and respect prefers-reduced-motion.",
    toolOwner: "Built in Google Antigravity",
  },
  {
    id: "checks",
    term: "Checks",
    roleSummary: "Verify real desktop views, mobile layouts, and clean builds before finishing.",
    whyItMatters:
      "A clean build log does not catch visual mistakes. Checking real browser renders at desktop and mobile sizes exposes text overlaps, broken assets, or awkward spacing right away.",
    vagueExample:
      "Make sure it works and looks responsive.",
    structuredExample:
      "Check 0 console errors, 0 failed images, 0 horizontal overflow at 1440px and 390px, working keyboard focus, clean TypeScript and Next.js build, and live Vercel deployment.",
    toolOwner: "Verified in Google Antigravity browser and build tools",
  },
];

const SAMPLE_BUILDS: SampleBuild[] = [
  {
    id: "manduwa",
    name: "Manduwa",
    tagline: "At home by the Godavari",
    contextLine: "Coming-soon culinary and architectural concept, Amsterdam region",
    domainLabel: "manduwa.com",
    liveUrl: "https://manduwa.com",
    narrative:
      "Manduwa is a coming-soon dining concept in the Amsterdam region inspired by East Godavari courtyard homes. Instead of letting an AI tool generate a standard restaurant site, I started from the real spatial brief: a 200 m² limestone courtyard, a central glass tandoor kitchen, seven functional zones, and a barefoot arrival flow that always includes indoor footwear options. That context shaped the layout, the interactive floorplan, both menus, and the waitlist signup flow.",
    accentHex: "#C86F3D",
    visuals: [
      {
        key: "cover",
        label: "Illustration",
        src: "/images/ai-workflow/ai-cover-manduwa.webp",
        alt: "Manduwa architectural cutaway illustration of an East Godavari courtyard pavilion with its double-arch mark",
      },
      {
        key: "primary",
        label: "Glass pavilion",
        src: "/images/ai-workflow/manduwa-pavilion.webp",
        alt: "Manduwa central terracotta glass tandoor pavilion surrounded by warm limestone dining and indoor greenery",
      },
      {
        key: "secondary",
        label: "200 m² floorplan",
        src: "/images/ai-workflow/manduwa-floorplan.webp",
        alt: "Manduwa 200 square meter architectural courtyard floorplan showing dining booths, central glass kitchen, and arrival area",
      },
    ],
    specs: [
      {
        label: "Spatial layout",
        value:
          "72 m² dining and Arugu booths, 24 m² central glass show kitchen, 16 m² barefoot arrival area, and separated rear prep.",
      },
      {
        label: "Scope & accessibility",
        value:
          "Clearly framed as a coming-soon concept in development, pairing barefoot hospitality with clear hygiene rules and indoor footwear options.",
      },
      {
        label: "Build",
        value:
          "Next.js 16, Newsreader and Plus Jakarta Sans, interactive floorplan directory, and working /api/join waitlist form at manduwa.com.",
      },
    ],
    palette: ["#FCF7F2", "#512607", "#C86F3D", "#66723D"],
    typePairing: "Newsreader + Plus Jakarta Sans",
  },
  {
    id: "jemara",
    name: "Jemara",
    tagline: "Practical partnerships for ideas that need to work on the ground",
    contextLine: "Early-stage international partnership studio, Netherlands / Tanzania / India / Mexico",
    domainLabel: "jemara.nl",
    liveUrl: "https://jemara.nl",
    narrative:
      "Jemara is an early-stage partnership studio working across the Netherlands, Tanzania, India, and Mexico. Because the venture is still early, the main risk with AI tools was overstating scope by adding fake client logos or unverified numbers. I kept a written verification file (CONTENT_NEEDED.md) as a fixed constraint in every prompt so unconfirmed legal details stayed hidden, no placeholder logos appeared, and the website matched what Jemara actually offers.",
    accentHex: "#1B5E42",
    visuals: [
      {
        key: "cover",
        label: "Illustration",
        src: "/images/ai-workflow/ai-cover-jemara.webp",
        alt: "Jemara architectural illustration connecting terrain contours across four nodes to a Dutch greenhouse truss",
      },
      {
        key: "primary",
        label: "Field corridor",
        src: "/images/ai-workflow/jemara-valley.webp",
        alt: "Tanzania valley landscape at twilight representing Jemara field-based international partnerships",
      },
      {
        key: "secondary",
        label: "Agrifood pilots",
        src: "/images/ai-workflow/jemara-greenhouse.webp",
        alt: "Hands tending young seedlings representing practical Dutch agrifood collaboration",
      },
    ],
    specs: [
      {
        label: "Regions covered",
        value:
          "Pages connecting Dutch startups and SMEs with practical pilots across Tanzania, India, and Mexico.",
      },
      {
        label: "Factual constraints",
        value:
          "No placeholder partner logos, unconfirmed KVK/VAT numbers withheld, and clear separation between scoped sensor R&D and drone manufacturing.",
      },
      {
        label: "Build",
        value:
          "Next.js 16, Instrument Serif and Plus Jakarta Sans, Framer Motion transitions, skip-link, and consent controls live at jemara.nl.",
      },
    ],
    palette: ["#0B0D0C", "#1B382B", "#FBF9F5", "#1B5E42"],
    typePairing: "Instrument Serif + Plus Jakarta Sans",
  },
];

function ManduwaArchMark() {
  return (
    <svg
      viewBox="0 0 64 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-7 h-4 shrink-0"
      aria-hidden="true"
    >
      <path
        d="M4 36V17C4 9.26801 10.268 3 18 3C25.732 3 32 9.26801 32 17V36"
        stroke="#512607"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <path
        d="M32 36V17C32 9.26801 38.268 3 46 3C53.732 3 60 9.26801 60 17V36"
        stroke="#512607"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SampleBuildFeature({
  build,
  isLast,
}: {
  build: SampleBuild;
  isLast: boolean;
}) {
  const [slot, setSlot] = useState<VisualSlot>("cover");
  const activeVisual =
    build.visuals.find((v) => v.key === slot) ?? build.visuals[0];

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
      className={isLast ? "pt-14 md:pt-20" : "pb-14 md:pb-20 border-b border-[#D8D7D1]"}
    >
      {/* Full-width 16:9 visual stage (uncropped so top-left logo tile breathes cleanly) */}
      <div className="relative w-full aspect-[16/9] rounded-[4px] border border-[#D8D7D1] bg-[#ECEBE4] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeVisual.src}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.2, 0.8, 0.2, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={activeVisual.src}
              alt={activeVisual.alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 92vw, 1152px"
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Hairline-ruled view switcher cleanly beneath the visual */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 pb-8 border-b border-[#D8D7D1]">
        <div
          role="tablist"
          aria-label={`${build.name} visual views`}
          className="flex flex-wrap items-center gap-6"
        >
          {build.visuals.map((v) => {
            const active = v.key === slot;
            return (
              <button
                key={v.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSlot(v.key)}
                className={`relative pb-1.5 text-[15px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] rounded-[2px] ${
                  active
                    ? "font-medium text-[#171717]"
                    : "text-[#555555] hover:text-[#171717]"
                }`}
              >
                {v.label}
                {active && (
                  <motion.span
                    layoutId={`visual-tab-${build.id}`}
                    className="absolute bottom-0 left-0 right-0 h-[2px]"
                    style={{ backgroundColor: build.accentHex }}
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        <a
          href={build.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-track-action="EXTERNAL_LINK"
          data-track-title={`AI Workspace Sample: ${build.name}`}
          className="inline-flex items-center gap-1.5 min-h-[44px] text-[16px] font-medium text-[#171717] editorial-link"
        >
          Visit {build.domainLabel}
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>

      {/* Asymmetric 12-column breakdown matching Selected Work */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-8 md:pt-10 items-start">
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center gap-3">
            {build.id === "manduwa" ? (
              <ManduwaArchMark />
            ) : (
              <Image
                src="/images/ai-workflow/jemara-mark-forest.png"
                alt=""
                width={24}
                height={24}
                className="w-6 h-6 object-contain shrink-0"
              />
            )}
            <h3 className="type-project-title text-[#171717]">{build.name}</h3>
          </div>
          <p className="font-expressive-serif italic text-[22px] sm:text-[24px] leading-[1.25] text-[#171717]">
            {build.tagline}
          </p>
          <p className="type-meta text-[#555555] pt-1">{build.contextLine}</p>

          <div className="pt-4 flex flex-wrap items-center gap-3 text-[14px] text-[#555555]">
            <span className="inline-flex items-center gap-1.5">
              {build.palette.map((hex) => (
                <span
                  key={hex}
                  title={hex}
                  className="w-3.5 h-3.5 rounded-[2px] border border-[#171717]/20"
                  style={{ backgroundColor: hex }}
                  aria-hidden="true"
                />
              ))}
            </span>
            <span>{build.typePairing}</span>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <p className="type-body-secondary">{build.narrative}</p>

          <dl className="divide-y divide-[#D8D7D1] border-t border-b border-[#D8D7D1]">
            {build.specs.map((spec) => (
              <div
                key={spec.label}
                className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
              >
                <dt className="sm:col-span-4 text-[16px] font-medium text-[#171717]">
                  {spec.label}
                </dt>
                <dd className="sm:col-span-8 text-[16px] text-[#555555] leading-[1.55]">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </motion.article>
  );
}

export function AiWorkflowStudio() {
  const [activeAgIndex, setActiveAgIndex] = useState<number>(0);
  const [agAutoPlay, setAgAutoPlay] = useState<boolean>(true);
  const [agPaused, setAgPaused] = useState<boolean>(false);

  const [activeFormulaIndex, setActiveFormulaIndex] = useState<number>(0);
  const [formulaAutoPlay, setFormulaAutoPlay] = useState<boolean>(true);
  const [formulaPaused, setFormulaPaused] = useState<boolean>(false);

  const activeAg = ANTIGRAVITY_STAGES[activeAgIndex];
  const activePart = FORMULA_PARTS[activeFormulaIndex];

  useEffect(() => {
    if (!agAutoPlay || agPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setTimeout(() => {
      setActiveAgIndex((prev) => (prev + 1) % ANTIGRAVITY_STAGES.length);
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [activeAgIndex, agAutoPlay, agPaused]);

  useEffect(() => {
    if (!formulaAutoPlay || formulaPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setTimeout(() => {
      setActiveFormulaIndex((prev) => (prev + 1) % FORMULA_PARTS.length);
    }, 5200);
    return () => window.clearTimeout(timer);
  }, [activeFormulaIndex, formulaAutoPlay, formulaPaused]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-[#F5F4EF] text-[#171717]">
        {/* CHAPTER 1: OPENING HEADER AND ILLUSTRATION */}
        <section className="editorial-container pt-12 md:pt-16 pb-14 md:pb-20">
          <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 pb-10 md:pb-12 border-b border-[#D8D7D1] items-end">
            <div className="lg:col-span-6">
              <h1 className="type-page-title text-[#171717]">
                My AI Workspace
              </h1>
            </div>
            <div className="lg:col-span-6">
              <p className="type-body-secondary">
                I use different AI tools depending on the problem. ChatGPT supports my research, wording, and review; Claude helps me work through complex requirements and edge cases; and Google Antigravity is where I build, test, and refine working prototypes.
              </p>
            </div>
          </header>

          <motion.figure
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
            className="mt-8 md:mt-10 space-y-3"
          >
            <div className="relative w-full aspect-[16/9] rounded-[4px] border border-[#D8D7D1] bg-[#ECEBE4] overflow-hidden">
              <Image
                src="/images/ai-workflow/ai-workspace-hero.webp"
                alt="Architectural drawing showing user context passing through three AI stages along a blue line into interface layouts"
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 92vw, 1152px"
                className="object-cover object-center"
              />
            </div>
            <figcaption className="type-caption">
              From project context and structure through ChatGPT, Claude, and Google Antigravity into tested interfaces.
            </figcaption>
          </motion.figure>
        </section>

        {/* CHAPTER 2: HOW I USE EACH TOOL AND GOOGLE ANTIGRAVITY */}
        <section
          aria-labelledby="tools-heading"
          className="bg-[#ECEBE4] border-t border-b border-[#D8D7D1]"
          onMouseEnter={() => setAgPaused(true)}
          onMouseLeave={() => setAgPaused(false)}
          onFocusCapture={() => setAgPaused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setAgPaused(false);
            }
          }}
        >
          <div className="editorial-container py-16 md:py-24 space-y-14 md:space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 pb-8 border-b border-[#D8D7D1] items-end">
              <div className="lg:col-span-5">
                <h2 id="tools-heading" className="type-section-heading text-[#171717]">
                  How I divide the work across tools
                </h2>
              </div>
              <div className="lg:col-span-7">
                <p className="type-body-secondary max-w-[650px]">
                  I do not rely on a single prompt or one tool for everything. ChatGPT and Claude help clarify the problem and requirements first, and Google Antigravity handles the code, live browser testing, and build checks.
                </p>
              </div>
            </div>

            {/* Open 3-Column Tool Breakdown with subtle animated Cobalt line */}
            <div className="space-y-6">
              <div
                className="relative h-[2px] w-full bg-[#D8D7D1] overflow-hidden"
                aria-hidden="true"
              >
                <motion.div
                  className="h-full w-48"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, #244BFF, transparent)",
                  }}
                  animate={{ x: ["-12rem", "76rem"] }}
                  transition={{
                    duration: 3.6,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
                {TOOL_ROLES.map((tool) => (
                  <div key={tool.name} className="space-y-3">
                    <h3
                      className={
                        tool.emphasis
                          ? "font-expressive-serif italic text-[30px] sm:text-[32px] leading-[1.1] text-[#244BFF]"
                          : "text-[24px] font-medium tracking-[-0.015em] text-[#171717]"
                      }
                    >
                      {tool.name}
                    </h3>
                    <p className="text-[16px] text-[#555555] leading-[1.6]">
                      {tool.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Working inside Google Antigravity */}
            <div className="pt-10 border-t border-[#D8D7D1] space-y-8">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h3 className="text-[24px] sm:text-[28px] font-medium tracking-[-0.018em] text-[#171717]">
                  Working inside{" "}
                  <span className="font-expressive-serif italic font-normal text-[#244BFF]">
                    Google Antigravity
                  </span>
                </h3>

                <button
                  type="button"
                  onClick={() => setAgAutoPlay((prev) => !prev)}
                  aria-label={agAutoPlay ? "Pause Antigravity steps" : "Play Antigravity steps"}
                  aria-pressed={!agAutoPlay}
                  className="inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-[4px] border border-[#C9C8C0] bg-[#F5F4EF] text-[15px] font-medium text-[#171717] hover:border-[#171717] transition-colors cursor-pointer"
                >
                  {agAutoPlay ? (
                    <>
                      <Pause className="w-4 h-4" aria-hidden="true" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" aria-hidden="true" />
                      Play
                    </>
                  )}
                </button>
              </div>

              <div
                role="tablist"
                aria-label="Google Antigravity workflow steps"
                className="grid grid-cols-2 lg:grid-cols-4 border-t border-b border-[#D8D7D1]"
              >
                {ANTIGRAVITY_STAGES.map((stage, idx) => {
                  const active = idx === activeAgIndex;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveAgIndex(idx)}
                      className={`relative text-left py-5 px-2 sm:px-4 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#244BFF] ${
                        idx === 0 ? "pl-0" : ""
                      }`}
                    >
                      <span
                        className={`block text-[17px] sm:text-[19px] leading-[1.25] transition-colors ${
                          active
                            ? "font-expressive-serif italic text-[21px] sm:text-[23px] text-[#171717]"
                            : "font-normal text-[#555555] hover:text-[#171717]"
                        }`}
                      >
                        {stage.label}
                      </span>
                      {active && (
                        <motion.span
                          layoutId="antigravity-rail-underline"
                          className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#244BFF]"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeAg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-2"
                >
                  <div className="lg:col-span-5 space-y-4">
                    <h4 className="type-project-title text-[#171717]">
                      {activeAg.heading}
                    </h4>
                    <p className="type-body-secondary">{activeAg.summary}</p>
                  </div>

                  <dl className="lg:col-span-7 divide-y divide-[#D8D7D1] border-t border-b border-[#D8D7D1]">
                    <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline">
                      <dt className="sm:col-span-4 text-[16px] font-medium text-[#171717]">
                        What I provide
                      </dt>
                      <dd className="sm:col-span-8 text-[16px] text-[#555555] leading-[1.55]">
                        {activeAg.contextIn}
                      </dd>
                    </div>
                    <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline">
                      <dt className="sm:col-span-4 text-[16px] font-medium text-[#171717]">
                        What Antigravity does
                      </dt>
                      <dd className="sm:col-span-8 text-[16px] text-[#555555] leading-[1.55]">
                        {activeAg.execution}
                      </dd>
                    </div>
                    <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline">
                      <dt className="sm:col-span-4 text-[16px] font-medium text-[#171717]">
                        What I review
                      </dt>
                      <dd className="sm:col-span-8 text-[16px] text-[#555555] leading-[1.55]">
                        {activeAg.designGate}
                      </dd>
                    </div>
                    <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline">
                      <dt className="sm:col-span-4 text-[16px] font-medium text-[#244BFF]">
                        Result
                      </dt>
                      <dd className="sm:col-span-8 text-[16px] font-medium text-[#171717] leading-[1.55]">
                        {activeAg.outcome}
                      </dd>
                    </div>
                  </dl>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* CHAPTER 3: HOW I STRUCTURE A PROMPT */}
        <section
          id="prompt-formula"
          aria-labelledby="prompt-formula-heading"
          className="scroll-mt-[84px] bg-[#F5F4EF] border-b border-[#D8D7D1]"
          onMouseEnter={() => setFormulaPaused(true)}
          onMouseLeave={() => setFormulaPaused(false)}
          onFocusCapture={() => setFormulaPaused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setFormulaPaused(false);
            }
          }}
        >
          <div className="editorial-container py-16 md:py-24 space-y-10 md:space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 pb-8 border-b border-[#D8D7D1] items-end">
              <div className="lg:col-span-6">
                <h2
                  id="prompt-formula-heading"
                  className="type-section-heading text-[#171717]"
                >
                  How I structure a prompt
                </h2>
              </div>
              <div className="lg:col-span-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <p className="type-body-secondary max-w-[460px]">
                  Select any step below to see the difference between a short vague prompt and the context I actually give the tools.
                </p>
                <button
                  type="button"
                  onClick={() => setFormulaAutoPlay((prev) => !prev)}
                  aria-label={formulaAutoPlay ? "Pause prompt steps" : "Play prompt steps"}
                  aria-pressed={!formulaAutoPlay}
                  className="inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-[4px] border border-[#D8D7D1] bg-[#FFFFFF] text-[15px] font-medium text-[#171717] hover:border-[#171717] transition-colors cursor-pointer shrink-0 self-start sm:self-end"
                >
                  {formulaAutoPlay ? (
                    <>
                      <Pause className="w-4 h-4" aria-hidden="true" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" aria-hidden="true" />
                      Play
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Full-Width Interactive Formula Line */}
            <div
              role="tablist"
              aria-label="Prompt structure steps"
              className="flex flex-wrap items-baseline gap-x-4 sm:gap-x-6 gap-y-4 pb-8 border-b border-[#D8D7D1]"
            >
              {FORMULA_PARTS.map((part, idx) => {
                const active = idx === activeFormulaIndex;
                return (
                  <div key={part.id} className="inline-flex items-baseline gap-x-4 sm:gap-x-6">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveFormulaIndex(idx)}
                      className="relative pb-2 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF] rounded-[2px]"
                    >
                      <span
                        className={`block leading-[1.08] tracking-[-0.025em] transition-all duration-200 ${
                          active
                            ? "font-expressive-serif italic text-[32px] sm:text-[42px] md:text-[48px] text-[#244BFF]"
                            : "font-medium text-[24px] sm:text-[30px] md:text-[34px] text-[#7A7972] hover:text-[#171717]"
                        }`}
                      >
                        {part.term}
                      </span>
                      {active && (
                        <motion.span
                          layoutId="formula-term-underline"
                          className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#244BFF]"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          aria-hidden="true"
                        />
                      )}
                    </button>

                    {idx < FORMULA_PARTS.length - 1 && (
                      <span
                        className="text-[22px] sm:text-[28px] font-light text-[#B5B4AC] select-none"
                        aria-hidden="true"
                      >
                        +
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activePart.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
              >
                <div className="lg:col-span-5 space-y-4">
                  <h3 className="type-project-title text-[#171717]">
                    {activePart.roleSummary}
                  </h3>
                  <p className="type-body-secondary">{activePart.whyItMatters}</p>
                  <p className="type-meta text-[#555555] pt-2">
                    {activePart.toolOwner}
                  </p>
                </div>

                <div className="lg:col-span-7 divide-y divide-[#D8D7D1] border-t border-b border-[#D8D7D1]">
                  <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start">
                    <p className="sm:col-span-4 text-[16px] font-medium text-[#757575]">
                      Vague prompt
                    </p>
                    <p className="sm:col-span-8 text-[17px] leading-[1.6] text-[#757575] line-through decoration-[#B5B4AC]">
                      &ldquo;{activePart.vagueExample}&rdquo;
                    </p>
                  </div>

                  <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start bg-[#FFFFFF] -mx-4 px-4 sm:mx-0 sm:px-5 rounded-[4px]">
                    <p className="sm:col-span-4 text-[16px] font-medium text-[#244BFF]">
                      Structured prompt
                    </p>
                    <p className="sm:col-span-8 text-[17px] leading-[1.62] text-[#171717]">
                      &ldquo;{activePart.structuredExample}&rdquo;
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* CHAPTER 4: SAMPLE PROJECTS (MANDUWA AND JEMARA) */}
        <section
          aria-labelledby="real-builds-heading"
          className="bg-[#F5F4EF] border-b border-[#D8D7D1]"
        >
          <div className="editorial-container py-16 md:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 pb-10 md:pb-12 border-b border-[#D8D7D1] items-end">
              <div className="lg:col-span-5">
                <h2
                  id="real-builds-heading"
                  className="type-section-heading text-[#171717]"
                >
                  Sample projects
                </h2>
              </div>
              <div className="lg:col-span-7">
                <p className="type-body-secondary max-w-[640px]">
                  Two live web builds created with this workflow, kept separate from my client case studies. Switch between the illustration and real site visuals for each project.
                </p>
              </div>
            </div>

            <div className="pt-10 md:pt-14">
              {SAMPLE_BUILDS.map((build, idx) => (
                <SampleBuildFeature
                  key={build.id}
                  build={build}
                  isLast={idx === SAMPLE_BUILDS.length - 1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* CHAPTER 5: CLOSING NOTE */}
        <section aria-label="AI design responsibility" className="bg-[#F5F4EF]">
          <div className="editorial-container py-16 md:py-24">
            <div className="max-w-[820px] space-y-6">
              <p className="text-[28px] sm:text-[34px] md:text-[40px] font-medium leading-[1.2] tracking-[-0.02em] text-[#171717]">
                I treat AI as a tool for exploration and implementation, not as a substitute for user evidence or design judgment.
              </p>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
                <Link
                  href="/#work"
                  className="inline-flex items-center gap-2 min-h-[44px] text-[18px] font-medium text-[#171717] editorial-link"
                >
                  Explore selected work
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/work/universal-design-system"
                  className="inline-flex items-center gap-2 min-h-[44px] text-[18px] font-medium text-[#171717] editorial-link"
                >
                  View Universal Design System
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}
