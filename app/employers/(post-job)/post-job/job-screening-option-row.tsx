"use client";

import { Trash2 } from "lucide-react";

import { Button, Checkbox, Input } from "@/components/ui";

import { JOB_SCREENING_OPTION_MAX_LENGTH } from "@/lib/constants";

interface JobScreeningOptionRowProps {
  index: number;
  option: string;
  isChecked: boolean;
  canRemove: boolean;
  error?: string;
  onOptionChange: (value: string) => void;
  onCheckedChange: (isChecked: boolean) => void;
  onRemove: () => void;
}

export function JobScreeningOptionRow({
  index,
  option,
  isChecked,
  canRemove,
  error,
  onOptionChange,
  onCheckedChange,
  onRemove,
}: JobScreeningOptionRowProps) {
  const optionNumber = index + 1;

  return (
    <li data-field={`options.${index}`} className="flex items-start gap-2">
      <Checkbox
        label={`Mark option ${optionNumber} as an ideal answer`}
        hideLabel
        checked={isChecked}
        disabled={!option.trim()}
        onChange={(event) => onCheckedChange(event.target.checked)}
        className="min-h-control-md"
      />
      <div className="flex-1">
        <Input
          value={option}
          onChange={(event) => onOptionChange(event.target.value)}
          placeholder={`Option ${optionNumber}`}
          aria-label={`Option ${optionNumber}`}
          maxLength={JOB_SCREENING_OPTION_MAX_LENGTH}
          autoComplete="off"
          invalid={Boolean(error)}
          error={error}
        />
      </div>
      <Button
        variant="ghost"
        size="icon"
        className="text-muted-foreground hover:text-destructive"
        aria-label={`Remove option ${optionNumber}`}
        disabled={!canRemove}
        onClick={onRemove}
      >
        <Trash2 className="size-4" />
      </Button>
    </li>
  );
}
