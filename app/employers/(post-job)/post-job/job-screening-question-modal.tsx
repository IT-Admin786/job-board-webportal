"use client";

import { Modal } from "@/components/common";
import { StepperProvider } from "@/components/context";

import { JobScreeningQuestion } from "@/lib/schemas";
import { ModalPropsWithoutChildren } from "@/lib/types";
import { JobScreeningQuestionForm } from "./job-screening-question-form";

interface JobScreeningQuestionModalProps extends ModalPropsWithoutChildren {
  defaultValues: JobScreeningQuestion;
  isEdit: boolean;
  /** Resolves to true once saved; the modal stays open otherwise. */
  onSave: (question: JobScreeningQuestion) => Promise<boolean>;
}

export function JobScreeningQuestionModal({
  isOpen,
  onClose,
  defaultValues,
  isEdit,
  onSave,
}: JobScreeningQuestionModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} className="max-w-2xl gap-6">
      <StepperProvider>
        <JobScreeningQuestionForm
          defaultValues={defaultValues}
          isEdit={isEdit}
          onSave={async (question) => {
            if (await onSave(question)) {
              onClose();
            }
          }}
        />
      </StepperProvider>
    </Modal>
  );
}
