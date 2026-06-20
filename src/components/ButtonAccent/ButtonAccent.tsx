import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { ArrowIcon } from "@/components/Icons/ArrowIcon/ArrowIcon";

import styles from "./ButtonAccent.module.scss";

function isInternalAppHref(href: string): boolean {
  return href.startsWith("/") && !href.startsWith("//");
}

type ButtonAccentSharedProps = {
  children: ReactNode;
  className?: string;
  withIcon?: boolean;
};

export type ButtonAccentLinkProps = ButtonAccentSharedProps & {
  href: string;
} & Omit<
  ComponentPropsWithoutRef<"a">,
  "href" | "className" | "children"
>;

export type ButtonAccentButtonProps = ButtonAccentSharedProps & {
  href?: never;
} & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

export type ButtonAccentProps = ButtonAccentLinkProps | ButtonAccentButtonProps;

function ButtonAccentContent({
  children,
  withIcon = true,
}: Pick<ButtonAccentSharedProps, "children" | "withIcon">) {
  return (
    <>
      <span className={styles.label}>{children}</span>
      {withIcon ? (
        <ArrowIcon className={styles.icon} stroke="currentColor" />
      ) : null}
    </>
  );
}

export function ButtonAccent(props: ButtonAccentProps) {
  if ("href" in props) {
    const {
      href,
      children,
      className,
      withIcon = true,
      ...rest
    } = props as ButtonAccentLinkProps;
    const rootClassName = [styles.root, className].filter(Boolean).join(" ");

    if (isInternalAppHref(href)) {
      return (
        <Link href={href} className={rootClassName} {...rest}>
          <ButtonAccentContent withIcon={withIcon}>
            {children}
          </ButtonAccentContent>
        </Link>
      );
    }

    return (
      <a href={href} className={rootClassName} {...rest}>
        <ButtonAccentContent withIcon={withIcon}>{children}</ButtonAccentContent>
      </a>
    );
  }

  const {
    children,
    className,
    withIcon = true,
    type = "button",
    ...rest
  } = props as ButtonAccentButtonProps;
  const rootClassName = [styles.root, className].filter(Boolean).join(" ");

  return (
    <button type={type} className={rootClassName} {...rest}>
      <ButtonAccentContent withIcon={withIcon}>{children}</ButtonAccentContent>
    </button>
  );
}
