import { BlockHeading } from "@/components/BlockHeading/BlockHeading";
import { ButtonBlack } from "@/components/ButtonBlack/ButtonBlack";

import Image from "next/image";

import styles from "./SplitSection.module.scss";

type SplitSectionProps = {
  title: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
  imageSrc: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
  reverse?: boolean;
};

export function SplitSection({
  title,
  description,
  buttonLabel,
  buttonHref,
  imageSrc,
  imageAlt,
  imageWidth,
  imageHeight,
  reverse = false,
}: SplitSectionProps) {
  const rootClassName = [styles.wrapper, reverse ? styles.reverse : ""]
    .filter(Boolean)
    .join(" ");
  const hasIntrinsicImage = imageWidth != null && imageHeight != null;
  const imageClassName = [
    styles.image,
    hasIntrinsicImage ? styles.imageIntrinsic : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={styles.section}>
      <div className="container">
        <div className={rootClassName}>
          <div className={styles.content}>
            <BlockHeading
              title={title}
              subtitle={description}
              as="h2"
              align="left"
              className={styles.heading}
            />
            <ButtonBlack href={buttonHref}>{buttonLabel}</ButtonBlack>
          </div>
          <div className={imageClassName}>
            {hasIntrinsicImage ? (
              <Image
                src={imageSrc}
                alt={imageAlt}
                width={imageWidth}
                height={imageHeight}
                sizes="(max-width: 768px) 100vw, 600px"
                className={styles.imagePhotoIntrinsic}
              />
            ) : (
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 659px"
                className={styles.imagePhoto}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
