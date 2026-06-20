import type { ComponentPropsWithoutRef } from "react";

export type PlayIconProps = Omit<
  ComponentPropsWithoutRef<"svg">,
  "xmlns" | "viewBox" | "children" | "width" | "height"
> & {
  width?: number;
  height?: number;
  fill?: string;
};

export function PlayIcon({
  width = 21,
  height = 32,
  className,
  fill = "#CDA274",
  ...rest
}: PlayIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 21 32"
      fill="none"
      className={className}
      aria-hidden
      {...rest}
    >
      <path
        d="M3.94101 31.4289L20.1666 17.7781C20.428 17.558 20.6378 17.2851 20.7817 16.9779C20.9255 16.6708 21 16.3368 21 15.9987C21 15.6607 20.9255 15.3266 20.7817 15.0195C20.6378 14.7123 20.428 14.4394 20.1666 14.2194L3.94101 0.568572C2.39226 -0.734201 0 0.345909 0 2.34792V29.6534C0 31.6554 2.39226 32.7355 3.94101 31.4289Z"
        fill={fill}
      />
    </svg>
  );
}
