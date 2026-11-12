"use client";

import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

import { ModalProps } from "@/lib/types";
import { cn } from "@/lib/utils";

export function Modal({
  isOpen,
  onClose,
  onOpen,
  children,
  trigger,
  isDismissable = true,
  className,
  role,
}: ModalProps) {
  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (open) {
          onOpen?.();
        } else if (isDismissable) {
          onClose();
        }
      }}
      disablePointerDismissal={!isDismissable}
    >
      {trigger && <DialogTrigger render={trigger} />}
      <DialogContent
        role={role}
        showCloseButton={isDismissable}
        className={cn("max-h-11/12 overflow-y-auto", className)}
      >
        {children}
      </DialogContent>
    </Dialog>
  );
}
