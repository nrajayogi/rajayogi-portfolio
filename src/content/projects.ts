export type CaseStudySectionType =
  | "overview"
  | "problem"
  | "context"
  | "responsibilities"
  | "research"
  | "exploration"
  | "informationArchitecture"
  | "wireframes"
  | "finalUi"
  | "prototyping"
  | "validation"
  | "reflection";

export interface ProjectMedia {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** Use dark matting only when authentic dark XR/UI artwork warrants it */
  surface?: "light" | "dark" | "paper";
  layout?: "wide" | "standard" | "detail";
}

export interface VerifiedChartBar {
  label: string;
  count: number;
  total: number;
  valueLabel?: string;
  note?: string;
  emphasis?: "primary" | "neutral";
}

export interface VerifiedChart {
  title: string;
  caption: string;
  denominatorNote: string;
  bars: VerifiedChartBar[];
}

export interface DesignPrinciple {
  title: string;
  rule: string;
  grounding: string;
}

export interface EvidenceQuote {
  quote: string;
  category: string;
  severity?: "High" | "Medium" | "Low";
  implication: string;
}

export interface TraceabilityRow {
  decision: string;
  implementation: string;
  evidence: string;
  metric: string;
}

export interface TraceabilityMatrix {
  title: string;
  columns: [string, string, string, string];
  rows: TraceabilityRow[];
  caption?: string;
}

export interface FormulaSpecification {
  title: string;
  lines: string[];
  note: string;
}

export interface ProjectSection {
  id: string;
  type: CaseStudySectionType;
  heading: string;
  paragraphs: string[];
  /** Optional decision trace: problem/constraint -> evidence -> decision -> outcome */
  decision?: {
    constraint: string;
    evidence: string;
    decision: string;
    outcome: string;
  };
  principles?: DesignPrinciple[];
  formula?: FormulaSpecification;
  charts?: VerifiedChart[];
  quotes?: EvidenceQuote[];
  matrix?: TraceabilityMatrix;
  media?: ProjectMedia[];
}

export interface ProjectLink {
  label: string;
  href: string;
  external?: boolean;
  trackAction?: "EXTERNAL_LINK" | "RESUME_VIEW";
}

export interface SubProjectEntry {
  id: string;
  title: string;
  headline: string;
  summary: string;
  paragraphs: string[];
}

export interface ComparisonMode {
  name: string;
  initiative: string;
  summary: string;
}

