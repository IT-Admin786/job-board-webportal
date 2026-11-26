import { Check, X } from "lucide-react";

import { ScoreRing } from "@/components/common";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";

import { MatchCriterion } from "@/lib/types";
import { cn, getMatchScoreToneClassName } from "@/lib/utils";

interface MatchScoreProps {
  percent: number;
  criteria: MatchCriterion[];
}

const getCriterionAppearance = ({ isMet }: MatchCriterion) =>
  isMet
    ? { icon: Check, className: "bg-success text-success-foreground" }
    : {
        icon: X,
        className: "bg-destructive-subtle text-destructive-subtle-foreground",
      };

export function MatchScore({ percent, criteria }: MatchScoreProps) {
  const metCount = criteria.filter(({ isMet }) => isMet).length;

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
        {criteria.length > 0 && (
          <>
            <p className="mb-2 text-center text-body-sm text-muted-foreground">
              {metCount} of {criteria.length} requirements met
            </p>
            <ul
              className="flex flex-col divide-y divide-border-subtle"
              role="list"
            >
              {criteria.map((criterion) => {
                const { id, label, response, requirement } = criterion;
                const { icon: Icon, className } =
                  getCriterionAppearance(criterion);

                return (
                  <li key={id} className="flex gap-3 py-3 last:pb-0">
                    <span
                      className={cn(
                        "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full",
                        className,
                      )}
                    >
                      <Icon
                        className="size-3.5"
                        strokeWidth={3}
                        aria-hidden="true"
                      />
                      <span className="sr-only">
                        {criterion.isMet ? "Met" : "Not met"}
                      </span>
                    </span>
                    <div className="flex min-w-0 flex-col gap-1">
                      <p className="text-body-sm font-semibold text-foreground">
                        {label}
                      </p>
                      <p className="text-caption text-muted-foreground">
                        Response:{" "}
                        <span className="font-medium text-foreground">
                          {response}
                        </span>
                      </p>
                      <p className="text-caption text-muted-foreground">
                        Expected: {requirement}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </CardContent>
    </Card>
  );
}
