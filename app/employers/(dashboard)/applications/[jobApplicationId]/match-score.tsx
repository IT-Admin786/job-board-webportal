import { Check, TriangleAlert } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";

import { ApplicationMatchCriterion } from "@/lib/types";
import { cn } from "@/lib/utils";

interface MatchScoreProps {
  percent: number;
  criteria: ApplicationMatchCriterion[];
}

export function MatchScore({ percent, criteria }: MatchScoreProps) {
  return (
    <Card as="section" raised aria-labelledby="match-score-heading">
      <CardHeader>
        <CardTitle id="match-score-heading" className="text-heading-sm">
          Match Score
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="my-5 flex justify-center">
          <span className="flex size-20 items-center justify-center rounded-full border-4 border-success text-heading-lg font-bold text-success">
            {percent}%
          </span>
        </div>
        <ul className="flex flex-col gap-2 text-body-sm" role="list">
          {criteria.map(({ id, label, isMet }) => {
            const Icon = isMet ? Check : TriangleAlert;

            return (
              <li
                key={id}
                className={cn(
                  "flex items-center gap-1.5",
                  isMet ? "text-success" : "text-warning-subtle-foreground",
                )}
              >
                <Icon className="size-4 shrink-0" aria-hidden="true" />
                {label}
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
