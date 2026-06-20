import Link from "next/link";

import { ArrowIcon } from "@/components/Icons/ArrowIcon/ArrowIcon";
import { services } from "@/data/services";

import styles from "./ServicesGrid.module.scss";

type ServiceCardProps = {
  slug: string;
  title: string;
  description: string;
  highlighted: boolean;
};

function ServiceCard({
  slug,
  title,
  description,
  highlighted,
}: ServiceCardProps) {
  return (
    <article
      className={[styles.card, highlighted ? styles.cardHighlighted : ""]
        .filter(Boolean)
        .join(" ")}
    >
      <div className={styles.cardInner}>
        <div className={styles.cardContent}>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.description}>{description}</p>
        </div>
        <Link href={`/services/${slug}`} className={styles.link}>
          <span className={styles.linkText}>Read More</span>
          <ArrowIcon className={styles.linkIcon} />
        </Link>
      </div>
    </article>
  );
}

export function ServicesGrid() {
  return (
    <section className={styles.section} aria-label="Services">
      <div className="container">
        <div className={styles.grid}>
          {services.map((service) => (
            <ServiceCard
              key={service.slug}
              slug={service.slug}
              title={service.title}
              description={service.shortDescription}
              highlighted={Boolean(service.highlighted)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
