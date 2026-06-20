import { PricingCard } from "@/components/PricingCard/PricingCard";
import { pricingPlans } from "@/data/pricing";

import styles from "./PricingPlans.module.scss";

export function PricingPlans() {
  return (
    <section className={styles.section} aria-label="Pricing plans">
      <div className="container">
        <div className={styles.grid}>
          {pricingPlans.map((plan, index) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              hideDividerWhenStacked={index === 0 || index === 2}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
