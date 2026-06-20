import Image from "next/image";
import Link from "next/link";

import { CircleButton } from "@/components/CircleButton/CircleButton";
import type { CircleButtonVariant } from "@/components/CircleButton/CircleButton";

import styles from "./ArticleCard.module.scss";

type ArticleCardVariant = "white" | "surface";

type ArticleCardProps = {
  title: string;
  date: string;
  dateTime: string;
  tag: string;
  image: string;
  href: string;
  variant?: ArticleCardVariant;
  buttonVariant?: CircleButtonVariant;
};

export function ArticleCard({
  title,
  date,
  dateTime,
  tag,
  image,
  href,
  variant = "white",
  buttonVariant = "surface",
}: ArticleCardProps) {
  const cardClassName = [
    styles.card,
    variant === "surface" ? styles.cardSurface : styles.cardWhite,
  ].join(" ");

  return (
    <article className={styles.article}>
      <div className={cardClassName}>
        <div className={styles.imageWrap}>
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 340px"
            className={styles.image}
          />
          <span className={styles.tag}>{tag}</span>
        </div>
        <div className={styles.content}>
          <h3 className={styles.title}>
            <Link href={href}>{title}</Link>
          </h3>
          <div className={styles.footer}>
            <time className={styles.date} dateTime={dateTime}>
              {date}
            </time>
            <CircleButton
              href={href}
              variant={buttonVariant}
              size="small"
              aria-label={`Read article: ${title}`}
            />
          </div>
        </div>
      </div>
    </article>
  );
}
