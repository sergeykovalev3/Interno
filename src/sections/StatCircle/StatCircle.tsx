import { BlockHeading } from "@/components/BlockHeading/BlockHeading";
import { PhoneIcon } from "@/components/Icons/PhoneIcon/PhoneIcon";
import { ButtonBlack } from "@/components/ButtonBlack/ButtonBlack";
import { siteCopy } from "@/config/copy";

import Image from "next/image";

import styles from "./StatCircle.module.scss";

export function StatCircle() {
  return (
    <div className={styles.section}>
      <div className="container">
        <div className={styles.wrapper}>
          <div className={styles.info}>
            <BlockHeading
              title={siteCopy.statCircle.title}
              subtitle={siteCopy.statCircle.subtitle}
              as="h2"
              align="left"
              className={styles.heading}
            />
            <div className={styles.phone}>
              <div className={styles.phoneIcon}>
                <PhoneIcon />
              </div>
              <div className={styles.phoneInfo}>
                <a href={siteCopy.statCircle.phoneHref} className={styles.phoneNumber}>
                  {siteCopy.statCircle.phone}
                </a>
                <span className={styles.phoneInfoText}>Call Us Anytime</span>
              </div>
            </div>
            <ButtonBlack href="/pricing" className={styles.button}>
              Get Free Estimate
            </ButtonBlack>
          </div>
          <div className={styles.image}>
            <Image
              src="/images/statCircle/image.png"
              alt="Interior design studio workspace"
              width={653}
              height={700}
              sizes="(max-width: 768px) 100vw, 653px"
              className={styles.imagePhoto}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
