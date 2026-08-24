import type { Route } from "next";
import Link from "next/link";
import type { LinkProps } from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";
import { buttonVariants, type ButtonVariantsProps } from "./button-variants";

export type ButtonVariant = NonNullable<ButtonVariantsProps["variant"]>;
export type ButtonSize = NonNullable<ButtonVariantsProps["size"]>;

interface ButtonOwnProps extends ButtonVariantsProps {
  /** Leading icon element (decorative — label provides the accessible name). */
  leadingIcon?: ReactNode;
  /** Trailing icon element. */
  trailingIcon?: ReactNode;
  className?: string;
  children: ReactNode;
}

interface ButtonAsButtonProps
  extends
    ButtonOwnProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  href?: undefined;
}

interface ButtonAsLinkProps
  extends ButtonOwnProps, Omit<LinkProps<Route>, "href" | "children"> {
  href: Route;
}

type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

/**
 * Renders as a `<Link>` when `href` is passed, otherwise a `<button>`.
 * Use `size="icon"` for icon-only buttons — pass `aria-label` for the
 * accessible name since there is no visible text in that case.
 */
export function Button({
  variant,
  size,
  fullWidth,
  leadingIcon,
  trailingIcon,
  className,
  children,
  href,
  ...rest
}: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size, fullWidth, className }));

  if (href !== undefined) {
    return (
      <Link
        href={href}
        className={classes}
        {...(rest as Omit<LinkProps<Route>, "href">)}
      >
        {leadingIcon}
        {children}
        {trailingIcon}
      </Link>
    );
  }

  const { type = "button", ...buttonRest } =
    rest as ButtonHTMLAttributes<HTMLButtonElement>;

  return (
    <button type={type} className={classes} {...buttonRest}>
      {leadingIcon}
      {children}
      {trailingIcon}
    </button>
  );
}
