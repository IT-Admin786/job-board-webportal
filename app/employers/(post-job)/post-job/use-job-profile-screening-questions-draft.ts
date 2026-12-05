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
  replace: UseFieldArrayReplace<JobScreeningQuestions, "screeningQuestions">;
}

/**
 * Adds the job profile's screening questions when the step opens with none.
 * Changing the job profile deletes every question, so the new profile's
 * questions are added the next time the step opens.
 */
export function useJobProfileScreeningQuestionsDraft({
  jobId,
  jobProfileId,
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
  };

  const { mutate, isPending } = useMutation({ mutationFn: draftQuestions });

  useEffect(() => {
    if (!jobProfileId || hasCheckedRef.current) return;

    hasCheckedRef.current = true;

    if (getValues("screeningQuestions").length > 0) return;

    mutate(jobProfileId);
  }, [jobProfileId, getValues, mutate]);

  return { isDrafting: isPending };
}
