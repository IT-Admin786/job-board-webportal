"use client";

import { useQuery } from "@tanstack/react-query";

import { getJobBenefitTemplates, getJobProfileTemplates } from "@/lib/api";
import {
  JOB_PROFILE_TEMPLATE_FIELDS,
  JOB_TEMPLATE_LIMIT,
} from "@/lib/constants";
import { JobDescription } from "@/lib/schemas";
import { JobTemplateOption } from "@/lib/types";

type JobTemplatesByField = Partial<
  Record<keyof JobDescription, JobTemplateOption[]>
>;

/**
 * Active templates for each description editor: profile templates (for the
 * job's profile when one is chosen) by their type, and benefit templates.
 */
export function useJobTemplates(jobProfileId?: string | null) {
  const { data: profileTemplates = {}, isPending: areProfileTemplatesLoading } =
    useQuery({
      queryKey: ["employer-job-profile-templates", jobProfileId],
      queryFn: async () => {
        const response = await getJobProfileTemplates({
          limit: String(JOB_TEMPLATE_LIMIT),
          jobProfileId: jobProfileId || undefined,
        });

        return (response.data ?? []).reduce<JobTemplatesByField>(
          (templates, template) => {
            const field = JOB_PROFILE_TEMPLATE_FIELDS[template.type];
            const option = {
              value: template.jobProfileTemplateId,
              label: template.name,
              description: template.description,
              content: template.content,
            };

            return {
              ...templates,
              [field]: [...(templates[field] ?? []), option],
            };
          },
          {},
        );
      },
    });

  const { data: benefitTemplates = [], isPending: areBenefitTemplatesLoading } =
    useQuery({
      queryKey: ["employer-job-benefit-templates"],
      queryFn: async () => {
        const response = await getJobBenefitTemplates({
          limit: String(JOB_TEMPLATE_LIMIT),
        });

        return (response.data ?? []).map<JobTemplateOption>((template) => ({
          value: template.jobBenefitTemplateId,
          label: template.name,
          description: template.description,
          content: template.content,
        }));
      },
    });

  const templatesByField: JobTemplatesByField = {
    ...profileTemplates,
    benefits: benefitTemplates,
  };

  return {
    templatesByField,
    isLoading: areProfileTemplatesLoading || areBenefitTemplatesLoading,
  };
}
