"use client";

import { useState } from "react";

import { ApplicationSearchForm } from "@/components/jobs";

import { JobApplicationSearch } from "@/lib/schemas";
import { ApplicationDetails } from "./application-details";

export function ApplicationContent() {
  const [applicationId, setApplicationId] = useState<string>();

  const onSubmit = (data: JobApplicationSearch) => {
    const { applicationId } = data;

    setApplicationId(applicationId);
  };

  if (applicationId) {
    return <ApplicationDetails />;
  }

  return (
    <div className="py-50 flex justify-center items-center flex-col gap-2 px-4">
      <header className="flex flex-col gap-2 items-center">
        <h1
          id="application-search-heading"
          className="text-heading-lg text-foreground"
        >
          Track Your Application
        </h1>
        <p className="text-body-md text-muted-foreground">
          Enter the application ID from your confirmation to look up your
          application.
        </p>
      </header>

      <ApplicationSearchForm onSubmit={onSubmit} />
    </div>
  );
}
