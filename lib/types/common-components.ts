import { Combobox } from "@base-ui/react";
import { VariantProps } from "class-variance-authority";
import { LucideIcon } from "lucide-react";
import type { Route } from "next";
import {
  ComponentProps,
  InputHTMLAttributes,
  ReactNode,
  Ref,
  TextareaHTMLAttributes,
} from "react";
import { DayPickerProps } from "react-day-picker";

import { BadgeVariantsProps, Button } from "@/components/ui";
import type { Carousel } from "@/components/ui/carousel";
import type { ComboboxContent } from "@/components/ui/combobox";
import { ControlVariantsProps } from "@/components/ui/input/control-variants";

import {
  DETAIL_ROW_VALUE_VARIANTS,
  FIELD_LEGEND_VARIANTS,
  FIELD_VARIANTS,
  PAGINATION_ELLIPSIS,
} from "@/lib/constants";
import { ApiLocationAutocompleteAddress } from "@/lib/schemas";

export type SelectOptionValue = string | number;
export type SelectOptionLabel = string;

export type PaginationRangeItem = number | typeof PAGINATION_ELLIPSIS;

export interface SelectOption {
  value: SelectOptionValue;
  label: SelectOptionLabel;
  /** Shown as a chip after the label, e.g. how many results the option matches. */
  count?: number;
}

export type BadgeTone = NonNullable<BadgeVariantsProps["tone"]>;

export interface LabelProps extends React.ComponentProps<"label"> {
  required?: boolean;
}

export interface InputProps
  extends
    Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "value">,
    Pick<ControlVariantsProps, "size"> {
  /** Decorative leading icon (label comes from the associated <label>). */
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  ref?: React.Ref<HTMLInputElement>;
  containerClassName?: string;
  inputClassName?: string;
  /** Marks the control invalid; pair with a visible message, not color only. */
  invalid?: boolean;
  error?: string;
  value?: string | number | null | undefined;
}

export interface TextareaProps
  extends
    TextareaHTMLAttributes<HTMLTextAreaElement>,
    Pick<ControlVariantsProps, "size"> {
  ref?: React.Ref<HTMLTextAreaElement>;
  invalid?: boolean;
}

export type FieldLegendVariantsProps = VariantProps<
  typeof FIELD_LEGEND_VARIANTS
>;
export type FieldVariantsProps = VariantProps<typeof FIELD_VARIANTS>;

export interface InputWithLabelProps extends VariantProps<
  typeof FIELD_VARIANTS
> {
  label: React.ReactNode;
  labelProps?: Omit<LabelProps, "required" | "children">;
  description?: string;
  inputProps: InputProps;
  containerClassName?: string;
  required?: boolean;
  error?: string;
}

export interface TextareaWithLabelProps extends VariantProps<
  typeof FIELD_VARIANTS
> {
  label: React.ReactNode;
  labelProps?: Omit<LabelProps, "required" | "children">;
  description?: string;
  textareaProps: TextareaProps;
  containerClassName?: string;
  required?: boolean;
  error?: string;
}

export interface LocationSelectOption extends SelectOption {
  latitude?: number;
  longitude?: number;
  address?: ApiLocationAutocompleteAddress;
}

export interface ComboboxInputProps extends Combobox.Input.Props {
  showTrigger?: boolean;
  showClear?: boolean;
}

export interface SelectProps<SOpt extends SelectOption>
  extends Combobox.Root.Props<SOpt, false>, Pick<ControlVariantsProps, "size"> {
  isLoading?: boolean;
  loadingText?: string;
  isInvalid?: boolean;
  placeholder?: string;
  emptyText?: string;
  comboInputProps?: Omit<ComboboxInputProps, "disabled" | "placeholder">;
  comboboxContentProps?: Omit<ComponentProps<typeof ComboboxContent>, "anchor">;
  comboboxListProps?: Combobox.List.Props;
  onAddNew?: () => void;
  addNewLabel?: string;
  /** Lands on the visible trigger or input, so forms can focus it. */
  ref?: React.RefCallback<HTMLElement>;
}

