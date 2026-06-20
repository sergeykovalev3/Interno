import { QuotePattern } from "@/components/Icons/QuotePattern/QuotePattern";

import styles from "./Quote.module.scss";

export function Quote() {
  return (
    <section className={styles.section} aria-labelledby="quote-text">
      <div className="container">
        <figure className={styles.figure}>
          <QuotePattern className={styles.pattern} />
          <div className={styles.content}>
            <span className={styles.openQuote} aria-hidden>
              &ldquo;
            </span>
            <div className={styles.comment}>
              <blockquote id="quote-text" className={styles.quote}>
                <p className={styles.text}>
                  I like an interior that defies labeling. I don&apos;t really
                  want someone to walk into a room and know that I did it
                </p>
              </blockquote>
              <figcaption className={styles.caption}>
                <cite className={styles.author}>Bunny Williams</cite>
              </figcaption>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
