"use client";

import {
  useEffect,
  useRef,
  type ClipboardEvent,
  type FocusEvent,
  type KeyboardEvent,
} from "react";

import { DIGITS_ONLY_REGEX } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface OtpInputProps {
  value: string;
  length: number;
  onChange: (value: string) => void;
  onBlur?: () => void;
  disabled?: boolean;
  invalid?: boolean;
}

export function OtpInput({
  value,
  length,
  onChange,
  onBlur,
  disabled = false,
  invalid = false,
}: OtpInputProps) {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const latestValueRef = useRef(value);
  const digits = Array.from({ length }, (_, index) => value[index] ?? "");

  useEffect(() => {
    latestValueRef.current = value;
  }, [value]);

  const updateValue = (nextValue: string) => {
    latestValueRef.current = nextValue;
    onChange(nextValue);
  };

  const focusInput = (index: number) => {
    inputRefs.current[Math.min(Math.max(index, 0), length - 1)]?.focus();
  };

  const onDigitChange = (index: number, digit: string) => {
    if (!DIGITS_ONLY_REGEX.test(digit)) return;

    const lastDigit = digit.slice(-1);
    updateValue(
      `${value.slice(0, index)}${lastDigit}${value.slice(index + 1)}`,
    );

    if (lastDigit) focusInput(index + 1);
  };

  const onKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Backspace" && !digits[index]) {
      event.preventDefault();
      updateValue(value.slice(0, Math.max(index - 1, 0)));
      focusInput(index - 1);
    } else if (event.key === "ArrowLeft") {
      focusInput(index - 1);
    } else if (event.key === "ArrowRight") {
      focusInput(index + 1);
    }
  };

  const onPaste = (event: ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const pastedDigits = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, length);

    updateValue(pastedDigits);
    focusInput(pastedDigits.length);
  };

  const onFocus = (index: number, event: FocusEvent<HTMLInputElement>) => {
    const filledLength = latestValueRef.current.length;

    if (index > filledLength) {
      focusInput(filledLength);
    } else {
      event.target.select();
    }
  };

  return (
    <fieldset className="flex justify-center gap-2" disabled={disabled}>
      <legend className="sr-only">{length}-digit verification code</legend>
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(element) => {
            inputRefs.current[index] = element;
          }}
          value={digit}
          inputMode="numeric"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          aria-label={`Digit ${index + 1}`}
          aria-invalid={invalid || undefined}
          className={cn(
            "size-12 rounded-lg border border-input bg-card text-center text-heading-sm font-semibold text-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
            invalid && "border-destructive",
          )}
          onChange={(event) => onDigitChange(index, event.target.value)}
          onKeyDown={(event) => onKeyDown(index, event)}
          onPaste={onPaste}
          onFocus={(event) => onFocus(index, event)}
          onBlur={onBlur}
        />
      ))}
    </fieldset>
  );
}
