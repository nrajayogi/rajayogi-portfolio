import type { Metadata } from "next";
import Link from "next/link";
import { ARCHIVE_PROJECTS } from "@/content/projects";

export const metadata: Metadata = {
  title: "Archive",
  description:
    "Additional verified product design, web design, and early career work by Rajayogi Nandina.",
  alternates: {
    canonical: "/work/archive",
  },
};

export default function ArchivePage() {
  return (
    <main className="bg-[#F5F4EF] text-[#171717] pb-20 md:pb-28">
      <div className="editorial-container pt-12 md:pt-16">
        <div className="mb-8">
          <Link
            href="/#work"
            className="inline-flex items-center min-h-[44px] text-[16px] text-[#555555] hover:text-[#171717] transition-colors duration-150"
          >
            ← Back to selected work
          </Link>
        </div>

        <header className="pb-12 border-b border-[#D8D7D1] space-y-4">
          <h1 className="type-page-title text-[#171717] max-w-[760px]">Archive</h1>
          <p className="type-body-secondary max-w-[760px]">
            Additional verified web, operational, and early product design projects preserved alongside the flagship case studies.
          </p>
        </header>

        <div className="divide-y divide-[#D8D7D1]">
          {ARCHIVE_PROJECTS.map((project) => (
            <section
              key={project.slug}
              id={project.slug}
              className="scroll-mt-24 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12"
            >
              <div className="lg:col-span-4 space-y-2">
                <h2 className="type-project-title text-[#171717]">{project.name}</h2>
                <p className="type-meta text-[#555555]">{project.role}</p>
                <p className="type-meta text-[#555555]">{project.period}</p>
              </div>

              <div className="lg:col-span-8 max-w-[740px] space-y-4">
                <h3 className="text-[20px] font-medium text-[#171717]">{project.title}</h3>
                {project.overview.map((p, idx) => (
                  <p key={idx} className="type-body">
                    {p}
                  </p>
                ))}
                <p className="type-meta text-[#555555] pt-2">Status: {project.status}</p>
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
