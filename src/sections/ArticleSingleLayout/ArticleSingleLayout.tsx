import type { ReactNode } from "react";

import styles from "./ArticleSingleLayout.module.scss";

type ArticleSingleLayoutProps = {
  children: ReactNode;
};

export function ArticleSingleLayout({ children }: ArticleSingleLayoutProps) {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.content}>{children}</div>
      </div>
    </section>
  );
}
