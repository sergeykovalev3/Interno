import Image from "next/image";

import { CircleButton } from "@/components/CircleButton/CircleButton";
import type { Project } from "@/data/projects";

import styles from "./ProjectCard.module.scss";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <Image
          src={project.imageSrc}
          alt={project.title}
          width={project.imageWidth}
          height={project.imageHeight}
          sizes="(max-width: 768px) 100vw, 585px"
          className={styles.image}
        />
      </div>
      <div className={styles.content}>
        <div className={styles.info}>
          <h2 className={styles.title}>{project.title}</h2>
          <p className={styles.tag}>{project.tag}</p>
        </div>
        <CircleButton
          variant="surface"
          href={`/projects/${project.slug}`}
          aria-label={`View ${project.title}`}
          size="medium"
        />
      </div>
    </article>
  );
}