export interface LocationSearchSelectProps extends Pick<
  ControlVariantsProps,
  "size"
> {
  name?: string;
  "aria-label"?: string;
  placeholder?: string;
  disabled?: boolean;
  comboInputProps?: Omit<ComboboxInputProps, "disabled" | "placeholder">;
  /** Called whenever the selected location changes, including via "use current location". */
  onLocationChange?: (location: LocationSelectOption | null) => void;
  value: LocationSelectOption | null;
  onValueChange: (value: LocationSelectOption | null) => void;
}

export interface SelectWithLabelProps extends VariantProps<
  typeof FIELD_VARIANTS
> {
  /** Visible label text. Omit for a hideLabel-style, unlabeled combobox. */
  label?: React.ReactNode;
  labelProps?: Omit<LabelProps, "required" | "children">;
  description?: string;
  comboboxProps: Combobox.Root.Props<SelectOption, false>;
  comboInputProps?: Omit<ComboboxInputProps, "disabled" | "placeholder">;
  comboboxListProps?: Combobox.List.Props;
  containerClassName?: string;
  required?: boolean;
  error?: string;
  isLoading?: boolean;
  placeholder?: string;
  loadingText?: string;
  emptyText?: string;
  onAddNew?: () => void;
  addNewLabel?: string;
  ref?: React.RefCallback<HTMLElement>;
}

export interface CommonCarouselProps {
  items: ReactNode[];
  carouselProps?: Omit<ComponentProps<typeof Carousel>, "children">;
  itemClassName?: string;
  showControls?: boolean;
}
export enum ShareChannel {
  WHATSAPP = "whatsapp",
  FACEBOOK = "facebook",
  X = "x",
  LINKEDIN = "linkedin",
  EMAIL = "email",
}

export interface ShareTarget {
  title: string;
  url: string;
}

export interface DetailRowProps extends VariantProps<
  typeof DETAIL_ROW_VALUE_VARIANTS
> {
  label: string;
  value: ReactNode;
  onClick?: () => void;
  className?: string;
  labelClassName?: string;
  valueClassName?: string;
}
export type CalendarProps = Extract<DayPickerProps, { mode: "single" }> & {
  buttonVariant?: React.ComponentProps<typeof Button>["variant"];
};

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  /** Element that opens the modal; pressing it calls `onOpen`. */
  trigger?: React.ReactElement;
  onOpen?: () => void;
  /**
   * false keeps the modal open on an outside press or Escape and hides the
   * close button, e.g. while it saves.
   */
  isDismissable?: boolean;
  className?: string;
  role?: "dialog" | "alertdialog";
}

export interface ModalHeaderProps extends Omit<
  React.ComponentProps<"div">,
  "title"
> {
  title: ReactNode;
  subtitle?: ReactNode;
  titleClassName?: string;
  subtitleClassName?: string;
}

export type ModalPropsWithoutChildren = Omit<ModalProps, "children">;

export interface HtmlEditorHandle {
  focus: () => void;
}

export interface HtmlEditorProps {
  value?: string | null;
  onChange?: (html: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  className?: string;
  ref?: Ref<HtmlEditorHandle>;
}

/** An entry in an `ActionMenu` dropdown. */
export interface ActionOption {
  label: string;
  icon?: LucideIcon;
  onClick: () => void;
  variant?: "default" | "destructive";
  disabled?: boolean;
}

export enum DashboardScopeEnum {
  EMPLOYER = "employer",
  CANDIDATE = "candidate",
}

/** A dashboard sidebar link; without an href it shows as disabled. */
export interface DashboardNavItem {
  label: string;
  href?: Route;
  icon: LucideIcon;
}

export interface BreadcrumbItem {
  label: string;
  href?: Route;
}

export interface BreadcrumbProps {
  /** Ordered from the root; a last item without an href is the current page. */
  items: BreadcrumbItem[];
  className?: string;
}
