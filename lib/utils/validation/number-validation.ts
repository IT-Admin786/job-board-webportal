import { DIGITS_ONLY_REGEX } from "@/lib/constants";
import { isIgnoredKey, preventKeys } from "./common";

const commonPreventKeys = ["e"];
const signKeys = ["-", "+"];
const onlyIntegerKeys = [...commonPreventKeys, "."];
const onlyPositiveIntegerKeys = [...onlyIntegerKeys, ...signKeys];

export const onlyPositiveInteger = (
  e: React.KeyboardEvent<HTMLInputElement>,
) => {
  if (isIgnoredKey(e)) return;
  preventKeys(e, onlyPositiveIntegerKeys);
  if (!DIGITS_ONLY_REGEX.test(e.key)) e.preventDefault();
};

/** Blocks pasted text that isn't made of digits only. */
export const onlyPositiveIntegerPaste = (
  e: React.ClipboardEvent<HTMLInputElement>,
) => {
  if (!DIGITS_ONLY_REGEX.test(e.clipboardData.getData("text").trim())) {
    e.preventDefault();
  }
};

export const onlyInteger = (e: React.KeyboardEvent<HTMLInputElement>) => {
  preventKeys(e, onlyIntegerKeys);
};

export const onlyFloat = (e: React.KeyboardEvent<HTMLInputElement>) => {
  preventKeys(e, commonPreventKeys);
};

export const onlyPositiveFloat = (e: React.KeyboardEvent<HTMLInputElement>) => {
  preventKeys(e, [...commonPreventKeys, ...signKeys]);
};
