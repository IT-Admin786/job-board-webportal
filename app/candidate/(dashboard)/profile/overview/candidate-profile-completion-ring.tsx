import type { ReactNode } from "react";

import { PROFILE_COMPLETION_TONES } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface CandidateProfileCompletionRingProps {
  /** Whole percent, 0 to 100. */
  completion: number;
  children: ReactNode;
}

/** A progress ring around the profile photo that fills clockwise from 12 o'clock, with the percent under it. */
export function CandidateProfileCompletionRing({
  completion,
  children,
}: CandidateProfileCompletionRingProps) {
  const tone =
    PROFILE_COMPLETION_TONES.findLast(
      ({ minPercent }) => completion >= minPercent,
    ) ?? PROFILE_COMPLETION_TONES[0];

  return (
    <div className="relative mb-2 size-32 p-2">
      <svg
        role="progressbar"
        aria-label="Profile completion"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={completion}
        aria-valuetext={`${completion}% complete`}
        viewBox="0 0 128 128"
        className="absolute inset-0 size-full -rotate-90"
      >
        <circle
          cx="64"
          cy="64"
          r="62"
          fill="none"
          strokeWidth="4"
          className="stroke-muted"
        />
        {completion > 0 && (
          <circle
            cx="64"
            cy="64"
            r="62"
            fill="none"
            strokeWidth="4"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={`${completion} 100`}
            className={cn("transition-all", tone.strokeClassName)}
          />
        )}
      </svg>
      {children}
      <span
        aria-hidden="true"
        className={cn(
          "absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full border-2 border-card px-2 text-caption font-semibold",
          tone.badgeClassName,
        )}
      >
        {completion}%
      </span>
    </div>
  );
}
