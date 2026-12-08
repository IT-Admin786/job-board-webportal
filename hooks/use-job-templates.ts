"use client";

import {
  keepPreviousData,
  useInfiniteQuery,
  useQuery,
} from "@tanstack/react-query";

import {
  getJobProfileTemplates,
  getSuggestedScreeningQuestions,
} from "@/lib/api";
import {
  JOB_SCREENING_SUGGESTION_PAGE_SIZE,
  JOB_TEMPLATE_LIMIT,
} from "@/lib/constants";
import { JobTemplateOption, SuggestedJobScreeningQuestion } from "@/lib/types";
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

/**
 * Active screening questions an employer can add, in the wizard's shape, a
 * page at a time and optionally from one category. Questions the wizard can't
 * ask are left out of each page.
 */
export function useSuggestedScreeningQuestions(categoryId?: string | null) {
  const { data, isPending, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useInfiniteQuery({
      queryKey: ["employer-suggested-screening-questions", categoryId],
      initialPageParam: 1,
      placeholderData: keepPreviousData,
      queryFn: async ({ pageParam }) => {
        const response = await getSuggestedScreeningQuestions({
          page: String(pageParam),
          limit: String(JOB_SCREENING_SUGGESTION_PAGE_SIZE),
          screeningQuestionCategoryId: categoryId || undefined,
        });
        const suggestions = (
          response.data ?? []
        ).flatMap<SuggestedJobScreeningQuestion>((suggestion) => {
          const question = getJobScreeningQuestionFromSuggestion(suggestion);

          return question
            ? { screeningQuestionId: suggestion.screeningQuestionId, question }
            : [];
        });

        return { suggestions, total: response.total ?? 0 };
      },
      getNextPageParam: ({ total }, _pages, pageParam) =>
        pageParam * JOB_SCREENING_SUGGESTION_PAGE_SIZE < total
          ? pageParam + 1
          : undefined,
    });

  return {
    suggestions: data?.pages.flatMap((page) => page.suggestions) ?? [],
    isLoading: isPending,
    hasMoreSuggestions: hasNextPage,
    isLoadingMoreSuggestions: isFetchingNextPage,
    loadMoreSuggestions: fetchNextPage,
  };
}
