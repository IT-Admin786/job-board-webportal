"use client";

import { ChoiceCardGroup } from "@/components/common";

import { ChoiceCardOption } from "@/lib/types";

interface JobTemplatePickerProps<T extends ChoiceCardOption<string>> {
  templates: T[];
  selectedId?: string | null;
  /** Says what picking a template does to the current content. */
  description: string;
  ariaLabel?: string;
  disabled?: boolean;
  onSelect: (template: T) => void;
}

/** Inline list of AI templates to pick from. */
export function JobTemplatePicker<T extends ChoiceCardOption<string>>({
  templates,
  selectedId,
  description,
  ariaLabel = "AI templates",
  disabled,
  onSelect,
}: JobTemplatePickerProps<T>) {
  return (
    <div className="duration-200 animate-in fade-in slide-in-from-top-2 motion-reduce:animate-none">
      <ChoiceCardGroup
        ariaLabel={ariaLabel}
        description={description}
        options={templates}
        value={selectedId}
        disabled={disabled}
        onValueChange={(value) => {
          const template = templates.find((option) => option.value === value);

          if (template) onSelect(template);
        }}
      />
    </div>
  );
}
