"use client";

import { useQuery } from "@tanstack/react-query";

import { getJobProfileTemplates } from "@/lib/api";
import { JOB_TEMPLATE_LIMIT } from "@/lib/constants";
import { JobTemplateOption } from "@/lib/types";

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
