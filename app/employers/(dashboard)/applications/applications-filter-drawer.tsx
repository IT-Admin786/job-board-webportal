"use client";

import { Funnel, X } from "lucide-react";

import { CommonSelect, DatePicker, InputWithLabel } from "@/components/common";
import {
  Badge,
  Button,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  Label,
} from "@/components/ui";

import { APPLICATION_STAGE_FILTER_OPTIONS } from "@/lib/constants";
import { ApplicationFilters, SelectOption } from "@/lib/types";

interface ApplicationsFilterDrawerProps {
  jobOptions: SelectOption[];
  filters: ApplicationFilters;
  activeFilterCount: number;
  onChange: (filters: Partial<ApplicationFilters>) => void;
  onClear: () => void;
}

export function ApplicationsFilterDrawer({
  jobOptions,
  filters,
  activeFilterCount,
  onChange,
  onClear,
}: ApplicationsFilterDrawerProps) {
  const today = new Date();

  return (
    <Drawer swipeDirection="right">
      <DrawerTrigger
        render={
          <Button
            variant="ghost"
            className="bg-card"
            leadingIcon={<Funnel className="size-4" />}
          >
            Filters
            {activeFilterCount > 0 && (
              <Badge tone="primary">{activeFilterCount}</Badge>
            )}
          </Button>
        }
      />
      <DrawerContent className="h-full w-full max-w-sm">
        <DrawerHeader className="flex-row items-center justify-between border-b border-border-subtle pb-4">
          <DrawerTitle className="text-heading-sm font-semibold">
            Filters
          </DrawerTitle>
          <DrawerClose
            render={
              <Button variant="tertiary" size="icon-sm" aria-label="Close">
                <X className="size-4" />
              </Button>
            }
          />
        </DrawerHeader>

        <div className="flex flex-1 flex-col gap-5 overflow-y-auto p-4">
          <div className="flex flex-col gap-2">
            <Label>Viewing applications for</Label>
            <CommonSelect
              options={jobOptions}
              value={filters.jobId}
              onValueChange={(jobId) => onChange({ jobId })}
              aria-label="Filter by job"
              className="w-full"
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label>Stage</Label>
            <CommonSelect
              options={APPLICATION_STAGE_FILTER_OPTIONS}
              value={filters.stage}
              onValueChange={(stage) => onChange({ stage })}
              aria-label="Filter by stage"
              className="w-full"
            />
          </div>
          <InputWithLabel
            label="Location"
            inputProps={{
              type: "text",
              value: filters.location,
              placeholder: "City, state or country",
              onChange: (event) => onChange({ location: event.target.value }),
            }}
          />
          <div className="grid grid-cols-2 gap-3">
            <DatePicker
              label="Applied from"
              placeholder="Any date"
              selected={filters.dateFrom}
              maxDate={filters.dateTo ?? today}
              onSelect={(dateFrom) => onChange({ dateFrom })}
              fieldClassName="mx-0"
            />
            <DatePicker
              label="Applied to"
              placeholder="Any date"
              selected={filters.dateTo}
              minDate={filters.dateFrom}
              maxDate={today}
              onSelect={(dateTo) => onChange({ dateTo })}
              fieldClassName="mx-0"
            />
          </div>
        </div>

        <DrawerFooter className="flex-row border-t border-border-subtle pt-4">
          <Button
            variant="secondary"
            className="flex-1"
            onClick={onClear}
            disabled={activeFilterCount === 0}
          >
            Clear Filters
          </Button>
          <DrawerClose render={<Button className="flex-1">Done</Button>} />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
