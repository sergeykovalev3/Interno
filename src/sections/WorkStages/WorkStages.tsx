import Link from "next/link";

import { ArrowIcon } from "@/components/Icons/ArrowIcon/ArrowIcon";

import styles from "./WorkStages.module.scss";

const workStages = [
  {
    id: "project-plan",
    href: "/services/project-plan",
    title: "Project Plan",
    description:
      "We turn your ideas into a clear plan: layout, mood, materials palette, and timeline.",
  },
  {
    id: "interior-work",
    href: "/services/interior-work",
    title: "Interior Work",
    description:
      "We develop every detail — furniture, finishes, lighting, and bespoke solutions for each room.",
  },
  {
    id: "realization",
    href: "/services",
    title: "Realization",
    description:
      "We oversee construction and installation until the space is finished and ready to live in.",
  },
] as const;

export function WorkStages() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.wrapper}>
          {workStages.map((stage) => (
            <div key={stage.id} className={styles.stage}>
              <div className={styles.stageInfo}>
                <h2 className={styles.stageTitle}>{stage.title}</h2>
                <p className={styles.stageDescription}>{stage.description}</p>
              </div>
              <Link href={stage.href} className={styles.stageLink}>
                <span className={styles.stageLinkText}>Learn More</span>
                <ArrowIcon className={styles.stageLinkIcon} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
