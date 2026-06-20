"use client";

import Image from "next/image";
import { useCallback, useState, type KeyboardEvent, type MouseEvent } from "react";

import styles from "./Team.module.scss";
import { TeamMemberBack } from "./TeamMemberBack";

type TeamFlipCardProps = {
  photo: string;
  photoAlt: string;
  name: string;
  role: string;
  phone: string;
  email: string;
};

function isTouchPrimaryDevice() {
  return window.matchMedia("(hover: none)").matches;
}

export function TeamFlipCard({
  photo,
  photoAlt,
  name,
  role,
  phone,
  email,
}: TeamFlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleToggle = useCallback((event: MouseEvent<HTMLElement>) => {
    if (!isTouchPrimaryDevice()) {
      return;
    }

    if ((event.target as HTMLElement).closest("a")) {
      return;
    }

    setIsFlipped((current) => !current);
  }, []);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLElement>) => {
      if (!isTouchPrimaryDevice()) {
        return;
      }

      if (event.key !== "Enter" && event.key !== " ") {
        return;
      }

      event.preventDefault();
      setIsFlipped((current) => !current);
    },
    [],
  );

  return (
    <article
      className={[styles.flipCard, isFlipped ? styles.flipCardFlipped : ""]
        .filter(Boolean)
        .join(" ")}
      aria-label={`${name} team member card`}
      onClick={handleToggle}
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      <div className={styles.flipCardInner}>
        <div className={styles.flipCardFront}>
          <Image
            src={photo}
            alt={photoAlt}
            fill
            sizes="(max-width: 768px) 100vw, 284px"
            className={styles.photo}
          />
        </div>
        <div className={styles.flipCardBack}>
          <TeamMemberBack
            name={name}
            role={role}
            phone={phone}
            email={email}
          />
        </div>
      </div>
    </article>
  );
}
