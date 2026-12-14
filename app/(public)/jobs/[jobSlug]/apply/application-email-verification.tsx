import { CircleCheck } from "lucide-react";
import { useRouter } from "next/navigation";

import { VerifyOtpForm } from "@/components/common";
import { Button, Card } from "@/components/ui";

import { resendCandidateOtp, verifyCandidateOtp } from "@/lib/api";
import { OTP_LENGTH } from "@/lib/constants";
import {
  getCandidateApplicationDetailLink,
  isNonEmptyString,
} from "@/lib/utils";

interface ApplicationEmailVerificationProps {
  email: string;
  applicationId: string;
  jobTitle: string;
  company?: string | null;
  onSkip: () => void;
}

export function ApplicationEmailVerification({
  email,
  applicationId,
  jobTitle,
  company,
  onSkip,
}: ApplicationEmailVerificationProps) {
  const router = useRouter();

  const onVerified = () => {
    router.replace(getCandidateApplicationDetailLink(applicationId));
    router.refresh();
  };

  return (
    <main className="flex w-full justify-center py-8 px-2">
      <Card padded="md" className="flex w-full max-w-md flex-col gap-5">
        <Card
          role="status"
          padded="sm"
          edge="rounded-flush-lg"
          className="flex flex-row items-center gap-3 bg-success-50 text-success-700"
        >
          <CircleCheck
            className="size-5 shrink-0 text-success-600"
            aria-hidden
          />
          <p className="text-body-sm">
            Your application for{" "}
            <span className="font-semibold">{jobTitle}</span>
            {isNonEmptyString(company) && ` at ${company}`} has been submitted.
          </p>
        </Card>

        <VerifyOtpForm
          email={email}
          title="Verify your email to view application status"
          description={
            <>
              Enter the {OTP_LENGTH}-digit code we sent to{" "}
              <span className="font-semibold text-foreground">{email}</span> to
              sign in and track your application.
            </>
          }
          submitLabel="Verify & View Status"
          verifyOtp={verifyCandidateOtp}
          resendOtp={resendCandidateOtp}
          onVerified={onVerified}
        />

        <Button variant="ghost" fullWidth onClick={onSkip}>
          Skip for now
        </Button>
      </Card>
    </main>
  );
}
