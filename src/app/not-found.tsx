import type { Metadata } from "next";

import { BlockHeading } from "@/components/BlockHeading/BlockHeading";
import { ButtonBlack } from "@/components/ButtonBlack/ButtonBlack";
import { siteCopy } from "@/config/copy";
import { pageMetadata } from "@/config/site";

import styles from "./not-found.module.scss";

export const metadata: Metadata = pageMetadata(
  siteCopy.notFound.title,
  siteCopy.notFound.description,
);

export default function NotFound() {
  return (
    <main className={styles.main}>
      <div className="container">
        <div className={styles.content}>
          <p className={styles.code} aria-hidden="true">
            404
          </p>
          <BlockHeading
            title={siteCopy.notFound.title}
            subtitle={siteCopy.notFound.description}
            as="h1"
            align="center"
            className={styles.heading}
          />
          <div className={styles.actions}>
            <ButtonBlack href="/">Back to Home</ButtonBlack>
            <ButtonBlack href="/projects" withIcon={false}>
              View Projects
            </ButtonBlack>
          </div>
        </div>
      </div>
    </main>
  );
}
