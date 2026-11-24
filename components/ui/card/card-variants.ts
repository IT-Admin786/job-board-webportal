import { cva, type VariantProps } from "class-variance-authority";

/**
 * Tailwind variant foundation for Card.
 *
 * `edge` and `tone` split the original static "rounded-xl border bg-card"
 * base so full-bleed, colored sections (hero, footer, transparent content
 * bands) can be expressed as variants instead of one-off className overrides.
 * `layout` and `align` cover the recurring section-wrapper and centered-stat
 * arrangements so consumers never need to pass their own className either.
 */
export const cardVariants = cva("", {
  variants: {
    edge: {
      rounded: "rounded-xl border border-border",
      "rounded-flush-md": "rounded-md border-0",
      "rounded-flush-lg": "rounded-lg border-0",
      flush: "rounded-none border-0",
    },
    tone: {
      surface: "bg-card text-card-foreground",
      primary: "bg-primary text-primary-foreground",
      "primary-muted": "bg-primary/10 text-primary",
      muted: "bg-muted text-foreground",
      transparent: "bg-transparent text-foreground",
      "destructive-subtle": "bg-destructive-subtle/70",
    },
    padded: {
      none: "",
      sm: "p-3",
      md: "p-5",
    },
    raised: {
      true: "shadow-sm",
      false: "",
    },
    interactive: {
      true: "transition hover:border-border-strong hover:shadow-md",
      false: "",
    },
    selected: {
      true: "border-primary bg-primary-subtle ring-1 ring-primary",
      false: "",
    },
    layout: {
      none: "",
      container:
        "mx-auto flex w-full max-w-content flex-col gap-4 px-4 py-6 md:px-6 md:py-8",
      banner: "px-4 py-8 md:px-6 md:py-10",
    },
    align: {
      start: "",
      center: "flex flex-col items-center gap-1 text-center",
    },
  },
  defaultVariants: {
    edge: "rounded",
    tone: "surface",
    padded: "sm",
    raised: false,
    interactive: false,
    selected: false,
    layout: "none",
    align: "start",
  },
});

export type CardVariantsProps = VariantProps<typeof cardVariants>;

export const cardTitleVariants = cva("font-semibold text-foreground", {
  variants: {
    size: {
      sm: "text-body-md",
      md: "text-heading-sm",
      lg: "text-heading-lg",
    },
  },
});

export type CardTitleVariantsProps = VariantProps<typeof cardTitleVariants>;
