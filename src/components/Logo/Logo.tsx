import Link from "next/link";

import { LogoIcon } from "@/components/Icons/LogoIcon/LogoIcon";

import styles from "./Logo.module.scss";

export function Logo() {
  return (
    <Link href="/" className={styles.logo} aria-label="Interno">
      <LogoIcon className={styles.logoIcon} />
      <span className={styles.text}>Interno</span>
    </Link>
  );
}
