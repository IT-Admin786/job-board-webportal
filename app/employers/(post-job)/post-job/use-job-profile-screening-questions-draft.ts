"use client";

import { useMutation } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import { UseFieldArrayReplace, useFormContext } from "react-hook-form";
import { toast } from "sonner";

import { replaceJobScreeningQuestionsWithJobProfile } from "@/lib/api";
import { DEFAULT_API_ERROR_MESSAGE } from "@/lib/constants";
import { JobScreeningQuestions } from "@/lib/schemas";
import { getApiMessage, getJobScreeningQuestionFromApi } from "@/lib/utils";

interface UseJobProfileScreeningQuestionsDraftOptions {
  jobId: string | null;
  jobProfileId?: string | null;
  /** Job profile the questions were drafted from; null until drafted. */
  draftedProfileId: string | null;
  onDraftProfile: (jobProfileId: string) => void;
  replace: UseFieldArrayReplace<JobScreeningQuestions, "screeningQuestions">;
}

/**
 * Adds the job profile's screening questions when the job has none yet. When
 * the profile changes, the server swaps the questions added from a suggestion
 * for the new profile's questions and keeps the employer's own questions. A
 * draft that already has questions is left as it is.
 */
export function useJobProfileScreeningQuestionsDraft({
  jobId,
  jobProfileId,
  draftedProfileId,
  onDraftProfile,
  replace,
}: UseJobProfileScreeningQuestionsDraftOptions) {
  const { getValues } = useFormContext<JobScreeningQuestions>();
  const checkedProfileIdRef = useRef<string | null>(null);

  const replaceSuggestedQuestions = async (newJobProfileId: string) => {
    if (!jobId) {
      toast.error(DEFAULT_API_ERROR_MESSAGE);
      return;
    }

    const response = await replaceJobScreeningQuestionsWithJobProfile({
      jobId,
      jobProfileId: newJobProfileId,
    });

    if (!response.success || !response.data) {
      toast.error(getApiMessage(response) || DEFAULT_API_ERROR_MESSAGE);
      return;
    }

    const currentQuestions = new Map(
      getValues("screeningQuestions").map((question) => [
        question.jobScreeningQuestionId,
        question,
      ]),
    );

    replace(
      response.data.flatMap(
        (apiQuestion) =>
          currentQuestions.get(apiQuestion.jobScreeningQuestionId) ??
          getJobScreeningQuestionFromApi(apiQuestion) ??
          [],
      ),
    );
  };

  const { mutate, isPending } = useMutation({
    mutationFn: replaceSuggestedQuestions,
  });

  useEffect(() => {
    if (
      !jobProfileId ||
      jobProfileId === draftedProfileId ||
      checkedProfileIdRef.current === jobProfileId
    ) {
      return;
    }

    checkedProfileIdRef.current = jobProfileId;
    onDraftProfile(jobProfileId);

    const isSavedDraft =
      !draftedProfileId && getValues("screeningQuestions").length > 0;

    if (isSavedDraft) return;

    mutate(jobProfileId);
  }, [jobProfileId, draftedProfileId, getValues, onDraftProfile, mutate]);

  return { isDrafting: isPending };
}
