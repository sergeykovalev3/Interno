import Link from "next/link";

import type { ArticleTag } from "@/data/articles";

import styles from "./ArticleTagChip.module.scss";

type ArticleTagChipProps = {
  tag: ArticleTag;
  href?: string;
};

export function ArticleTagChip({ tag, href }: ArticleTagChipProps) {
  const className = [
    styles.chip,
    tag.variant === "dark" ? styles.chipDark : styles.chipSurface,
  ].join(" ");

  if (href) {
    return (
      <Link href={href} className={className}>
        {tag.label}
      </Link>
    );
  }

  return <span className={className}>{tag.label}</span>;
}
