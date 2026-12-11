import { Metadata } from "next";

import { ApplicantReview } from "./applicant-review";

interface ApplicationDetailPageProps {
  params: Promise<{ jobApplicationId: string }>;
}

export const metadata: Metadata = { title: "Application" };

export default async function Page({ params }: ApplicationDetailPageProps) {
  const { jobApplicationId } = await params;

  return (
    <div className="mx-auto w-full max-w-app p-4 pb-48 md:px-10 md:py-8 xl:px-12 xl:py-10">
      <ApplicantReview
        key={jobApplicationId}
        jobApplicationId={jobApplicationId}
      />
    </div>
  );
}
