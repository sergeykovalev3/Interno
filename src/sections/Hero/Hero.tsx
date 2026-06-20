import { BlockHeading } from "@/components/BlockHeading/BlockHeading";
import { ButtonBlack } from "@/components/ButtonBlack/ButtonBlack";
import { siteCopy } from "@/config/copy";

import Image from "next/image";

import styles from "./Hero.module.scss";

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className="container">
        <div className={styles.wrapper}>
          <BlockHeading
            title="Let Your Home Be Unique"
            subtitle={siteCopy.hero.subtitle}
            as="h1"
            align="left"
            titleGap={9}
            className={styles.heading}
          />
          <ButtonBlack href="/about#contact" className={styles.button}>
            Get Started
          </ButtonBlack>
        </div>
      </div>
      <div className={styles.image}>
        <Image src="/images/hero/image.png" alt="Modern interior living space" fill priority />
      </div>
    </section>
  );
}
