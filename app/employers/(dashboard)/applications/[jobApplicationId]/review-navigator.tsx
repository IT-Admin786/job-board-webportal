"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui";

interface ReviewNavigatorProps {
  total: number;
  /** While the list loads or after it fails, so "0 of 0" isn't shown next to an open record. */
  isCountUnavailable: boolean;
  selectedIndex: number;
  isReviewComplete: boolean;
  contextLabel: string;
  hasPrevious: boolean;
  hasNext: boolean;
  onPrevious: () => void;
  onNext: () => void;
}

export function ReviewNavigator({
  total,
  isCountUnavailable,
  selectedIndex,
  isReviewComplete,
  contextLabel,
  hasPrevious,
  hasNext,
  onPrevious,
  onNext,
}: ReviewNavigatorProps) {
  const position =
    total === 0
      ? 0
      : isReviewComplete
        ? total
        : selectedIndex >= 0
          ? selectedIndex + 1
          : "–";

  return (
    <nav
      aria-label="Candidate navigation"
      className="flex flex-1 items-center justify-between gap-2 md:flex-none md:justify-start"
    >
      <Button
        variant="secondary"
        size="sm"
        leadingIcon={<ArrowLeft className="size-4" />}
        onClick={onPrevious}
        disabled={!hasPrevious}
      >
        <span className="md:hidden">Prev</span>
        <span className="hidden md:inline">Previous</span>
      </Button>
      <div className="text-center md:px-2 md:text-left">
        <p
          aria-live="polite"
          className="text-body-sm font-semibold whitespace-nowrap text-foreground"
        >
          {isCountUnavailable
            ? "Candidate position unavailable"
            : `Candidate ${position} of ${total}`}
        </p>
        <p className="hidden text-caption whitespace-nowrap text-muted-foreground md:block">
          {contextLabel}
        </p>
      </div>
      <Button
        variant="secondary"
        size="sm"
        trailingIcon={<ArrowRight className="size-4" />}
        onClick={onNext}
        disabled={!hasNext}
      >
        Next
      </Button>
    </nav>
  );
}
