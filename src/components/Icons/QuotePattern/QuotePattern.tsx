import type { ComponentPropsWithoutRef } from "react";

export type QuotePatternProps = Omit<
  ComponentPropsWithoutRef<"svg">,
  "xmlns" | "viewBox" | "children" | "fill"
> & {
  stroke?: string;
  strokeWidth?: number;
};

export function QuotePattern({
  className,
  stroke = "currentColor",
  strokeWidth = 25,
  ...rest
}: QuotePatternProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 900.5 453"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      className={className}
      aria-hidden
      {...rest}
    >
      <path
        d="M201 12.5H82.5C43.8401 12.5 12.5 43.8401 12.5 82.5V370.5C12.5 409.16 43.8401 440.5 82.5 440.5H201"
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
      <path
        d="M699.5 440.5H818C856.66 440.5 888 409.16 888 370.5L888 82.5C888 43.84 856.66 12.5 818 12.5L699.5 12.5"
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
    </svg>
  );
}
