import { Check, X } from "lucide-react";

import { PASSWORD_RULES } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface PasswordRuleListProps {
  password: string;
}

export function PasswordRuleList({ password }: PasswordRuleListProps) {
  return (
    <ul className="flex flex-col gap-1" role="list">
      {PASSWORD_RULES.map((rule) => {
        const isMet = rule.isMet(password);
        const Icon = isMet ? Check : X;

        return (
          <li
            key={rule.id}
            className={cn(
              "flex items-center gap-2 text-body-sm",
              isMet ? "text-success" : "text-muted-foreground",
            )}
          >
            <Icon size={14} aria-hidden="true" />
            <span>{rule.label}</span>
            <span className="sr-only">{isMet ? "(met)" : "(not met)"}</span>
          </li>
        );
      })}
    </ul>
  );
}
