"use client";

import { StepperNavigation, StepperSteps } from "@/components/common/stepper";
import { StepperLine } from "@/components/common/stepper/stepper-line";
import { StepperProvider } from "@/components/context";
import { Avatar, Button, Card, CardHeader } from "@/components/ui";
import { ApplicationContactStep } from "@/app/jobs/[jobId]/apply/application-contact-step";
import { ApplicationQuestionsStep } from "@/app/jobs/[jobId]/apply/application-questions-step";
import { ApplicationResumeStep } from "@/app/jobs/[jobId]/apply/application-resume-step";
import { ApplicationReviewStep } from "@/app/jobs/[jobId]/apply/application-review-step";

export default function ApplyPage() {
  return (
    <StepperProvider>
      <div className="flex items-center flex-col w-full gap-5">
        <Card
          as="header"
          edge="flush"
          padded="none"
          className="border-b md:py-3 flex-row justify-between"
          layout="container"
        >
          <div className="flex items-center gap-5">
            <Avatar name="Northstar Labs" />
            <div>
              <CardHeader className="text-body-lg">Job Title</CardHeader>
              <h3 className="text-muted-foreground text-caption">
                Northstar Labs · Brooklyn, NY · Hybrid
              </h3>
            </div>
          </div>

          <Button variant="link" className="text-body-sm font-normal">
            Save & Finish Later
          </Button>
        </Card>

        <StepperLine
          maxStep={4}
          stepLabels={["Contact", "Resume", "Questions", "Review"]}
        />

        <Card className="w-11/20" layout="container">
          <StepperSteps
            steps={[
              <ApplicationContactStep key="contact" />,
              <ApplicationResumeStep key="resume" />,
              <ApplicationQuestionsStep key="questions" />,
              <ApplicationReviewStep key="review" />,
            ]}
            stepLength={4}
          />
        </Card>

        <div className="w-full bg-card border-t border-b sticky bottom-0 flex justify-center">
          <StepperNavigation
            maxStep={4}
            saveLabel="Submit Application"
            className="w-11/20 px-5"
          />
        </div>
      </div>
    </StepperProvider>
  );
}
