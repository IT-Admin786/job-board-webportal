"use client";

import {
  useEffect,
  useRef,
  type ClipboardEvent,
  type FocusEvent,
  type KeyboardEvent,
} from "react";

import { cn } from "@/lib/utils";
import { onlyPositiveInteger } from "@/lib/utils/validation";

const OTP_DIGIT_LENGTH = 1;

interface OtpInputProps {
  value: string[];
  onChange: (value: string[]) => void;
  onBlur?: () => void;
  disabled?: boolean;
  invalid?: boolean;
}

export function OtpInput({
  value,
  onChange,
  onBlur,
  disabled = false,
  invalid = false,
}: OtpInputProps) {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const latestValueRef = useRef(value);
  const { length } = value;

  const updateValue = (nextValue: string[]) => {
    latestValueRef.current = nextValue;
    onChange(nextValue);
  };

  const setDigit = (index: number, digit: string) => {
    updateValue(value.map((current, i) => (i === index ? digit : current)));
  };

  const removeDigit = (index: number) => {
    updateValue([...value.slice(0, index), ...value.slice(index + 1), ""]);
  };

  const focusInput = (index: number) => {
    inputRefs.current[Math.min(Math.max(index, 0), length - 1)]?.focus();
  };

  const onDigitChange = (index: number, inputValue: string) => {
    if (!inputValue) {
      removeDigit(index);
      focusInput(index - 1);
      return;
    }

    const typedDigit =
      inputValue.length > OTP_DIGIT_LENGTH
        ? inputValue.slice(-OTP_DIGIT_LENGTH)
        : inputValue;

    setDigit(index, typedDigit);
    focusInput(index + 1);
  };

  const onKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    onlyPositiveInteger(event);

    if (event.key === "Backspace" && !value[index]) {
      event.preventDefault();
      if (index > 0) removeDigit(index - 1);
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
      .trim()
      .slice(0, length)
      .split("");

    updateValue(value.map((_, index) => pastedDigits[index] ?? ""));
    focusInput(pastedDigits.length);
  };

  const onFocus = (index: number, event: FocusEvent<HTMLInputElement>) => {
    const firstEmptyIndex = latestValueRef.current.indexOf("");

    if (firstEmptyIndex !== -1 && index > firstEmptyIndex) {
      focusInput(firstEmptyIndex);
    } else {
      event.target.select();
    }
  };

  useEffect(() => {
    latestValueRef.current = value;
  }, [value]);

  return (
    <fieldset className="flex justify-center gap-2" disabled={disabled}>
      <legend className="sr-only">{length}-digit verification code</legend>
      {value.map((digit, index) => (
        <input
          key={index}
          ref={(element) => {
            inputRefs.current[index] = element;
          }}
          value={digit}
          inputMode="numeric"
          autoFocus={index === 0}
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
