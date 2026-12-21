"use client";

import {
  Combobox,
  ComboboxAddNew,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxSeparator,
} from "@/components/ui/combobox";

import { SIZE_HEIGHT_VARIANTS } from "@/lib/constants";
import { SelectOption, SelectProps } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Input changes that come from the user typing, rather than a selection. */
const TYPED_INPUT_REASONS = new Set(["input-change", "input-paste"]);

/**
 * The input doubles as the search box. Only typed text is passed on as a
 * search: when the input shows the selected label or is cleared, the search is
 * reset so the whole list shows again.
 */
export function Select<SOpt extends SelectOption>({
  isLoading,
  loadingText,
  onAddNew,
  addNewLabel,
  emptyText,
  placeholder,
  isInvalid,
  comboInputProps,
  comboboxContentProps,
  comboboxListProps,
  size,
  ref,
  onInputValueChange,
  ...props
}: SelectProps<SOpt>) {
  const inputPlaceholder = isLoading === true ? loadingText : placeholder;
  const sizeClassName = SIZE_HEIGHT_VARIANTS({ size });

  return (
    <Combobox
      modal
      disabled={isLoading}
      isItemEqualToValue={(item, value) => item.value === value.value}
      onInputValueChange={
        onInputValueChange === undefined
          ? undefined
          : (value, eventDetails) =>
              onInputValueChange(
                TYPED_INPUT_REASONS.has(eventDetails.reason) ? value : "",
                eventDetails,
              )
      }
      {...props}
    >
      <ComboboxInput
        showClear
        {...comboInputProps}
        ref={ref}
        className={cn(sizeClassName, comboInputProps?.className)}
        placeholder={inputPlaceholder}
        disabled={isLoading}
        aria-invalid={isInvalid}
      />

      {/*
       * The popup is capped to the space on screen, so the list shrinks to fit
       * and the add new button below it always stays visible.
       */}
      <ComboboxContent
        sideOffset={2}
        {...comboboxContentProps}
        className={cn("flex flex-col", comboboxContentProps?.className)}
      >
        <ComboboxEmpty>
          {(emptyText ?? "") === "" ? "No Items Found" : emptyText}
        </ComboboxEmpty>
        <ComboboxList
          {...comboboxListProps}
          className={cn(
            "custom-scrollbar mt-1 max-h-60 min-h-0 shrink",
            comboboxListProps?.className,
          )}
        >
          {(option: SOpt) => (
            <ComboboxItem key={option.value} value={option}>
              {option.label}
              {option.count !== undefined && (
                <span className="min-w-6 rounded-full bg-muted px-2 text-center text-caption font-medium text-foreground tabular-nums">
                  {option.count}
                </span>
              )}
            </ComboboxItem>
          )}
        </ComboboxList>
        {onAddNew !== undefined && (
          <footer className="flex shrink-0 flex-col">
            <ComboboxSeparator className="mx-0 my-0" />
            <div className="flex justify-start p-1.5">
              <ComboboxAddNew
                size="sm"
                className="w-auto justify-start"
                onClick={onAddNew}
              >
                {addNewLabel ?? "Add New"}
              </ComboboxAddNew>
            </div>
          </footer>
        )}
      </ComboboxContent>
    </Combobox>
  );
}
