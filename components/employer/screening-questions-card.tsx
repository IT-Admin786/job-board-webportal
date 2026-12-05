import { Check } from "lucide-react";

import {
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui";

import { ApiScreeningQuestion } from "@/lib/schemas";
import { getScreeningIdealAnswerLabel } from "@/lib/utils";

interface ScreeningQuestionsCardProps {
  questions: ApiScreeningQuestion[];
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
            {questions.map((question) => (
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
                </div>
                <div className="flex items-center gap-2">
                  {question.dealBreaker ? (
                    <Badge tone="danger">Essential</Badge>
                  ) : (
                    <Badge tone="neutral">Optional</Badge>
                  )}
                  {question.isMatched && (
                    <span className="flex items-center gap-1 text-body-sm text-success">
                      <Check className="size-4" aria-hidden="true" />
                      Meets requirement
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    )
  );
}
