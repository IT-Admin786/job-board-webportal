import { ImageIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface ImagePlaceholderProps {
  className?: string;
  iconClassName?: string;
  "aria-label"?: string;
}

/** Generic fallback shown wherever an image URL is missing. */
export function ImagePlaceholder({
  className,
  iconClassName,
  "aria-label": ariaLabel = "No image available",
}: ImagePlaceholderProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center bg-muted",
        className,
      )}
      role="img"
      aria-label={ariaLabel}
    >
      <ImageIcon className={cn("size-1/3 text-gray-300", iconClassName)} />
    </div>
  );
}
