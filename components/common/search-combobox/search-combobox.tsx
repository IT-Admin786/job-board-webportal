"use client";

import { Combobox as ComboboxPrimitive } from "@base-ui/react";

import {
  Combobox,
  ComboboxAddNew,
  ComboboxClear,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxSeparator,
} from "@/components/ui/combobox";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";

import { SIZE_HEIGHT_CLASS } from "@/lib/constants";
import { SearchComboboxProps, SelectOption } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Combobox whose visible field is a single, plain-looking input the user
 * types directly into to search (e.g. async location lookup), unlike
 * `Select`, which opens a separate search field inside its popup.
 *
 * Renders the field with base-ui's own `Combobox.InputGroup` (instead of the
 * plain wrapper `ComboboxInput` uses) so the popup anchors to the full field
 * — icon and all — rather than just the bare `<input>`.
 */
export function SearchCombobox<SOpt extends SelectOption>({
  isLoading,
  loadingText,
  onAddNew,
  addNewLabel,
  emptyText,
  placeholder,
  isInvalid,
  comboInputProps,
  size,
  leadingIcon,
  trailingAction,
  ...props
}: SearchComboboxProps<SOpt>) {
  const {
    showClear = true,
    showTrigger: _showTrigger,
    className: inputGroupClassName,
    ...restInputProps
  } = comboInputProps ?? {};
  const inputPlaceholder = isLoading ? loadingText : placeholder;
  const sizeClassName = SIZE_HEIGHT_CLASS[size ?? "md"];
  return (
    <Combobox
      modal
      disabled={isLoading}
      openOnInputClick={false}
      isItemEqualToValue={(item, value) => item.value === value.value}
      {...props}
    >
      <ComboboxPrimitive.InputGroup
        render={<InputGroup className={cn(sizeClassName, inputGroupClassName)} />}
      >
        {leadingIcon && (
          <InputGroupAddon align="inline-start" className="text-muted-foreground">
            {leadingIcon}
          </InputGroupAddon>
        )}
        <ComboboxPrimitive.Input
          render={<InputGroupInput disabled={isLoading} />}
          placeholder={inputPlaceholder}
          aria-invalid={isInvalid}
          {...restInputProps}
        />
        {(trailingAction || showClear) && (
          <InputGroupAddon align="inline-end">
            {trailingAction && (
              <InputGroupButton
                type="button"
                size="icon-xs"
                aria-label={trailingAction.label}
                title={trailingAction.label}
                loading={trailingAction.isLoading}
                disabled={isLoading}
                onClick={trailingAction.onClick}
              >
                {trailingAction.icon}
              </InputGroupButton>
            )}
            {showClear && <ComboboxClear disabled={isLoading} />}
          </InputGroupAddon>
        )}
      </ComboboxPrimitive.InputGroup>

      <ComboboxContent sideOffset={2} className="min-w-(--anchor-width)">
        <ComboboxEmpty>{emptyText || "No Items Found"}</ComboboxEmpty>
        <ComboboxList className="scrollbar-hidden max-h-72 mt-1">
          {(option: SOpt) => (
            <ComboboxItem key={option.value} value={option}>
              {option.label}
            </ComboboxItem>
          )}
        </ComboboxList>
        {onAddNew && (
          <>
            <ComboboxSeparator />
            <ComboboxAddNew onClick={onAddNew}>
              {addNewLabel ?? "Add New"}
            </ComboboxAddNew>
          </>
        )}
      </ComboboxContent>
    </Combobox>
  );
}
