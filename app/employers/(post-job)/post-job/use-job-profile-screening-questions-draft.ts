"use client";

import { useMutation } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import {
  UseFieldArrayAppend,
  UseFieldArrayRemove,
  useFormContext,
} from "react-hook-form";
import { toast } from "sonner";

import {
  createJobScreeningQuestions,
  deleteJobScreeningQuestions,
} from "@/lib/api";
import { DEFAULT_API_ERROR_MESSAGE } from "@/lib/constants";
import { JobScreeningQuestion, JobScreeningQuestions } from "@/lib/schemas";
import { getApiMessage, getJobScreeningQuestionPayload } from "@/lib/utils";
import { useJobProfileScreeningQuestions } from "@/hooks";

interface UseJobProfileScreeningQuestionsDraftOptions {
  jobId: string | null;
  jobProfileId?: string | null;
  /** Job profile the questions were drafted from; null until drafted. */
  draftedProfileId: string | null;
  onDraftProfile: (jobProfileId: string) => void;
  append: UseFieldArrayAppend<JobScreeningQuestions, "screeningQuestions">;
  remove: UseFieldArrayRemove;
}

/**
 * Adds the job profile's screening questions when the job has none yet. When
 * the profile changes, the questions added from a suggestion are swapped for
 * the new profile's questions and the employer's own questions are kept. A
 * draft that already has questions is left as it is.
 */
export function useJobProfileScreeningQuestionsDraft({
  jobId,
  jobProfileId,
  draftedProfileId,
  onDraftProfile,
  append,
  remove,
}: UseJobProfileScreeningQuestionsDraftOptions) {
  const { getValues } = useFormContext<JobScreeningQuestions>();
  const { profileQuestions, isLoading } =
    useJobProfileScreeningQuestions(jobProfileId);
  const checkedProfileIdRef = useRef<string | null>(null);

  const replaceSuggestedQuestions = async (
    newProfileQuestions: JobScreeningQuestion[],
  ) => {
    if (!jobId) {
      toast.error(DEFAULT_API_ERROR_MESSAGE);
      return;
    }

    const questions = getValues("screeningQuestions");
    const suggestedIndexes = questions.flatMap((question, index) =>
      question.screeningQuestionId ? [index] : [],
    );
    const savedSuggestedIds = suggestedIndexes.flatMap(
      (index) => questions[index].jobScreeningQuestionId ?? [],
    );

    if (savedSuggestedIds.length) {
      const response = await deleteJobScreeningQuestions({
        jobScreeningQuestionIds: savedSuggestedIds,
      });

      if (!response.success) {
        toast.error(getApiMessage(response) || DEFAULT_API_ERROR_MESSAGE);
        return;
      }
    }

    remove(suggestedIndexes);

    const keptQuestions = new Set(
      questions
        .filter((_, index) => !suggestedIndexes.includes(index))
        .map(({ question }) => question),
    );
    const newQuestions = newProfileQuestions.filter(
      ({ question }) => !keptQuestions.has(question),
    );

    if (!newQuestions.length) return;

    const response = await createJobScreeningQuestions({
      jobId,
      questions: newQuestions.map((question) =>
        getJobScreeningQuestionPayload(question),
      ),
    });

    if (!response.success || !response.data) {
      toast.error(getApiMessage(response) || DEFAULT_API_ERROR_MESSAGE);
      return;
    }

    const savedQuestions = response.data;

    append(
      newQuestions.map((question, index) => ({
        ...question,
        jobScreeningQuestionId: savedQuestions[index]?.jobScreeningQuestionId,
      })),
    );
  };

  const { mutate, isPending: isApplying } = useMutation({
    mutationFn: replaceSuggestedQuestions,
  });

  useEffect(() => {
    if (
      isLoading ||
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

    mutate(profileQuestions);
  }, [
    isLoading,
    jobProfileId,
    draftedProfileId,
    profileQuestions,
    getValues,
    onDraftProfile,
    mutate,
  ]);

  return {
    isDrafting: isApplying || (isLoading && jobProfileId !== draftedProfileId),
  };
}
