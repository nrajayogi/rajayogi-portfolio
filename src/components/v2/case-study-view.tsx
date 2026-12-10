import Image from "next/image";
import Link from "next/link";
import {
  PortfolioProject,
  ProjectMedia,
  VerifiedChart,
  getProjectBySlug,
} from "@/content/projects";

function MediaFigure({ media, priority = false }: { media: ProjectMedia; priority?: boolean }) {
  const frameSurface =
    media.surface === "dark"
      ? "bg-[#141518]"
      : media.surface === "light"
      ? "bg-[#FFFFFF]"
      : "bg-[#ECEBE4]";

  const paddingClass = media.surface === "light" ? "p-4 sm:p-8" : "";

  const widthClass = media.layout === "standard" ? "max-w-[880px]" : "w-full";

  return (
    <figure className={`my-10 md:my-12 ${widthClass}`}>
      <div
        className={`w-full overflow-hidden rounded-[4px] border border-[#D8D7D1] ${frameSurface} ${paddingClass}`}
      >
        <Image
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 92vw, 1152px"
          className="w-full h-auto block"
        />
      </div>
      <figcaption className="type-caption mt-3 max-w-[760px]">{media.caption}</figcaption>
    </figure>
  );
}

function VerifiedChartBlock({ chart }: { chart: VerifiedChart }) {
  return (
    <figure className="mt-10 p-6 sm:p-8 rounded-[4px] bg-[#FFFFFF] border border-[#D8D7D1] max-w-[880px]">
      <div className="mb-6">
        <h3 className="text-[20px] font-medium text-[#171717] leading-[1.3]">{chart.title}</h3>
        <p className="text-[15px] sm:text-[16px] text-[#555555] mt-1.5 leading-[1.5]">
          {chart.denominatorNote}
        </p>
      </div>

      <div className="space-y-5" role="list" aria-label={chart.title}>
        {chart.bars.map((bar) => {
          const pct = bar.total > 0 ? Math.round((bar.count / bar.total) * 100) : 0;
          const barColor = bar.emphasis === "neutral" ? "bg-[#555555]" : "bg-[#244BFF]";

          return (
            <div key={bar.label} role="listitem" className="space-y-2">
              <div className="flex items-baseline justify-between gap-4 text-[16px]">
                <div className="min-w-0">
                  <span className="font-medium text-[#171717] block">{bar.label}</span>
                  {bar.note && (
                    <span className="font-normal text-[14px] text-[#555555] block mt-0.5 leading-[1.45]">
                      {bar.note}
                    </span>
                  )}
                </div>
                <span className="font-medium text-[#171717] tabular-nums shrink-0 text-right">
                  {bar.valueLabel ?? `${bar.count} / ${bar.total}`}
                </span>
              </div>
              <div className="w-full h-3 bg-[#ECEBE4] rounded-[4px] overflow-hidden">
                <div
                  className={`h-full ${barColor} rounded-[4px]`}
                  style={{ width: `${Math.max(pct, bar.count > 0 ? 4 : 0)}%` }}
                  aria-hidden="true"
                />
              </div>
            </div>
          );
        })}
      </div>

      <figcaption className="type-caption mt-6">{chart.caption}</figcaption>
    </figure>
  );
}

