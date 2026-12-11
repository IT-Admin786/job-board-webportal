import { SearchX } from "lucide-react";

import { Button } from "@/components/ui";

import { PATHS } from "@/lib/constants";
import { SchoolNotFoundSearch } from "./school-not-found-search";
import { SchoolStatusMessage } from "./school-status-message";

export default function SchoolNotFound() {
  return (
    <SchoolStatusMessage
      tone="primary"
      icon={<SearchX size={32} aria-hidden="true" />}
      eyebrow="404 · School not found"
      breadcrumbLabel="Not found"
      title="We couldn't find this school"
      description="The link may be out of date, or the school is no longer listed on our job board. Search the directory or browse open roles instead."
      actions={
        <>
          <Button href={PATHS.SCHOOLS.LIST}>Browse all schools</Button>
          <Button href={PATHS.JOBS.LIST} variant="secondary">
            Search jobs
          </Button>
        </>
      }
    >
      <SchoolNotFoundSearch />
    </SchoolStatusMessage>
  );
}
