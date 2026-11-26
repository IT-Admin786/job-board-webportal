"use client";

import { Plus } from "lucide-react";
import { useRef, type ChangeEvent, type ReactNode } from "react";

import { Button, type ButtonSize, type ButtonVariant } from "@/components/ui";

import { formatFileSize } from "@/lib/utils";

interface FileUploadInputProps {
  label: string;
  accept?: string;
  multiple?: boolean;
  maxFiles?: number;
  maxSizeInBytes?: number;
  loading?: boolean;
  disabled?: boolean;
  variant?: ButtonVariant;
  size?: ButtonSize;
  leadingIcon?: ReactNode;
  className?: string;
  onFilesSelect: (files: File[]) => void;
  onValidationError?: (message: string) => void;
}

function getSelectionError(
  files: File[],
  accept?: string,
  maxFiles?: number,
  maxSizeInBytes?: number,
) {
  const isTypeRejected = (file: File) =>
    !accept
      ?.split(",")
      .some((ext) =>
        file.name.toLowerCase().endsWith(ext.trim().toLowerCase()),
      );

  if (accept && files.some(isTypeRejected)) {
    return `Only ${accept} files are allowed.`;
  }

  if (maxFiles !== undefined && files.length > maxFiles) {
    return `You can upload up to ${maxFiles} files at a time.`;
  }

  if (
    maxSizeInBytes !== undefined &&
    files.some((file) => file.size > maxSizeInBytes)
  ) {
    return `Each file must be ${formatFileSize(maxSizeInBytes)} or smaller.`;
  }

  return null;
}

/**
 * A button that opens the file picker and hands back the picked files right
 * away, for uploads that start as soon as files are chosen.
 */
export function FileUploadInput({
  label,
  accept,
  multiple = false,
  maxFiles,
  maxSizeInBytes,
  loading = false,
  disabled = false,
  variant = "tertiary",
  size = "sm",
  leadingIcon = <Plus className="size-4" />,
  className,
  onFilesSelect,
  onValidationError,
}: FileUploadInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";

    if (files.length === 0) {
      return;
    }

    const error = getSelectionError(files, accept, maxFiles, maxSizeInBytes);

    if (error) {
      onValidationError?.(error);
      return;
    }

    onFilesSelect(files);
  };

  return (
    <>
      <Button
        variant={variant}
        size={size}
        leadingIcon={leadingIcon}
        loading={loading}
        disabled={disabled}
        className={className}
        onClick={() => inputRef.current?.click()}
      >
        {label}
      </Button>
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        accept={accept}
        multiple={multiple}
        disabled={loading || disabled}
        aria-label={label}
        onChange={handleChange}
      />
    </>
  );
}
