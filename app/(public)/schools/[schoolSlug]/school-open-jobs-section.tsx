import { getSchoolJobsServer } from "@/lib/api";
import { SCHOOL_JOBS_PAGE_LIMIT } from "@/lib/constants";
import type { ApiSchoolDetail } from "@/lib/schemas";
import { SchoolOpenJobs } from "./school-open-jobs";

interface SchoolOpenJobsSectionProps {
  school: ApiSchoolDetail;
}

/** Loads the first page on the server, so search engines see the jobs; streamed in behind Suspense. */
export async function SchoolOpenJobsSection({
  school,
}: SchoolOpenJobsSectionProps) {
  const initialPage = await getSchoolJobsServer({
    schoolId: school.schoolId,
    page: 1,
    limit: SCHOOL_JOBS_PAGE_LIMIT,
  });

  return <SchoolOpenJobs school={school} initialPage={initialPage} />;
}
