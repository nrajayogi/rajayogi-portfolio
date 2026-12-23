import type { Metadata } from "next";
import Link from "next/link";
import { ABOUT_CONTENT } from "@/content/about";

export const metadata: Metadata = {
  title: "About",
  description:
    "Rajayogi Nandina, product designer based in Almere, the Netherlands. Background in Computer Science & Engineering and MSc in Interaction Technology at the University of Twente.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <main className="bg-[#F5F4EF] text-[#171717] pb-20 md:pb-28">
      <div className="editorial-container pt-12 md:pt-16">
        {/* Opening Headline — full-width hairline unifying the 12-column grid */}
        <header className="pb-12 md:pb-16 border-b border-[#D8D7D1]">
          <h1 className="type-page-title text-[#171717] max-w-[880px]">{ABOUT_CONTENT.headline}</h1>
        </header>

        {/* Pure Typographic Narrative + Calm Fact Column (portrait slot ready when real photo is supplied) */}
        <section
          aria-label="Personal narrative"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 py-12 md:py-16 border-b border-[#D8D7D1]"
        >
          <div className="lg:col-span-8 max-w-[740px] space-y-12">
            <div className="space-y-5">
              {ABOUT_CONTENT.leadParagraphs.map((paragraph, idx) => (
                <p key={idx} className="type-body">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="space-y-5 pt-2">
              <h2 className="type-section-heading text-[#171717]">
                {ABOUT_CONTENT.backgroundNarrative.heading}
              </h2>
              {ABOUT_CONTENT.backgroundNarrative.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="type-body">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="space-y-5 pt-2">
              <h2 className="type-section-heading text-[#171717]">
                {ABOUT_CONTENT.aiWorkflow.heading}
              </h2>
              <p className="type-body">{ABOUT_CONTENT.aiWorkflow.body}</p>
              <div>
                <Link
                  href="/ai-workspace"
                  className="inline-flex items-center min-h-[44px] text-[16px] font-medium text-[#171717] editorial-link"
                >
                  Explore My AI Workspace
                </Link>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-8 lg:pt-1">
            <dl className="space-y-6 text-[16px] border-t lg:border-t-0 lg:border-l border-[#D8D7D1] pt-8 lg:pt-0 lg:pl-8">
              <div>
                <dt className="text-[#555555] mb-1">Location</dt>
                <dd className="text-[#171717]">Almere, the Netherlands</dd>
              </div>
              <div>
                <dt className="text-[#555555] mb-1">Practice</dt>
                <dd className="text-[#171717]">
                  Product design, UX research, design systems, and functional prototyping
                </dd>
              </div>
              <div>
                <dt className="text-[#555555] mb-1">Enterprise UI kits</dt>
                <dd className="text-[#171717]">
                  SAP Fiori, SAP UI kits, and ServiceNow UI kits
                </dd>
              </div>
              <div>
                <dt className="text-[#555555] mb-1">Education</dt>
                <dd className="text-[#171717]">
                  MSc Interaction Technology, University of Twente (2026); Computer Science &amp; Engineering, KLU (2023)
                </dd>
              </div>
              <div>
                <dt className="text-[#555555] mb-1">Languages</dt>
                <dd className="text-[#171717]">
                  English (professional), Telugu (native), Dutch (beginner), Hindi (basic)
                </dd>
              </div>
              <div className="pt-2 space-y-2">
                <div>
                  <a
                    href="/Rajayogi_Nandina_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track-action="RESUME_VIEW"
                    data-track-title="About Résumé Link"
                    className="inline-flex items-center min-h-[44px] font-medium editorial-link"
                  >
                    View résumé (PDF)
                  </a>
                </div>
                <div>
                  <Link
                    href="/#work"
                    className="inline-flex items-center min-h-[44px] text-[#555555] hover:text-[#171717] transition-colors duration-150"
                  >
                    Explore selected work →
                  </Link>
                </div>
              </div>
            </dl>
          </aside>
        </section>

        {/* Reverse-Chronological Experience List (plain, scannable, no tiny timeline) */}
        <section
          aria-labelledby="experience-heading"
          className="py-12 md:py-16 border-b border-[#D8D7D1]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 id="experience-heading" className="type-section-heading text-[#171717]">
                Experience
              </h2>
            </div>

            <div className="lg:col-span-8">
              <ul className="divide-y divide-[#D8D7D1] border-t border-b border-[#D8D7D1]">
                {ABOUT_CONTENT.experience.map((item) => (
                  <li
                    key={`${item.organisation}-${item.period}`}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                  >
                    <div className="sm:col-span-7">
                      <p className="text-[18px] font-medium text-[#171717]">{item.organisation}</p>
                      <p className="text-[16px] text-[#555555] mt-0.5">{item.role}</p>
                    </div>
                    <div className="sm:col-span-5 sm:text-right">
                      <p className="text-[16px] text-[#171717]">{item.period}</p>
                      <p className="text-[16px] text-[#555555] mt-0.5">{item.location}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Design Systems & Capabilities Ledger */}
        <section
          aria-labelledby="capabilities-heading"
          className="py-12 md:py-16 border-b border-[#D8D7D1]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 id="capabilities-heading" className="type-section-heading text-[#171717]">
                Capabilities &amp; systems
              </h2>
            </div>

            <div className="lg:col-span-8">
              <dl className="divide-y divide-[#D8D7D1] border-t border-b border-[#D8D7D1]">
                {ABOUT_CONTENT.capabilities.map((cap) => (
                  <div
                    key={cap.area}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-6 items-baseline"
                  >
                    <dt className="sm:col-span-4 text-[17px] font-medium text-[#171717]">
                      {cap.area}
                    </dt>
                    <dd className="sm:col-span-8 text-[16px] text-[#555555] leading-[1.6]">
                      {cap.details}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Education */}
        <section aria-labelledby="education-heading" className="pt-12 md:pt-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 id="education-heading" className="type-section-heading text-[#171717]">
                Education
              </h2>
            </div>

            <div className="lg:col-span-8">
              <ul className="divide-y divide-[#D8D7D1] border-t border-b border-[#D8D7D1]">
                {ABOUT_CONTENT.education.map((edu) => (
                  <li
                    key={`${edu.institution}-${edu.period}`}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                  >
                    <div className="sm:col-span-7">
                      <p className="text-[18px] font-medium text-[#171717]">{edu.institution}</p>
                      <p className="text-[16px] text-[#555555] mt-0.5">{edu.credential}</p>
                    </div>
                    <div className="sm:col-span-5 sm:text-right">
                      <p className="text-[16px] text-[#171717]">{edu.period}</p>
                      <p className="text-[16px] text-[#555555] mt-0.5">{edu.location}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
