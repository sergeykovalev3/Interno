import { Fragment } from "react";

import { StatItem } from "@/components/StatItem/StatItem";

import styles from "./StatsCounter.module.scss";

const stats = [
  { id: "years", value: "12", label: "Years Of Experience" },
  { id: "success", value: "85", label: "Success Project" },
  { id: "active", value: "15", label: "Active Project" },
  { id: "customers", value: "95", label: "Happy Customers" },
] as const;

export function StatsCounter() {
  return (
    <section className={styles.section} aria-label="Studio statistics">
      <div className="container">
        <div className={styles.list}>
          {stats.map((stat, index) => (
            <Fragment key={stat.id}>
              <StatItem value={stat.value} label={stat.label} />
              {index < stats.length - 1 ? (
                <div className={styles.divider} aria-hidden />
              ) : null}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
