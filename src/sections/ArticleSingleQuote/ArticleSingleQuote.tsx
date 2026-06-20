import type { Article } from "@/data/articles";

import styles from "./ArticleSingleQuote.module.scss";

type ArticleSingleQuoteProps = {
  lines: readonly string[];
};

export function ArticleSingleQuote({ lines }: ArticleSingleQuoteProps) {
  return (
    <figure className={styles.figure}>
      <div className={styles.markSlot} aria-hidden="true">
        <span className={styles.mark}>&ldquo;</span>
      </div>
      <blockquote className={styles.quote}>
        {lines.map((line) => (
          <p key={line} className={styles.line}>
            {line}
          </p>
        ))}
      </blockquote>
    </figure>
  );
}
