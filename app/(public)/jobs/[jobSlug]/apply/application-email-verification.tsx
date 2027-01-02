import { CircleCheck, MailWarning } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { VerifyOtpForm } from "@/components/common";
import { Button, Card, CardHeader, CardTitle } from "@/components/ui";

import { resendCandidateOtp, verifyCandidateOtp } from "@/lib/api";
import { OTP_LENGTH } from "@/lib/constants";
import { JOB_APPLICATION_SUBMITTED_MESSAGE } from "@/lib/constants/job-applications";
import {
  getApiMessage,
  getCandidateApplicationDetailLink,
  isNonEmptyString,
} from "@/lib/utils";

interface ApplicationEmailVerificationProps {
  email: string;
  applicationId: string;
  jobTitle: string;
  company?: string | null;
  isCodeSent: boolean;
  onSendCode: () => Promise<void>;
  /** Needs the candidate's session, so it is called only after the OTP login. */
  onSubmitApplication: () => Promise<ApiResponse>;
  /** The application is still a draft, submitted once the email is verified. */
  isSubmitPending: boolean;
}

export function ApplicationEmailVerification({
  email,
  applicationId,
  jobTitle,
  company,
  isCodeSent,
  onSendCode,
  onSubmitApplication,
  isSubmitPending,
}: ApplicationEmailVerificationProps) {
  const router = useRouter();
  const [isSubmitUnconfirmed, setIsSubmitUnconfirmed] = useState(false);
  const action = isSubmitPending ? "submit" : "track";

  const goToApplication = () => {
    router.replace(getCandidateApplicationDetailLink(applicationId));
    router.refresh();
  };

  const onVerified = async () => {
    if (isSubmitPending) {
      const submitResponse = await onSubmitApplication();

      if (!submitResponse.success) {
        toast.error(getApiMessage(submitResponse));
        setIsSubmitUnconfirmed(true);
        return;
      }

      toast.success(JOB_APPLICATION_SUBMITTED_MESSAGE);
    }

    goToApplication();
  };

  const renderContent = () => {
    if (isSubmitUnconfirmed) {
      return (
        <ApplicationSubmitRetry
          onRetry={onVerified}
          onViewApplication={goToApplication}
        />
      );
    }

    if (!isCodeSent) {
      return (
        <ApplicationEmailVerificationSendCode
          email={email}
          action={action}
          onSendCode={onSendCode}
        />
      );
    }

    return (
      <VerifyOtpForm
        email={email}
        title={`Verify your email to ${isSubmitPending ? "submit your application" : "view application status"}`}
        description={
          <>
            Enter the {OTP_LENGTH}-digit code we sent to{" "}
            <span className="font-semibold text-foreground">{email}</span> to
            sign in and {action} your application.
          </>
        }
        submitLabel={
          isSubmitPending ? "Verify & Submit" : "Verify & View Status"
        }
        verifyOtp={verifyCandidateOtp}
        resendOtp={resendCandidateOtp}
        onVerified={onVerified}
        hideSuccessToast={isSubmitPending}
      />
    );
  };

  return (
    <main className="flex w-full justify-center py-8 px-2">
      <Card padded="md" className="flex w-full max-w-md flex-col gap-5">
        {!isSubmitUnconfirmed && (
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
              {isNonEmptyString(company) && ` at ${company}`} has been{" "}
              {isSubmitPending ? "saved as a draft" : "submitted"}.
            </p>
          </Card>
        )}

        {renderContent()}
      </Card>
    </main>
  );
}

interface ApplicationEmailVerificationSendCodeProps {
  email: string;
  action: string;
  onSendCode: () => Promise<void>;
}

function ApplicationEmailVerificationSendCode({
  email,
  action,
  onSendCode,
}: ApplicationEmailVerificationSendCodeProps) {
  const [isSending, setIsSending] = useState(false);

  const handleSendCode = async () => {
    setIsSending(true);
    await onSendCode();
    setIsSending(false);
  };

  return (
    <>
      <CardHeader className="flex flex-col items-center gap-2 text-center">
        <span
          className="flex size-14 items-center justify-center rounded-full bg-warning-100 text-warning-600"
          aria-hidden="true"
        >
          <MailWarning size={24} />
        </span>
        <CardTitle size="lg" className="font-bold">
          Verify your email to {action} your application
        </CardTitle>
        <p className="text-body-md font-normal text-muted-foreground">
          We couldn&apos;t send a verification code to{" "}
          <span className="font-semibold text-foreground">{email}</span>. Send a
          code to sign in and {action} your application.
        </p>
      </CardHeader>

      <Button fullWidth loading={isSending} onClick={handleSendCode}>
        Send code
      </Button>
    </>
  );
}

interface ApplicationSubmitRetryProps {
  onRetry: () => Promise<void>;
  onViewApplication: () => void;
}

function ApplicationSubmitRetry({
  onRetry,
  onViewApplication,
}: ApplicationSubmitRetryProps) {
  const [isRetrying, setIsRetrying] = useState(false);

  const handleRetry = async () => {
    setIsRetrying(true);
    await onRetry();
    setIsRetrying(false);
  };

  return (
    <>
      <CardHeader className="flex flex-col items-center gap-2 text-center">
        <CardTitle size="lg" className="font-bold">
          We couldn&apos;t confirm your submission
        </CardTitle>
        <p className="text-body-md font-normal text-muted-foreground">
          Your email is verified, but your application may or may not have been
          submitted. View it to check its status, or try again.
        </p>
      </CardHeader>

      <div className="flex flex-col gap-3">
        <Button fullWidth loading={isRetrying} onClick={handleRetry}>
          Try again
        </Button>
        <Button
          variant="ghost"
          fullWidth
          disabled={isRetrying}
          onClick={onViewApplication}
        >
          View application
        </Button>
      </div>
    </>
  );
}
