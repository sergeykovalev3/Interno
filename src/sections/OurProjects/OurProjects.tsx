import { BlockHeading } from "@/components/BlockHeading/BlockHeading";
import { CircleButton } from "@/components/CircleButton/CircleButton";
import { siteCopy } from "@/config/copy";
import { projects as allProjects } from "@/data/projects";

import Image from "next/image";

import styles from "./OurProjects.module.scss";

const pathToImages = "/images/ourProjects";

const featuredSlugs = [
  "stone-spa-bathroom",
  "bright-guest-bathroom",
  "marble-wellness-bath",
  "compact-urban-bathroom",
] as const;

const imageRadii = [
  "topRight",
  "topLeft",
  "bottomRight",
  "bottomLeft",
] as const;

const projects = featuredSlugs.map((slug, index) => {
  const project = allProjects.find((item) => item.slug === slug)!;

  return {
    id: `project-${index + 1}`,
    slug: project.slug,
    title: project.title,
    tag: project.tag,
    image: `${pathToImages}/${index + 1}.png`,
    imageRadius: imageRadii[index],
  };
});

type ProjectItem = (typeof projects)[number];

const imageRadiusClassNames = {
  topRight: styles.radiusTopRight,
  topLeft: styles.radiusTopLeft,
  bottomRight: styles.radiusBottomRight,
  bottomLeft: styles.radiusBottomLeft,
} as const;

const leftColumnProjects = projects.filter((_, index) => index % 2 === 0);
const rightColumnProjects = projects.filter((_, index) => index % 2 === 1);

function ProjectItem({ project }: { project: ProjectItem }) {
  return (
    <div className={styles.project}>
      <div
        className={`${styles.projectImage} ${imageRadiusClassNames[project.imageRadius]}`}
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, calc(50vw - 24px)"
          className={styles.projectPhoto}
        />
      </div>
      <div className={styles.projectContent}>
        <div className={styles.projectInfo}>
          <h3 className={styles.projectTitle}>{project.title}</h3>
          <span className={styles.projectTag}>{project.tag}</span>
        </div>
        <CircleButton
          variant="surface"
          href={`/projects/${project.slug}`}
          aria-label={`View ${project.title}`}
          size="medium"
        />
      </div>
    </div>
  );
}

export function OurProjects() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.wrapper}>
          <BlockHeading
            title="Follow Our Projects"
            subtitle={siteCopy.ourProjects.subtitle}
            as="h2"
            align="center"
            className={styles.heading}
          />
          <div className={styles.projects}>
            <div className={styles.columnsDesktop}>
              <div className={styles.column}>
                {leftColumnProjects.map((project) => (
                  <ProjectItem key={project.id} project={project} />
                ))}
              </div>
              <div className={styles.column}>
                {rightColumnProjects.map((project) => (
                  <ProjectItem key={project.id} project={project} />
                ))}
              </div>
            </div>
            <div className={styles.stackMobile}>
              {projects.map((project) => (
                <ProjectItem key={project.id} project={project} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
