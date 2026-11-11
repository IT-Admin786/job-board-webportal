"use client";

import { Eye, Sparkles } from "lucide-react";
import { useState } from "react";

import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui";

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

  if (!isLoading && drafts.length === 0) return null;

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

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent
          className={cn(
            "max-h-11/12 max-w-lg gap-6 overflow-y-auto transition-[max-width] duration-200 motion-reduce:transition-none",
            selected && "max-w-3xl",
          )}
        >
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="size-5 text-primary" aria-hidden="true" />
              Pick a starting draft
            </DialogTitle>
            <DialogDescription>
              Drafts of the {fieldName} written for this role. Choose one to
              preview it with your job&apos;s details; you can edit it after
              applying.
            </DialogDescription>
          </DialogHeader>

          <section className={cn("grid gap-4", selected && "sm:grid-cols-5")}>
            <ul
              aria-label={`${fieldLabel} drafts`}
              className={cn("flex flex-col gap-2", selected && "sm:col-span-2")}
            >
              {drafts.map((draft) => {
                const isSelected = draft.value === selected?.value;

                return (
                  <li key={draft.value}>
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() =>
                        setSelectedId(isSelected ? undefined : draft.value)
                      }
                      className={cn(
                        "flex w-full flex-col gap-1 rounded-lg border-2 border-border p-3 text-left transition-colors hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        isSelected &&
                          "border-primary bg-primary-subtle hover:border-primary",
                      )}
                    >
                      <span className="text-body-md font-semibold text-foreground">
                        {draft.label}
                      </span>
                      <span className="line-clamp-2 text-body-sm text-muted-foreground">
                        {draft.description}
                      </span>
                      <span
                        className={cn(
                          "mt-1 inline-flex items-center gap-1 text-label-sm font-medium text-primary",
                          isSelected && "text-foreground",
                        )}
                      >
                        <Eye className="size-3.5" aria-hidden="true" />
                        {isSelected
                          ? "Click to hide preview"
                          : "Click to preview"}
                      </span>
                    </button>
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
        </DialogContent>
      </Dialog>
    </>
  );
}
