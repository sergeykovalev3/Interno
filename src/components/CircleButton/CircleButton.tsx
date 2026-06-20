import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

import { ChevronIcon } from "@/components/Icons/ChevronIcon/ChevronIcon";

import styles from "./CircleButton.module.scss";

function isInternalAppHref(href: string): boolean {
  return href.startsWith("/") && !href.startsWith("//");
}

export type CircleButtonVariant = "surface" | "white";

export type CircleButtonSize = "medium" | "small";

type CircleButtonSharedProps = {
  variant?: CircleButtonVariant;
  size?: CircleButtonSize;
  withIcon?: boolean;
  className?: string;
  "aria-label": string;
};

export type CircleButtonLinkProps = CircleButtonSharedProps & {
  href: string;
} & Omit<
  ComponentPropsWithoutRef<"a">,
  "href" | "className" | "aria-label"
>;

export type CircleButtonButtonProps = CircleButtonSharedProps & {
  href?: never;
} & Omit<ComponentPropsWithoutRef<"button">, "className" | "aria-label">;

export type CircleButtonProps =
  | CircleButtonLinkProps
  | CircleButtonButtonProps;

const variantClassNames: Record<CircleButtonVariant, string> = {
  surface: styles.variantSurface,
  white: styles.variantWhite,
};

const sizeClassNames: Record<CircleButtonSize, string> = {
  medium: styles.sizeMedium,
  small: styles.sizeSmall,
};

const iconSizes: Record<CircleButtonSize, { width: number; height: number }> = {
  medium: { width: 10, height: 20 },
  small: { width: 8, height: 16 },
};

function CircleButtonContent({
  withIcon = true,
  size = "medium",
}: {
  withIcon?: boolean;
  size?: CircleButtonSize;
}) {
  if (!withIcon) {
    return null;
  }

  const iconSize = iconSizes[size];

  return (
    <ChevronIcon
      className={styles.icon}
      width={iconSize.width}
      height={iconSize.height}
    />
  );
}

export function CircleButton(props: CircleButtonProps) {
  const {
    variant = "surface",
    size = "medium",
    withIcon = true,
    className,
    "aria-label": ariaLabel,
    ...rest
  } = props;

  const rootClassName = [
    styles.root,
    variantClassNames[variant],
    sizeClassNames[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if ("href" in props) {
    const { href, ...linkRest } = rest as Omit<
      CircleButtonLinkProps,
      keyof CircleButtonSharedProps
    >;

    if (isInternalAppHref(href)) {
      return (
        <Link
          href={href}
          className={rootClassName}
          aria-label={ariaLabel}
          {...linkRest}
        >
          <CircleButtonContent withIcon={withIcon} size={size} />
        </Link>
      );
    }

    return (
      <a href={href} className={rootClassName} aria-label={ariaLabel} {...linkRest}>
        <CircleButtonContent withIcon={withIcon} size={size} />
      </a>
    );
  }

  const { type = "button", ...buttonRest } = rest as Omit<
    CircleButtonButtonProps,
    keyof CircleButtonSharedProps
  >;

  return (
    <button
      type={type}
      className={rootClassName}
      aria-label={ariaLabel}
      {...buttonRest}
    >
      <CircleButtonContent withIcon={withIcon} size={size} />
    </button>
  );
}
