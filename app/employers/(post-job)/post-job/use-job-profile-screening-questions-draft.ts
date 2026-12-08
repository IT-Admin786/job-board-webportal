"use client";

import { useMutation } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import { UseFieldArrayReplace, useFormContext } from "react-hook-form";
import { toast } from "sonner";

import { replaceJobScreeningQuestionsWithJobProfile } from "@/lib/api";
import { DEFAULT_API_ERROR_MESSAGE } from "@/lib/constants";
import { JobScreeningQuestions } from "@/lib/schemas";
import { JobScreeningQuestionsDraft } from "@/lib/types";
import { getApiMessage, getJobScreeningQuestionFromApi } from "@/lib/utils";

interface UseJobProfileScreeningQuestionsDraftOptions {
  jobId: string | null;
  jobProfileId?: string | null;
  /** What the current questions were drafted for; null when not drafted. */
  draft: JobScreeningQuestionsDraft | null;
  onDraft: (draft: JobScreeningQuestionsDraft) => void;
  replace: UseFieldArrayReplace<JobScreeningQuestions, "screeningQuestions">;
}

/**
 * Adds the job profile's screening questions when the step opens with none
 * and they weren't drafted for this job and profile yet, so questions the
 * employer removed stay removed. When the job profile changes after drafting,
 * offers to replace every question with the new profile's.
 */
export function useJobProfileScreeningQuestionsDraft({
  jobId,
  jobProfileId,
  draft,
  onDraft,
  replace,
}: UseJobProfileScreeningQuestionsDraftOptions) {
  const { getValues } = useFormContext<JobScreeningQuestions>();
  const hasCheckedRef = useRef(false);

  const draftQuestions = async (profileId: string) => {
    if (!jobId) {
      toast.error(DEFAULT_API_ERROR_MESSAGE);
      return;
    }

    const response = await replaceJobScreeningQuestionsWithJobProfile({
      jobId,
      jobProfileId: profileId,
    });

    if (!response.success || !response.data) {
      toast.error(getApiMessage(response) || DEFAULT_API_ERROR_MESSAGE);
      return;
    }

    replace(
      response.data.flatMap(
        (apiQuestion) => getJobScreeningQuestionFromApi(apiQuestion) ?? [],
      ),
    );
    onDraft({ jobId, jobProfileId: profileId });
  };

  const { mutate, isPending } = useMutation({ mutationFn: draftQuestions });

  const isDraftedForJob = draft !== null && draft.jobId === jobId;
  const isDraftedForProfile =
    isDraftedForJob && draft.jobProfileId === jobProfileId;

  useEffect(() => {
    if (!jobProfileId || hasCheckedRef.current) return;

    hasCheckedRef.current = true;

    if (isDraftedForProfile || getValues("screeningQuestions").length > 0) {
      return;
    }

    mutate(jobProfileId);
  }, [jobProfileId, isDraftedForProfile, getValues, mutate]);

  const hasProfileChanged =
    Boolean(jobProfileId) && isDraftedForJob && !isDraftedForProfile;

  const redraftWithProfile = () => {
    if (jobProfileId) mutate(jobProfileId);
  };

  return { isDrafting: isPending, hasProfileChanged, redraftWithProfile };
}
