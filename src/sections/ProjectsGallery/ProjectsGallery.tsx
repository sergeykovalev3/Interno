"use client";

import { useCallback, useMemo, useRef, useState } from "react";

import { ProjectCard } from "@/components/ProjectCard/ProjectCard";
import { ProjectCategories } from "@/components/ProjectCategories/ProjectCategories";
import type { ProjectCategoryId } from "@/data/projects";
import { projects } from "@/data/projects";

import styles from "./ProjectsGallery.module.scss";

const TAB_TRANSITION_MS = 260;

function splitIntoColumns<T>(items: T[]): [T[], T[]] {
  const left: T[] = [];
  const right: T[] = [];

  items.forEach((item, index) => {
    if (index % 2 === 0) {
      left.push(item);
    } else {
      right.push(item);
    }
  });

  return [left, right];
}

export function ProjectsGallery() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategoryId>("bed-room");
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategoryId>("bed-room");
  const [contentVisible, setContentVisible] = useState(true);
  const transitionTimeoutRef = useRef<number | null>(null);

  const handleCategoryChange = useCallback(
    (category: ProjectCategoryId) => {
      if (category === selectedCategory) {
        return;
      }

      if (transitionTimeoutRef.current !== null) {
        window.clearTimeout(transitionTimeoutRef.current);
      }

      setSelectedCategory(category);
      setContentVisible(false);

      transitionTimeoutRef.current = window.setTimeout(() => {
        setActiveCategory(category);
        setContentVisible(true);
        transitionTimeoutRef.current = null;
      }, TAB_TRANSITION_MS);
    },
    [selectedCategory],
  );

  const filteredProjects = useMemo(
    () => projects.filter((project) => project.category === activeCategory),
    [activeCategory],
  );

  const [leftColumnProjects, rightColumnProjects] = useMemo(
    () => splitIntoColumns(filteredProjects),
    [filteredProjects],
  );

  const gridClassName = [styles.grid, !contentVisible ? styles.gridHidden : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={styles.section} aria-label="Projects gallery">
      <div className="container">
        <div className={styles.wrapper}>
          <ProjectCategories
            activeCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
          />
          <div className={gridClassName} aria-live="polite" aria-busy={!contentVisible}>
            <div className={styles.columnsDesktop}>
              <div className={styles.column}>
                {leftColumnProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
              <div className={styles.column}>
                {rightColumnProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </div>
            <div className={styles.stackMobile}>
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
