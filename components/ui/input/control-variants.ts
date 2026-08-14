import { cva, type VariantProps } from "class-variance-authority";

/**
 * Shared Tailwind variant foundation for text form-controls — the Input, Select,
 * and Textarea wrappers all share this shell (matching input.module.css /
 * select.module.css / textarea.module.css today).
 *
 * - `state`: "default" | "invalid" | "disabled" — pair invalid with a visible
 *   message, never color alone.
 * - `size`: control heights (sm 36 / md 44 / lg 48) from the design tokens.
 * - `multiline`: textarea shell (top-aligned, taller min-height).
 */
export const controlVariants = cva(
  "flex items-center gap-2 rounded-lg border border-input bg-card px-3 text-body-md text-foreground transition focus-within:border-primary focus-within:ring-2 focus-within:ring-primary-subtle",
  {
    variants: {
      size: {
        sm: "min-h-control-sm",
        md: "min-h-control-md",
        lg: "min-h-control-lg",
      },
      state: {
        default: "",
        invalid: "border-destructive focus-within:border-destructive",
        disabled: "bg-muted opacity-70",
      },
      multiline: {
        true: "min-h-control-textarea items-start py-2",
        false: "",
      },
    },
    defaultVariants: {
      size: "md",
      state: "default",
      multiline: false,
    },
  },
);

export type ControlVariantsProps = VariantProps<typeof controlVariants>;
