"use client";

import { CircleX } from "lucide-react";
import { useId, useState } from "react";

import {
  CommonSelect,
  Modal,
  ModalHeader,
  TextareaWithLabel,
} from "@/components/common";
import { Button, DialogFooter, Label } from "@/components/ui";

import {
  APPLICANT_NOTE_MAX_LENGTH,
  APPLICATION_REMARK_MAX_LENGTH,
  OTHER_REJECTION_REASON,
  REJECTION_REASON_OPTIONS,
  REJECTION_REMARK_SEPARATOR,
} from "@/lib/constants";
import { RejectionDetails } from "@/lib/types";

interface RejectApplicantDialogProps {
  isOpen: boolean;
  onClose: () => void;
  applicantName: string;
  jobTitle: string;
  isPending: boolean;
  onConfirm: (details: RejectionDetails) => void;
}

const LONGEST_REJECTION_REASON_LENGTH = Math.max(
  ...REJECTION_REASON_OPTIONS.map(({ value }) => String(value).length),
);

export function RejectApplicantDialog({
  isOpen,
  ...props
}: RejectApplicantDialogProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={props.onClose}
      isDismissable={!props.isPending}
      className="sm:max-w-xl"
    >
      {isOpen && <RejectApplicantForm {...props} />}
    </Modal>
  );
}

const RejectApplicantForm = ({
  onClose,
  applicantName,
  jobTitle,
  isPending,
  onConfirm,
}: Omit<RejectApplicantDialogProps, "isOpen">) => {
  const [reason, setReason] = useState("");
  const [explanation, setExplanation] = useState("");
  const [internalNote, setInternalNote] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const reasonErrorId = useId();

  const needsExplanation = reason === OTHER_REJECTION_REASON;
  const explanationMaxLength =
    APPLICATION_REMARK_MAX_LENGTH -
    (reason ? reason.length : LONGEST_REJECTION_REASON_LENGTH) -
    REJECTION_REMARK_SEPARATOR.length;
  const trimmedExplanation = explanation.trim();
  const isExplanationTooLong = trimmedExplanation.length > explanationMaxLength;
  const reasonError =
    isSubmitted && !reason ? "Select a rejection reason." : undefined;
  const explanationError = isExplanationTooLong
    ? `Shorten the explanation to ${explanationMaxLength} characters for this reason.`
    : isSubmitted && needsExplanation && !trimmedExplanation
      ? "Add an explanation when the reason is Other."
      : undefined;

  const submit = () => {
    setIsSubmitted(true);
    if (
      !reason ||
      (needsExplanation && !trimmedExplanation) ||
      isExplanationTooLong
    ) {
      return;
    }

    onConfirm({
      reason,
      explanation: trimmedExplanation || undefined,
      internalNote: internalNote.trim() || undefined,
    });
  };

  return (
    <>
      <ModalHeader
        title={
          <span className="flex items-center gap-2">
            <CircleX className="size-5 text-destructive" aria-hidden="true" />
            Reject Applicant
          </span>
        }
        subtitle={`${applicantName} · ${jobTitle}. You can move them back to another stage later.`}
      />

      <form
        noValidate
        className="flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <div className="flex flex-col gap-2">
          <Label required>Rejection reason</Label>
          <CommonSelect
            options={REJECTION_REASON_OPTIONS}
            value={reason}
            onValueChange={setReason}
            placeholder="Select a reason"
            aria-label="Rejection reason"
            aria-invalid={Boolean(reasonError)}
            aria-describedby={reasonError ? reasonErrorId : undefined}
            className="w-full"
          />
          {reasonError && (
            <p id={reasonErrorId} className="text-body-sm text-destructive">
              {reasonError}
            </p>
          )}
        </div>

        <TextareaWithLabel
          label="Explanation"
          required={needsExplanation}
          description={`Saved as the application's remark. ${trimmedExplanation.length} / ${explanationMaxLength} characters.`}
          error={explanationError}
          textareaProps={{
            value: explanation,
            onChange: (event) => setExplanation(event.target.value),
            rows: 2,
            "aria-invalid": Boolean(explanationError),
          }}
        />

        <p className="rounded-lg bg-muted p-3 text-body-sm text-muted-foreground">
          {applicantName} will be emailed that their application status changed.
        </p>

        <TextareaWithLabel
          label="Team note"
          description="Optional. Visible to your hiring team only."
          textareaProps={{
            value: internalNote,
            onChange: (event) => setInternalNote(event.target.value),
            rows: 2,
            maxLength: APPLICANT_NOTE_MAX_LENGTH,
          }}
        />

        <DialogFooter>
          <Button
            type="button"
            variant="secondary"
            disabled={isPending}
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="danger"
            loading={isPending}
            leadingIcon={<CircleX className="size-4" />}
          >
            Reject Applicant
          </Button>
        </DialogFooter>
      </form>
    </>
  );
};
