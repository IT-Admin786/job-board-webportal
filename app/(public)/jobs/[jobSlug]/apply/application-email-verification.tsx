import { BadgeCheck, CircleCheck, MailWarning } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { VerifyOtpForm } from "@/components/common";
import { Button, Card, CardHeader, CardTitle } from "@/components/ui";

import { resendCandidateOtp, verifyCandidateOtp } from "@/lib/api";
import { submitCandidateJobApplication } from "@/lib/api/job-applications";
import { OTP_LENGTH } from "@/lib/constants";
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
  isSubmitPending,
}: ApplicationEmailVerificationProps) {
  const router = useRouter();
  const [isVerified, setIsVerified] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasSubmitFailed, setHasSubmitFailed] = useState(false);
  const action = isSubmitPending ? "submit" : "track";

  const goToApplication = () => {
    router.replace(getCandidateApplicationDetailLink(applicationId));
    router.refresh();
  };

  // Called only after the OTP login, as the submit endpoint needs the
  // candidate's session.
  const submitApplication = async () => {
    setIsSubmitting(true);
    const submitResponse = await submitCandidateJobApplication(applicationId);
    setIsSubmitting(false);

    if (submitResponse.success) {
      toast.success(getApiMessage(submitResponse));
      goToApplication();
      return;
    }

    setHasSubmitFailed(true);
    toast.error(getApiMessage(submitResponse));
  };

  const onVerified = () => {
    if (!isSubmitPending) {
      goToApplication();
      return;
    }

    setIsVerified(true);
    void submitApplication();
  };

  const renderContent = () => {
    if (isVerified) {
      return (
        <ApplicationEmailVerificationSubmit
          isSubmitting={isSubmitting}
          hasSubmitFailed={hasSubmitFailed}
          onSubmit={submitApplication}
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
      />
    );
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
            {isNonEmptyString(company) && ` at ${company}`} has been{" "}
            {isSubmitPending ? "saved" : "submitted"}.
          </p>
        </Card>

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

interface ApplicationEmailVerificationSubmitProps {
  isSubmitting: boolean;
  hasSubmitFailed: boolean;
  onSubmit: () => Promise<void>;
  onViewApplication: () => void;
}

function ApplicationEmailVerificationSubmit({
  isSubmitting,
  hasSubmitFailed,
  onSubmit,
  onViewApplication,
}: ApplicationEmailVerificationSubmitProps) {
  return (
    <>
      <CardHeader className="flex flex-col items-center gap-2 text-center">
        <span
          className="flex size-14 items-center justify-center rounded-full bg-success-100 text-success-600"
          aria-hidden="true"
        >
          <BadgeCheck size={24} />
        </span>
        <CardTitle size="lg" className="font-bold">
          Your email is verified
        </CardTitle>
        <p
          className="text-body-md font-normal text-muted-foreground"
          aria-live="polite"
        >
          {hasSubmitFailed
            ? "We couldn't submit your application. Try again, or open it to submit it later."
            : "Submitting your application…"}
        </p>
      </CardHeader>

      <div className="flex flex-col gap-3">
        <Button fullWidth loading={isSubmitting} onClick={onSubmit}>
          Submit application
        </Button>

        {hasSubmitFailed && (
          <Button
            variant="ghost"
            fullWidth
            disabled={isSubmitting}
            onClick={onViewApplication}
          >
            View application
          </Button>
        )}
      </div>
    </>
  );
}
