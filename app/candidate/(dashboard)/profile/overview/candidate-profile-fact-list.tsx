import type { CandidateProfileFact } from "@/lib/types";

interface CandidateProfileFactListProps {
  facts: CandidateProfileFact[];
}

export function CandidateProfileFactList({
  facts,
}: CandidateProfileFactListProps) {
  return (
    <dl className="mt-4 grid gap-4 sm:grid-cols-2">
      {facts.map(({ label, value }) => (
        <div key={label} className="flex min-w-0 flex-col gap-1">
          <dt className="text-caption font-medium tracking-wide text-muted-foreground uppercase">
            {label}
          </dt>
          <dd className="text-body-sm wrap-break-word text-foreground">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
