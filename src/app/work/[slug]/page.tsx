import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  PORTFOLIO_PROJECTS,
  getProjectBySlug,
} from "@/content/projects";
import { CaseStudyView } from "@/components/v2/case-study-view";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PORTFOLIO_PROJECTS.filter((p) => p.featuredTier !== "archive").map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.name,
    description: project.summary,
    alternates: {
      canonical: `/work/${project.slug}`,
    },
    openGraph: {
      title: `${project.name} — ${project.title}`,
      description: project.summary,
      ...(project.hero
        ? {
            images: [
              {
                url: project.hero.src,
                width: project.hero.width,
                height: project.hero.height,
                alt: project.hero.alt,
              },
            ],
          }
        : {}),
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project || project.featuredTier === "archive") {
    notFound();
  }

  return <CaseStudyView project={project} />;
}