export interface PortfolioProject {
  slug: string;
  name: string;
  title: string;
  /** Concise homepage summary covering what it is, problem, contribution, and verified status/outcome */
  summary: string;
  contextLine: string;
  role: string;
  organisation: string;
  period: string;
  status: string;
  featuredTier: "flagship" | "additional" | "archive";
  /** Authentic hero visual (never fabricated or placeholder) */
  hero?: ProjectMedia;
  /** Structured editorial specimen used when interface visuals are private or redacted */
  editorialSpecimen?: {
    subject: string;
    highlights: Array<{ label: string; value: string }>;
    note: string;
  };
  overview: string[];
  verifiedOutcome?: string;
  sections: ProjectSection[];
  comparisonModes?: ComparisonMode[];
  verifiedRankingChart?: {
    title: string;
    caption: string;
    denominatorNote: string;
    bars: VerifiedChartBar[];
  };
  subProjects?: SubProjectEntry[];
  links?: ProjectLink[];
  relatedProjects: string[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  // =========================================================================
  // 1. VAN RAAM — LIFT ME UP (Flagship #1)
  // =========================================================================
  {
    slug: "van-raam",
    name: "Van Raam — Lift Me Up",
    title: "Designing hoist assistance without taking control away from workers",
    summary:
      "MSc Interaction Technology thesis with Van Raam prototyping three hoist initiative models in Meta Quest 3 mixed reality to keep bicycle assembly inside the ergonomic golden zone. Across 15 participants (45 condition blocks), 13 of 14 preferred worker-commanded Voice first (Friedman p < .001, W = 0.54 on ease)—while trust never differed across modes.",
    contextLine: "University of Twente × Van Raam · MSc thesis & Quest 3 MR prototype · 2026",
    role: "MSc Researcher, Interaction Designer & Unity XR Prototyper",
    organisation: "University of Twente in collaboration with Van Raam",
    period: "2026",
    status: "Completed MSc thesis; functional Meta Quest 3 MR prototype evaluated in within-subjects study (n = 15)",
    featuredTier: "flagship",
    hero: {
      src: "/images/lift-me-up/thesis-mr-below-knee.webp",
      alt: "Meta Quest 3 mixed-reality passthrough view showing a suspended virtual adapted bicycle frame, spatial rotation gizmos, live 175 cm ergonomic posture skeleton, and a Below-Knee lift suggestion HUD inside the real room.",
      caption:
        "Live Meta Quest 3 mixed-reality passthrough view of the Lift Me Up workstation: suspended bicycle frame with spatial manipulation gizmos alongside real-time stature-calibrated posture telemetry and lift suggestions.",
      width: 1600,
      height: 900,
      surface: "dark",
      layout: "wide",
    },
    overview: [
      "Assembly workers at Van Raam build adapted bicycles that are heavier and more customised than standard frames. Existing ceiling hoists remove the dead weight of the frame, yet they still rely on manual vertical button presses and do not help keep fasteners, cables, and brakes inside the worker's ergonomic golden zone (between knee and shoulder height). Repeatedly reaching outside that zone accumulates shoulder, neck, and lower-back strain across a shift.",
      "Rather than building an unsafe physical autonomous hoist first, I prototyped hoist behavior in Meta Quest 3 mixed reality and ran a within-subjects Wizard-of-Oz study comparing three models of shared initiative—Voice, Nudge, and Semi-Automatic—across 15 valid participants and three assembly tasks. The study revealed a decisive separation between machine trust and perceived control: workers did not distrust autonomy, they rejected having assistance imposed rather than offered.",
    ],
    verifiedOutcome:
      "13 of 14 participants chose Voice first overall (Chi-square p < .001), rating it highest on overall ease (6.20 vs 4.40 and 4.00 / 7; Friedman p < .001, Kendall's W = 0.54) and perceived control (4.13 vs 3.07 and 2.20 / 5; p = .001, W = 0.49)—while trust in the hoist did not significantly differ across modes (p = .185).",
    comparisonModes: [
      {
        name: "Voice",
        initiative: "Worker-initiated",
        summary:
          "The hoist stays still until the worker requests movement in natural spoken commands, preserving hands-free focus and direct authority over timing.",
      },
      {
        name: "Nudge",
        initiative: "Shared initiative",
        summary:
          "The system detects out-of-zone posture, proposes a corrective adjustment, and displays a pre-motion preview before the worker approves or ignores it.",
      },
      {
        name: "Semi-Automatic",
        initiative: "System-initiated",
        summary:
          "The simulated hoist actively repositions the suspended frame based on task and posture context while the worker retains a universal stop override.",
      },
    ],
    sections: [
      {
        id: "framing-the-problem",
        type: "problem",
        heading: "Reframing the design object: from HUD overlays to hoist behavior",
        paragraphs: [
          "The project started with a conventional question: how can on-the-job AR guidance help workers assemble with a hoist more safely and comfortably? Across nine implementation iterations—split between making the worker's body legible to the system and making the hoist itself shareable—the sharper research question emerged: how should initiative be shared between worker and hoist along the tool–agent spectrum?",
          "Framing the hoist's behavior itself as the interaction object led to three testable sub-questions: which cues and modalities allow steering without leaving the task (SQ1), how timing should adapt across assembly phases (SQ2), and which design choices preserve authority when a machine takes initiative (SQ3).",
        ],
        media: [
          {
            src: "/images/lift-me-up/thesis-iterations-map.webp",
            alt: "Diagram mapping nine Unity XR implementation iterations from RQ1 to RQ2 across two tracks: making the worker's body legible (locomotion fixes, DINED anthropometric scaling, full-body tracking, avatar retargeting, calibration) and making the hoist shareable (physics rope, golden-zone reach calculator, mixed-reality HUD, voice and gesture initiative layer).",
            caption:
              "Thesis Figure 2.1: Nine iterative engineering milestones that evolved the prototype from an AR overlay concept (RQ1) into a controllable testbed for comparing shared initiative (RQ2).",
            width: 1600,
            height: 848,
            surface: "light",
            layout: "wide",
          },
        ],
      },
      {
        id: "exploring-approaches",
        type: "exploration",
        heading: "Comparing three points along the tool–agent spectrum",
        paragraphs: [
          "Rather than judging a single autonomous concept in isolation, I kept the workstation, bicycle frame, motion dynamics, and ergonomic sensing identical while varying only who initiated hoist movement. Running all three behaviors through a counterbalanced 45-minute Wizard-of-Oz session inside the same XR testbed allowed each participant to experience and directly compare worker-initiated, suggested, and system-initiated assistance on identical assembly tasks.",
        ],
        media: [
          {
            src: "/images/lift-me-up/thesis-session-timeline.webp",
            alt: "Storyboard timeline of one 45-minute user study session progressing through Welcome, Suit up, Helper 1, Helper 2, Helper 3 (each running Battery, Screw sequence, and Cage access), Chat interview, and Wizard-of-Oz Reveal.",
            caption:
              "Thesis Figure 5.2: Counterbalanced 45-minute session protocol combining Form A ratings after each mode, Form B final comparative rankings, and think-aloud interviews.",
            width: 1600,
            height: 1236,
            surface: "light",
            layout: "wide",
          },
        ],
      },
      {
        id: "xr-prototype-architecture",
        type: "prototyping",
        heading: "Meta Quest 3 mixed-reality testbed and ergonomics engine",
        paragraphs: [
          "At the core sits a dual-pipeline Unity C# architecture. Pipeline A makes the worker's body legible: a one-step stature calibration pairs headset and controller tracking with Dutch DINED anthropometric reach tables (DinedDataHardcoded.cs, ReachZoneCalculator.cs) to classify hand posture frame-by-frame into Above Shoulder, Golden Zone, or Below Knee risk bands aligned with REBA/RULA thresholds. Pipeline B routes controller, wrist-rotation, voice, and Wizard-of-Oz commands through a single smoothed MotorController and PhysicsRope simulation so motion feels weighted and consistent across modes.",
          "Several engineering failures directly shaped the final design. Early fully virtual factory scenes risked real-world furniture collisions and encouraged unnatural 'video-game' movement, prompting the shift to Meta Quest 3 mixed-reality passthrough. I resolved Quest upper-body avatar jitter by decoupling locomotion from skeletal bone animation, and split controller inputs cleanly across hands (left hand for position and height; right hand for frame manipulation and wrist yaw) so input friction would not confound the study.",
        ],
        formula: {
          title: "Calibrated stature planes and frame-by-frame Golden Zone classification",
          lines: [
            "P_shoulder = 0.82 × S    (upper Golden Zone threshold)",
            "P_elbow    = 0.52 × S    (optimal neutral working plane)",
            "P_knee     = 0.28 × S    (lower Golden Zone threshold)",
            "Posture    = Above Shoulder  if max(Y_left, Y_right) > P_shoulder",
            "           | Below Knee      if min(Y_left, Y_right) < P_knee",
            "           | Golden Zone     otherwise",
          ],
          note: "Calibrated once per participant from headset stature (S) combined with local Dutch DINED anthropometric reach parameters (DinedErgonomicsParser.cs and BodyTrackingMetrics.cs) to compensate for Quest 3's upper-body-only tracking without external motion capture sensors.",
        },
        media: [
          {
            src: "/images/lift-me-up/thesis-golden-zone-body.webp",
            alt: "Anthropometric diagram of a participant wearing a Meta Quest 3 showing stature S, shoulder plane at 0.82S, elbow optimal plane at 0.52S, knee plane at 0.28S, and frame-by-frame Golden Zone classification.",
            caption:
              "Thesis Figure 4.3: Stature-proportional ergonomic threshold planes used to evaluate reach risk live during assembly tasks.",
            width: 1600,
            height: 1200,
            surface: "light",
            layout: "standard",
          },
          {
            src: "/images/lift-me-up/thesis-system-architecture.webp",
            alt: "System architecture diagram illustrating Pipeline A (worker body tracking, DINED calibration, ergonomics engine), Pipeline B (command sources, MotorController, virtual hoist), and the shared feedback, logging, and study comparison layer.",
            caption:
              "Dual-pipeline XR architecture ensuring sensing, weighted hoist dynamics, and session telemetry remained identical while only the initiative model changed.",
            width: 1600,
            height: 803,
            surface: "light",
            layout: "wide",
          },
          {
            src: "/images/lift-me-up/thesis-posture-triptych.webp",
            alt: "Three paired views showing synchronized Meta Quest 3 headset feeds above photographs of a participant demonstrating Above-shoulder reach, Below-knee bending, and neutral Golden Zone posture.",
            caption:
              "Thesis Figure 4.6: Synchronized headset view and physical participant posture validating Above-shoulder, Below-knee, and Golden Zone ergonomic state detection.",
            width: 1581,
            height: 691,
            surface: "light",
            layout: "wide",
          },
        ],
      },
      {
        id: "evaluating-the-experience",
        type: "validation",
        heading: "Within-subjects evaluation: control separated sharply from trust",
        paragraphs: [
          "Fifteen valid participants (UT1–UT15; two additional sessions, OL1 and OL2, were excluded as outliers after wireless network disruption prevented consistent Wizard-of-Oz operation) completed a 45-minute narrative workshop session. Every participant performed three distinct assembly tasks—Attach Battery (fine stationary work), Screw Sequence (repetitive height changes), and Cage Access (awkward 3D reaches inside the frame)—under all three modes, rotated via a three-order Latin square (45 participant-condition blocks, 9 task-runs per person).",
          "Non-parametric Friedman tests (with Kendall's W effect sizes and Holm-corrected Wilcoxon signed-rank post-hocs in R) showed significant differences across 8 of 10 Form A measures, with Voice winning on ease, control, effectiveness, efficiency, and real-work acceptability. Yet two nuances reshaped the design direction: trust in the hoist did not differ significantly across modes (p = .185), and Nudge scored highest on clarity of hoist action (3.87 vs 3.73 and 2.60) because its motion previews made machine intent legible before anything moved.",
        ],
        media: [
          {
            src: "/images/lift-me-up/thesis-mr-above-shoulder.webp",
            alt: "Meta Quest 3 mixed-reality passthrough view showing an Above-Shoulder high-risk alert (REBA 8.0) and a downward lift suggestion floating on the wall-space HUD above the suspended bicycle frame.",
            caption:
              "Thesis Figure 6.5: Live Above-Shoulder nudge alert in mixed reality. Previews gave Nudge the highest action clarity (3.87 / 5), yet placing suggestions on a wall-space dashboard forced workers to look away from the bicycle frame.",
            width: 1600,
            height: 900,
            surface: "dark",
            layout: "wide",
          },
        ],
        charts: [
          {
            title: "Final first-choice ranking across the three initiative models (Form B, n = 14)",
            denominatorNote: "Chi-square goodness-of-fit p < .001; one Form B ranking was incomplete among the 15 valid participants",
            caption:
              "Mean preference rank (lower is better): Voice 1.07, Nudge 2.43, Semi-Automatic 2.50. Conditions differed in concrete interaction implementation as well as initiative level.",
            bars: [
              { label: "Voice", count: 13, total: 14, valueLabel: "13 / 14 (92.9%)", note: "Worker-initiated · mean rank 1.07", emphasis: "primary" },
              { label: "Semi-Automatic", count: 1, total: 14, valueLabel: "1 / 14 (7.1%)", note: "System-initiated · mean rank 2.50", emphasis: "neutral" },
              { label: "Nudge", count: 0, total: 14, valueLabel: "0 / 14 (0%)", note: "Preview & approval · mean rank 2.43", emphasis: "neutral" },
            ],
          },
          {
            title: "Best mode by assembly task: where shared autonomy earned acceptance (Form B, n = 14)",
            denominatorNote: "Voice led overall, yet the runner-up shifted directly with the physical demands of each task",
            caption:
              "On fixed fine work (Attach Battery), Voice dominated (11/14). On repetitive height steps (Screw Sequence), Nudge nearly tied Voice (6/14 vs 7/14). On difficult 3D reaches inside the frame (Cage Access), Semi-Automatic rose to 5/14—showing initiative is welcomed specifically where the worker's posture is weakest.",
            bars: [
              { label: "Attach Battery — Voice", count: 11, total: 14, valueLabel: "11 / 14", note: "Holding steady while fastening (Semi-Auto 2, Nudge 1)", emphasis: "primary" },
              { label: "Screw Sequence — Voice", count: 7, total: 14, valueLabel: "7 / 14", note: "Repetitive vertical steps", emphasis: "primary" },
              { label: "Screw Sequence — Nudge", count: 6, total: 14, valueLabel: "6 / 14", note: "Predictable height shifts suited suggest-and-approve (Semi-Auto 1)", emphasis: "neutral" },
              { label: "Cage Access — Voice", count: 7, total: 14, valueLabel: "7 / 14", note: "Hard 3D reaches inside the frame", emphasis: "primary" },
              { label: "Cage Access — Semi-Automatic", count: 5, total: 14, valueLabel: "5 / 14", note: "Strongest showing where 3D positioning was hardest to verbalise (Nudge 2)", emphasis: "neutral" },
            ],
          },
        ],
        matrix: {
          title: "Form A quantitative summary across modes (n = 15; Friedman tests with Kendall's W)",
          columns: ["Measure", "Voice · Nudge · Semi-Auto", "Friedman test", "Key finding"],
          rows: [
            {
              decision: "Overall ease (1–7)",
              implementation: "6.20  ·  4.40  ·  4.00",
              evidence: "χ² = 16.04, p < .001, W = 0.54",
              metric: "Largest effect in the study (+2.0 median points for Voice vs Semi-Automatic)",
            },
            {
              decision: "Composite UX score (1–5)",
              implementation: "4.37  ·  3.37  ·  3.00",
              evidence: "χ² = 14.14, p = .001, W = 0.47",
              metric: "Voice outperformed both Nudge and Semi-Automatic after Holm correction",
            },
            {
              decision: "Control over hoist (1–5)",
              implementation: "4.13  ·  3.07  ·  2.20",
              evidence: "χ² = 14.56, p = .001, W = 0.49",
              metric: "11/14 felt most control in Voice; 10/14 felt least in Semi-Automatic",
            },
            {
              decision: "Acceptable for real work (1–5)",
              implementation: "4.33  ·  3.07  ·  2.80",
              evidence: "χ² = 12.26, p = .002, W = 0.41",
              metric: "Clear preference for worker-commanded defaults over a full shift",
            },
            {
              decision: "Effectiveness (1–5)",
              implementation: "4.27  ·  3.20  ·  2.80",
              evidence: "χ² = 11.02, p = .004, W = 0.37",
              metric: "Strongly correlated with perceived control (Spearman ρ = 0.72, p < .001, n = 28 sheets)",
            },
            {
              decision: "Clarity of hoist action (1–5)",
              implementation: "3.73  ·  3.87  ·  2.60",
              evidence: "χ² = 8.35, p = .015, W = 0.28",
              metric: "Nudge scored highest—pre-motion previews measurably improved legibility",
            },
            {
              decision: "Trust in hoist (1–5, n = 14)",
              implementation: "4.07  ·  3.36  ·  3.27",
              evidence: "χ² = 3.38, p = .185 (n.s.), W = 0.12",
              metric: "No detected trust gap despite steep control drop: workers rejected imposed control, not competence",
            },
          ],
          caption:
            "Source: Thesis Table 6.2 and R Friedman / Wilcoxon Holm-corrected analysis (UT1–UT15; OL1/OL2 excluded). Trust has n = 14 due to one unreadable scanned form item.",
        },
        quotes: [
          {
            quote: "Just 0 control, it's like the voice mode but it's a bad mind reader.",
            category: "Semi-Automatic control loss",
            severity: "High",
            implication:
              "Do not treat posture detection as permission to move automatically during fine work; reserve self-initiated motion for explicitly licensed situations.",
          },
          {
            quote: "I feel like automatic could do better if it understood what task is being done [and] changed accordingly.",
            category: "Task-phase awareness",
            severity: "High",
            implication:
              "Tie higher initiative to phase-aware context—staying completely steady during fastening while offering assistance during severe reaches like Cage Access.",
          },
          {
            quote: "Showing what it will do before it does it — felt as though it had their physical safety interest at heart.",
            category: "Nudge preview legibility & care",
            severity: "Medium",
            implication:
              "Keep pre-motion previews permanent across every mode, but anchor cues spatially on the workpiece or via subtle audio so workers never look away to a wall dashboard.",
          },
          {
            quote: "The hoist's movements were so random... you do not really know what it is doing.",
            category: "Predictability & stop override",
            severity: "High",
            implication:
              "Pair every hoist motion with a clear trajectory preview, strict motion bounds, and a universal physical stop gesture available in all modes.",
          },
        ],
      },
      {
        id: "recommendations-and-limits",
        type: "reflection",
        heading: "Design direction, methodological limits, and next validation",
        paragraphs: [
          "The central insight of the thesis is not a verdict against autonomy—it is a map of where autonomy belongs. Because trust stayed flat while perceived control varied dramatically, an industrial hoist does not earn adoption by acting smarter in isolation; it earns adoption by offering its competence rather than imposing it.",
          "Because the study ran in simulated XR with a Wizard-of-Oz operator, its findings apply directly to interaction behavior—initiative, timing, legibility, and control—rather than hardware reliability or certified workplace injury reduction. Wizard-of-Oz gave Voice ideal recognition without factory noise, PPE, or shift-long vocal fatigue; XR did not reproduce real bicycle frame inertia or multi-hour musculoskeletal load; the 3-order Latin square leaves a small carryover residual; and the non-significant trust test indicates no detected difference at n = 14 rather than proven equality.",
        ],
        principles: [
          {
            title: "Make worker-commanded help the default",
            rule: "Keep hands-free, worker-initiated control as the baseline behavior during routine fastening and alignment, extending precision with incremental steps and saved height presets.",
            grounding: "13/14 first-choice ranking; Voice led ease (6.20/7), control (4.13/5), and real-work acceptability (4.33/5).",
          },
          {
            title: "Keep pre-motion intent previews permanent",
            rule: "Show intended direction and target position before every hoist movement, anchored near the bicycle frame or via subtle audio instead of a distant wall dashboard.",
            grounding: "Nudge scored highest on action clarity (3.87/5, p = .015), while wall-dashboard gaze switching was its main usability flaw.",
          },
          {
            title: "Make autonomy situational and permission-based",
            rule: "Separate sensing, proposing, and acting: reserve stronger system initiative for severe reaches where posture genuinely fails the worker, arriving as a clear proposal rather than a fait accompli.",
            grounding: "Semi-Automatic rose to 5/14 on Cage Access yet scored 2.20/5 on control when applied globally; aligns with Mok et al. on proactive robotic dominance.",
          },
          {
            title: "Preserve one universal physical stop",
            rule: "Maintain an immediate, unmistakable raised-hand physical override across every assistance level regardless of active input modality.",
            grounding: "Consistent worker requirement for fencing autonomy safely around suspended industrial loads.",
          },
        ],
      },
    ],
    relatedProjects: ["homemade", "c3ihub"],
  },

  // =========================================================================
  // 2. HOMEMADE — CONSUMER PRODUCT & SUSTAINABLE PICKUP (Flagship #2)
  // =========================================================================
  {
    slug: "homemade",
    name: "Homemade",
    title: "Making sustainable food pickup easier to choose",
    summary:
      "Research-backed pickup incentive system, Figma consumer flows, and offline-first React Native prototype for Homemade B.V. Grounded in dark-pattern policy and habit research; evaluated across three moderated group usability sessions (N = 3, 9 attendees).",
    contextLine: "Homemade B.V., Enschede · UX research, systems design & React Native · Sep 2024 – Feb 2026",
    role: "Interaction Technology Intern — UX research, systems design & React Native prototype",
    organisation: "Homemade B.V., Enschede (MSc Interaction Technology internship)",
    period: "September 2024 – February 2026",
    status: "Figma flows, functional React Native prototype, and moderated group usability study",
    featuredTier: "flagship",
    hero: {
      src: "/images/homemade/homemade-rewards-dashboard.png",
      alt: "Three mobile prototype screens from the Homemade Rewards Program showing level progress, Homemade and partner coupons, and daily challenge streaks.",
      caption:
        "Functional React Native prototype screens used during moderated group evaluation to test reward legibility, coupon claiming, and progress mechanics. Displayed CO2 and point figures are prototype test values rather than measured field impact.",
      width: 1530,
      height: 792,
      surface: "light",
      layout: "wide",
    },
    overview: [
      "At Homemade, local home chefs cook, package, and frequently deliver their own meals. Every delivery takes time directly away from the kitchen, limiting how many orders a chef can fulfil in a day. Rather than treating the brief as a generic discount campaign, I framed the design problem around giving time back to chefs through a transparent, chef- and profit-neutral pickup incentive system.",
      "During my MSc Interaction Technology internship (focused study Nov 2025 – Feb 2026 alongside broader platform work), I translated behavioral research and dark-pattern policy safeguards into Figma ordering flows, an offline-first React Native and Expo prototype, an AI assistant with strict privacy guardrails, and a moderated group usability evaluation—while aligning cross-platform UI patterns with Homemade's chef onboarding websites.",
    ],
    verifiedOutcome:
      "Across moderated group evaluation (N = 3 sessions; 9 attendees), incentivised scenario pickup selection rose from 1/7 (14.3%) at baseline to 37/42 (88.1%) across six structured scenarios (Fisher exact p = 0.000208, indicative repeated-measures evidence), while task testing exposed checkout coupon transparency and Squads comprehension as critical trust gates.",
    links: [
      {
        label: "View React Native prototype repository (GitHub)",
        href: "https://github.com/nrajayogi/New_Homemade_Consumer_App",
        external: true,
        trackAction: "EXTERNAL_LINK",
      },
      {
        label: "Visit Homemade Chefs platform",
        href: "https://www.homemadechefs.com/",
        external: true,
        trackAction: "EXTERNAL_LINK",
      },
      {
        label: "Visit Private Chef web app",
        href: "https://private-chef-eight.vercel.app/",
        external: true,
        trackAction: "EXTERNAL_LINK",
      },
    ],
    sections: [
      {
        id: "problem-and-operational-model",
        type: "problem",
        heading: "Reframing pickup around chef capacity, safety, and trust",
        paragraphs: [
          "Homemade's chef-centric model keeps meals personal and affordable, but self-delivery creates a hard capacity bottleneck. Using Homemade's internal incentive specification (van der Laan, 2023), the conservative operational baseline models roughly 6 minutes of delivery time saved per kilometre at €20/h chef earnings—approximately €2 saved per kilometre. Treating rewards as a bounded micro-contract rather than a silent subsidy ensured incentives stayed explainable in euros and financially sustainable.",
          "Because prepared food sits under Dutch NVWA registration and EU food hygiene regulations, behavioral nudges could never encourage rushing collection or unsafe holding times. Pickup had to remain an attractive option with clear timing rather than a moral obligation that shames customers who genuinely need delivery. Alongside the consumer app, I aligned interface patterns across Homemade's chef onboarding web platforms (homemadechefs.com and the Private Chef web app) so visual consistency reinforced platform trust.",
        ],
        media: [
          {
            src: "/images/homemade/homemade-figma-flows.png",
            alt: "High-fidelity Figma flow board of the Homemade consumer mobile application covering chef discovery, Enschede neighbourhood map, menu customisation, delivery versus pickup scheduling, checkout, order history, and post-order reviews.",
            caption:
              "End-to-end Figma consumer flows and reusable UI components mapped across chef discovery, Enschede location view, scheduling, cart checkout, and order tracking prior to React Native implementation.",
            width: 1383,
            height: 896,
            surface: "light",
            layout: "wide",
          },
        ],
      },
      {
        id: "research-backed-principles",
        type: "research",
        heading: "Translating behavioral evidence and policy into hard UI rules",
        paragraphs: [
          "Whenever an interface steers money-equivalent choices, good intentions can quietly drift into dark patterns. Before designing screens or reward rules, I extracted mechanisms and failure modes from habit-formation research (Renfree et al., 2016), referral motive-inference research (Verlegh et al., 2013), mindset framing (Dweck, 2006), and FTC/OECD dark-pattern policy reports. Every incentive rule had to survive three checks: alignment with Homemade's economic model, compatibility with motivation evidence, and compliance with autonomy safeguards.",
        ],
        principles: [
          {
            title: "Make value legible in euros",
            rule: "Lock a fixed conversion (1 RP = €0.01, so 100 RP = €1.00) and display real euro equivalents alongside points wherever balances or discounts appear.",
            grounding: "FTC (2022) & OECD (2022) warnings against confusing intermediate currencies; internal specification (van der Laan, 2023).",
          },
          {
            title: "Preserve genuine choice autonomy",
            rule: "Give delivery and pickup equal visual clarity with zero hidden friction, default traps, or guilt framing when a user chooses delivery.",
            grounding: "FTC/OECD dark commercial pattern safeguards against interface interference and steering by friction.",
          },
          {
            title: "Keep habit support soft, never coercive",
            rule: "Make reminders opt-in, adjustable, and easy to disable; favor flexible weekly or seasonal progress over loss-aversion daily streaks.",
            grounding: "Renfree et al. (2016) on app-dependent habit scaffolding; critical analysis of Duolingo streak loss aversion.",
          },
          {
            title: "Build mutual trust into referrals",
            rule: "Prefer split sender-and-receiver value or transparent symbolic benefits rather than opaque financial referral bonuses.",
            grounding: "Verlegh et al. (2013) motive-inference framework showing hidden incentives erode receiver trust in weak ties.",
          },
          {
            title: "Stay operationally and physically bounded",
            rule: "Enforce a 6 km distance cap and an order-value cap (15 RP per euro spent) to keep rewards chef-neutral and prevent unsafe travel chasing points.",
            grounding: "van der Laan (2023) conservative economic model; EU food hygiene & NVWA safety boundaries.",
          },
        ],
      },
      {
        id: "engine-and-prototype",
        type: "prototyping",
        heading: "Deterministic incentive logic and React Native prototype",
        paragraphs: [
          "An incentive system only holds user trust when its outputs are predictable: the same inputs must always yield the same reward. I implemented the incentive engine as a parameterised, auditable rule set rather than hardcoded values, separating business tuning (distance caps, transport mode bonuses, seasonal level multipliers) from interface logic.",
          "The consumer prototype was built in React Native and Expo with an offline-first layered architecture (Presentation → Context State → Service → AsyncStorage Persistence) and an event instrumentation schema logging pickup selection, mode choice, reward previews, balance checks, and drop-offs. I also integrated Sanne, a Gemini-powered in-app assistant configured with explicit privacy guardrails that answers kitchen and menu questions while refusing requests for private chef or payment data.",
        ],
        formula: {
          title: "Parameterised Reward Points (RP) calculation and guardrails",
          lines: [
            "RP_base     = 40 × min(distance_km, 6)",
            "bonus_total = bonus_transport + bonus_level",
            "RP_raw      = RP_base × (1 + bonus_total) × chef_multiplier",
            "RP_awarded  = min(RP_raw, 15 × order_price_eur)",
          ],
          note: "Fixed conversion: 1 RP = €0.01 (100 RP = €1.00). Ten seasonal levels reset every 3 months (0 to 3,500 RP, up to +100% level bonus) and unlock fixed coupons (€2 to €15 off) priced at a 10% RP discount. Active travel bonuses reward walking and cycling without penalising users who need delivery.",
        },
        media: [
          {
            src: "/images/homemade/homemade-chatbot.png",
            alt: "Two mobile screens of the Homemade assistant Sanne answering kitchen queries and refusing a request for chefs' private payment details.",
            caption:
              "Gemini-backed in-app assistant (Sanne) demonstrating strict privacy boundaries: helpful for kitchen discovery while explicitly refusing access to private chef or payment details.",
            width: 1276,
            height: 1056,
            surface: "light",
            layout: "detail",
          },
          {
            src: "/images/homemade/homemade-architecture-diagram.png",
            alt: "Layered React Native and Expo mobile prototype architecture diagram showing Presentation, Context state, Service, AsyncStorage Persistence, and Native Platform layers.",
            caption:
              "Offline-first React Native + Expo client architecture separating UI screens, state contexts, AI/reward services, and local AsyncStorage persistence.",
            width: 1786,
            height: 1980,
            surface: "dark",
            layout: "detail",
          },
        ],
      },
      {
        id: "usability-and-empirical-findings",
        type: "validation",
        heading: "Moderated group testing: what actually broke user trust",
        paragraphs: [
          "To stress-test comprehension, fairness, and checkout behavior before full rollout, I ran three moderated group usability sessions (Matilda, Pod 2, and Pod C; 9 attendees out of roughly 25 invited app users) combining individual tasks—finding rewards, interpreting balances, claiming coupons, applying a discount in cart, and exploring Squads—with structured scenario choices, physical dot-voting barrier cards, and transcribed group discussion.",
          "The sessions revealed a decisive gap between discoverability and comprehension. Every group located the Rewards area effortlessly (3/3), yet trust collapsed the moment coupon eligibility or final payable totals looked inconsistent at checkout (only 1/3 completed cart application without confusion). Stacking points, steps, CO2 estimates, daily streaks, and unexplained Squads on the same screen created conceptual overload—confirming that calmer, clearer value rules beat heavier gamification.",
        ],
        charts: [
          {
            title: "Task completion without visible misunderstanding (N = 3 group sessions)",
            denominatorNote: "Conservative session-level coding: counted as clear success only when completed without misunderstanding",
            caption:
              "Users found rewards easily, but comprehension dropped sharply at checkout redemption (33%), transport mode rules (33%), and Squads (0%).",
            bars: [
              { label: "Find Rewards", count: 3, total: 3, valueLabel: "3 / 3 (100%)", note: "Navigation entry point clear" },
              { label: "Interpret RP + Level", count: 2, total: 3, valueLabel: "2 / 3 (67%)", note: "RP/levels noticed; steps & CO2 unclear" },
              { label: "Claim a Reward", count: 2, total: 3, valueLabel: "2 / 3 (67%)", note: "Minimum order & validity readable" },
              { label: "Apply Reward in Cart", count: 1, total: 3, valueLabel: "1 / 3 (33%)", note: "Final total confusion triggered distrust" },
              { label: "Understand Transport Mode Rewards", count: 1, total: 3, valueLabel: "1 / 3 (33%)", note: "Walk/bike/car logic not self-evident" },
              { label: "Understand Squads", count: 0, total: 3, valueLabel: "0 / 3 (0%)", note: "Purpose and rules required explanation" },
            ],
          },
          {
            title: "Self-reported pickup barriers from physical dot-voting (32 total votes)",
            denominatorNote: "Participants distributed physical dots across barrier cards during group workshops",
            caption:
              "Weather (31%), unclear pickup deadlines (19%), and distance (16%) dominated over reward size—proving incentives cannot compensate for pickup uncertainty.",
            bars: [
              { label: "Weather", count: 10, total: 32, valueLabel: "10 dots (31%)", note: "Rain or snow; >10 min defaults to delivery" },
              { label: "Unclear pickup steps", count: 6, total: 32, valueLabel: "6 dots (19%)", note: "No definite collection deadline" },
              { label: "Distance & navigation", count: 5, total: 32, valueLabel: "5 dots (16%)", note: "Long travel distance deters pickup" },
              { label: "Reward not worth it", count: 4, total: 32, valueLabel: "4 dots (12%)", note: "Price vs reward threshold check" },
              { label: "Checkout too long / confusing", count: 4, total: 32, valueLabel: "4 dots (12%)", note: "Uncertainty whether coupon applies" },
              { label: "Too much effort / bad timing", count: 3, total: 32, valueLabel: "3 dots (9%)", note: "Inconvenient schedule windows" },
            ],
          },
          {
            title: "Pickup selection: Round 1 baseline vs. Round 4 incentivised scenarios",
            denominatorNote: "n = 7 participants answering 1 baseline choice and 6 structured scenarios (42 pooled scenario decisions)",
            caption:
              "Indicative repeated-measures comparison (+73.8 percentage points; Fisher exact p = 0.000208; 95% Wilson CI 2.6–51.3% baseline vs 75.0–94.8% pooled). Increasing pickup time to 10 min dropped selection to 5/7 (71.4%) even at 800 RP, whereas 6 min + 400 RP reached 7/7 (100%).",
            bars: [
              {
                label: "Round 1 — Baseline preference",
                count: 1,
                total: 7,
                valueLabel: "1 / 7 (14.3%)",
                note: "Unincentivised default choice",
                emphasis: "neutral",
              },
              {
                label: "Round 4 — All incentivised scenarios (pooled)",
                count: 37,
                total: 42,
                valueLabel: "37 / 42 (88.1%)",
                note: "6 structured time, weather & reward scenarios",
                emphasis: "primary",
              },
              {
                label: "Scenario: 6 min walk + 400 RP or 800 RP",
                count: 7,
                total: 7,
                valueLabel: "7 / 7 (100%)",
                note: "Both 400 RP and 800 RP reached 100%",
                emphasis: "primary",
              },
              {
                label: "Scenario: Raining (6 min + 800 RP) / 35 min delivery vs 10 min pickup / Squad bonus",
                count: 6,
                total: 7,
                valueLabel: "6 / 7 (85.7%)",
                note: "Consistent across three distinct scenarios",
                emphasis: "primary",
              },
              {
                label: "Scenario: 10 min pickup + 800 RP",
                count: 5,
                total: 7,
                valueLabel: "5 / 7 (71.4%)",
                note: "Longer travel time reduced pickup even at max RP",
                emphasis: "neutral",
              },
            ],
          },
        ],
        quotes: [
          {
            quote: "It shows there's a coupon but still the total... Should I pay or not pay? Just feels like I'm getting scammed...",
            category: "Checkout trust & coupon calculation",
            severity: "High",
            implication:
              "Block invalid coupon states before checkout, show minimum-order eligibility inline, and keep the payable euro total synchronized across every cart step.",
          },
          {
            quote: "It's like I just jump into it, not knowing what it is. I can order through the squad just for myself as well... so that seemed like a loophole, right?",
            category: "Squads comprehension & social rules",
            severity: "High",
            implication:
              "Introduce a concise one-screen purpose and eligibility overview before Squad actions and reduce tab density across the Rewards surface.",
          },
          {
            quote: "I will only order once a week.",
            category: "Daily streak realism",
            severity: "Medium",
            implication:
              "Replace daily streak loss-aversion cues with flexible weekly goals and calm seasonal milestones aligned with natural food-ordering cadence.",
          },
          {
            quote: "The time was not specific... there is no deadline for the pickup... that would be a deciding factor.",
            category: "Pickup timing certainty",
            severity: "Medium",
            implication:
              "Display an explicit pickup timing contract—order-ready estimate, collection window, and late-pickup guidance—before users commit to self-pickup.",
          },
        ],
        media: [
          {
            src: "/images/homemade/homemade-squad-screen.png",
            alt: "Homemade mobile Rewards Program Squads tab displaying a Squad Weekly Goal progress bar and active group options.",
            caption:
              "Squads prototype screen tested in group workshops. While zero participants rejected the idea of Squads in dot-voting, 0/3 groups understood its rules without explanation—directly shaping the onboarding and weekly-goal redesign implications.",
            width: 1530,
            height: 1122,
            surface: "light",
            layout: "detail",
          },
        ],
      },
      {
        id: "traceability-and-limitations",
        type: "reflection",
        heading: "Traceability, evaluation metrics, and honest boundaries",
        paragraphs: [
          "To keep future parameter tuning auditable, I documented an Evidence → Implementation → Safeguard traceability matrix alongside a KPI dictionary and full post-internship evaluation protocol. When business conditions shift, the team can adjust caps or multipliers without silently reintroducing manipulative patterns.",
          "I was deliberate about not overstating what a small prototype study can prove. Nine attendees across three group sessions (and seven participants completing repeated Round 4 scenarios) provide high-confidence usability and trust signals, not population-level proof of sustained commercial behavior change. Validating repeat pickup rates, seasonal retention, and long-term habit autonomy requires multi-week live deployment data.",
        ],
        matrix: {
          title: "Evidence-to-implementation traceability matrix",
          columns: ["Design area", "Implementation rule", "Evidence grounding", "Safeguard & KPI"],
          rows: [
            {
              decision: "Points currency (RP)",
              implementation: "Fixed 1 RP = €0.01 conversion shown in euros wherever points appear",
              evidence: "FTC/OECD dark-pattern intermediate-currency warnings; internal spec",
              metric: "Comprehension score, help-click rate, redemption errors",
            },
            {
              decision: "Pickup vs. delivery choice",
              implementation: "Equal visual hierarchy, transparent trade-off, zero hidden delivery friction",
              evidence: "FTC/OECD interface-interference safeguards; workshop autonomy feedback",
              metric: "Pickup rate, autonomy score, checkout drop-off",
            },
            {
              decision: "Reminders & progress",
              implementation: "Opt-in adjustable reminders; flexible weekly goals instead of daily streaks",
              evidence: "Renfree et al. (2016) habit dependency; StriveCloud streak critique",
              metric: "Reminder opt-in/disable rate, perceived pressure scale",
            },
            {
              decision: "Referral rewards",
              implementation: "Shared sender + receiver value with transparent upfront disclosure",
              evidence: "Verlegh et al. (2013) motive-inference framework",
              metric: "Referral conversion, perceived trust & fairness ratings",
            },
            {
              decision: "Transport mode bonus",
              implementation: "Walk/bike bonuses with freely switchable mode and 6 km / 15 RP-per-€ caps",
              evidence: "Internal chef-neutral model; NVWA/EU food-handling safety limits",
              metric: "Mode split (walk/bike/car), redemption rate, fairness feedback",
            },
          ],
          caption:
            "Synthesised from Section 10 and Appendix A (Tables A4–A5) of the MSc Interaction Technology internship report.",
        },
      },
    ],
    relatedProjects: ["van-raam", "c3ihub"],
  },

  // =========================================================================
  // 3. IIT KANPUR C3iHub — CYBERSECURITY COLLECTION (Flagship #3)
  // =========================================================================
  {
    slug: "c3ihub",
    name: "IIT Kanpur C3iHub",
    title: "Making complex cybersecurity tools easier to interpret",
    summary:
      "Enterprise interface design for cybersecurity and cyber-physical tools at C3iHub, IIT Kanpur. Collaborated with researchers and engineers to structure dense threat data across Malware Analysis, Cybercrime Navigator, and Honeypot monitoring workflows.",
    contextLine: "C3iHub, IIT Kanpur · User Experience Specialist · Jul 2022 – Jun 2024",
    role: "User Experience Specialist / Visiting Project Research Engineer",
    organisation: "C3iHub, IIT Kanpur",
    period: "July 2022 – June 2024",
    status: "Professional design contributions across three cybersecurity workstreams",
    featuredTier: "flagship",
    editorialSpecimen: {
      subject: "Three cybersecurity workstreams at C3iHub, IIT Kanpur",
      highlights: [
        {
          label: "Malware Analysis Tool",
          value: "Structuring file-level threat overviews and investigative detail",
        },
        {
          label: "Cybercrime Navigator",
          value: "Organising scam taxonomies and investigative navigation paths",
        },
        {
          label: "Honeypot & Security Operations",
          value: "Hierarchy and structured workflows for security monitoring tools",
        },
      ],
      note: "Selected redacted interface walkthroughs from C3iHub design files are available on request.",
    },
    overview: [
      "At C3iHub, IIT Kanpur, I worked on interfaces for cybersecurity and cyber-physical systems. The challenge was to organise dense technical information into experiences that supported users in understanding threats and navigating investigative workflows. I collaborated with researchers, developers and domain experts to translate requirements into user flows, dashboards and high-fidelity prototypes.",
      "The experience taught me that an effective enterprise interface is not necessarily the one that displays the most data. It is the one that helps the user understand what matters at a particular moment and decide what to do next.",
    ],
    subProjects: [
      {
        id: "malware-analysis",
        title: "Malware Analysis Tool",
        headline: "Helping users interpret file-related threats",
        summary:
          "Organising dense file analysis outputs so users can move cleanly between an overview and specialist investigative detail.",
        paragraphs: [
          "The Malware Analysis Tool was designed to help users identify potential threats associated with a file. My contribution focused on how technical information was organised and communicated through the interface. In this context, visual hierarchy and navigation are essential because users need to move between an overview of the analysis and the details relevant to their investigation.",
          "I worked within the cybersecurity design environment to translate technical requirements into structured interface concepts. The goal was to make findings easier to interpret without removing the information needed by specialist users.",
        ],
      },
      {
        id: "cybercrime-navigator",
        title: "Cybercrime Navigator",
        headline: "Structuring the landscape of cybercrime investigation",
        summary:
          "Reducing friction across unfamiliar terminology and complex scam relationships during cybercrime investigations.",
        paragraphs: [
          "The Cybercrime Navigator was intended to help users investigate and understand different types of cyber scams and the associated investigative landscape. My design contribution was centred on making the information and workflows easier to navigate. The project involved a technical domain in which unfamiliar terminology and complex relationships can create friction for users.",
          "The design objective was to help people move through investigative information in a clear, organised way while preserving the context needed to interpret it.",
        ],
      },
      {
        id: "honeypot-secops",
        title: "Honeypot and security operations",
        headline: "Designing interfaces for security monitoring",
        summary:
          "Translating security monitoring requirements into structured workflows across research and engineering teams.",
        paragraphs: [
          "I also contributed to interface design for honeypot and security operations tools at C3iHub. These projects required translating technical requirements into usable interfaces and communicating design decisions across research and engineering teams. My focus was on information hierarchy, structured workflows and how users could navigate complex security-related information.",
        ],
      },
    ],
    sections: [],
    relatedProjects: ["kda-tdr", "van-raam"],
  },

  // =========================================================================
  // 4. KANPUR DEVELOPMENT AUTHORITY — TDR PLATFORM (Flagship #4)
  // =========================================================================
  {
    slug: "kda-tdr",
    name: "Kanpur Development Authority",
    title: "Making a complex government process navigable",
    summary:
      "End-to-end UX/UI design and information architecture for a public-sector Transferable Development Rights (TDR) land-acquisition platform. Delivered more than 80 high-fidelity screens and multi-role journeys within one week for review and development.",
    contextLine: "C3iHub / IIT Kanpur project · UX/UI & information architecture · 2022 – 2024",
    role: "UX/UI design, user flows, information architecture and high-fidelity interfaces",
    organisation: "C3iHub / IIT Kanpur for Kanpur Development Authority",
    period: "2022 – 2024",
    status: "Design deliverables (80+ high-fidelity screens and end-to-end flows)",
    featuredTier: "flagship",
    editorialSpecimen: {
      subject: "Transferable Development Rights (TDR) workflow scope",
      highlights: [
        {
          label: "Domain challenge",
          value: "Public land procurement in exchange for transferable development rights",
        },
        {
          label: "Design scope",
          value: "Multi-role journeys, policy-aligned IA, and screen sequences",
        },
        {
          label: "Delivery constraint",
          value: "80+ high-fidelity screens produced in one week for review and engineering",
        },
      ],
      note: "Redacted screen walkthroughs and role-to-task workflows are available on request.",
    },
    overview: [
      "The Transferable Development Rights (TDR) platform for the Kanpur Development Authority concerned a public-sector process for acquiring land for public needs in exchange for development rights. The challenge was to translate a complex administrative and policy-driven process into a digital experience that could support different user roles.",
      "I worked on the user experience and interface design, mapping the process into structured journeys and screen sequences. The project required close coordination with technical and domain stakeholders, as the interface needed to reflect how the administrative process actually worked rather than simplify it into an inaccurate version of the policy.",
    ],
    sections: [
      {
        id: "policy-to-interface",
        type: "informationArchitecture",
        heading: "From policy requirements to an interface",
        paragraphs: [
          "I approached the work by breaking down the process into steps and considering what information each user needed to understand their current position and next action. That required aligning information architecture, screen structure and the relationships between different roles. The design work involved a large number of related screens rather than isolated pages.",
        ],
      },
      {
        id: "tight-delivery",
        type: "finalUi",
        heading: "Designing under a tight delivery constraint",
        paragraphs: [
          "I produced more than 80 high-fidelity screens within one week for review and development, alongside end-to-end flows and journeys. This experience strengthened my ability to establish consistent design patterns, work with complex requirements and communicate design intent to multidisciplinary stakeholders under time pressure.",
          "The number of screens describes the design delivery, not the number of deployed features or evidence of improved government processing times. The next step in evaluating the experience would be to examine actual task completion, error rates and clarity of status for the different users of the system.",
        ],
      },
    ],
    relatedProjects: ["c3ihub", "homemade"],
  },

  // =========================================================================
  // 5. NADI PULSE — HEALTHCARE MOBILE EXPERIENCE (Additional Featured #5)
  // =========================================================================
  {
    slug: "nadi-pulse",
    name: "Nadi Pulse",
    title: "Bringing structure to a connected Ayurvedic healthcare experience",
    summary:
      "Ecosystem mapping in FigJam, information architecture, wireframes, and 60+ high-fidelity dual-role mobile screens in Figma for Nadi Pulse—uniting a Bluetooth pulse-sensing wristband, patient Dosha diagnostics, and clinical doctor workflows.",
    contextLine: "Nadi Pulse · Connected healthcare IA, dual-role mobile UX/UI & Figma system",
    role: "Information architecture, ecosystem mapping, wireframes, mobile UX/UI (Figma), and implementation contribution",
    organisation: "Nadi Pulse",
    period: "Mobile product",
    status: "FigJam ecosystem & IA, low-fidelity wireframes, 60+ Patient & Doctor Figma screens, and build collaboration",
    featuredTier: "additional",
    hero: {
      src: "/images/nadi-pulse/nadi-pulse-patient-showcase.webp",
      alt: "Four authentic Nadi Pulse patient mobile screens from Figma showing the Vikriti Dosha Health Profile with Yoga and Sports suggestions, a 60-second Check Nadi capture timer, Past Readings with Vata/Pitta/Kapha gauges and multi-channel pulse waveform, and Morning/Afternoon Appointment slot selection.",
      caption:
        "Core patient journey from the final Figma system: Vikriti Dosha overview, guided 60-second Nadi pulse capture, historical multi-channel waveform telemetry, and appointment slot scheduling.",
      width: 1680,
      height: 902,
      surface: "paper",
      layout: "wide",
    },
    overview: [
      "Nadi Pulse is a connected Ayurvedic healthcare platform pairing a wearable pulse-sensing wristband with mobile software for patients, general wellness users, and clinical practitioners. Early requirements spanned diagnostics, educational guidance, appointment scheduling, device pairing, and doctor records—leaving scattered touchpoints without a clear navigation structure.",
      "I started at the ecosystem level in FigJam, mapping how the wristband, patients, Ayurvedic doctors, medical doctors, and practicing student clinicians interact across onboarding and care cycles. From that architecture I progressed through low-fidelity wireframes into more than 60 high-fidelity mobile screens spanning both the Patient and Doctor modules, aligned to engineering tokens and taken into functional implementation.",
    ],
    sections: [
      {
        id: "ecosystem-and-ia",
        type: "informationArchitecture",
        heading: "Mapping a multi-actor hardware-and-care ecosystem",
        paragraphs: [
          "Designing for healthcare breaks down when screens are drawn before role boundaries are defined. In FigJam, I mapped the complete N Pulse ecosystem around the physical wristband and three distinct user groups—Patients and General Users, Ayurvedic and Medical Doctors, and Practicing Ayurvedic Students running supervised test cases—before breaking down real-world edge cases such as a patient registered by a doctor via phone number who opens the app for the first time without a Prakriti baseline.",
        ],
        matrix: {
          title: "Role-based product architecture mapped in FigJam",
          columns: ["Actor group", "Core needs & edge cases", "Architectural structure", "Primary workflows"],
          rows: [
            {
              decision: "Patients & general users",
              implementation: "First-time doctor-registered entry, Prakriti & Vikriti clarity, scheduled remote Nadi tests, lifestyle guidance",
              evidence: "Progressive 3-step intake + non-blocking wristband pairing + calm 5-tab mobile navigation",
              metric: "Health Profile, 60s Check Nadi, Past Readings waveform, Suggestions, Appointments",
            },
            {
              decision: "Ayurvedic & medical doctors",
              implementation: "Adding patients, consecutive remote Nadi tracking, clinical notes, prescriptions, sharing reports externally",
              evidence: "Dedicated Doctor module sharing the same UI grammar with clinical triage density",
              metric: "Appointment queues, Patient clinical profile, Check Nadi & Add, Medical record uploads, Availability",
            },
            {
              decision: "Practicing Ayurvedic students",
              implementation: "Supervised clinical simulations, peer case discussions, mentor capacity limits, 100-test certification path",
              evidence: "Scoped 'Test cases only' patient boundary in the ecosystem map separated from licensed consultations",
              metric: "Supervised test-case readings, educational reference library (Nadi, Jihva, Prakriti)",
            },
          ],
          caption:
            "Distilled directly from the N Pulse FigJam ecosystem diagram and three-column user/doctor/student requirements matrix.",
        },
        media: [
          {
            src: "/images/nadi-pulse/nadi-pulse-ecosystem.webp",
            alt: "Authentic FigJam Ecosystem diagram connecting N Pulse and the Wristband across Patient, Ayurvedic Doctor, Doctor, Practicing Ayurvedic Doctor (Test cases only), and General User roles.",
            caption:
              "Authentic FigJam ecosystem map defining hardware-to-role relationships and separating licensed clinical care from supervised student test cases.",
            width: 1680,
            height: 874,
            surface: "light",
            layout: "standard",
          },
        ],
      },
      {
        id: "wireframes-and-navigation",
        type: "wireframes",
        heading: "Establishing hierarchy through low-fidelity wireframes",
        paragraphs: [
          "Before introducing colour or clinical graphics, I translated the FigJam user flows into low-fidelity structural wireframes for both Patient and Doctor roles. This stage resolved the bottom navigation taxonomy—Home, Search, Wristband, Appointments, and Profile—ensuring that unfamiliar Ayurvedic diagnostic indicators and practical booking tasks never competed for the same visual focus.",
        ],
        media: [
          {
            src: "/images/nadi-pulse/nadi-pulse-wireframes.webp",
            alt: "Four authentic low-fidelity grayscale Figma wireframes for Nadi Pulse showing structural layouts for Home, Wristband/Watch monitoring, Calendar Appointments, and User Profile screens.",
            caption:
              "Low-fidelity Figma wireframes validating screen hierarchy, calendar booking density, and bottom navigation across the Patient module prior to visual styling.",
            width: 1680,
            height: 902,
            surface: "paper",
            layout: "wide",
          },
        ],
      },
      {
        id: "onboarding-and-hardware",
        type: "finalUi",
        heading: "Hardware pairing and progressive patient onboarding",
        paragraphs: [
          "Connected health apps frequently lose first-time users during Bluetooth setup or lengthy medical questionnaires. I separated hardware pairing from profile intake and included an explicit Skip path so users without a wristband nearby—or patients whose phone number was pre-entered by a doctor—could still enter the app cleanly. Profile setup was broken into three short progress-tracked steps: basic identity, tactile biometric sliders (height and weight), and optional medical record uploads.",
        ],
        media: [
          {
            src: "/images/nadi-pulse/nadi-pulse-onboarding-flow.webp",
            alt: "Four authentic Nadi Pulse onboarding screens from Figma showing 3-step NPulse Bluetooth wristband pairing with pink, white, and black hardware renders, Step 1 personal details, Step 2 tactile height and weight sliders, and Step 3 medical record upload.",
            caption:
              "Progressive onboarding sequence: non-blocking 3-step NPulse wristband pairing followed by stepped personal, biometric, and optional medical-record intake.",
            width: 1680,
            height: 902,
            surface: "paper",
            layout: "wide",
          },
        ],
      },
      {
        id: "dual-role-workflows",
        type: "finalUi",
        heading: "Translating Dosha diagnostics across Patient and Doctor workflows",
        paragraphs: [
          "To make traditional Ayurvedic pulse assessment understandable on a mobile screen, I paired colour-coded Vata, Pitta, and Kapha balance rings with a calm neutral canvas (#F3F2F2), clinical teal accents (#009688), a focused 60-second Check Nadi countdown, and multi-channel pulse waveform history—linking diagnostic status directly to practical suggestions across Yoga, Sports, and Diet.",
          "The Doctor module reuses the same visual grammar while reorganising layout density around clinical workflows: verified doctor onboarding, appointment queue management with fast Modify actions, per-patient Dosha breakdowns (Vata, Pitta, Kapha), inline report entry, medical record attachments, and direct Check Nadi & Add / Share result actions.",
        ],
        principles: [
          {
            title: "Separate hardware setup from core entry",
            rule: "Offer guided 3-step Bluetooth pairing for the NPulse wristband while keeping a visible Skip option so pre-registered patients are never blocked from viewing records or appointments.",
            grounding: "Addressed the doctor-registered first-time user edge case documented in the FigJam discovery board.",
          },
          {
            title: "Chunk medical intake into progressive steps",
            rule: "Split personal information, biometric sliders, and optional prior health records across clear 1-of-3 progress steps instead of a single dense intake form.",
            grounding: "Reduced cognitive friction for first-time healthcare users while preserving optional clinical history capture.",
          },
          {
            title: "Make diagnostic signals calm and scannable",
            rule: "Pair Vata, Pitta, and Kapha balance gauges with clear numerical ranges, waveform history, and a single-focus 60-second capture screen rather than dense clinical tables.",
            grounding: "Helped non-specialist patients distinguish current state, capture status, and next action immediately.",
          },
          {
            title: "Unify Patient and Doctor systems on shared tokens",
            rule: "Align both role modules to the same surface palette (#F3F2F2), teal accent (#009688), bottom navigation, and card hierarchy while adapting information density to each role.",
            grounding: "Kept handoff consistent with the engineering token specification and accelerated implementation.",
          },
        ],
        media: [
          {
            src: "/images/nadi-pulse/nadi-pulse-doctor-workflow.webp",
            alt: "Four authentic Nadi Pulse Doctor module screens from Figma showing Welcome Doctor onboarding, Upcoming Appointments queue with 20 appointments and Modify actions, Patient Clinical Profile with Vata/Pitta/Kapha values and report upload, and Doctor 60-second Check Nadi with Show result, Share result, and Add to report controls.",
            caption:
              "Doctor module workflow from the final Figma system: role welcome, appointment triage queue, clinical patient profile with Dosha breakdown and report authoring, and live Nadi capture with result sharing.",
            width: 1680,
            height: 902,
            surface: "paper",
            layout: "wide",
          },
        ],
      },
      {
        id: "reflection-and-validation",
        type: "reflection",
        heading: "Engineering alignment and next validation steps",
        paragraphs: [
          "Working directly from client palette tokens (scaffold #F3F2F2, teal accent #009688, hairline #D4D4D4, field fill #E5E6E6) and contributing to implementation beyond static Figma frames reinforced how tightly information architecture and engineering structure reinforce one another in healthcare software.",
          "Because clinical rollout data was outside the scope of my design deliverable, no adoption or medical outcome metrics are claimed here. The logical next evaluation step would test first-time Bluetooth wristband pairing success, comprehension of Prakriti versus Vikriti indicators among new patients, and consultation documentation speed with practising Ayurvedic clinicians.",
        ],
      },
    ],
    relatedProjects: ["axal-power", "homemade"],
  },

  // =========================================================================
  // 6. AXAL POWER — DIGITAL DESIGN FOR ENERGY TECHNOLOGY (Additional Featured #6)
  // =========================================================================
  {
    slug: "axal-power",
    name: "AXAL Power",
    title: "Making energy technology easier to understand",
    summary:
      "Public website structure, navigation, visual hierarchy, and responsive layouts designed during a UI/UX internship at AXAL Power B.V., helping prospective customers understand EV charging technology without technical overwhelm.",
    contextLine: "AXAL Power B.V., Enschede · UI/UX Design Intern · Apr – Aug 2025",
    role: "UI/UX Design Intern",
    organisation: "AXAL Power B.V., Enschede",
    period: "April – August 2025",
    status: "Public website design contribution",
    featuredTier: "additional",
    editorialSpecimen: {
      subject: "AXAL Power public web experience",
      highlights: [
        {
          label: "Design focus",
          value: "Page structure, product navigation, technical visual hierarchy, responsive layouts",
        },
        {
          label: "Context",
          value: "Clean-energy EV charging business serving varied technical familiarity levels",
        },
      ],
      note: "Selected responsive desktop and mobile design artifacts are available on request.",
    },
    overview: [
      "At AXAL Power, I worked on the digital experience for a clean-energy technology business. The website needed to communicate electric vehicle charging products and technical information to prospective customers who might have different levels of familiarity with the technology.",
      "I contributed to the design of the public website, focusing on page structure, navigation, visual hierarchy, interface design and responsive layouts. The work involved understanding stakeholder requirements and translating them into a digital experience that presented the company's products clearly.",
    ],
    sections: [
      {
        id: "technical-detail-and-clarity",
        type: "finalUi",
        heading: "Balancing technical detail and visual clarity",
        paragraphs: [
          "An energy technology website must do more than look polished. It needs to make it possible for a visitor to understand the product range, locate relevant information and decide whether to explore further. The design challenge was to organise technical content without overwhelming people at the first point of contact.",
          "I explored how information hierarchy and consistent interface patterns could support this journey. Working in a technical business environment strengthened my appreciation for how product communication, visual design and practical customer needs connect.",
        ],
      },
    ],
    links: [
      {
        label: "Visit axalpower.com",
        href: "https://axalpower.com/",
        external: true,
        trackAction: "EXTERNAL_LINK",
      },
    ],
    relatedProjects: ["nadi-pulse", "kda-tdr"],
  },

  // =========================================================================
  // ARCHIVE PROJECTS (Accessible without overwhelming the homepage)
  // =========================================================================
  {
    slug: "homemade-chefs",
    name: "Homemade Chefs",
    title: "Chef experience and public platform website",
    summary:
      "Explored the chef and operational side of Homemade to connect meal preparation workflows with customer ordering, alongside contributing to a public-facing website for the Homemade Chefs platform.",
    contextLine: "Homemade B.V., Enschede · Operational UX & web design · 2024 – 2026",
    role: "UI/UX design and web contribution",
    organisation: "Homemade B.V.",
    period: "2024 – 2026",
    status: "Operational exploration and website contribution",
    featuredTier: "archive",
    overview: [
      "Alongside the consumer ordering experience, I explored the chef and operational side of Homemade. This work focused on connecting the needs of people preparing meals with the customer-facing journey. I also contributed to a public-facing website for the Homemade Chefs platform.",
    ],
    sections: [],
    relatedProjects: ["homemade"],
  },
  {
    slug: "vyantraa",
    name: "Vyantraa",
    title: "Digital experience for a technology consultancy",
    summary:
      "Designed a website experience for Vyantraa, a technology and engineering consultancy, structuring its services and domain expertise through a clear layout and visual hierarchy.",
    contextLine: "Vyantraa · Web architecture & UI design",
    role: "Web UX/UI design",
    organisation: "Vyantraa",
    period: "Consultancy website",
    status: "Website structure and visual hierarchy",
    featuredTier: "archive",
    overview: [
      "I designed a digital experience for Vyantraa, a technology and engineering consultancy, focusing on how its services and expertise could be communicated through a clear website structure and visual hierarchy.",
    ],
    sections: [],
    relatedProjects: ["axal-power"],
  },
  {
    slug: "brang",
    name: "Brang",
    title: "Web and mobile product design",
    summary:
      "Progressed from internship work into a UX Lead role with an Australia-based remote team, creating user flows, wireframes, and high-fidelity interfaces for web and mobile products.",
    contextLine: "Brang (Remote, Australia) · User Experience Lead · Nov 2021 – May 2022",
    role: "User Experience Lead",
    organisation: "Brang",
    period: "November 2021 – May 2022",
    status: "Remote product design role",
    featuredTier: "archive",
    overview: [
      "At Brang, I progressed from internship experience into a UX lead role with an Australia-based remote team. I worked on user flows, wireframes and high-fidelity interfaces for web and mobile products, translating requirements into design artifacts that supported collaboration and implementation.",
    ],
    sections: [],
    relatedProjects: ["superworld"],
  },
  {
    slug: "superworld",
    name: "SuperWorld",
    title: "Early product design internship",
    summary:
      "Contributed user flows, interface concepts, and interactive prototypes for web and mobile initiatives during a remote UI/UX internship with a US-based distributed team.",
    contextLine: "SuperWorld (Remote, United States) · UI/UX Design Intern · Feb – Oct 2021",
    role: "User Interface & User Experience Designer (Intern)",
    organisation: "SuperWorld",
    period: "February – October 2021",
    status: "Remote internship role",
    featuredTier: "archive",
    overview: [
      "During my remote UI/UX internship at SuperWorld, I contributed user flows, interface concepts and interactive prototypes for digital product initiatives. This was an early opportunity to develop my approach to designing web and mobile experiences in a distributed team.",
    ],
    sections: [],
    relatedProjects: ["brang"],
  },
];

// Build-time integrity validation: ensure unique slugs across all projects
const seenSlugs = new Set<string>();
for (const project of PORTFOLIO_PROJECTS) {
  if (seenSlugs.has(project.slug)) {
    throw new Error(`Duplicate project slug detected: ${project.slug}`);
  }
  seenSlugs.add(project.slug);
}

export const FLAGSHIP_PROJECTS = PORTFOLIO_PROJECTS.filter((p) => p.featuredTier === "flagship");
export const ADDITIONAL_PROJECTS = PORTFOLIO_PROJECTS.filter((p) => p.featuredTier === "additional");
export const ARCHIVE_PROJECTS = PORTFOLIO_PROJECTS.filter((p) => p.featuredTier === "archive");

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
}
