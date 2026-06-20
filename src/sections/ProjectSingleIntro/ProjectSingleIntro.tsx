import type { Project } from "@/data/projects";

import styles from "./ProjectSingleIntro.module.scss";

type ProjectSingleIntroProps = {
  project: Project;
};

export function ProjectSingleIntro({ project }: ProjectSingleIntroProps) {
  const { details } = project;
  const metaItems = [
    { label: "Client", value: details.client },
    { label: "Category", value: details.categoryLabel },
    { label: "Tags", value: details.tags },
    { label: "Date", value: details.date },
    { label: "Link", value: details.link },
  ] as const;

  return (
    <section className={styles.section} aria-labelledby="project-single-title">
      <div className="container">
        <div className={styles.layout}>
          <aside className={styles.metaCard} aria-label="Project information">
            <dl className={styles.metaList}>
              {metaItems.map(({ label, value }) => (
                <div key={label} className={styles.metaRow}>
                  <dt className={styles.metaLabel}>{label}</dt>
                  <dd className={styles.metaValue}>{value}</dd>
                </div>
              ))}
            </dl>
          </aside>
          <div className={styles.content}>
            <h1 id="project-single-title" className={styles.title}>
              {details.headline}
            </h1>
            <div className={styles.body}>
              {details.body.map((paragraph) => (
                <p key={paragraph} className={styles.paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
