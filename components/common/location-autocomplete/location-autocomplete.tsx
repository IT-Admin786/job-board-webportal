"use client";

import { MapPin } from "lucide-react";
import type { ChangeEvent, KeyboardEvent } from "react";
import { useEffect, useRef, useState } from "react";

import { Input } from "@/components/ui";

import { useDebouncedCallback } from "@/hooks";
import { searchLocations } from "@/lib/api";
import {
  LOCATION_SEARCH_DEBOUNCE_MS,
  LOCATION_SEARCH_MIN_QUERY_LENGTH,
} from "@/lib/constants";
import { LocationAutocompleteProps, LocationSuggestion } from "@/lib/types";
import { cn } from "@/lib/utils";

const LISTBOX_ID = "location-autocomplete-listbox";

export function LocationAutocomplete({
  onLocationSelect,
  defaultValue = "",
  placeholder = "City, state, or remote",
  className,
  ...rest
}: LocationAutocompleteProps) {
  const [query, setQuery] = useState(defaultValue);
  const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  const debouncedSearch = useDebouncedCallback(async (term: string) => {
    const results = await searchLocations(term);
    setSuggestions(results);
    setIsLoading(false);
  }, LOCATION_SEARCH_DEBOUNCE_MS);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setQuery(value);
    setActiveIndex(-1);
    setIsOpen(true);

    if (value.trim().length < LOCATION_SEARCH_MIN_QUERY_LENGTH) {
      setSuggestions([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    debouncedSearch(value);
  };

  const selectSuggestion = (suggestion: LocationSuggestion) => {
    setQuery(suggestion.displayName);
    setSuggestions([]);
    setIsOpen(false);
    onLocationSelect?.(suggestion);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen || suggestions.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % suggestions.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex(
        (index) => (index - 1 + suggestions.length) % suggestions.length,
      );
    } else if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      selectSuggestion(suggestions[activeIndex]);
    } else if (event.key === "Escape") {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const hasMinLength = query.trim().length >= LOCATION_SEARCH_MIN_QUERY_LENGTH;
  const showEmptyState = !isLoading && hasMinLength && suggestions.length === 0;
  const showDropdown = isOpen && (isLoading || suggestions.length > 0 || showEmptyState);

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <Input
        {...rest}
        type="text"
        role="combobox"
        aria-expanded={showDropdown}
        aria-controls={LISTBOX_ID}
        aria-autocomplete="list"
        autoComplete="off"
        value={query}
        placeholder={placeholder}
        leadingIcon={<MapPin size={18} />}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onFocus={() => setIsOpen(true)}
      />
      {showDropdown ? (
        <ul
          id={LISTBOX_ID}
          role="listbox"
          className="location-autocomplete-listbox absolute z-50 mt-1 max-h-60 w-full overflow-y-auto rounded-lg border border-border bg-card py-1 text-left shadow-md"
        >
          {isLoading ? (
            <li className="px-3 py-2 text-body-sm text-muted-foreground">
              Searching…
            </li>
          ) : showEmptyState ? (
            <li className="px-3 py-2 text-body-sm text-muted-foreground">
              No locations found
            </li>
          ) : (
            suggestions.map((suggestion, index) => (
              <li
                key={`${suggestion.placeId}-${index}`}
                role="option"
                aria-selected={index === activeIndex}
                className={cn(
                  "cursor-pointer px-3 py-2 text-body-sm text-foreground",
                  index === activeIndex ? "bg-muted" : "hover:bg-muted",
                )}
                onMouseDown={(event) => {
                  event.preventDefault();
                  selectSuggestion(suggestion);
                }}
              >
                {suggestion.displayName}
              </li>
            ))
          )}
        </ul>
      ) : null}
    </div>
  );
}
