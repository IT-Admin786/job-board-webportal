import { Check, TriangleAlert } from "lucide-react";

import { ScoreRing } from "@/components/common";
import {
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui";

import { ApiScreeningAnswer } from "@/lib/schemas";
import { getMatchScoreToneClassName, pluralize } from "@/lib/utils";

interface ScreeningAnswersCardProps {
  screeningAnswers: ApiScreeningAnswer;
}

export function ScreeningAnswersCard({
  screeningAnswers: { matchScore, questions },
}: ScreeningAnswersCardProps) {
  if (questions.length === 0) return null;

  return (
    <Card
      as="section"
      padded="md"
      raised
      aria-labelledby="screening-questions-heading"
    >
      <CardHeader className="mb-4">
        <CardTitle id="screening-questions-heading" className="text-heading-sm">
          Screening Questions
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {matchScore.percentage != null && (
          <div className="flex items-center gap-4 rounded-lg bg-muted p-3">
            <ScoreRing
              percent={matchScore.percentage}
              toneClassName={getMatchScoreToneClassName(matchScore.percentage)}
            />
            <div className="flex flex-col gap-0.5">
              <p className="text-body-md font-semibold text-foreground">
                Match score
              </p>
              <p className="text-body-sm text-muted-foreground">
                {matchScore.matchedQuestions} of{" "}
                {pluralize({
                  length: matchScore.totalApplicableQuestions,
                  singular: "question",
                  plural: "questions",
                  empty: "0 questions",
                  showCount: true,
                })}{" "}
                met
              </p>
            </div>
          </div>
        )}

        <ul
          role="list"
          aria-label="Screening questions and answers"
          tabIndex={0}
          className="custom-scrollbar max-h-96 divide-y divide-border-subtle overflow-y-auto overscroll-contain pr-2 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          {questions.map((question, index) => {
            const { applicationAnswers } = question;
            const answer = applicationAnswers
              .map(({ answerLabel }) => answerLabel)
              .join(", ");
            const isScored =
              question.idealAnswers.length > 0 ||
              question.minValue != null ||
              question.maxValue != null;
            const isMet =
              applicationAnswers.length > 0 &&
              applicationAnswers.every(({ isIdeal }) => isIdeal);

            return (
              <li
                key={question.jobScreeningQuestionId}
                className="flex flex-col gap-2 py-4 wrap-break-word first:pt-0 last:pb-0"
              >
                <div className="flex items-center gap-2">
                  <p className="text-body-sm font-medium text-muted-foreground">
                    Question {index + 1}
                  </p>
                  {question.dealBreaker ? (
                    <Badge tone="danger">Essential</Badge>
                  ) : (
                    <Badge tone="neutral">Optional</Badge>
                  )}
                </div>
                <p className="text-body-md font-semibold text-foreground">
                  {question.question}
                </p>
                {answer ? (
                  <p className="text-body-md text-foreground">{answer}</p>
                ) : (
                  <p className="text-body-md text-muted-foreground">
                    No answer provided
                  </p>
                )}
                {isScored && applicationAnswers.length > 0 && (
                  <p
                    className={
                      isMet
                        ? "flex items-center gap-1.5 text-body-md font-medium text-success"
                        : "flex items-center gap-1.5 text-body-md font-medium text-warning-subtle-foreground"
                    }
                  >
                    {isMet ? (
                      <Check className="size-4" aria-hidden="true" />
                    ) : (
                      <TriangleAlert className="size-4" aria-hidden="true" />
                    )}
                    {isMet ? "Meets requirement" : "Does not meet requirement"}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
