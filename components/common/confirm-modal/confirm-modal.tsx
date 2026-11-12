"use client";

import { AlertTriangle } from "lucide-react";

import { Modal, ModalHeader } from "@/components/common/modal";
import { Button, DialogFooter, type ButtonVariant } from "@/components/ui";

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
  onOpen,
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
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      onOpen={onOpen}
      trigger={trigger}
      isDismissable={!isLoading}
      role="alertdialog"
    >
      <ModalHeader
        title={
          <>
            <AlertTriangle className="size-5 shrink-0" aria-hidden="true" />
            {title}
          </>
        }
        titleClassName={confirmModalTitleVariants({ variant })}
        subtitle={description}
      />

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
    </Modal>
  );
}
