import { ButtonAccent } from "@/components/ButtonAccent/ButtonAccent";
import { ButtonBlack } from "@/components/ButtonBlack/ButtonBlack";
import type { PricingPlan } from "@/data/pricing";

import styles from "./PricingCard.module.scss";

type PricingCardProps = {
  plan: PricingPlan;
  hideDividerWhenStacked?: boolean;
};

export function PricingCard({
  plan,
  hideDividerWhenStacked = false,
}: PricingCardProps) {
  const rootClassName = [
    styles.card,
    plan.highlighted ? styles.cardHighlighted : "",
    hideDividerWhenStacked ? styles.hideDividerWhenStacked : "",
  ]
    .filter(Boolean)
    .join(" ");

  const amountClassName = [
    styles.amount,
    plan.highlighted ? styles.amountHighlighted : "",
  ]
    .filter(Boolean)
    .join(" ");

  const ButtonComponent = plan.highlighted ? ButtonBlack : ButtonAccent;

  return (
    <article className={rootClassName}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <h2 className={styles.title}>{plan.title}</h2>
          <div className={styles.priceBlock}>
            <p className={styles.price}>
              <span className={styles.currency}>$</span>
              <span className={amountClassName}>{plan.price}</span>
            </p>
            <p className={styles.period}>/month</p>
          </div>
        </div>
        <div className={styles.dividerWrap}>
          {plan.badge ? (
            <span className={styles.badge}>{plan.badge}</span>
          ) : null}
          <hr className={styles.divider} />
        </div>
        <div className={styles.body}>
          <ul className={styles.features}>
            {plan.features.map((feature) => (
              <li key={feature} className={styles.feature}>
                {feature}
              </li>
            ))}
          </ul>
          <ButtonComponent href="/about#contact" className={styles.button}>
            Get Started
          </ButtonComponent>
        </div>
      </div>
    </article>
  );
}
