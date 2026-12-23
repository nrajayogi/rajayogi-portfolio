import Image from "next/image";
import Link from "next/link";
import { ARCHIVE_PROJECTS, getProjectBySlug } from "@/content/projects";

export function HomeSections() {
  const vanRaam = getProjectBySlug("van-raam")!;
  const homemade = getProjectBySlug("homemade")!;
  const designSystem = getProjectBySlug("universal-design-system")!;
  const c3ihub = getProjectBySlug("c3ihub")!;
  const kdaTdr = getProjectBySlug("kda-tdr")!;
  const nadiPulse = getProjectBySlug("nadi-pulse")!;
  const axalPower = getProjectBySlug("axal-power")!;

  return (
    <>
      {/* 2. SELECTED WORK — Continuous editorial composition flowing directly from hero */}
      <section
        id="work"
        aria-labelledby="selected-work-heading"
        className="scroll-mt-[72px] border-t border-[#D8D7D1]"
      >
        <div className="editorial-container pt-14 pb-16 md:pt-20 md:pb-24">
          <div className="mb-8 md:mb-10">
            <h2 id="selected-work-heading" className="type-section-heading text-[#171717]">
              Selected work
            </h2>
          </div>

          {/* 2A. IMMERSIVE LEAD FEATURE: Van Raam: Lift Me Up */}
          <article className="group relative pb-14 md:pb-20 border-b border-[#D8D7D1]">
            <div className="w-full overflow-hidden rounded-[4px] border border-[#D8D7D1] bg-[#ECEBE4] aspect-[16/9] max-h-[580px] relative">
              {vanRaam.hero && (
                <Image
                  src={vanRaam.hero.src}
                  alt={vanRaam.hero.alt}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 92vw, 1152px"
                  className="object-cover object-center transition-transform duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.015]"
                />
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 mt-6 md:mt-8 items-start">
              <div className="lg:col-span-5 space-y-2">
                <p className="type-meta text-[#555555]">{vanRaam.name}</p>
                <h3 className="type-project-title text-[#171717]">
                  <Link
                    href={`/work/${vanRaam.slug}`}
                    className="after:absolute after:inset-0 group-hover:text-[#244BFF] transition-colors duration-150 focus-visible:outline-none focus-visible:underline focus-visible:decoration-[#244BFF] focus-visible:decoration-2 focus-visible:underline-offset-[5px]"
                  >
                    {vanRaam.title}
                  </Link>
                </h3>
              </div>

              <div className="lg:col-span-7 space-y-3">
                <p className="type-body-secondary">{vanRaam.summary}</p>
                <p className="type-meta text-[#555555]">{vanRaam.contextLine}</p>
              </div>
            </div>
          </article>

          {/* 2B. ASYMMETRIC TWO-COLUMN PAIR: Homemade (7 cols) + IIT Kanpur C3iHub (5 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 py-14 md:py-20 border-b border-[#D8D7D1] items-start">
            {/* Left: Homemade */}
            <article className="lg:col-span-7 group relative space-y-5">
              <div className="w-full overflow-hidden rounded-[4px] border border-[#D8D7D1] bg-[#ECEBE4]">
                {homemade.hero && (
                  <Image
                    src={homemade.hero.src}
                    alt={homemade.hero.alt}
                    width={homemade.hero.width}
                    height={homemade.hero.height}
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    className="w-full h-auto block transition-transform duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.015]"
                  />
                )}
              </div>

              <div className="space-y-3 pt-1">
                <p className="type-meta text-[#555555]">{homemade.name}</p>
                <h3 className="type-project-title text-[#171717]">
                  <Link
                    href={`/work/${homemade.slug}`}
                    className="after:absolute after:inset-0 group-hover:text-[#244BFF] transition-colors duration-150 focus-visible:outline-none focus-visible:underline focus-visible:decoration-[#244BFF] focus-visible:decoration-2 focus-visible:underline-offset-[5px]"
                  >
                    {homemade.title}
                  </Link>
                </h3>
                <p className="type-body-secondary max-w-[620px]">{homemade.summary}</p>
                <p className="type-meta text-[#555555]">{homemade.contextLine}</p>
              </div>
            </article>

            {/* Right: IIT Kanpur C3iHub cybersecurity collection with editorial cover and subproject links */}
            <article className="lg:col-span-5 flex flex-col justify-between space-y-6">
              {c3ihub.hero && (
                <Link
                  href={`/work/${c3ihub.slug}`}
                  className="group/c3i block w-full overflow-hidden rounded-[4px] border border-[#D8D7D1] bg-[#ECEBE4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244BFF]"
                >
                  <Image
                    src={c3ihub.hero.src}
                    alt={c3ihub.hero.alt}
                    width={c3ihub.hero.width}
                    height={c3ihub.hero.height}
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="w-full h-auto block transition-transform duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover/c3i:scale-[1.015]"
                  />
                </Link>
              )}

              <div className="space-y-3">
                <p className="type-meta text-[#555555]">{c3ihub.name}</p>
                <h3 className="type-project-title text-[#171717]">
                  <Link
                    href={`/work/${c3ihub.slug}`}
                    className="hover:text-[#244BFF] transition-colors duration-150 underline decoration-transparent hover:decoration-[#244BFF] underline-offset-[5px]"
                  >
                    {c3ihub.title}
                  </Link>
                </h3>
                <p className="type-body-secondary">{c3ihub.summary}</p>
                <p className="type-meta text-[#555555]">{c3ihub.contextLine}</p>
              </div>

              <ul className="divide-y divide-[#D8D7D1] border-t border-b border-[#D8D7D1]">
                {(c3ihub.subProjects || []).map((sub) => (
                  <li key={sub.id}>
                    <Link
                      href={`/work/${c3ihub.slug}#${sub.id}`}
                      className="group/sub flex items-baseline justify-between gap-4 py-3.5 transition-colors duration-150"
                    >
                      <span className="text-[16px] font-medium text-[#171717] group-hover/sub:text-[#244BFF]">
                        {sub.title}
                      </span>
                      <span className="text-[15px] text-[#555555] shrink-0 group-hover/sub:text-[#244BFF]">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          {/* 2C. ARCHITECTURAL SYSTEMS FEATURE: Universal Design System v0.1 Lo-Fi */}
          <article className="group relative py-14 md:py-20 border-b border-[#D8D7D1]">
            <div className="w-full overflow-hidden rounded-[4px] border border-[#D8D7D1] bg-[#ECEBE4]">
              {designSystem.hero && (
                <Image
                  src={designSystem.hero.src}
                  alt={designSystem.hero.alt}
                  width={designSystem.hero.width}
                  height={designSystem.hero.height}
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 92vw, 1152px"
                  className="w-full h-auto block transition-transform duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.015]"
                />
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mt-7 md:mt-9 items-start">
              <div className="lg:col-span-5 space-y-3">
                <p className="type-meta text-[#555555]">{designSystem.name}</p>
                <h3 className="type-project-title text-[#171717]">
                  <Link
                    href={`/work/${designSystem.slug}`}
                    className="after:absolute after:inset-0 group-hover:text-[#244BFF] transition-colors duration-150 focus-visible:outline-none focus-visible:underline focus-visible:decoration-[#244BFF] focus-visible:decoration-2 focus-visible:underline-offset-[5px]"
                  >
                    {designSystem.title}
                  </Link>
                </h3>
                <p className="type-meta text-[#555555] pt-1">{designSystem.contextLine}</p>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <p className="type-body-secondary">{designSystem.summary}</p>

                <dl className="divide-y divide-[#D8D7D1] border-t border-b border-[#D8D7D1]">
                  <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline">
                    <dt className="sm:col-span-4 text-[16px] font-medium text-[#171717]">
                      System inventory
                    </dt>
                    <dd className="sm:col-span-8 text-[16px] text-[#555555] leading-[1.55]">
                      650 component families (910 symbols), 3-tier Figma Variables, 19 UX workflows, and 30 Desktop + Mobile page templates.
                    </dd>
                  </div>
                  <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline">
                    <dt className="sm:col-span-4 text-[16px] font-medium text-[#171717]">
                      Company value
                    </dt>
                    <dd className="sm:col-span-8 text-[16px] text-[#555555] leading-[1.55]">
                      Brand-agnostic semantic tokens adapt to any company identity and pair cleanly with enterprise workflows (including teams standardizing on SAP Fiori and ServiceNow UI kits).
                    </dd>
                  </div>
                  <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline">
                    <dt className="sm:col-span-4 text-[16px] font-medium text-[#171717]">
                      Indicative turnaround
                    </dt>
                    <dd className="sm:col-span-8 text-[16px] text-[#555555] leading-[1.55]">
                      0.5–1 day for a 3–5 screen feature flow, 2–3 days for a testable prototype, and 4–6 days for an MVP architecture once scope aligns.
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </article>

          {/* 2D. SPLIT HORIZONTAL FEATURE: Kanpur Development Authority — TDR */}
          <article className="group relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-14 md:pt-20 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="type-meta text-[#555555]">{kdaTdr.name}</p>
              <h3 className="type-project-title text-[#171717]">
                <Link
                  href={`/work/${kdaTdr.slug}`}
                  className="after:absolute after:inset-0 group-hover:text-[#244BFF] transition-colors duration-150 focus-visible:outline-none focus-visible:underline focus-visible:decoration-[#244BFF] focus-visible:decoration-2 focus-visible:underline-offset-[5px]"
                >
                  {kdaTdr.title}
                </Link>
              </h3>
              <p className="type-body-secondary">{kdaTdr.summary}</p>
              <p className="type-meta text-[#555555]">{kdaTdr.contextLine}</p>
            </div>

            <div className="lg:col-span-7 space-y-6">
              {kdaTdr.hero && (
                <div className="w-full overflow-hidden rounded-[4px] border border-[#D8D7D1] bg-[#ECEBE4]">
                  <Image
                    src={kdaTdr.hero.src}
                    alt={kdaTdr.hero.alt}
                    width={kdaTdr.hero.width}
                    height={kdaTdr.hero.height}
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    className="w-full h-auto block transition-transform duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.015]"
                  />
                </div>
              )}

              <dl className="divide-y divide-[#D8D7D1] border-t border-b border-[#D8D7D1]">
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline">
                  <dt className="sm:col-span-4 text-[16px] font-medium text-[#171717]">
                    Policy structure
                  </dt>
                  <dd className="sm:col-span-8 text-[16px] text-[#555555] leading-[1.55]">
                    Preserved administrative accuracy across land acquisition and development rights issuance.
                  </dd>
                </div>
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline">
                  <dt className="sm:col-span-4 text-[16px] font-medium text-[#171717]">
                    Multi-role IA
                  </dt>
                  <dd className="sm:col-span-8 text-[16px] text-[#555555] leading-[1.55]">
                    Mapped role dependencies, current application state, and clear next actions.
                  </dd>
                </div>
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline">
                  <dt className="sm:col-span-4 text-[16px] font-medium text-[#171717]">
                    Delivery scope
                  </dt>
                  <dd className="sm:col-span-8 text-[16px] text-[#555555] leading-[1.55]">
                    More than 80 high-fidelity review screens and end-to-end flows produced in one week.
                  </dd>
                </div>
              </dl>
            </div>
          </article>
        </div>
      </section>

      {/* 3. ADDITIONAL FEATURED WORK: Open architectural 2-column grid */}
      <section aria-labelledby="additional-work-heading" className="border-t border-[#D8D7D1]">
        <div className="editorial-container py-16 md:py-24">
          <h2 id="additional-work-heading" className="type-section-heading text-[#171717] mb-10 md:mb-12">
            Additional featured work
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            <article className="group relative flex flex-col justify-between space-y-5">
              <div className="space-y-5">
                {nadiPulse.hero && (
                  <div className="w-full overflow-hidden rounded-[4px] border border-[#D8D7D1] bg-[#ECEBE4]">
                    <Image
                      src={nadiPulse.hero.src}
                      alt={nadiPulse.hero.alt}
                      width={nadiPulse.hero.width}
                      height={nadiPulse.hero.height}
                      sizes="(max-width: 768px) 100vw, 46vw"
                      className="w-full h-auto block transition-transform duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.015]"
                    />
                  </div>
                )}

                <div className="space-y-3">
                  <p className="type-meta text-[#555555]">{nadiPulse.name}</p>
                  <h3 className="type-project-title text-[#171717]">
                    <Link
                      href={`/work/${nadiPulse.slug}`}
                      className="after:absolute after:inset-0 group-hover:text-[#244BFF] transition-colors duration-150 focus-visible:outline-none focus-visible:underline focus-visible:decoration-[#244BFF] focus-visible:decoration-2 focus-visible:underline-offset-[5px]"
                    >
                      {nadiPulse.title}
                    </Link>
                  </h3>
                  <p className="type-body-secondary">{nadiPulse.summary}</p>
                </div>
              </div>
              <p className="type-meta text-[#555555] pt-1">{nadiPulse.contextLine}</p>
            </article>

            <article className="group relative flex flex-col justify-between space-y-5">
              <div className="space-y-5">
                {axalPower.hero && (
                  <div className="w-full overflow-hidden rounded-[4px] border border-[#D8D7D1] bg-[#ECEBE4]">
                    <Image
                      src={axalPower.hero.src}
                      alt={axalPower.hero.alt}
                      width={axalPower.hero.width}
                      height={axalPower.hero.height}
                      sizes="(max-width: 768px) 100vw, 46vw"
                      className="w-full h-auto block transition-transform duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.015]"
                    />
                  </div>
                )}

                <div className="space-y-3">
                  <p className="type-meta text-[#555555]">{axalPower.name}</p>
                  <h3 className="type-project-title text-[#171717]">
                    <Link
                      href={`/work/${axalPower.slug}`}
                      className="after:absolute after:inset-0 group-hover:text-[#244BFF] transition-colors duration-150 focus-visible:outline-none focus-visible:underline focus-visible:decoration-[#244BFF] focus-visible:decoration-2 focus-visible:underline-offset-[5px]"
                    >
                      {axalPower.title}
                    </Link>
                  </h3>
                  <p className="type-body-secondary">{axalPower.summary}</p>
                </div>
              </div>
              <p className="type-meta text-[#555555] pt-1">{axalPower.contextLine}</p>
            </article>
          </div>
        </div>
      </section>

      {/* 4. ARCHIVE LEDGER */}
      <section aria-labelledby="archive-heading" className="border-t border-[#D8D7D1]">
        <div className="editorial-container py-16 md:py-24">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 mb-8">
            <h2 id="archive-heading" className="type-section-heading text-[#171717]">
              Archive
            </h2>
            <Link
              href="/work/archive"
              className="inline-flex items-center min-h-[44px] text-[16px] font-medium editorial-link"
            >
              View full archive
            </Link>
          </div>

          <ul className="divide-y divide-[#D8D7D1] border-t border-b border-[#D8D7D1]">
            {ARCHIVE_PROJECTS.map((project) => (
              <li key={project.slug}>
                <Link
                  href={`/work/archive#${project.slug}`}
                  className="group grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 py-6 items-baseline transition-colors duration-150 hover:bg-[#ECEBE4]/60 -mx-3 px-3 rounded-[4px]"
                >
                  <span className="md:col-span-3 text-[18px] font-medium text-[#171717] group-hover:text-[#244BFF] transition-colors duration-150">
                    {project.name}
                  </span>
                  <span className="md:col-span-6 text-[16px] text-[#555555] leading-[1.55]">
                    {project.summary}
                  </span>
                  <span className="md:col-span-3 text-[16px] text-[#555555] md:text-right">
                    {project.period}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. HOMEPAGE CLOSE */}
      <section aria-label="Design approach" className="border-t border-[#D8D7D1]">
        <div className="editorial-container py-16 md:py-24">
          <div className="max-w-[820px] space-y-6">
            <p className="text-[28px] sm:text-[34px] md:text-[42px] font-medium leading-[1.18] tracking-[-0.02em] text-[#171717]">
              I bring research, design and technical implementation together to solve problems that matter.
            </p>
            <div>
              <Link
                href="/about"
                className="inline-flex items-center min-h-[44px] text-[18px] font-medium text-[#171717] editorial-link"
              >
                Read more about my background and process
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
