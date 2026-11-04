import { Button } from "@/components/ui";

interface PostJobActionBarProps {
  isFirstStep: boolean;
  isLastStep: boolean;
  isSaving: boolean;
  onBack: () => void;
  onContinue: () => void;
  onSaveDraft: () => void;
}

export function PostJobActionBar({
  isFirstStep,
  isLastStep,
  isSaving,
  onBack,
  onContinue,
  onSaveDraft,
}: PostJobActionBarProps) {
  return (
    <footer className="sticky bottom-0 z-10 border-t border-border bg-card">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-3 md:px-8.5">
        {isFirstStep ? (
          <span />
        ) : (
          <Button variant="secondary" disabled={isSaving} onClick={onBack}>
            Back
          </Button>
        )}

        <div className="flex items-center gap-2">
          {isLastStep && (
            <Button
              variant="tertiary"
              disabled={isSaving}
              onClick={onSaveDraft}
            >
              Save Draft
            </Button>
          )}
          <Button loading={isSaving} onClick={onContinue}>
            {isLastStep ? "Publish Job" : "Continue"}
          </Button>
        </div>
      </div>
    </footer>
  );
}
