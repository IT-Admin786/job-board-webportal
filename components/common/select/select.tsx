"use client";

import { ChevronDownIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Combobox,
  ComboboxAddNew,
  ComboboxClear,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox";
import { InputGroup } from "@/components/ui/input-group";

import { SIZE_HEIGHT_VARIANTS } from "@/lib/constants";
import { SelectOption, SelectProps } from "@/lib/types";
import { cn } from "@/lib/utils";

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
  ...props
}: SelectProps<SOpt>) {
  const inputPlaceholder = isLoading ? loadingText : placeholder;
  const sizeClassName = SIZE_HEIGHT_VARIANTS({ size });
  const anchorRef = useComboboxAnchor();

  return (
    <Combobox
      modal
      disabled={isLoading}
      isItemEqualToValue={(item, value) => item.value === value.value}
      {...props}
    >
      {props?.onInputValueChange ? (
        <InputGroup
          ref={anchorRef}
          className={cn(
            sizeClassName,
            typeof comboInputProps?.className === "string"
              ? comboInputProps.className
              : undefined,
          )}
        >
          <ComboboxTrigger
            ref={ref}
            render={
              <Button
                variant="ghost"
                loading={isLoading}
                className="h-8 justify-between w-full font-normal pr-2"
              >
                <div className="text-start group-has-data-[slot=combobox-clear]/input-group:w-90/100 truncate">
                  <ComboboxValue placeholder={inputPlaceholder} />
                </div>
                {!isLoading && (
                  <ChevronDownIcon className="pointer-events-none group-has-data-[slot=combobox-clear]/input-group:hidden text-muted-foreground group-hover/input-group:text-foreground" />
                )}
              </Button>
            }
          />
          {(comboInputProps?.showClear === undefined ||
            comboInputProps?.showClear === true) &&
            !isLoading && (
              <ComboboxClear
                disabled={isLoading}
                className="absolute inset-y-0 right-1 my-auto text-muted-foreground hover:text-foreground"
              />
            )}
        </InputGroup>
      ) : (
        <ComboboxInput
          showClear
          {...comboInputProps}
          ref={ref}
          className={cn(sizeClassName, comboInputProps?.className)}
          placeholder={inputPlaceholder}
          disabled={isLoading}
          aria-invalid={isInvalid}
        />
      )}

      <ComboboxContent
        sideOffset={2}
        {...comboboxContentProps}
        anchor={props?.onInputValueChange ? anchorRef : undefined}
      >
        {props?.onInputValueChange && (
          <ComboboxInput
            {...comboInputProps}
            showClear={false}
            showTrigger={false}
            className={cn(sizeClassName, comboInputProps?.className)}
            placeholder={inputPlaceholder}
            disabled={isLoading}
          />
        )}
        <ComboboxEmpty>{emptyText || "No Items Found"}</ComboboxEmpty>
        <ComboboxList
          {...comboboxListProps}
          className="custom-scrollbar max-h-72 mt-1"
        >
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
