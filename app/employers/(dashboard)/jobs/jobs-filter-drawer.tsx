"use client";

import { Funnel, X } from "lucide-react";

import { CommonSelect } from "@/components/common";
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

import { JOB_STATUS_FILTER_OPTIONS } from "@/lib/constants";
import { EmployerJobFilters } from "@/lib/types";

interface JobsFilterDrawerProps {
  filters: EmployerJobFilters;
  activeFilterCount: number;
  onChange: (filters: Partial<EmployerJobFilters>) => void;
  onClear: () => void;
}

export function JobsFilterDrawer({
  filters,
  activeFilterCount,
  onChange,
  onClear,
}: JobsFilterDrawerProps) {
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
            <Label>Status</Label>
            <CommonSelect
              options={JOB_STATUS_FILTER_OPTIONS}
              value={filters.status}
              onValueChange={(status) => onChange({ status })}
              aria-label="Filter by status"
              className="w-full"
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
