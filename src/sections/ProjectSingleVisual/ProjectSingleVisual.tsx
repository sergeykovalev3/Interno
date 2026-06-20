import Image from "next/image";

import { SearchIcon } from "@/components/Icons/SearchIcon/SearchIcon";
import {
  projectSingleSharedImage,
  projectSingleVideoUrl,
} from "@/data/projects";

import styles from "./ProjectSingleVisual.module.scss";

type ProjectSingleVisualProps = {
  imageAlt: string;
};

export function ProjectSingleVisual({ imageAlt }: ProjectSingleVisualProps) {
  const image = projectSingleSharedImage;

  return (
    <section className={styles.section} aria-label="Project gallery">
      <div className="container">
        <a
          href={projectSingleVideoUrl}
          className={styles.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Watch ${imageAlt} video on YouTube`}
        >
          <span className={styles.frame}>
            <Image
              src={image.src}
              alt={imageAlt}
              width={image.width}
              height={image.height}
              sizes="(max-width: 768px) 100vw, 1200px"
              className={styles.image}
            />
            <span className={styles.zoomOverlay} aria-hidden="true">
              <span className={styles.zoomButton}>
                <SearchIcon
                  className={styles.zoomIcon}
                  size={32}
                  stroke="var(--color-accent)"
                  strokeWidth={2}
                  opacity={1}
                />
              </span>
            </span>
          </span>
        </a>
      </div>
    </section>
  );
}
