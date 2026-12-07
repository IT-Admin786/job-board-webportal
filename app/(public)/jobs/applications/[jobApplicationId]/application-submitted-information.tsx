import { CandidateApplicationAttachment } from "@/components/candidate";
import { Card } from "@/components/ui";

import { FALLBACK_VALUE } from "@/lib/constants";
import type { ApiCandidateApplicationDetails } from "@/lib/schemas";

interface ApplicationSubmittedInformationProps {
  application: ApiCandidateApplicationDetails;
}

export function ApplicationSubmittedInformation({
  application,
}: ApplicationSubmittedInformationProps) {
  const {
    firstName,
    middleName,
    lastName,
    email,
    primaryMobile,
    city,
    state,
    resume,
    coverLetter,
    screeningQuestions,
  } = application;

  const contactFields = [
    {
      label: "Full Name",
      value: [firstName, middleName, lastName].filter(Boolean).join(" "),
    },
    { label: "Email", value: email },
    { label: "Phone", value: primaryMobile },
    { label: "Location", value: [city, state].filter(Boolean).join(", ") },
  ];

  return (
    <Card
      as="section"
      padded="md"
      aria-labelledby="submitted-information-heading"
      className="flex flex-col gap-6"
    >
      <h2
        id="submitted-information-heading"
        className="text-heading-sm font-semibold text-foreground"
      >
        Submitted Information
      </h2>

      <section
        aria-labelledby="contact-information-heading"
        className="flex flex-col gap-4"
      >
        <h3
          id="contact-information-heading"
          className="text-body-md font-semibold text-foreground"
        >
          Contact Information
        </h3>
        <dl className="flex flex-wrap gap-x-8 gap-y-4">
          {contactFields.map(({ label, value }) => (
            <div key={label} className="flex min-w-0 flex-col gap-1">
              <dt className="text-body-sm text-muted-foreground">{label}</dt>
              <dd className="text-body-sm break-all text-foreground">
                {value || FALLBACK_VALUE}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section
        aria-labelledby="resume-heading"
        className="flex flex-col gap-4 border-t border-border pt-6"
      >
        <h3
          id="resume-heading"
          className="text-body-md font-semibold text-foreground"
        >
          Resume
        </h3>
        {resume ? (
          <CandidateApplicationAttachment attachment={resume} />
        ) : (
          <p className="text-body-sm text-muted-foreground">Not provided</p>
        )}
      </section>

      {coverLetter && (
        <section
          aria-labelledby="cover-letter-heading"
          className="flex flex-col gap-4"
        >
          <h3
            id="cover-letter-heading"
            className="text-body-md font-semibold text-foreground"
          >
            Cover Letter
          </h3>
          <CandidateApplicationAttachment attachment={coverLetter} />
        </section>
      )}

      {screeningQuestions.length > 0 && (
        <section
          aria-labelledby="screening-questions-heading"
          className="flex flex-col gap-4 border-t border-border pt-6"
        >
          <h3
            id="screening-questions-heading"
            className="text-body-md font-semibold text-foreground"
          >
            Screening Questions
          </h3>
          <dl className="flex flex-col gap-4">
            {screeningQuestions.map(
              ({ jobScreeningQuestionId, question, applicationAnswers }) => (
                <div
                  key={jobScreeningQuestionId}
                  className="flex flex-col gap-1"
                >
                  <dt className="text-body-sm text-muted-foreground">
                    {question}
                  </dt>
                  <dd className="text-body-md text-foreground">
                    {applicationAnswers
                      .map(({ answerLabel }) => answerLabel)
                      .join(", ") || FALLBACK_VALUE}
                  </dd>
                </div>
              ),
            )}
          </dl>
        </section>
      )}
    </Card>
  );
}
