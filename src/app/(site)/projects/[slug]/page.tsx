import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getAllProjectSlugs, getProjectBySlug } from "@/data/projects";
import { pageMetadata } from "@/config/site";
import { ProjectSinglePage } from "@/views/ProjectSinglePage/ProjectSinglePage";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return pageMetadata("Project");
  }

  return pageMetadata(project.title, project.details.body[0]);
}

export default async function Page({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return <ProjectSinglePage project={project} />;
}
