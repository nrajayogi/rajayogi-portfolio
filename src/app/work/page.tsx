import type { Metadata } from "next";
import Link from "next/link";
import {
  FLAGSHIP_PROJECTS,
  ADDITIONAL_PROJECTS,
  ARCHIVE_PROJECTS,
} from "@/content/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected product design, UX research, interaction design, and prototyping projects by Rajayogi Nandina.",
  alternates: {
    canonical: "/work",
  },
};

export default function WorkIndexPage() {
  return (
    <main className="bg-[#F5F4EF] text-[#171717] pb-20 md:pb-28">
      <div className="editorial-container pt-12 md:pt-16 space-y-16">
        <header className="max-w-[760px] space-y-4">
          <h1 className="type-page-title text-[#171717]">Selected work</h1>
          <p className="type-body-secondary">
            Product design, UX research, design systems, and functional prototyping across industrial XR, consumer mobility, cybersecurity, civic platforms, healthcare, and clean energy.
          </p>
        </header>

        <section aria-labelledby="flagship-list-heading" className="space-y-6">
          <h2 id="flagship-list-heading" className="type-section-heading text-[#171717]">
            Flagship case studies
          </h2>
          <ul className="divide-y divide-[#D8D7D1] border-t border-b border-[#D8D7D1]">
            {FLAGSHIP_PROJECTS.map((project) => (
              <li key={project.slug} className="py-7">
                <Link
                  href={`/work/${project.slug}`}
                  className="group grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-baseline"
                >
                  <div className="lg:col-span-5 space-y-1">
                    <span className="text-[16px] text-[#555555] block">{project.name}</span>
                    <span className="type-project-title text-[#171717] group-hover:text-[#244BFF] transition-colors duration-150 block">
                      {project.title}
                    </span>
                  </div>
                  <div className="lg:col-span-7 space-y-2">
                    <p className="type-body-secondary">{project.summary}</p>
                    <p className="type-meta text-[#555555]">{project.contextLine}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="additional-list-heading" className="space-y-6">
          <h2 id="additional-list-heading" className="type-section-heading text-[#171717]">
            Additional featured work
          </h2>
          <ul className="divide-y divide-[#D8D7D1] border-t border-b border-[#D8D7D1]">
            {ADDITIONAL_PROJECTS.map((project) => (
              <li key={project.slug} className="py-7">
                <Link
                  href={`/work/${project.slug}`}
                  className="group grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-baseline"
                >
                  <div className="lg:col-span-5 space-y-1">
                    <span className="text-[16px] text-[#555555] block">{project.name}</span>
                    <span className="type-project-title text-[#171717] group-hover:text-[#244BFF] transition-colors duration-150 block">
                      {project.title}
                    </span>
                  </div>
                  <div className="lg:col-span-7 space-y-2">
                    <p className="type-body-secondary">{project.summary}</p>
                    <p className="type-meta text-[#555555]">{project.contextLine}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="archive-list-heading" className="space-y-6">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="archive-list-heading" className="type-section-heading text-[#171717]">
              Archive
            </h2>
            <Link href="/work/archive" className="text-[16px] font-medium editorial-link">
              Open archive page
            </Link>
          </div>
          <ul className="divide-y divide-[#D8D7D1] border-t border-b border-[#D8D7D1]">
            {ARCHIVE_PROJECTS.map((project) => (
              <li key={project.slug} className="py-5">
                <Link
                  href={`/work/archive#${project.slug}`}
                  className="group grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
                >
                  <span className="md:col-span-3 text-[18px] font-medium text-[#171717] group-hover:text-[#244BFF]">
                    {project.name}
                  </span>
                  <span className="md:col-span-6 text-[16px] text-[#555555]">
                    {project.summary}
                  </span>
                  <span className="md:col-span-3 text-[16px] text-[#555555] md:text-right">
                    {project.period}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
