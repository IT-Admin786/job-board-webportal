import { Metadata } from "next";

import { JobsList } from "./jobs-list";

export const metadata: Metadata = { title: "Jobs" };

export default function Page() {
  return <JobsList />;
}
