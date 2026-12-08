import { Metadata } from "next";
import { connection } from "next/server";

import { JobsList } from "./jobs-list";

export const metadata: Metadata = { title: "Jobs" };

export default async function Page() {
  await connection();

  return <JobsList />;
}
