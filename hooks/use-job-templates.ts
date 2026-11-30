"use client";

import { useQuery } from "@tanstack/react-query";

import {
  getJobProfileScreeningQuestions,
  getJobProfileTemplates,
  getScreeningQuestionCategories,
  getSuggestedScreeningQuestions,
} from "@/lib/api";
import { JOB_TEMPLATE_LIMIT } from "@/lib/constants";
import {
  JobScreeningQuestion,
  jobScreeningQuestionSchema,
} from "@/lib/schemas";
import {
  ChoiceCardOption,
  JobTemplateOption,
  SuggestedJobScreeningQuestion,
} from "@/lib/types";
import { getJobScreeningQuestionFromSuggestion } from "@/lib/utils";

/** Active full description drafts written for a job profile. */
export function useJobProfileTemplates(jobProfileId?: string | null) {
  const { data: profileTemplates = [], isPending } = useQuery({
    queryKey: ["employer-job-profile-templates", jobProfileId],
    queryFn: async () => {
      const response = await getJobProfileTemplates({
        limit: String(JOB_TEMPLATE_LIMIT),
        jobProfileId: jobProfileId || undefined,
      });

      return (response.data ?? []).map<JobTemplateOption>((template) => ({
        value: template.jobProfileTemplateId,
        label: template.name,
        description: template.description,
        content: template.content,
      }));
    },
  });

  return { profileTemplates, isLoading: isPending };
}

/** Fetches every page of a list endpoint. */
async function getAllPages<T>(
  getPage: (query: BaseApiQueryParams) => Promise<ApiPaginationResponse<T[]>>,
) {
  const rows: T[] = [];

  for (let page = 1; ; page += 1) {
    const response = await getPage({
      limit: String(JOB_TEMPLATE_LIMIT),
      page: String(page),
    });
    const pageRows = response.data ?? [];

    rows.push(...pageRows);

    if (
      !response.success ||
      pageRows.length < JOB_TEMPLATE_LIMIT ||
      rows.length >= (response.total ?? 0)
    ) {
      return rows;
    }
  }
}

/** Active screening question categories, for filtering the suggestions. */
export function useScreeningQuestionCategories() {
  const { data: categories = [] } = useQuery({
    queryKey: ["employer-screening-question-categories"],
    queryFn: async () => {
      const categories = await getAllPages(getScreeningQuestionCategories);

      return categories.map<ChoiceCardOption<string>>((category) => ({
        value: category.screeningQuestionCategoryId,
        label: category.name,
      }));
    },
  });

  return { categories };
}

/** Every active screening question an employer can add, in the wizard's shape. */
export function useSuggestedScreeningQuestions() {
  const { data: suggestions = [], isPending } = useQuery({
    queryKey: ["employer-suggested-screening-questions"],
    queryFn: async () => {
      const questions = await getAllPages(getSuggestedScreeningQuestions);

      return questions.flatMap<SuggestedJobScreeningQuestion>((suggestion) => {
        const question = getJobScreeningQuestionFromSuggestion(suggestion);

        return question
          ? {
              screeningQuestionId: suggestion.screeningQuestionId,
              categoryId: suggestion.screeningQuestionCategoryId,
              question,
            }
          : [];
      });
    },
  });

  return { suggestions, isLoading: isPending };
}

/**
 * A job profile's screening questions in the wizard's shape. Questions the
 * wizard can't ask, or that fail its checks, are left out.
 */
export function useJobProfileScreeningQuestions(jobProfileId?: string | null) {
  const { data: profileQuestions = [], isLoading } = useQuery({
    queryKey: ["employer-job-profile-screening-questions", jobProfileId],
    enabled: Boolean(jobProfileId),
    queryFn: async () => {
      const rows = await getAllPages((query) =>
        getJobProfileScreeningQuestions({
          ...query,
          jobProfileId: jobProfileId || undefined,
        }),
      );

      return rows
        .map((row) =>
          getJobScreeningQuestionFromSuggestion(row.screeningQuestion, row),
        )
        .filter(
          (question): question is JobScreeningQuestion =>
            jobScreeningQuestionSchema.safeParse(question).success,
        );
    },
  });

  return { profileQuestions, isLoading };
}
