import { cva, type VariantProps } from "class-variance-authority";

/**
 * Tailwind variant foundation for Badge.
 *
 * Mirrors BadgeTone ("neutral" | "info" | "success" | "warning" | "danger" |
 * "accent"). Each tone uses the SUBTLE token pair (light surface + darker text)
 * to preserve the existing badge look, not the solid semantic colors. Status is
 * always paired with an icon/text in the component — never color-only.
 */
export const badgeVariants = cva(
  "inline-flex items-center gap-1 whitespace-nowrap rounded-sm px-2 py-0.5 text-label-sm font-semibold",
  {
    variants: {
      tone: {
        neutral: "bg-muted text-muted-foreground",
        info: "bg-info-subtle text-info-subtle-foreground",
        success: "bg-success-subtle text-success-subtle-foreground",
        warning: "bg-warning-subtle text-warning-subtle-foreground",
        danger: "bg-destructive-subtle text-destructive-subtle-foreground",
        accent: "bg-accent-purple-subtle text-accent-purple-subtle-foreground",
      },
    },
    defaultVariants: {
      tone: "neutral",
    },
  },
);

export type BadgeVariantsProps = VariantProps<typeof badgeVariants>;
