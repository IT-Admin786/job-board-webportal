import { cva, type VariantProps } from "class-variance-authority";

export const passwordInputWithLabelVariants = cva("flex flex-col gap-2", {
  variants: {
    variant: {
      default: "",
      "with-rules": "",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export const passwordRuleVariants = cva(
  "flex items-center gap-2 text-body-sm",
  {
    variants: {
      met: {
        true: "text-success",
        false: "text-muted-foreground",
      },
    },
    defaultVariants: {
      met: false,
    },
  },
);

export type PasswordInputWithLabelVariantsProps = VariantProps<
  typeof passwordInputWithLabelVariants
>;
