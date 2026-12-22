"use client";

import { useQuery } from "@tanstack/react-query";

import { Button, Skeleton } from "@/components/ui";

import { getEmployerApplicantScreeningAnswers } from "@/lib/api";
import { ScreeningAnswersCard } from "./screening-answers-card";

interface CandidateScreeningAnswersProps {
  jobApplicationId: string;
}

export function CandidateScreeningAnswers({
  jobApplicationId,
}: CandidateScreeningAnswersProps) {
  const {
    data: screeningResponse,
    isPending,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["employer-applicant-screening-answers", jobApplicationId],
    queryFn: () => getEmployerApplicantScreeningAnswers(jobApplicationId),
  });

  if (isPending) {
    return <Skeleton className="h-48 w-full rounded-xl" />;
  }

  if (screeningResponse?.success !== true) {
    return (
      <div
        role="alert"
        className="flex flex-col items-start gap-2 rounded-xl border border-border bg-card p-5"
      >
        <p className="text-body-sm text-destructive">
          Screening questions couldn&apos;t be loaded.
        </p>
        <Button
          size="sm"
          variant="ghost"
          loading={isFetching}
          onClick={() => void refetch()}
        >
          Try again
        </Button>
      </div>
    );
  }

  return screeningResponse.data === undefined ? null : (
    <ScreeningAnswersCard screeningAnswers={screeningResponse.data} />
  );
}
