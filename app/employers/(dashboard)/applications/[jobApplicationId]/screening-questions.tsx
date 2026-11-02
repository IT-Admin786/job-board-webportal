import { Check } from "lucide-react";

import { Card, CardTitle } from "@/components/ui";

import { ApplicationScreeningAnswer } from "@/lib/types";

interface ScreeningQuestionsProps {
  answers: ApplicationScreeningAnswer[];
}

export function ScreeningQuestions({ answers }: ScreeningQuestionsProps) {
  return (
    <Card as="section" raised aria-labelledby="screening-heading">
      <CardTitle id="screening-heading" className="mb-2 text-heading-sm">
        Screening Questions
      </CardTitle>
      <ul className="divide-y divide-border-subtle" role="list">
        {answers.map((item) => (
          <li
            key={item.id}
            className="flex flex-wrap items-center justify-between gap-2 py-3"
          >
            <div>
              <p className="text-body-sm text-muted-foreground">
                {item.question}
              </p>
              <p className="text-body-md font-semibold text-foreground">
                {item.answer}
              </p>
            </div>
            {item.meetsRequirement && (
              <span className="flex items-center gap-1 text-body-sm text-success">
                <Check className="size-4" aria-hidden="true" />
                Meets requirement
              </span>
            )}
          </li>
        ))}
      </ul>
    </Card>
  );
}
