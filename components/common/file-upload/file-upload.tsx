"use client";

import { FileText, Upload, X } from "lucide-react";
import { useId, useRef, useState } from "react";

import { Button } from "@/components/ui";
import { Field } from "@/components/ui/field";

interface FileUploadProps {
  label: string;
  description?: string;
  accept?: string;
  required?: boolean;
  containerClassName?: string;
  onFileChange?: (file: File | null) => void;
}

export function FileUpload({
  label,
  description,
  accept,
  required = false,
  containerClassName,
  onFileChange,
}: FileUploadProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);

  const handleFiles = (files: FileList | null) => {
    const nextFile = files?.[0] ?? null;
    setFile(nextFile);
    onFileChange?.(nextFile);
  };

  const handleRemove = () => {
    setFile(null);
    onFileChange?.(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <Field className={containerClassName}>
      {file ? (
        <div className="flex items-center justify-between gap-3 rounded-lg border border-input bg-card px-3 py-2.5">
          <span className="flex min-w-0 items-center gap-2 truncate text-body-md text-foreground">
            <FileText className="size-4 shrink-0 text-muted-foreground" />
            <span className="truncate">{file.name}</span>
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={`Remove ${file.name}`}
            onClick={handleRemove}
          >
            <X className="size-4" />
          </Button>
        </div>
      ) : (
        <label
          htmlFor={inputId}
          className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border border-dashed border-input bg-muted px-4 py-8 text-center transition hover:border-primary"
        >
          <Upload className="size-6 text-primary" />
          <span className="text-body-md font-semibold text-foreground">
            {label}
            {required ? (
              <span className="text-destructive" aria-hidden="true">
                {" "}
                *
              </span>
            ) : (
              " (Optional)"
            )}
          </span>
          {description ? (
            <span className="text-body-sm text-muted-foreground">
              {description}
            </span>
          ) : null}
        </label>
      )}

      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={accept}
        required={required && !file}
        aria-label={label}
        className="sr-only"
        onChange={(event) => handleFiles(event.target.files)}
      />
    </Field>
  );
}
