import { Skeleton } from "@/components/ui";

import { SKELETON_COLUMNS } from "@/lib/constants/candidate";
import { cn } from "@/lib/utils";

export function CandidateProfileOverviewSkeleton() {
  return (
    <div
      className="grid items-start gap-6 lg:grid-cols-2"
      aria-busy="true"
      aria-label="Loading profile"
    >
      {SKELETON_COLUMNS.map(({ id, cardClassNames }) => (
        <div key={id} className="flex min-w-0 flex-col gap-6">
          {cardClassNames.map((heightClassName, index) => (
            <Skeleton
              key={`${id}-${index}`}
              className={cn("w-full rounded-xl", heightClassName)}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
