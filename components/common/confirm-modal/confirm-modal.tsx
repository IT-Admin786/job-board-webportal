"use client";

import { AlertTriangle } from "lucide-react";

import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  type ButtonVariant,
} from "@/components/ui";

import { ModalPropsWithoutChildren } from "@/lib/types";
import {
  confirmModalTitleVariants,
  type ConfirmModalVariant,
  type ConfirmModalVariantsProps,
} from "./confirm-modal-variants";

const CONFIRM_BUTTON_VARIANT: Record<ConfirmModalVariant, ButtonVariant> = {
  default: "primary",
  destructive: "danger",
};

interface ConfirmModalProps
  extends ModalPropsWithoutChildren, ConfirmModalVariantsProps {
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  isLoading?: boolean;
  onConfirm: () => void;
}

export function ConfirmModal({
  isOpen,
  onClose,
  trigger,
  title,
  description,
  variant = "default",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  isLoading = false,
  onConfirm,
}: ConfirmModalProps) {
  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => !open && !isLoading && onClose()}
      disablePointerDismissal={isLoading}
    >
      {trigger && <DialogTrigger render={trigger} />}
      <DialogContent role="alertdialog" showCloseButton={!isLoading}>
        <DialogHeader>
          <DialogTitle className={confirmModalTitleVariants({ variant })}>
            <AlertTriangle className="size-5 shrink-0" aria-hidden="true" />
            {title}
          </DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>

        <DialogFooter>
          <Button
            variant="secondary"
            disabled={isLoading}
            size="sm"
            onClick={onClose}
          >
            {cancelLabel}
          </Button>
          <Button
            variant={CONFIRM_BUTTON_VARIANT[variant ?? "default"]}
            size="sm"
            loading={isLoading}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
