import type { ComponentPropsWithoutRef } from "react";

export type SearchIconProps = Omit<
  ComponentPropsWithoutRef<"svg">,
  "xmlns" | "viewBox" | "children"
> & {
  size?: number;
  stroke?: string;
  strokeWidth?: number;
  opacity?: number;
};

export function SearchIcon({
  size = 23,
  className,
  stroke = "#141414",
  strokeWidth = 1.5,
  opacity = 0.8,
  ...rest
}: SearchIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 23 23"
      fill="none"
      className={className}
      aria-hidden
      {...rest}
    >
      <g opacity={opacity}>
        <path
          d="M16.4337 16.4344L21.7494 21.7501M19.125 9.9375C19.125 15.0116 15.0116 19.125 9.9375 19.125C4.86338 19.125 0.75 15.0116 0.75 9.9375C0.75 4.86338 4.86338 0.75 9.9375 0.75C15.0116 0.75 19.125 4.86338 19.125 9.9375Z"
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
