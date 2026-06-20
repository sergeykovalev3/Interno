import { ButtonAccent } from "@/components/ButtonAccent/ButtonAccent";
import { siteCopy } from "@/config/copy";

import styles from "./ContactCta.module.scss";

export function ContactCta() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.banner}>
          <div className={styles.inner}>
            <div className={styles.content}>
              <h2 className={styles.title}>{siteCopy.contactCta.title}</h2>
              <p className={styles.subtitle}>{siteCopy.contactCta.subtitle}</p>
            </div>
            <ButtonAccent href="/about#contact">Contact With Us</ButtonAccent>
          </div>
        </div>
      </div>
    </section>
  );
}
