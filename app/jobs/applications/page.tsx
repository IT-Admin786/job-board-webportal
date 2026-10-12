import type { Metadata } from "next";

import { ApplicationContent } from "./application-content";

export const metadata: Metadata = {
  title: "Track Your Application",
  description: "Look up the status of your job application by application ID.",
};

export default function JobApplicationsPage() {
  return (
    <main>
      <section aria-labelledby="application-search-heading">
        <ApplicationContent />
      </section>
    </main>
  );
}
