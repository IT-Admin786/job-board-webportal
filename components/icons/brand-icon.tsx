import type { SVGProps } from "react";

export interface BrandIconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
}

export function BrandIcon({
  size = 24,
  color = "currentColor",
  children,
  ...props
}: BrandIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={color}
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}