export function CaseStudyView({ project }: { project: PortfolioProject }) {
  const related = project.relatedProjects
    .map((slug) => getProjectBySlug(slug))
    .filter((p): p is PortfolioProject => Boolean(p));

  const nextProject = related[0];

  const jumpTargets: Array<{ id: string; label: string }> = [
    ...project.sections.map((s) => ({ id: s.id, label: s.heading })),
    ...(project.subProjects || []).map((sp) => ({ id: sp.id, label: sp.title })),
  ];

  const showJumpMenu = jumpTargets.length >= 3;

  return (
    <article className="bg-[#F5F4EF] text-[#171717] pb-20 md:pb-28">
      <div className="editorial-container pt-10 md:pt-14">
        {/* Top return navigation */}
        <div className="mb-8 md:mb-10">
          <Link
            href="/#work"
            className="inline-flex items-center min-h-[44px] text-[16px] text-[#555555] hover:text-[#171717] transition-colors duration-150"
          >
            ← Back to selected work
          </Link>
        </div>

        {/* Project header */}
        <header className="max-w-[920px] space-y-6">
          <p className="type-meta text-[#555555]">{project.name}</p>
          <h1 className="type-page-title text-[#171717]">{project.title}</h1>

          {/* Two-paragraph overview readable in isolation */}
          <div className="space-y-5 max-w-[740px] pt-2">
            {project.overview.map((paragraph, idx) => (
              <p key={idx} className="type-body">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Verified outcome callout — only rendered when verified evidence exists */}
          {project.verifiedOutcome && (
            <div className="max-w-[780px] pt-2">
              <div className="border-l-2 border-[#244BFF] pl-5 py-1">
                <p className="text-[17px] md:text-[18px] font-medium text-[#171717] leading-[1.55]">
                  {project.verifiedOutcome}
                </p>
              </div>
            </div>
          )}

          {/* Optional verified external links */}
          {project.links && project.links.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2 pt-2">
              {project.links.map((link) =>
                link.external ? (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track-action={link.trackAction || "EXTERNAL_LINK"}
                    data-track-title={`${project.name}: ${link.label}`}
                    className="inline-flex items-center min-h-[44px] text-[16px] font-medium text-[#244BFF] underline decoration-[#244BFF]/50 underline-offset-[5px] hover:decoration-[#244BFF]"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="inline-flex items-center min-h-[44px] text-[16px] font-medium editorial-link"
                  >
                    {link.label}
                  </Link>
                )
              )}
            </div>
          )}
        </header>

        {/* Plain-text metadata row */}
        <dl className="mt-10 md:mt-12 pt-8 border-t border-[#D8D7D1] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-[16px]">
          <div>
            <dt className="text-[#555555] mb-1">Role</dt>
            <dd className="text-[#171717]">{project.role}</dd>
          </div>
          <div>
            <dt className="text-[#555555] mb-1">Context</dt>
            <dd className="text-[#171717]">{project.organisation}</dd>
          </div>
          <div>
            <dt className="text-[#555555] mb-1">Period</dt>
            <dd className="text-[#171717]">{project.period}</dd>
          </div>
          <div>
            <dt className="text-[#555555] mb-1">Status</dt>
            <dd className="text-[#171717]">{project.status}</dd>
          </div>
        </dl>

        {/* Authentic Hero Visual (never fabricated) */}
        {project.hero && <MediaFigure media={project.hero} priority />}

        {/* Plain-language jump navigation for longer articles */}
        {showJumpMenu && (
          <nav
            aria-label="In this case study"
            className="mt-10 pt-6 pb-6 border-y border-[#D8D7D1] flex flex-wrap items-center gap-x-8 gap-y-2 text-[16px]"
          >
            <span className="text-[#555555]">In this case study:</span>
            {jumpTargets.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="inline-flex items-center min-h-[44px] text-[#171717] hover:text-[#244BFF] underline decoration-[#D8D7D1] hover:decoration-[#244BFF] underline-offset-[5px] transition-colors duration-150"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}

        {/* Main narrative body (max reading measure 740px inside 1280px container) */}
        <div className="mt-12 md:mt-16 space-y-16 md:space-y-24">
          {project.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <div className="max-w-[740px] space-y-5">
                <h2 className="type-section-heading text-[#171717]">{section.heading}</h2>
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="type-body">
                    {p}
                  </p>
                ))}

                {section.decision && (
                  <dl className="mt-6 pt-6 border-t border-[#D8D7D1] space-y-4 text-[16px] leading-[1.6]">
                    <div>
                      <dt className="font-medium text-[#171717]">Constraint</dt>
                      <dd className="text-[#555555]">{section.decision.constraint}</dd>
                    </div>
                    <div>
                      <dt className="font-medium text-[#171717]">Evidence</dt>
                      <dd className="text-[#555555]">{section.decision.evidence}</dd>
                    </div>
                    <div>
                      <dt className="font-medium text-[#171717]">Design decision</dt>
                      <dd className="text-[#555555]">{section.decision.decision}</dd>
                    </div>
                    <div>
                      <dt className="font-medium text-[#171717]">Outcome or next validation</dt>
                      <dd className="text-[#555555]">{section.decision.outcome}</dd>
                    </div>
                  </dl>
                )}
              </div>

              {/* Research-backed design principles ledger */}
              {section.principles && section.principles.length > 0 && (
                <dl className="mt-10 border-t border-b border-[#D8D7D1] divide-y divide-[#D8D7D1] max-w-[960px]">
                  {section.principles.map((item) => (
                    <div
                      key={item.title}
                      className="py-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 items-baseline"
                    >
                      <dt className="md:col-span-4 text-[18px] font-medium text-[#171717] leading-[1.35]">
                        {item.title}
                      </dt>
                      <dd className="md:col-span-8 space-y-2">
                        <p className="text-[16px] text-[#171717] leading-[1.6]">{item.rule}</p>
                        <p className="text-[15px] text-[#555555] leading-[1.55]">
                          {item.grounding}
                        </p>
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              {/* Deterministic logic / system specification block */}
              {section.formula && (
                <div className="mt-10 p-6 sm:p-8 rounded-[4px] bg-[#FFFFFF] border border-[#D8D7D1] max-w-[880px]">
                  <h3 className="text-[18px] sm:text-[20px] font-medium text-[#171717]">
                    {section.formula.title}
                  </h3>
                  <pre className="mt-4 p-4 sm:p-5 rounded-[4px] bg-[#ECEBE4]/75 border border-[#D8D7D1] font-mono text-[14px] sm:text-[15px] leading-[1.75] text-[#171717] overflow-x-auto">
                    <code>{section.formula.lines.join("\n")}</code>
                  </pre>
                  <p className="text-[16px] text-[#555555] leading-[1.6] mt-4">
                    {section.formula.note}
                  </p>
                </div>
              )}

              {/* Project-specific interactive comparison right after Van Raam's exploration section */}
              {project.slug === "van-raam" &&
                section.id === "exploring-approaches" &&
                project.comparisonModes && (
                  <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                    {project.comparisonModes.map((mode) => (
                      <div
                        key={mode.name}
                        className="p-6 rounded-[4px] bg-[#FFFFFF] border border-[#D8D7D1] space-y-2"
                      >
                        <h3 className="text-[20px] font-medium text-[#171717]">{mode.name}</h3>
                        <p className="text-[16px] text-[#244BFF]">{mode.initiative}</p>
                        <p className="text-[16px] text-[#555555] leading-[1.6] pt-1">
                          {mode.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

              {/* Verified ranking chart right after Van Raam's evaluation section */}
              {project.slug === "van-raam" &&
                section.id === "evaluating-the-experience" &&
                project.verifiedRankingChart && (
                  <VerifiedChartBlock chart={project.verifiedRankingChart} />
                )}

              {/* Generalized empirical charts for evidence-rich sections */}
              {section.charts && section.charts.length > 0 && (
                <div className="space-y-8">
                  {section.charts.map((chart) => (
                    <VerifiedChartBlock key={chart.title} chart={chart} />
                  ))}
                </div>
              )}

              {/* Verbatim qualitative participant evidence anchors */}
              {section.quotes && section.quotes.length > 0 && (
                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1040px]">
                  {section.quotes.map((entry) => (
                    <div
                      key={entry.category}
                      className="p-6 rounded-[4px] bg-[#FFFFFF] border border-[#D8D7D1] flex flex-col justify-between gap-5"
                    >
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-baseline justify-between gap-2 text-[15px]">
                          <span className="font-medium text-[#171717]">{entry.category}</span>
                          {entry.severity && (
                            <span
                              className={
                                entry.severity === "High"
                                  ? "font-medium text-[#244BFF]"
                                  : "text-[#555555]"
                              }
                            >
                              {entry.severity} severity
                            </span>
                          )}
                        </div>

                        <blockquote className="border-l-2 border-[#244BFF] pl-4 font-expressive-serif italic text-[19px] leading-[1.5] text-[#171717]">
                          &ldquo;{entry.quote}&rdquo;
                        </blockquote>
                      </div>

                      <div className="pt-4 border-t border-[#D8D7D1] space-y-1">
                        <p className="text-[15px] font-medium text-[#171717]">Design implication</p>
                        <p className="text-[15px] text-[#555555] leading-[1.55]">
                          {entry.implication}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Evidence-to-implementation traceability matrix */}
              {section.matrix && (
                <figure className="mt-10 max-w-[1152px]">
                  <div className="rounded-[4px] border border-[#D8D7D1] bg-[#FFFFFF] overflow-hidden">
                    <div className="px-6 py-5 border-b border-[#D8D7D1]">
                      <h3 className="text-[20px] font-medium text-[#171717]">
                        {section.matrix.title}
                      </h3>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[720px]">
                        <thead>
                          <tr className="bg-[#ECEBE4]/65 border-b border-[#D8D7D1]">
                            {section.matrix.columns.map((col) => (
                              <th
                                key={col}
                                scope="col"
                                className="px-6 py-3.5 text-[15px] font-medium text-[#171717]"
                              >
                                {col}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#D8D7D1] text-[15px] leading-[1.55]">
                          {section.matrix.rows.map((row) => (
                            <tr key={row.decision} className="align-top">
                              <th
                                scope="row"
                                className="px-6 py-4 font-medium text-[#171717] w-[19%]"
                              >
                                {row.decision}
                              </th>
                              <td className="px-6 py-4 text-[#171717] w-[29%]">
                                {row.implementation}
                              </td>
                              <td className="px-6 py-4 text-[#555555] w-[27%]">{row.evidence}</td>
                              <td className="px-6 py-4 text-[#555555] w-[25%]">{row.metric}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  {section.matrix.caption && (
                    <figcaption className="type-caption mt-3 max-w-[820px]">
                      {section.matrix.caption}
                    </figcaption>
                  )}
                </figure>
              )}

              {/* Authentic section media — honors layout="wide" and "standard" as full-row blocks */}
              {section.media && section.media.length > 0 && (
                <div
                  className={
                    section.media.length > 1
                      ? "grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8 items-start"
                      : "mt-8"
                  }
                >
                  {section.media.map((m) => (
                    <div
                      key={m.src}
                      className={
                        section.media &&
                        section.media.length > 1 &&
                        (m.layout === "wide" || m.layout === "standard")
                          ? "lg:col-span-2"
                          : ""
                      }
                    >
                      <MediaFigure media={m} />
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}

          {/* Sub-project collection (e.g., IIT Kanpur C3iHub cybersecurity workstreams) */}
          {project.subProjects && project.subProjects.length > 0 && (
            <div className="space-y-14 pt-4 border-t border-[#D8D7D1]">
              {project.subProjects.map((sub) => (
                <section
                  key={sub.id}
                  id={sub.id}
                  className="scroll-mt-24 pt-6 first:pt-4 max-w-[740px] space-y-4"
                >
                  <p className="type-meta text-[#555555]">{sub.title}</p>
                  <h2 className="type-section-heading text-[#171717]">{sub.headline}</h2>
                  {sub.paragraphs.map((p, idx) => (
                    <p key={idx} className="type-body">
                      {p}
                    </p>
                  ))}
                </section>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Case Study Navigation */}
        <nav
          aria-label="Case study pagination"
          className="mt-20 md:mt-28 pt-10 border-t border-[#D8D7D1] flex flex-col sm:flex-row sm:items-center justify-between gap-6"
        >
          <Link
            href="/#work"
            className="inline-flex items-center min-h-[44px] text-[16px] text-[#555555] hover:text-[#171717] transition-colors duration-150"
          >
            ← Back to all selected work
          </Link>

          {nextProject && (
            <Link
              href={`/work/${nextProject.slug}`}
              className="inline-flex items-center min-h-[44px] text-[18px] font-medium text-[#171717] editorial-link"
            >
              Next project: {nextProject.name} →
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}
