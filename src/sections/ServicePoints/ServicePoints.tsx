import { Fragment } from "react";

import styles from "./ServicePoints.module.scss";

type ServicePointsColumn = {
  title: string;
  items: readonly string[];
};

type ServicePointsProps = {
  columns: readonly ServicePointsColumn[];
};

export function ServicePoints({ columns }: ServicePointsProps) {
  return (
    <section className={styles.section} aria-label="Service highlights">
      <div className="container">
        <div className={styles.grid}>
          {columns.map((column, columnIndex) => (
            <Fragment key={column.title}>
              <article className={styles.column}>
                <h2 className={styles.title}>{column.title}</h2>
                <ol className={styles.list}>
                  {column.items.map((item, itemIndex) => (
                    <li key={item} className={styles.item}>
                      <span className={styles.number} aria-hidden="true">
                        {itemIndex + 1}
                      </span>
                      <span className={styles.text}>{item}</span>
                    </li>
                  ))}
                </ol>
              </article>
              {columnIndex < columns.length - 1 ? (
                <div className={styles.divider} aria-hidden="true" />
              ) : null}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
