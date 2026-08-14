import { cva, type VariantProps } from "class-variance-authority";

/**
 * Tailwind variant foundation for Card.
 *
 * Mirrors card.tsx's independent boolean modifiers: `padded`, `raised`,
 * `interactive`, `selected`. `selected` uses ring-1 to reproduce the existing
 * 1px inset primary outline.
 */
export const cardVariants = cva(
  "rounded-xl border border-border bg-card text-card-foreground",
  {
    variants: {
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
    },
    defaultVariants: {
      padded: true,
      raised: false,
      interactive: false,
      selected: false,
    },
  },
);

export type CardVariantsProps = VariantProps<typeof cardVariants>;
