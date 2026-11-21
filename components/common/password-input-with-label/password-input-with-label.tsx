"use client";

import { Eye, EyeOff } from "lucide-react";
import { useId, useState } from "react";

import { InputWithLabel } from "@/components/common/input-with-label";
import { Button } from "@/components/ui";

import type { InputProps, InputWithLabelProps } from "@/lib/types";
import {
  passwordInputWithLabelVariants,
  type PasswordInputWithLabelVariantsProps,
} from "./password-input-with-label-variants";
import { PasswordRuleList } from "./password-rule-list";

interface PasswordInputWithLabelProps
  extends
    Omit<InputWithLabelProps, "inputProps">,
    PasswordInputWithLabelVariantsProps {
  inputProps: Omit<InputProps, "type" | "trailingIcon">;
  className?: string;
}

export function PasswordInputWithLabel({
  variant = "default",
  className,
  inputProps,
  ...rest
}: PasswordInputWithLabelProps) {
  const [isVisible, setIsVisible] = useState(false);
  const rulesId = useId();
  const showRules = variant === "with-rules";
  const VisibilityIcon = isVisible ? EyeOff : Eye;

  return (
    <div className={passwordInputWithLabelVariants({ variant, className })}>
      <InputWithLabel
        {...rest}
        inputProps={{
          ...inputProps,
          type: isVisible ? "text" : "password",
          "aria-describedby": showRules ? rulesId : undefined,
          trailingIcon: (
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              aria-label={isVisible ? "Hide password" : "Show password"}
              aria-pressed={isVisible}
              disabled={inputProps.disabled}
              onClick={() => setIsVisible((visible) => !visible)}
            >
              <VisibilityIcon size={16} aria-hidden="true" />
            </Button>
          ),
        }}
      />
      {showRules && (
        <PasswordRuleList
          id={rulesId}
          password={String(inputProps.value ?? "")}
        />
      )}
    </div>
  );
}
