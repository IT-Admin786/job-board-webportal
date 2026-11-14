import type { ReactNode } from "react";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";

import type { HtmlEditorProps } from "@/lib/types";
import { HtmlEditor } from "./html-editor";

interface HtmlEditorWithLabelProps {
  label: ReactNode;
  editorProps: HtmlEditorProps;
  /** Shown beside the label, e.g. a template picker. */
  actions?: ReactNode;
  /** Shown between the label row and the editor. */
  addon?: ReactNode;
  description?: string;
  required?: boolean;
  error?: string;
  className?: string;
}

export function HtmlEditorWithLabel({
  label,
  editorProps,
  actions,
  addon,
  description,
  required = false,
  error,
  className,
}: HtmlEditorWithLabelProps) {
  return (
    <Field className={className}>
      {actions ? (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <FieldLabel required={required}>{label}</FieldLabel>
          {actions}
        </div>
      ) : (
        <FieldLabel required={required}>{label}</FieldLabel>
      )}
      {description && <FieldDescription>{description}</FieldDescription>}
      {addon}
      <HtmlEditor invalid={Boolean(error)} {...editorProps} />
      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
}
