import type { Route } from "next";
import Link from "next/link";
import type { LinkProps } from "next/link";
import { Slot } from "radix-ui";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { Spinner } from "@/components/ui/spinner";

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
  children?: ReactNode;
}

export interface ButtonAsButtonProps
  extends
    ButtonOwnProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  href?: undefined;
  /** Render as the single child element (Radix Slot) instead of a `<button>`. */
  asChild?: boolean;
  /** Shows a spinner in place of the leading icon and disables the button. */
  loading?: boolean;
  ref?: React.Ref<HTMLButtonElement>;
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

  const {
    asChild = false,
    loading = false,
    disabled,
    type = "button",
    ...buttonRest
  } = rest as ButtonAsButtonProps;
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      type={asChild ? undefined : type}
      className={classes}
      disabled={disabled || loading}
      {...buttonRest}
    >
      {loading ? <Spinner /> : leadingIcon}
      {asChild ? <Slot.Slottable>{children}</Slot.Slottable> : children}
      {trailingIcon}
    </Comp>
  );
}
