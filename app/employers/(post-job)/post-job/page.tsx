import { Metadata } from "next";

import { PostJobForm } from "./post-job-form";

interface PostJobPageProps {
  searchParams: Promise<{ jobId?: string }>;
}

export const metadata: Metadata = {
  title: "Post a Job",
  description: "Post a new job for your school in five short steps.",
};

export default async function Page({ searchParams }: PostJobPageProps) {
  const { jobId } = await searchParams;

  return <PostJobForm jobId={jobId} />;
}
