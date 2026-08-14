import { cva, type VariantProps } from "class-variance-authority";

/**
 * The only genuine style variant on RadioGroup is `orientation`, which flips
 * the options list between a stacked column and a wrapping row (matching
 * radio-group.module.css's `.options` / `.options.horizontal` today).
 * Per-option checked/disabled/focus looks are all browser-native pseudo-state
 * (`peer-checked:` / `has-[:disabled]:` / `peer-focus-visible:`) applied
 * directly in radio-group.tsx, so they don't need a variant axis here.
 */
export const radioGroupVariants = cva("flex gap-2", {
  variants: {
    orientation: {
      vertical: "flex-col",
      horizontal: "flex-row flex-wrap gap-4",
    },
  },
  defaultVariants: {
    orientation: "vertical",
  },
});

export type RadioGroupVariantsProps = VariantProps<typeof radioGroupVariants>;
