import type { ComponentPropsWithoutRef } from "react";

export type ArrowIconProps = Omit<
  ComponentPropsWithoutRef<"svg">,
  "xmlns" | "viewBox" | "children" | "width" | "height"
> & {
  width?: number;
  height?: number;
  stroke?: string;
  strokeWidth?: number;
};

export function ArrowIcon({
  width = 18,
  height = 16,
  className,
  stroke = "#CDA274",
  strokeWidth = 2,
  ...rest
}: ArrowIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 18 16"
      fill="none"
      className={className}
      aria-hidden
      {...rest}
    >
      <path
        d="M1.00977 7.93835L14.7329 7.8015M9.62794 1.41431L16.1509 7.93729L9.49654 14.5917"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="square"
        strokeLinejoin="round"
      />
    </svg>
  );
}
