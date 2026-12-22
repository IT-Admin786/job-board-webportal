import { Card, Skeleton } from "@/components/ui";

import { CONTACT_DOCUMENT_SECTIONS } from "@/lib/constants";

export function CandidateDocumentsSkeleton() {
  return (
    <>
      <p role="status" className="sr-only">
        Loading your documents
      </p>
      {CONTACT_DOCUMENT_SECTIONS.map(({ type }) => (
        <Card
          key={type}
          as="div"
          padded="none"
          aria-hidden="true"
          className="flex flex-col gap-5 p-6"
        >
          <div className="flex items-center gap-3">
            <Skeleton className="size-10 rounded-lg" />
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <Skeleton className="h-5 w-full max-w-40" />
              <Skeleton className="h-4 w-full max-w-64" />
            </div>
          </div>
          <Skeleton className="h-18 w-full" />
        </Card>
      ))}
    </>
  );
}
