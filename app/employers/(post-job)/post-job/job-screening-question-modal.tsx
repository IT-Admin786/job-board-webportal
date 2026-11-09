"use client";

import { StepperProvider } from "@/components/context";
import { Dialog, DialogContent } from "@/components/ui";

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
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-11/12 max-w-2xl gap-6 overflow-y-auto">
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
      </DialogContent>
    </Dialog>
  );
}
