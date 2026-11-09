import { Check, TriangleAlert } from "lucide-react";

import { ScoreRing } from "@/components/common";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";

import { MatchCriterion } from "@/lib/types";
import { cn, getMatchScoreToneClassName } from "@/lib/utils";

interface MatchScoreProps {
  percent: number;
  criteria: MatchCriterion[];
}

export function MatchScore({ percent, criteria }: MatchScoreProps) {
  return (
    <Card as="section" padded="md" raised aria-labelledby="match-score-heading">
      <CardHeader className="mb-4">
        <CardTitle id="match-score-heading" className="text-heading-sm">
          Match Score
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScoreRing
          percent={percent}
          toneClassName={getMatchScoreToneClassName(percent)}
          className="mx-auto my-5"
        />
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
