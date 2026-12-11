import { GoogleIcon } from "@/components/icons";
import { Button, type ButtonAsButtonProps } from "@/components/ui";

import { cn } from "@/lib/utils";

interface GoogleSignInButtonProps extends Omit<
  ButtonAsButtonProps,
  "leadingIcon" | "children"
> {
  label?: string;
}

export function GoogleSignInButton({
  label = "Continue with Google",
  type = "button",
  variant = "ghost",
  fullWidth = true,
  className,
  ...buttonProps
}: GoogleSignInButtonProps) {
  return (
    <Button
      {...buttonProps}
      type={type}
      variant={variant}
      fullWidth={fullWidth}
      className={cn("text-foreground", className)}
      leadingIcon={<GoogleIcon size={18} />}
    >
      {label}
    </Button>
  );
}
