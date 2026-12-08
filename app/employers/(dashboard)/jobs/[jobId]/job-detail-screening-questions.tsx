import {
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui";

import { ApiScreeningQuestion } from "@/lib/schemas";
import { getScreeningIdealAnswerLabel } from "@/lib/utils";

interface JobDetailScreeningQuestionsProps {
  questions: ApiScreeningQuestion[];
}

export function JobDetailScreeningQuestions({
  questions,
}: JobDetailScreeningQuestionsProps) {
  if (questions.length === 0) return null;

  return (
    <Card
      as="section"
      padded="md"
      raised
      aria-labelledby="job-screening-questions-heading"
    >
      <CardHeader className="mb-2 flex items-center justify-between gap-2">
        <CardTitle id="job-screening-questions-heading" as="h2" size="md">
          Screening Questions
        </CardTitle>
        <Badge>{questions.length}</Badge>
      </CardHeader>
      <CardContent>
        <ol className="divide-y divide-border-subtle">
          {questions.map((question, index) => (
            <li
              key={question.jobScreeningQuestionId}
              className="flex flex-col gap-2 py-4 last:pb-0"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-body-sm font-medium text-foreground">
                  <span className="text-muted-foreground">{index + 1}. </span>
                  {question.question}
                </p>
                {question.dealBreaker && (
                  <Badge tone="warning" className="shrink-0">
                    Essential
                  </Badge>
                )}
              </div>
              <p className="text-body-sm text-muted-foreground">
                Ideal answer:{" "}
                <span className="font-semibold text-foreground">
                  {getScreeningIdealAnswerLabel(question)}
                </span>
              </p>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}
