"use client";

import { ChoiceCardGroup } from "@/components/common";

import { JobTemplateOption } from "@/lib/types";

interface JobDescriptionTemplatePickerProps {
  templates: JobTemplateOption[];
  selectedId?: string;
  onSelect: (template: JobTemplateOption) => void;
}

/** Inline list of AI templates; picking one rewrites the description. */
export function JobDescriptionTemplatePicker({
  templates,
  selectedId,
  onSelect,
}: JobDescriptionTemplatePickerProps) {
  return (
    <div className="duration-200 animate-in fade-in slide-in-from-top-2 motion-reduce:animate-none">
      <ChoiceCardGroup
        ariaLabel="AI templates"
        description="Picking a template replaces your current text."
        options={templates}
        value={selectedId}
        onValueChange={(value) => {
          const template = templates.find((option) => option.value === value);

          if (template) onSelect(template);
        }}
      />
    </div>
  );
}
