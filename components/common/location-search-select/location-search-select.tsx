"use client";

import { Combobox as ComboboxPrimitive } from "@base-ui/react";
import { LocateFixed, MapPin } from "lucide-react";
import { useEffect } from "react";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";

import { useLocationSearch } from "@/hooks";
import { SIZE_HEIGHT_VARIANTS } from "@/lib/constants";
import type { LocationSearchSelectProps, LocationSelectOption } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Location search field: a plain, type-to-search input (rather than
 * `Select`'s popup-search pattern) with a built-in "use current location"
 * button that reverse-geocodes the browser's coordinates via the backend.
 */
export function LocationSearchSelect({
  name,
  "aria-label": ariaLabel,
  placeholder = "City or ZIP code",
  size,
  comboInputProps,
  onLocationChange,
}: LocationSearchSelectProps) {
  const {
    useCurrentLocation,
    isLocating,
    value,
    onValueChange,
    items,
    filter,
    emptyText,
    onInputValueChange,
  } = useLocationSearch();
  const {
    showTrigger: _showTrigger,
    className: inputGroupClassName,
    ...restInputProps
  } = comboInputProps ?? {};
  const sizeClassName = SIZE_HEIGHT_VARIANTS({ size });

  useEffect(() => {
    onLocationChange?.(value);
  }, [value, onLocationChange]);

  return (
    <Combobox
      modal
      name={name}
      items={items}
      value={value}
      onValueChange={onValueChange}
      filter={filter}
      onInputValueChange={onInputValueChange}
      openOnInputClick={false}
      isItemEqualToValue={(item, val) => item.value === val.value}
    >
      <ComboboxPrimitive.InputGroup
        render={<InputGroup className={cn(sizeClassName, inputGroupClassName)} />}
      >
        <InputGroupAddon align="inline-start" className="text-muted-foreground">
          <MapPin size={16} />
        </InputGroupAddon>
        <ComboboxPrimitive.Input
          render={<InputGroupInput />}
          placeholder={placeholder}
          aria-label={ariaLabel}
          {...restInputProps}
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            type="button"
            size="icon-xs"
            aria-label="Use current location"
            title="Use current location"
            loading={isLocating}
            onClick={useCurrentLocation}
          >
            <LocateFixed size={16} />
          </InputGroupButton>
        </InputGroupAddon>
      </ComboboxPrimitive.InputGroup>

      <ComboboxContent sideOffset={2} className="min-w-(--anchor-width)">
        <ComboboxEmpty>{emptyText}</ComboboxEmpty>
        <ComboboxList className="scrollbar-hidden max-h-72 mt-1">
          {(option: LocationSelectOption) => (
            <ComboboxItem key={option.value} value={option}>
              {option.label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
