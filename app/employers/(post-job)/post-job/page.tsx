import { Metadata } from "next";

import { PostJobForm } from "./post-job-form";

export const metadata: Metadata = {
  title: "Post a Job",
  description: "Post a new job for your school in five short steps.",
};

export default function Page() {
  return <PostJobForm />;
}
