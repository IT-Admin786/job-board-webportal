import type { Metadata } from "next";
import { connection } from "next/server";

import { SchoolDirectory } from "./school-directory";

export const metadata: Metadata = {
  title: "Explore Schools",
  description:
    "Browse schools hiring educators and support staff, and see their open roles.",
};

export default async function SchoolListingPage() {
  await connection();

  return <SchoolDirectory />;
}
