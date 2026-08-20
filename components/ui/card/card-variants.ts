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
      flush: "rounded-none border-0",
    },
    tone: {
      surface: "bg-card text-card-foreground",
      primary: "bg-primary text-primary-foreground",
      muted: "bg-muted text-foreground",
      transparent: "bg-transparent text-foreground",
    },
    padded: {
      true: "p-5",
      false: "",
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
    padded: true,
    raised: false,
    interactive: false,
    selected: false,
    layout: "none",
    align: "start",
  },
});

export type CardVariantsProps = VariantProps<typeof cardVariants>;
