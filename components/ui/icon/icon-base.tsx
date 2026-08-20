import type { ReactNode, SVGProps } from "react";

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  /** Pixel size for both width and height. Defaults to 20. */
  size?: number;
  /**
   * Accessible label. When provided, the icon is exposed to assistive tech
   * with role="img". When omitted, the icon is hidden (decorative) and the
   * accessible name must come from its surrounding control (contract rule 17).
   */
  title?: string;
}

export interface IconBaseProps extends IconProps {
  children: ReactNode;
}

/**
 * Shared inline-SVG wrapper for all icons. Replaces any icon package
 * (contract rule 9). Uses currentColor so icons inherit text color.
 */
export function IconBase({
  size = 20,
  title,
  children,
  ...rest
}: IconBaseProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable={false}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}
