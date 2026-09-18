import { Combobox } from "@base-ui/react";
import { VariantProps } from "class-variance-authority";
import { InputHTMLAttributes, ReactNode } from "react";

import { BadgeVariantsProps } from "@/components/ui";
import { ControlVariantsProps } from "@/components/ui/input/control-variants";

import { FIELD_LEGEND_VARIANTS, FIELD_VARIANTS } from "@/lib/constants";

export interface SelectOption {
  value: string;
  label: string;
}

export type BadgeTone = NonNullable<BadgeVariantsProps["tone"]>;

export interface LabelProps extends React.ComponentProps<"label"> {
  required?: boolean;
}

export interface InputProps
  extends
    Omit<InputHTMLAttributes<HTMLInputElement>, "size">,
    Pick<ControlVariantsProps, "size"> {
  /** Decorative leading icon (label comes from the associated <label>). */
  leadingIcon?: ReactNode;
  /** Marks the control invalid; pair with a visible message, not color only. */
  invalid?: boolean;
  error?: string;
}

export type FieldLegendVariantsProps = VariantProps<typeof FIELD_LEGEND_VARIANTS>;
export type FieldVariantsProps = VariantProps<typeof FIELD_VARIANTS>;

export interface InputWithLabelProps extends VariantProps<typeof FIELD_VARIANTS> {
  label: React.ReactNode;
  labelProps?: Omit<LabelProps, "required" | "children">;
  description?: string;
  inputProps: InputProps;
  containerClassName?: string;
  required?: boolean;
  error?: string;
}

export interface LocationSelectOption extends SelectOption {
  latitude: number;
  longitude: number;
}

export interface ComboboxInputProps extends Combobox.Input.Props {
  showTrigger?: boolean;
  showClear?: boolean;
}

export interface SelectProps<SOpt extends SelectOption>
  extends
    Combobox.Root.Props<SOpt, false>,
    Pick<ControlVariantsProps, "size"> {
  isLoading?: boolean;
  loadingText?: string;
  isInvalid?: boolean;
  placeholder?: string;
  emptyText?: string;
  comboInputProps?: Omit<ComboboxInputProps, "disabled" | "placeholder">;
  onAddNew?: () => void;
  addNewLabel?: string;
}

export interface SearchComboboxTrailingAction {
  icon: ReactNode;
  label: string;
  onClick: () => void;
  isLoading?: boolean;
}

export interface SearchComboboxProps<SOpt extends SelectOption>
  extends SelectProps<SOpt> {
  leadingIcon?: ReactNode;
  /** Extra action button rendered at the end of the field (e.g. "use current location"). */
  trailingAction?: SearchComboboxTrailingAction;
}

export interface SelectWithLabelProps
  extends VariantProps<typeof FIELD_VARIANTS> {
  /** Visible label text. Omit for a hideLabel-style, unlabeled combobox. */
  label?: React.ReactNode;
  labelProps?: Omit<LabelProps, "required" | "children">;
  comboboxProps: Combobox.Root.Props<SelectOption, false>;
  comboInputProps?: Omit<ComboboxInputProps, "disabled" | "placeholder">;
  containerClassName?: string;
  required?: boolean;
  error?: string;
  isLoading?: boolean;
  placeholder?: string;
  loadingText?: string;
  emptyText?: string;
  onAddNew?: () => void;
  addNewLabel?: string;
}
