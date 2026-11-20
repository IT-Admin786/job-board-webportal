import { cva, type VariantProps } from "class-variance-authority";

export const checkboxIndicatorVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-sm border border-border-strong bg-card text-primary-foreground transition-colors [&>svg]:opacity-0 peer-checked:border-primary peer-checked:bg-primary peer-checked:[&>svg]:opacity-100 peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2",
  {
    variants: {
      size: {
        sm: "size-4.5 [&>svg]:size-3",
        md: "size-5 [&>svg]:size-3.5",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export type CheckboxIndicatorVariantsProps = VariantProps<
  typeof checkboxIndicatorVariants
>;
