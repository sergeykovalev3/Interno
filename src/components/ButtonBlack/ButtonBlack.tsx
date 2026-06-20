import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { ArrowIcon } from "@/components/Icons/ArrowIcon/ArrowIcon";

import styles from "./ButtonBlack.module.scss";

function isInternalAppHref(href: string): boolean {
  return href.startsWith("/") && !href.startsWith("//");
}

type ButtonBlackSharedProps = {
  children: ReactNode;
  className?: string;
  withIcon?: boolean;
};

export type ButtonBlackLinkProps = ButtonBlackSharedProps & {
  href: string;
} & Omit<
  ComponentPropsWithoutRef<"a">,
  "href" | "className" | "children"
>;

export type ButtonBlackButtonProps = ButtonBlackSharedProps & {
  href?: never;
} & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

export type ButtonBlackProps = ButtonBlackLinkProps | ButtonBlackButtonProps;

function ButtonBlackContent({
  children,
  withIcon = true,
}: Pick<ButtonBlackSharedProps, "children" | "withIcon">) {
  return (
    <>
      <span className={styles.label}>{children}</span>
      {withIcon ? <ArrowIcon className={styles.icon} /> : null}
    </>
  );
}

export function ButtonBlack(props: ButtonBlackProps) {
  if ("href" in props) {
    const {
      href,
      children,
      className,
      withIcon = true,
      ...rest
    } = props as ButtonBlackLinkProps;
    const rootClassName = [styles.root, className].filter(Boolean).join(" ");

    if (isInternalAppHref(href)) {
      return (
        <Link href={href} className={rootClassName} {...rest}>
          <ButtonBlackContent withIcon={withIcon}>{children}</ButtonBlackContent>
        </Link>
      );
    }

    return (
      <a href={href} className={rootClassName} {...rest}>
        <ButtonBlackContent withIcon={withIcon}>{children}</ButtonBlackContent>
      </a>
    );
  }

  const {
    children,
    className,
    withIcon = true,
    type = "button",
    ...rest
  } = props as ButtonBlackButtonProps;
  const rootClassName = [styles.root, className].filter(Boolean).join(" ");

  return (
    <button type={type} className={rootClassName} {...rest}>
      <ButtonBlackContent withIcon={withIcon}>{children}</ButtonBlackContent>
    </button>
  );
}
