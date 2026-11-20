import { Check, X } from "lucide-react";

import { PASSWORD_RULES } from "@/lib/constants";
import { passwordRuleVariants } from "./password-input-with-label-variants";

interface PasswordRuleListProps {
  id?: string;
  password: string;
}

export function PasswordRuleList({ id, password }: PasswordRuleListProps) {
  return (
    <ul id={id} className="flex flex-col gap-1" role="list">
      {PASSWORD_RULES.map((rule) => {
        const isMet = rule.isMet(password);
        const Icon = isMet ? Check : X;

        return (
          <li key={rule.id} className={passwordRuleVariants({ met: isMet })}>
            <Icon size={14} aria-hidden="true" />
            <span>{rule.label}</span>
            <span className="sr-only">{isMet ? "(met)" : "(not met)"}</span>
          </li>
        );
      })}
    </ul>
  );
}
