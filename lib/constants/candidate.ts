import type { PasswordRule } from "@/lib/types";
import { DIGIT_REGEX, SPECIAL_CHARACTER_REGEX, UPPERCASE_REGEX } from "./regex";

export const PASSWORD_MIN_LENGTH = 8;

export const PASSWORD_RULES: PasswordRule[] = [
  {
    id: "length",
    label: `At least ${PASSWORD_MIN_LENGTH} characters`,
    isMet: (password) => password.length >= PASSWORD_MIN_LENGTH,
  },
  {
    id: "uppercase",
    label: "One uppercase letter",
    isMet: (password) => UPPERCASE_REGEX.test(password),
  },
  {
    id: "number",
    label: "One number",
    isMet: (password) => DIGIT_REGEX.test(password),
  },
  {
    id: "special",
    label: "One special character",
    isMet: (password) => SPECIAL_CHARACTER_REGEX.test(password),
  },
];
