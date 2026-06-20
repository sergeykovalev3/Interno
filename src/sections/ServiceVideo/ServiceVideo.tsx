import Image from "next/image";

import { PlayIcon } from "@/components/Icons/PlayIcon/PlayIcon";

import styles from "./ServiceVideo.module.scss";

type ServiceVideoProps = {
  imageSrc: string;
  imageAlt: string;
  videoUrl: string;
  ariaLabel: string;
};

export function ServiceVideo({
  imageSrc,
  imageAlt,
  videoUrl,
  ariaLabel,
}: ServiceVideoProps) {
  return (
    <section className={styles.section} aria-label="Service video">
      <div className="container">
        <a
          href={videoUrl}
          className={styles.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
        >
          <span className={styles.frame}>
            <Image
              src={imageSrc}
              alt={imageAlt}
              width={1200}
              height={374}
              sizes="(max-width: 768px) 100vw, 1200px"
              className={styles.image}
            />
            <span className={styles.playOverlay} aria-hidden="true">
              <span className={styles.playButton}>
                <PlayIcon className={styles.playIcon} />
              </span>
            </span>
          </span>
        </a>
      </div>
    </section>
  );
}
