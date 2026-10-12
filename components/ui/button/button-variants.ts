import { cva, type VariantProps } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-transparent font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:bg-primary-hover",
        secondary:
          "border-primary bg-card text-primary hover:bg-primary-subtle",
        tertiary: "bg-transparent text-primary hover:bg-primary-subtle",
        ghost:
          "border-border bg-transparent text-muted-foreground hover:bg-secondary hover:text-foreground",
        danger:
          "bg-destructive text-destructive-foreground hover:bg-destructive/80",
        "danger-outline":
          "border border-destructive text-destructive hover:bg-destructive-subtle",
        link: "border-transparent bg-transparent text-primary underline-offset-4 hover:underline cursor-pointer",
        transparent: "bg-transparent text-foreground hover:bg-transparent",
      },
      size: {
        sm: "min-h-control-sm px-3 text-body-sm",
        md: "min-h-control-md px-4 text-body-md",
        lg: "min-h-control-lg px-6 text-heading-sm",
        icon: "size-control-md p-0",
        "icon-sm": "size-control-sm p-0",
        "icon-xs": "size-6 p-0",
        "icon-2xs": "size-4 p-0",
      },
      fullWidth: {
        true: "w-full",
        false: "",
      },
    },
    compoundVariants: [
      {
        variant: "link",
        class: "h-auto min-h-0 p-0",
      },
      {
        variant: "ghost",
        size: "icon",
        class: "border-transparent",
      },
    ],
    defaultVariants: {
      variant: "primary",
      size: "md",
      fullWidth: false,
    },
  },
);

export type ButtonVariantsProps = VariantProps<typeof buttonVariants>;
