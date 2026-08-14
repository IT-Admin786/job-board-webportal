import { cva, type VariantProps } from "class-variance-authority";

/**
 * Tailwind variant foundation for Avatar.
 *
 * Mirrors avatar.tsx's only variant axis, `shape` ("rounded" | "circle").
 * `size` remains a plain numeric prop applied via inline `width`/`height`
 * styles, since it is a free-form pixel dimension rather than a fixed set
 * of design tokens.
 */
export const avatarVariants = cva(
  "inline-flex shrink-0 select-none items-center justify-center overflow-hidden bg-muted text-muted-foreground font-semibold uppercase",
  {
    variants: {
      shape: {
        rounded: "rounded-lg",
        circle: "rounded-full",
      },
    },
    defaultVariants: {
      shape: "rounded",
    },
  },
);

export type AvatarVariantsProps = VariantProps<typeof avatarVariants>;
