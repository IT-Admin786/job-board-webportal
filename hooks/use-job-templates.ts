"use client";

import { useQuery } from "@tanstack/react-query";

import {
  getJobProfileTemplates,
  getJobScreeningQuestionTemplateGroups,
} from "@/lib/api";
import { JOB_TEMPLATE_LIMIT } from "@/lib/constants";
import {
  JobScreeningQuestion,
  jobScreeningQuestionSchema,
} from "@/lib/schemas";
import {
  JobScreeningTemplateGroupOption,
  JobTemplateOption,
} from "@/lib/types";
import { getJobScreeningQuestionFromTemplate } from "@/lib/utils";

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
 * A job profile's screening question template groups. Templates the wizard
 * can't ask, or that fail its checks, are left out, and so are groups left
 * empty.
 */
export function useJobScreeningTemplateGroups(jobProfileId?: string | null) {
  const { data: templateGroups = [], isLoading } = useQuery({
    queryKey: ["employer-job-screening-template-groups", jobProfileId],
    enabled: Boolean(jobProfileId),
    queryFn: async () => {
      const response = await getJobScreeningQuestionTemplateGroups({
        limit: String(JOB_TEMPLATE_LIMIT),
        jobProfileId: jobProfileId || undefined,
      });

      return (response.data ?? [])
        .map<JobScreeningTemplateGroupOption>((group) => ({
          value: group.jobScreeningQuestionTemplateGroupId,
          label: group.name,
          description: group.description ?? undefined,
          questions: group.items
            .map(({ jobScreeningQuestionTemplate }) =>
              getJobScreeningQuestionFromTemplate(jobScreeningQuestionTemplate),
            )
            .filter(
              (question): question is JobScreeningQuestion =>
                jobScreeningQuestionSchema.safeParse(question).success,
            ),
        }))
        .filter(({ questions }) => questions.length > 0);
    },
  });

  return { templateGroups, isLoading };
}
