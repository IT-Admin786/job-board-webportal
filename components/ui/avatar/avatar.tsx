import { cn, hasText, initialsFromName } from "@/lib/utils";
import { avatarVariants } from "./avatar-variants";

interface AvatarProps {
  /** Name used both for the initials placeholder and the accessible label. */
  name: string;
  /**
   * Optional already-resolved local image URL. When omitted (the common case
   * for logos not exported from Figma), an initials placeholder is shown.
   * Remote/expiring Figma URLs must never be passed here (contract rule 12).
   */
  imageUrl?: string;
  size?: number;
  shape?: "rounded" | "circle";
  /** `cover` fills the box and may crop; `contain` keeps the whole image visible (e.g. logos). */
  imageFit?: "cover" | "contain";
  className?: string;
}

export function Avatar({
  name,
  imageUrl,
  size = 40,
  shape = "rounded",
  imageFit = "cover",
  className,
}: AvatarProps) {
  const dimension = { width: size, height: size };

  return (
    <span
      className={cn(avatarVariants({ shape }), className)}
      style={dimension}
      role="img"
      aria-label={name}
    >
      {hasText(imageUrl) ? (
        // Plain img: logos are provided as already-hosted local assets by the
        // consuming app. next/image is reserved for known local dimensions.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className={cn(
            "h-full w-full",
            imageFit === "contain" ? "object-contain" : "object-cover",
          )}
          src={imageUrl}
          alt=""
        />
      ) : (
        <span
          className="inline-flex h-full w-full items-center justify-center"
          aria-hidden="true"
        >
          {initialsFromName(name)}
        </span>
      )}
    </span>
  );
}
