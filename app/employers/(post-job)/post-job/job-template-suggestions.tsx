"use client";

import { Eye, EyeOff, Sparkles } from "lucide-react";
import { useState } from "react";

import { Modal, ModalHeader } from "@/components/common";
import { Button, DialogFooter } from "@/components/ui";

import { JOB_TEMPLATE_SUGGESTION_LIMIT } from "@/lib/constants";
import { JobTemplateOption } from "@/lib/types";
import { cn, renderHtml } from "@/lib/utils";

interface JobTemplateSuggestionsProps {
  fieldLabel: string;
  templates: JobTemplateOption[];
  isLoading?: boolean;
  /** Whether the editor already has text a draft would replace. */
  hasContent: boolean;
  /** Fills a template's placeholders with the job's details. */
  fillTemplate: (content: string) => string;
  onApply: (content: string) => void;
}

/**
 * Offers ready-made drafts for a description editor. The modal first lists
 * each draft's name and summary; picking one shows its preview, filled with
 * the job's details, and the button that applies it.
 */
export function JobTemplateSuggestions({
  fieldLabel,
  templates,
  isLoading,
  hasContent,
  fillTemplate,
  onApply,
}: JobTemplateSuggestionsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string>();

  const drafts = templates.slice(0, JOB_TEMPLATE_SUGGESTION_LIMIT);
  const selected = drafts.find((draft) => draft.value === selectedId);
  const fieldName = fieldLabel.toLowerCase();

  const open = () => {
    setSelectedId(undefined);
    setIsOpen(true);
  };

  const apply = () => {
    if (!selected) return;

    onApply(selected.content);
    setIsOpen(false);
  };

  if (!isLoading && drafts.length === 0) return <></>;

  return (
    <>
      <Button
        variant="tertiary"
        size="sm"
        disabled={isLoading}
        leadingIcon={<Sparkles className="size-4" aria-hidden="true" />}
        onClick={open}
      >
        {isLoading ? "Preparing drafts..." : "Write it for me"}
      </Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        className={cn(
          "max-w-lg gap-6 transition-[max-width] duration-200 motion-reduce:transition-none",
          selected && "max-w-3xl",
        )}
      >
        <ModalHeader
          title={
            <>
              <Sparkles className="size-5 text-primary" aria-hidden="true" />
              Pick a starting draft
            </>
          }
          titleClassName="flex items-center gap-2"
          subtitle={`Drafts of the ${fieldName} written for this role. Preview one with your job's details; you can edit it after applying.`}
        />

        <section className={cn("grid gap-4", selected && "sm:grid-cols-5")}>
          <ul
            aria-label={`${fieldLabel} drafts`}
            className={cn("flex flex-col gap-2", selected && "sm:col-span-2")}
          >
            {drafts.map((draft) => {
              const isSelected = draft.value === selected?.value;

              return (
                <li
                  key={draft.value}
                  className={cn(
                    "flex flex-col gap-1 rounded-lg border-2 border-border p-3 transition-colors",
                    isSelected && "border-primary bg-primary-subtle",
                  )}
                >
                  <h3 className="text-body-md font-semibold text-foreground">
                    {draft.label}
                  </h3>
                  <p className="line-clamp-2 text-body-sm text-muted-foreground">
                    {draft.description}
                  </p>
                  <Button
                    variant="tertiary"
                    size="sm"
                    className="mt-1 w-auto self-start"
                    aria-pressed={isSelected}
                    aria-label={`${isSelected ? "Hide" : "Show"} preview of ${draft.label}`}
                    leadingIcon={
                      isSelected ? (
                        <EyeOff className="size-4" aria-hidden="true" />
                      ) : (
                        <Eye className="size-4" aria-hidden="true" />
                      )
                    }
                    onClick={() =>
                      setSelectedId(isSelected ? undefined : draft.value)
                    }
                  >
                    {isSelected ? "Hide preview" : "Click to preview"}
                  </Button>
                </li>
              );
            })}
          </ul>

          {selected && (
            <article
              aria-label={`${selected.label} preview`}
              aria-live="polite"
              className="rich-text custom-scrollbar max-h-96 overflow-y-auto rounded-lg border border-border bg-background p-4 text-body-md text-foreground sm:col-span-3"
            >
              {renderHtml(fillTemplate(selected.content))}
            </article>
          )}
        </section>

        <DialogFooter className="items-center">
          {selected && hasContent && (
            <p className="mr-auto text-body-sm text-muted-foreground">
              Applying replaces what you&apos;ve written in {fieldName}.
            </p>
          )}
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setIsOpen(false)}
          >
            Cancel
          </Button>
          {selected && (
            <Button size="sm" onClick={apply}>
              Apply draft
            </Button>
          )}
        </DialogFooter>
      </Modal>
    </>
  );
}
