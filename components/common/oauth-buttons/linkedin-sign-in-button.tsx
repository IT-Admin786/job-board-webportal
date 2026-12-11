import { LinkedinIcon } from "@/components/icons";
import { Button, type ButtonAsButtonProps } from "@/components/ui";

import { cn } from "@/lib/utils";

interface LinkedinSignInButtonProps extends Omit<
  ButtonAsButtonProps,
  "leadingIcon" | "children"
> {
  label?: string;
}

export function LinkedinSignInButton({
  label = "Continue with LinkedIn",
  type = "button",
  variant = "ghost",
  fullWidth = true,
  className,
  ...buttonProps
}: LinkedinSignInButtonProps) {
  return (
    <Button
      {...buttonProps}
      type={type}
      variant={variant}
      fullWidth={fullWidth}
      className={cn("text-foreground", className)}
      leadingIcon={<LinkedinIcon size={18} />}
    >
      {label}
    </Button>
  );
}
