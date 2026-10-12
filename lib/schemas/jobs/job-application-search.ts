import { z } from "zod";

export const jobApplicationSearchSchema = z.object({
  applicationId: z.string().trim().min(1, "Application ID is required"),
});

export type JobApplicationSearch = z.infer<typeof jobApplicationSearchSchema>;
