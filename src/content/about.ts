export interface ExperienceRecord {
  organisation: string;
  role: string;
  period: string;
  location: string;
  note?: string;
}

export interface EducationRecord {
  institution: string;
  credential: string;
  period: string;
  location: string;
}

export const ABOUT_CONTENT = {
  headline: "I enjoy working where design meets technology.",
  leadParagraphs: [
    "I'm Rajayogi Nandina, a product designer based in Almere, the Netherlands. My background in Computer Science and Engineering and my Master's in Interaction Technology at the University of Twente have shaped the way I approach design: I want to understand both the person using a product and the technology behind it.",
    "My experience spans cybersecurity applications, government workflows, consumer mobile experiences, energy technology and augmented reality. I enjoy working through unfamiliar problems, collaborating with technical teams and turning research into interfaces and functional prototypes that people can actually interact with.",
    "For me, good design is not just about how an interface looks. It is about how clearly a product communicates, how it fits into someone's workflow and how confidently people can use it.",
  ],
  backgroundNarrative: {
    heading: "From computer science to interaction technology",
    paragraphs: [
      "Working and studying across India, the United States, and the Netherlands taught me to stay curious in unfamiliar domains rather than relying on assumptions. Starting in Computer Science gave me fluency in how software systems are structured, where technical constraints actually sit, and how to collaborate directly with engineers without losing design intent.",
      "Completing my Master's in Interaction Technology at the University of Twente deepened that foundation with empirical user research, human-machine interaction, and behavioural design. Whether mapping a public-sector land platform, structuring cybersecurity workflows at IIT Kanpur, or evaluating XR hoist assistance with assembly workers, I prefer testing ideas through tangible prototypes and honest evidence.",
      "Alongside building custom Figma design systems from scratch, I have hands-on experience working with established enterprise ecosystems including SAP Fiori, SAP UI kits, and ServiceNow UI kits, translating complex operational workflows cleanly into platform-native patterns and accessible component standards.",
    ],
  },
  capabilities: [
    {
      area: "Design systems & enterprise UI kits",
      details:
        "Figma Variables, Auto Layout and Slots, Universal Design System, SAP Fiori, SAP UI kits, and ServiceNow UI kits",
    },
    {
      area: "Product & interaction design",
      details:
        "Interaction design, user flows, information architecture, wireframing, high-fidelity UI, responsive web and mobile, and accessibility",
    },
    {
      area: "User research & evaluation",
      details:
        "Interviews, journey mapping, moderated usability testing, thematic analysis, and statistical analysis (R and SPSS)",
    },
    {
      area: "Prototyping & technical tools",
      details:
        "Figma, FigJam, Adobe Creative Suite, React Native, Next.js, HTML, CSS, Unity, and Meta Quest 3",
    },
  ],
  aiWorkflow: {
    heading: "How I work with AI",
    body: "I use different AI tools depending on the problem. ChatGPT supports my research, language and critical review; Claude helps me explore complex requirements and analytical alternatives; and Google Antigravity helps me develop, test and refine functional prototypes. My computer science background helps me assess technical feasibility and critically evaluate generated outputs. I retain responsibility for design decisions, privacy, security considerations and the final experience. I treat AI as a tool for exploration and implementation, not as a substitute for user evidence or design judgment.",
  },
  experience: [
    {
      organisation: "Homemade B.V.",
      role: "Project-based UI/UX Designer",
      period: "Sep 2024 – Feb 2026",
      location: "Enschede, the Netherlands",
    },
    {
      organisation: "AXAL Power B.V.",
      role: "UI/UX Design Intern",
      period: "Apr – Aug 2025",
      location: "Enschede, the Netherlands",
    },
    {
      organisation: "IIT Kanpur",
      role: "Visiting Project Research Engineer",
      period: "Aug 2022 – Jun 2024",
      location: "Kanpur, India",
    },
    {
      organisation: "C3iHub, IIT Kanpur",
      role: "User Experience Specialist",
      period: "Jul 2022 – Jun 2024",
      location: "Kanpur, India",
    },
    {
      organisation: "Brang",
      role: "User Experience Lead",
      period: "Nov 2021 – May 2022",
      location: "Remote (Australia)",
    },
    {
      organisation: "SuperWorld",
      role: "UI/UX Designer (Intern)",
      period: "Feb – Oct 2021",
      location: "Remote (United States)",
    },
  ] as ExperienceRecord[],
  education: [
    {
      institution: "University of Twente",
      credential: "MSc in Interaction Technology (Completed)",
      period: "2024 – 2026",
      location: "Enschede, the Netherlands",
    },
    {
      institution: "Koneru Lakshmaiah University (KLU)",
      credential: "Engineering (Computer Science & Engineering)",
      period: "Completed Jul 2023",
      location: "India",
    },
    {
      institution: "University of Illinois at Chicago",
      credential: "Undergraduate study (2 years)",
      period: "Aug 2017 – Dec 2019",
      location: "Chicago, United States",
    },
    {
      institution: "Awwwards Academy",
      credential: "Memorable UI Design for Interactive Experiences",
      period: "Dec 2023",
      location: "Certificate",
    },
  ] as EducationRecord[],
};
