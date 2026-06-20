import type { Project } from "@/data/projects";
import { PageBanner } from "@/sections/PageBanner/PageBanner";
import { ProjectSingleIntro } from "@/sections/ProjectSingleIntro/ProjectSingleIntro";
import { ProjectSingleVisual } from "@/sections/ProjectSingleVisual/ProjectSingleVisual";

type ProjectSinglePageProps = {
  project: Project;
};

export function ProjectSinglePage({ project }: ProjectSinglePageProps) {
  return (
    <main>
      <PageBanner
        imageSrc="/images/projects/single/banner.png"
        showCard={false}
      />
      <ProjectSingleIntro project={project} />
      <ProjectSingleVisual imageAlt={project.details.headline} />
    </main>
  );
}
