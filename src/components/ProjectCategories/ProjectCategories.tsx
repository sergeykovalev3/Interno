"use client";

import type { ProjectCategoryId } from "@/data/projects";
import { projectCategories } from "@/data/projects";

import styles from "./ProjectCategories.module.scss";

type ProjectCategoriesProps = {
  activeCategory: ProjectCategoryId;
  onCategoryChange: (category: ProjectCategoryId) => void;
};

export function ProjectCategories({
  activeCategory,
  onCategoryChange,
}: ProjectCategoriesProps) {
  return (
    <div className={styles.root} role="tablist" aria-label="Project categories">
      {projectCategories.map((category) => {
        const isActive = category.id === activeCategory;

        return (
          <button
            key={category.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={[styles.tab, isActive ? styles.tabActive : ""]
              .filter(Boolean)
              .join(" ")}
            onClick={() => onCategoryChange(category.id)}
          >
            {category.label}
          </button>
        );
      })}
    </div>
  );
}
