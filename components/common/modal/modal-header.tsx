import {
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { ModalHeaderProps } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ModalHeader({
  title,
  subtitle,
  titleClassName,
  subtitleClassName,
  ...props
}: ModalHeaderProps) {
  return (
    <DialogHeader {...props}>
      <DialogTitle className={cn("pr-8", titleClassName)}>{title}</DialogTitle>
      {subtitle && (
        <DialogDescription className={subtitleClassName}>
          {subtitle}
        </DialogDescription>
      )}
    </DialogHeader>
  );
}
