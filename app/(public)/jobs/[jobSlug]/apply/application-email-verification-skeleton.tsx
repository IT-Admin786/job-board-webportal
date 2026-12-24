import { Card, Skeleton } from "@/components/ui";

import { OTP_LENGTH } from "@/lib/constants";

/** Mirrors ApplicationEmailVerification's layout so the skeleton matches the real content's size. */
export function ApplicationEmailVerificationSkeleton() {
  return (
    <main
      className="flex w-full justify-center py-8 px-2"
      aria-busy="true"
      aria-label="Sending verification code"
    >
      <Card padded="md" className="flex w-full max-w-md flex-col gap-5">
        <Skeleton className="h-14 w-full rounded-lg" />

        <div className="flex flex-col items-center gap-2">
          <Skeleton className="size-14 rounded-full" />
          <Skeleton className="h-7 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>

        <div className="flex flex-col items-center gap-5">
          <div className="flex justify-center gap-2">
            {Array.from({ length: OTP_LENGTH }, (_, index) => (
              <Skeleton key={index} className="size-12 rounded-lg" />
            ))}
          </div>
          <Skeleton className="h-control-md w-full" />
          <Skeleton className="h-4 w-48" />
        </div>

        <Skeleton className="h-control-md w-full" />
      </Card>
    </main>
  );
}
