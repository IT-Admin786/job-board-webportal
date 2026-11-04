import { get, type FieldErrors } from "react-hook-form";

import {
  FOCUSABLE_CONTROL_SELECTOR,
  FOCUSABLE_TEXT_CONTROL_SELECTOR,
  FORM_FIELD_ATTRIBUTE,
} from "@/lib/constants/common";

/**
 * Focuses the first field in `container`, in page order, that has an error.
 * Fields are found by their `data-field` wrapper, so it works for custom
 * controls (selects, choice cards, editors) that don't take a form ref.
 */
export function focusFirstInvalidField(
  container: HTMLElement | null,
  errors: FieldErrors,
) {
  if (!container) return false;

  const invalidFields = Array.from(
    container.querySelectorAll<HTMLElement>(`[${FORM_FIELD_ATTRIBUTE}]`),
  ).filter((element) =>
    Boolean(get(errors, element.getAttribute(FORM_FIELD_ATTRIBUTE) ?? "")),
  );
  // A list field like "options" holds its rows; the failing row is focused.
  const field = invalidFields.find(
    (element) =>
      !invalidFields.some(
        (other) => other !== element && element.contains(other),
      ),
  );
  const control =
    field?.querySelector<HTMLElement>(FOCUSABLE_TEXT_CONTROL_SELECTOR) ??
    field?.querySelector<HTMLElement>(FOCUSABLE_CONTROL_SELECTOR);

  if (!field || !control) return false;

  field.scrollIntoView({ behavior: "smooth", block: "center" });
  control.focus({ preventScroll: true });

  return true;
}
