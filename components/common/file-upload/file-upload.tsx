"use client";

import { FileText, RefreshCw, Upload, X } from "lucide-react";
import { useId, useRef } from "react";

import { Button, Spinner } from "@/components/ui";
import { Field, FieldError } from "@/components/ui/field";

import { cn, hasText } from "@/lib/utils";

interface FileUploadProps {
  label: string;
  description?: string;
  file?: Pick<File, "name">;
  accept?: string;
  required?: boolean;
  disabled?: boolean;
  loading?: boolean;
  error?: string;
  containerClassName?: string;
  onFileChange?: (file: File | null) => void;
}

export function FileUpload({
  label,
  description,
  accept,
  required = false,
  loading = false,
  disabled = false,
  error,
  containerClassName,
  file,
  onFileChange,
}: FileUploadProps) {
  const inputId = useId();
  const errorId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (files: FileList | null) => {
    const nextFile = files?.[0] ?? null;
    onFileChange?.(nextFile);
  };

  const handleReplace = () => {
    inputRef.current?.click();
  };

  const handleRemove = () => {
    onFileChange?.(null);
    if (inputRef.current !== null) {
      inputRef.current.value = "";
    }
  };

  return (
    <Field
      className={containerClassName}
      aria-busy={loading}
      aria-disabled={disabled}
    >
      {file != null ? (
        <SelectedFile
          name={file.name}
          required={required}
          disabled={disabled}
          loading={loading}
          hasError={hasText(error)}
          onReplace={handleReplace}
          onRemove={handleRemove}
        />
      ) : (
        <label
          htmlFor={inputId}
          className={cn(
            "flex cursor-pointer flex-col items-center gap-2 rounded-lg border border-dashed border-input bg-muted px-4 py-8 text-center transition hover:border-primary",
            hasText(error) && "border-destructive hover:border-destructive",
            (loading || disabled) &&
              "pointer-events-none cursor-wait opacity-60",
          )}
        >
          {loading ? (
            <Spinner className="size-6 text-primary" />
          ) : (
            <Upload className="size-6 text-primary" />
          )}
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
          {hasText(description) ? (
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
        disabled={loading || disabled}
        aria-label={label}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={hasText(error) ? errorId : undefined}
        className="sr-only"
        onChange={(event) => handleFiles(event.target.files)}
      />

      {hasText(error) && <FieldError id={errorId}>{error}</FieldError>}
    </Field>
  );
}

interface SelectedFileProps {
  name: string;
  required: boolean;
  disabled: boolean;
  loading: boolean;
  hasError: boolean;
  onReplace: () => void;
  onRemove: () => void;
}

function SelectedFile({
  name,
  required,
  disabled,
  loading,
  hasError,
  onReplace,
  onRemove,
}: SelectedFileProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 rounded-lg border border-input bg-card px-3 py-2.5",
        hasError && "border-destructive",
      )}
    >
      <span className="flex min-w-0 items-center gap-2 truncate text-body-md text-foreground">
        <FileText className="size-4 shrink-0 text-muted-foreground" />
        <span className="truncate">{name}</span>
      </span>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label={`${required ? "Replace" : "Remove"} ${name}`}
        disabled={disabled}
        loading={loading}
        onClick={required ? onReplace : onRemove}
      >
        {loading ? null : required ? (
          <RefreshCw className="size-4" />
        ) : (
          <X className="size-4" />
        )}
      </Button>
    </div>
  );
}
