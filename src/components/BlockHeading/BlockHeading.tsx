import type { ComponentPropsWithoutRef } from "react";

import styles from "./BlockHeading.module.scss";

export type BlockHeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

export type BlockHeadingAlign = "left" | "center" | "right";

type BlockHeadingOwnProps = {
  title: string;
  subtitle?: string;
  as?: BlockHeadingTag;
  align?: BlockHeadingAlign;
  titleGap?: number | string;
};

export type BlockHeadingProps = BlockHeadingOwnProps &
  Omit<ComponentPropsWithoutRef<"div">, keyof BlockHeadingOwnProps>;

const alignClassNames: Record<BlockHeadingAlign, string> = {
  left: styles.alignLeft,
  center: styles.alignCenter,
  right: styles.alignRight,
};

export function BlockHeading({
  title,
  subtitle,
  as: HeadingTag = "h2",
  align = "left",
  titleGap = 16,
  className,
  style,
  ...rest
}: BlockHeadingProps) {
  const rootClassName = [styles.blockHeading, alignClassNames[align], className]
    .filter(Boolean)
    .join(" ");

  const rootStyle = {
    ...style,
    ["--block-heading-gap" as string]:
      typeof titleGap === "number" ? `${titleGap}px` : titleGap,
  };

  return (
    <div className={rootClassName} style={rootStyle} {...rest}>
      <HeadingTag className={styles.title}>{title}</HeadingTag>
      {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
    </div>
  );
}
