import { cva, type VariantProps } from "class-variance-authority";

/**
 * Tailwind variant foundation for Badge.
 *
 * Mirrors BadgeTone ("neutral" | "info" | "success" | "warning" | "danger" |
 * "accent" | "primary"). Each tone uses the SUBTLE token pair (light surface +
 * darker text) to preserve the existing badge look, not the solid semantic
 * colors. Status is always paired with an icon/text in the component — never
 * color-only.
 *
 * BadgeShape ("default" | "pill") toggles between the standard status-chip
 * shape and a rounded, bordered pill used for things like removable filters.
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
        primary: "bg-primary-subtle text-primary",
      },
      shape: {
        default: "",
        pill: "min-h-8 rounded-full border border-current py-0 pl-3 pr-2 text-body-sm font-medium",
      },
    },
    defaultVariants: {
      tone: "neutral",
      shape: "default",
    },
  },
);

export type BadgeVariantsProps = VariantProps<typeof badgeVariants>;
