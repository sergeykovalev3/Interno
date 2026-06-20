import type { ComponentPropsWithoutRef } from "react";

export type ChevronIconProps = Omit<
  ComponentPropsWithoutRef<"svg">,
  "xmlns" | "viewBox" | "children" | "width" | "height"
> & {
  width?: number;
  height?: number;
  stroke?: string;
  strokeWidth?: number;
};

export function ChevronIcon({
  width = 10,
  height = 20,
  className,
  stroke = "#292F36",
  strokeWidth = 2,
  ...rest
}: ChevronIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 10 20"
      fill="none"
      className={className}
      aria-hidden
      {...rest}
    >
      <path
        d="M1 19L9 10L1 1"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
