"use client";

import { Combobox as ComboboxPrimitive } from "@base-ui/react";
import { LocateFixed, MapPin } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Combobox,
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
  InputGroupInput,
} from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";

import {
  LOCATIONIQ_ATTRIBUTION_URL,
  SIZE_HEIGHT_VARIANTS,
} from "@/lib/constants";
import type {
  LocationSearchSelectProps,
  LocationSelectOption,
} from "@/lib/types";
import { cn } from "@/lib/utils";
import { useLocationSearch } from "@/hooks";

/**
 * Location search field: a plain, type-to-search input (rather than
 * `Select`'s popup-search pattern) with a built-in "use current location"
 * button that reverse-geocodes the browser's coordinates via the backend.
 */
export function LocationSearchSelect({
  name,
  "aria-label": ariaLabel,
  placeholder = "City or ZIP code",
  disabled = false,
  size,
  comboInputProps,
  onLocationChange,
  value,
  onValueChange,
}: LocationSearchSelectProps) {
  const changeLocation = (location: LocationSelectOption | null) => {
    onValueChange(location);
    onLocationChange?.(location);
  };
  const {
    useCurrentLocation,
    isLocating,
    items,
    filter,
    emptyText,
    onInputValueChange,
  } = useLocationSearch({ value, onValueChange: changeLocation });
  const {
    showTrigger: _showTrigger,
    className: inputGroupClassName,
    ...restInputProps
  } = comboInputProps ?? {};
  const sizeClassName = SIZE_HEIGHT_VARIANTS({ size });

  return (
    <Combobox
      modal
      name={name}
      disabled={disabled}
      items={items}
      value={value}
      onValueChange={changeLocation}
      filter={filter}
      onInputValueChange={onInputValueChange}
      openOnInputClick={false}
      isItemEqualToValue={(item, val) => item.value === val.value}
    >
      <ComboboxPrimitive.InputGroup
        render={
          <InputGroup className={cn(sizeClassName, inputGroupClassName)} />
        }
      >
        <InputGroupAddon align="inline-start" className="text-muted-foreground">
          <MapPin size={16} />
        </InputGroupAddon>
        <ComboboxPrimitive.Input
          render={<InputGroupInput />}
          placeholder={placeholder}
          disabled={disabled || isLocating}
          title={ariaLabel}
          aria-label={ariaLabel}
          {...restInputProps}
        />
        {!disabled && (
          <InputGroupAddon align="inline-end">
            {isLocating ? <Spinner /> : <ComboboxClear />}
          </InputGroupAddon>
        )}
      </ComboboxPrimitive.InputGroup>

      <ComboboxContent
        sideOffset={2}
        className="min-w-(--anchor-width) pb-1 px-1"
      >
        <ComboboxEmpty>{emptyText}</ComboboxEmpty>
        <ComboboxList className="scrollbar-hidden max-h-72 mt-1">
          {(option: LocationSelectOption) => (
            <ComboboxItem
              key={option.value}
              value={option}
              disabled={isLocating}
            >
              {option.label}
            </ComboboxItem>
          )}
        </ComboboxList>
        <ComboboxSeparator />
        <Button
          type="button"
          variant="secondary"
          fullWidth
          size="sm"
          loading={isLocating}
          leadingIcon={<LocateFixed size={16} />}
          onClick={useCurrentLocation}
        >
          Use Current Location
        </Button>
        <div className="text-right text-caption text-muted-foreground mt-1">
          Search by :
          <Link
            href={LOCATIONIQ_ATTRIBUTION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-warning-700 hover:underline"
          >
            {" "}
            LocationIQ.com
          </Link>
        </div>
      </ComboboxContent>
    </Combobox>
  );
}
