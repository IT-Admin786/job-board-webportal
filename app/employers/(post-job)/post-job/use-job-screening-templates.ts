"use client";

import { useMutation } from "@tanstack/react-query";
import { useCallback, useEffect, useRef } from "react";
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
import { JobScreeningQuestions } from "@/lib/schemas";
import { JobScreeningTemplateGroupOption } from "@/lib/types";
import { getApiMessage, getJobScreeningQuestionPayload } from "@/lib/utils";
import { useJobScreeningTemplateGroups } from "@/hooks";

interface UseJobScreeningTemplatesOptions {
  jobId: string | null;
  jobProfileId?: string | null;
  /** Group the questions were drafted from; null until drafted. */
  draftedGroupId: string | null;
  onDraftGroup: (groupId: string) => void;
  append: UseFieldArrayAppend<JobScreeningQuestions, "screeningQuestions">;
  remove: UseFieldArrayRemove;
}

/**
 * Drafts the screening questions from the job profile's first template group
 * when the job has none yet, and switches to another group on request.
 * Switching deletes the questions added from a template and keeps the rest.
 */
export function useJobScreeningTemplates({
  jobId,
  jobProfileId,
  draftedGroupId,
  onDraftGroup,
  append,
  remove,
}: UseJobScreeningTemplatesOptions) {
  const { getValues } = useFormContext<JobScreeningQuestions>();
  const { templateGroups, isLoading } =
    useJobScreeningTemplateGroups(jobProfileId);
  const isApplyingRef = useRef(false);
  const hasCheckedDraftRef = useRef(false);

  const templateQuestions = templateGroups
    .flatMap(({ questions }) => questions)
    .filter(
      (question, index, questions) =>
        questions.findIndex(
          ({ jobScreeningQuestionTemplateId }) =>
            jobScreeningQuestionTemplateId ===
            question.jobScreeningQuestionTemplateId,
        ) === index,
    );

  const replaceTemplateQuestions = async (
    group: JobScreeningTemplateGroupOption,
  ) => {
    if (!jobId) {
      toast.error(DEFAULT_API_ERROR_MESSAGE);
      return;
    }

    onDraftGroup(group.value);

    const questions = getValues("screeningQuestions");
    const templateIndexes = questions.flatMap((question, index) =>
      question.jobScreeningQuestionTemplateId ? [index] : [],
    );
    const savedTemplateQuestionIds = templateIndexes.flatMap(
      (index) => questions[index].jobScreeningQuestionId ?? [],
    );

    if (savedTemplateQuestionIds.length) {
      const response = await deleteJobScreeningQuestions({
        jobScreeningQuestionIds: savedTemplateQuestionIds,
      });

      if (!response.success) {
        toast.error(getApiMessage(response) || DEFAULT_API_ERROR_MESSAGE);
        return;
      }
    }

    remove(templateIndexes);

    const keptQuestions = new Set(
      questions
        .filter((_, index) => !templateIndexes.includes(index))
        .map(({ question }) => question),
    );
    const newQuestions = group.questions.filter(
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
    mutationFn: replaceTemplateQuestions,
  });

  const applyGroup = useCallback(
    (group: JobScreeningTemplateGroupOption) => {
      if (isApplyingRef.current) return;

      isApplyingRef.current = true;
      mutate(group, {
        onSettled: () => {
          isApplyingRef.current = false;
        },
      });
    },
    [mutate],
  );

  useEffect(() => {
    if (isLoading || hasCheckedDraftRef.current) return;

    hasCheckedDraftRef.current = true;

    const [firstGroup] = templateGroups;

    if (
      draftedGroupId ||
      !firstGroup ||
      getValues("screeningQuestions").length > 0
    ) {
      return;
    }

    applyGroup(firstGroup);
  }, [isLoading, templateGroups, draftedGroupId, getValues, applyGroup]);

  return {
    templateGroups,
    templateQuestions,
    isLoading,
    isApplying,
    applyGroup,
  };
}
