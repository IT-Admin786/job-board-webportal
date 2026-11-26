import { Check, TriangleAlert } from "lucide-react";

import {
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui";

import {
  ApiScreeningAnsweredQuestion,
  ApiScreeningQuestion,
} from "@/lib/schemas";
import {
  getScreeningAnswerLabel,
  getScreeningIdealAnswerLabel,
  isScreeningAnswerIdeal,
} from "@/lib/utils";

interface ScreeningQuestionsCardProps {
  /** Applicant questions also show the answers and whether they match. */
  questions: (ApiScreeningQuestion | ApiScreeningAnsweredQuestion)[];
}

export function ScreeningQuestionsCard({
  questions,
}: ScreeningQuestionsCardProps) {
  return (
    questions.length > 0 && (
      <Card
        as="section"
        padded="md"
        raised
        aria-labelledby="screening-questions-heading"
      >
        <CardHeader className="mb-4">
          <CardTitle
            id="screening-questions-heading"
            className="text-heading-sm"
          >
            Screening Questions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="divide-y divide-border-subtle" role="list">
            {questions.map((question) => {
              const applicationAnswers =
                "applicationAnswers" in question
                  ? question.applicationAnswers
                  : null;
              const isIdeal = applicationAnswers
                ? isScreeningAnswerIdeal({ ...question, applicationAnswers })
                : null;

              return (
                <li
                  key={question.jobScreeningQuestionId}
                  className="flex flex-wrap items-center justify-between gap-2 py-3"
                >
                  <div className="flex flex-col gap-1">
                    <p className="text-body-sm text-muted-foreground">
                      {question.question}
                    </p>
                    <p className="text-body-md text-foreground">
                      <span className="text-muted-foreground">Expected: </span>
                      <span className="font-semibold">
                        {getScreeningIdealAnswerLabel(question)}
                      </span>
                    </p>
                    {applicationAnswers && (
                      <p className="text-body-md text-foreground">
                        <span className="text-muted-foreground">Answer: </span>
                        <span className="font-semibold">
                          {getScreeningAnswerLabel(applicationAnswers)}
                        </span>
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col justify-between items-end gap-2">
                    {question.dealBreaker && (
                      <Badge tone="danger">Essential</Badge>
                    )}
                    {isIdeal ? (
                      <span className="flex items-center gap-1 text-body-sm text-success">
                        <Check className="size-4" aria-hidden="true" />
                        Meets requirement
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-body-sm text-warning-subtle-foreground">
                        <TriangleAlert className="size-4" aria-hidden="true" />
                        Doesn&apos;t meet requirement
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </CardContent>
      </Card>
    )
  );
}
