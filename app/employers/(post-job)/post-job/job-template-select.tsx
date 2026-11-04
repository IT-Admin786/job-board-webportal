"use client";

import { useState } from "react";

import { CommonSelect, ConfirmModal } from "@/components/common";

import { JobTemplateOption } from "@/lib/types";

interface JobTemplateSelectProps {
  fieldLabel: string;
  templates: JobTemplateOption[];
  isLoading?: boolean;
  /** Whether the editor already has text a template would replace. */
  hasContent: boolean;
  onApply: (content: string) => void;
}

export function JobTemplateSelect({
  fieldLabel,
  templates,
  isLoading,
  hasContent,
  onApply,
}: JobTemplateSelectProps) {
  const [selectedId, setSelectedId] = useState<string>();
  const [pendingTemplate, setPendingTemplate] = useState<JobTemplateOption>();

  const apply = (template: JobTemplateOption) => {
    setSelectedId(template.value);
    setPendingTemplate(undefined);
    onApply(template.content);
  };

  if (!isLoading && templates.length === 0) return null;

  return (
    <>
      <CommonSelect
        options={templates}
        value={selectedId ?? ""}
        onValueChange={(value) => {
          const template = templates.find((option) => option.value === value);
          if (!template) return;

          if (hasContent) {
            setPendingTemplate(template);
          } else {
            apply(template);
          }
        }}
        disabled={isLoading}
        placeholder={isLoading ? "Loading templates..." : "Use a template"}
        aria-label={`${fieldLabel} template`}
        className="min-h-control-sm w-56"
      />
      <ConfirmModal
        isOpen={Boolean(pendingTemplate)}
        onClose={() => setPendingTemplate(undefined)}
        title={`Replace ${fieldLabel.toLowerCase()}?`}
        description={`"${pendingTemplate?.label}" will replace what you've written in ${fieldLabel}.`}
        confirmLabel="Replace"
        onConfirm={() => pendingTemplate && apply(pendingTemplate)}
      />
    </>
  );
}
