import Link from "next/link";

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="scroll-mt-24 border-t border-[#D8D7D1] bg-[#F5F4EF] text-[#171717]"
    >
      <div className="editorial-container py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start">
          {/* Left column: Direct editorial closing invitation */}
          <div className="md:col-span-6 lg:col-span-7 space-y-4">
            <h2 className="type-section-heading text-[#171717]">Let&apos;s talk.</h2>
            <p className="type-body-secondary max-w-[520px]">
              Open to product design, UX research, and interaction design roles across digital products, enterprise systems, and emerging interaction domains.
            </p>
            <p className="type-meta text-[#555555]">Almere, the Netherlands</p>
          </div>

          {/* Right column: Clean direct contact channels */}
          <div className="md:col-span-6 lg:col-span-5 flex flex-col gap-3 md:pt-2">
            <a
              href="mailto:rajayogi2000@gmail.com"
              data-track-action="CONTACT_CLICK"
              data-track-title="Footer Email Link"
              className="inline-flex items-center min-h-[44px] w-fit text-[18px] md:text-[20px] font-medium text-[#171717] editorial-link"
            >
              rajayogi2000@gmail.com
            </a>

            <a
              href="https://www.linkedin.com/in/rajayogi-nandina/"
              target="_blank"
              rel="noopener noreferrer"
              data-track-action="LINKEDIN_CLICK"
              data-track-title="Footer LinkedIn Link"
              className="inline-flex items-center min-h-[44px] w-fit text-[18px] md:text-[20px] text-[#171717] editorial-link"
            >
              LinkedIn
            </a>

            <a
              href="/Rajayogi_Nandina_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              data-track-action="RESUME_DOWNLOAD"
              data-track-title="Footer Résumé PDF"
              className="inline-flex items-center min-h-[44px] w-fit text-[18px] md:text-[20px] text-[#171717] editorial-link"
            >
              View résumé (PDF)
            </a>
          </div>
        </div>

        {/* Minimal bottom colophon */}
        <div className="mt-14 pt-6 border-t border-[#D8D7D1] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[16px] text-[#555555]">
          <p>© 2026 Rajayogi Nandina</p>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-4 sm:gap-6">
            <Link
              href="/#work"
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-1 hover:text-[#171717] transition-colors duration-150"
            >
              Work
            </Link>
            <Link
              href="/ai-workspace"
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-1 hover:text-[#171717] transition-colors duration-150"
            >
              AI Workspace
            </Link>
            <Link
              href="/work/archive"
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-1 hover:text-[#171717] transition-colors duration-150"
            >
              Archive
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-1 hover:text-[#171717] transition-colors duration-150"
            >
              About
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
