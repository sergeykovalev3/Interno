import Link from "next/link";
import Image from "next/image";

import styles from "./PageBanner.module.scss";

type PageBannerBreadcrumb = {
  label: string;
  href?: string;
};

type PageBannerProps = {
  title?: string;
  imageSrc: string;
  breadcrumbs?: PageBannerBreadcrumb[];
  variant?: "default" | "services" | "articles";
  showCard?: boolean;
};

export function PageBanner({
  title = "",
  imageSrc,
  breadcrumbs = [],
  variant = "default",
  showCard = true,
}: PageBannerProps) {
  const titleId = "page-banner-title";
  const imageClassName = [
    styles.bannerImage,
    variant === "services" ? styles.bannerImageServices : "",
    variant === "articles" ? styles.bannerImageArticles : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      className={styles.section}
      aria-labelledby={showCard && title ? titleId : undefined}
      aria-label={showCard ? undefined : "Page banner"}
    >
      <div className={styles.bannerWrap}>
        <div className={styles.banner}>
          <Image
            src={imageSrc}
            alt=""
            fill
            priority
            sizes="100vw"
            className={imageClassName}
          />
        </div>
        {showCard ? (
          <div className={styles.card}>
            <h1 id={titleId} className={styles.title}>
              {title}
            </h1>
            <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
              {breadcrumbs.map((item, index) => {
                const isLast = index === breadcrumbs.length - 1;

                return (
                  <span
                    key={`${item.label}-${index}`}
                    className={styles.breadcrumbItem}
                  >
                    {index > 0 ? (
                      <span
                        className={styles.breadcrumbSeparator}
                        aria-hidden="true"
                      >
                        /
                      </span>
                    ) : null}
                    {item.href && !isLast ? (
                      <Link href={item.href} className={styles.breadcrumbLink}>
                        {item.label}
                      </Link>
                    ) : (
                      <span className={styles.breadcrumbCurrent}>
                        {item.label}
                      </span>
                    )}
                  </span>
                );
              })}
            </nav>
          </div>
        ) : null}
      </div>
    </section>
  );
}
