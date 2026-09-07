import { Combobox } from "@base-ui/react";
import { BadgeVariantsProps } from "@/components/ui";
import { VariantProps } from "class-variance-authority";
import { FIELD_LEGEND_VARIANTS, FIELD_VARIANTS } from "../constants";
import { InputHTMLAttributes, ReactNode } from "react";
import { ControlVariantsProps } from "@/components/ui/input/control-variants";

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

export interface ComboboxInputProps
  extends
    Omit<Combobox.Input.Props, "size">,
    Pick<ControlVariantsProps, "size"> {
  showTrigger?: boolean;
  showClear?: boolean;
  /** Marks the control invalid; pair with a visible message, not color only. */
  invalid?: boolean;
}

export interface SelectWithLabelProps
  extends VariantProps<typeof FIELD_VARIANTS> {
  /** Visible label text. Omit for a hideLabel-style, unlabeled combobox. */
  label?: React.ReactNode;
  labelProps?: Omit<LabelProps, "required" | "children">;
  comboboxProps: Combobox.Root.Props<SelectOption, false>;
  comboInputProps?: Omit<ComboboxInputProps, "disabled">;
  containerClassName?: string;
  required?: boolean;
  error?: string;
  isLoading?: boolean;
  placeholder?: string;
  loadingText?: string;
  emptyText?: string;
}
