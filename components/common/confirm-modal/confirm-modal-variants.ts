import { cva, type VariantProps } from "class-variance-authority";

export const confirmModalTitleVariants = cva("flex items-center gap-2", {
  variants: {
    variant: {
      default: "text-foreground",
      destructive: "text-destructive",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export type ConfirmModalVariantsProps = VariantProps<
  typeof confirmModalTitleVariants
>;

export type ConfirmModalVariant = NonNullable<
  ConfirmModalVariantsProps["variant"]
>;
