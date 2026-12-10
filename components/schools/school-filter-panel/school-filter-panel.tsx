"use client";

import { Filter } from "lucide-react";

import { SwitchInput } from "@/components/common/switch-input/switch-input";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
    Button,
    Checkbox,
    Drawer,
    DrawerContent,
    DrawerTrigger,
} from "@/components/ui";

import {
    SCHOOL_LEVEL_LABELS,
    SCHOOL_SECTOR_LABELS,
    SCHOOL_TYPE_LABELS,
} from "@/lib/constants";
import {
    SchoolLevelEnum,
    SchoolSectorEnum,
    SchoolTypeEnum,
    type SchoolFilters,
} from "@/lib/types";
import { cn } from "@/lib/utils";

interface SchoolFilterPanelProps {
    filters: SchoolFilters;
    activeFilterCount: number;
    onFiltersChange: (filters: Partial<SchoolFilters>) => void;
    onReset: () => void;
}

interface SchoolFilterContentProps extends SchoolFilterPanelProps {
    className?: string;
}

function toggleValue<T>(values: T[], value: T, isChecked: boolean): T[] {
    return isChecked
        ? [...values, value]
        : values.filter((current) => current !== value);
}

export function SchoolFilterPanel(props: SchoolFilterPanelProps) {
    const { activeFilterCount } = props;

    return (
        <>
            <Drawer showSwipeHandle>
                <DrawerTrigger
                    className="lg:hidden"
                    render={
                        <Button
                            variant="secondary"
                            className="w-fit"
                            trailingIcon={<Filter size={18} aria-hidden="true" />}
                        >
                            Filters{activeFilterCount > 0 && ` (${activeFilterCount})`}
                        </Button>
                    }
                />
                <DrawerContent className="mx-auto max-w-2xl">
                    <SchoolFilterContent
                        {...props}
                        className="flex-1 overflow-y-auto p-4"
                    />
                </DrawerContent>
            </Drawer>

            <SchoolFilterContent
                {...props}
                className="hidden lg:sticky lg:top-22 lg:flex lg:w-sidebar lg:self-start"
            />
        </>
    );
}

function SchoolFilterContent({
    filters,
    onFiltersChange,
    onReset,
    className,
}: SchoolFilterContentProps) {
    return (
        <aside
            className={cn("flex flex-col gap-5", className)}
            aria-label="School filters"
        >
            <div className="flex items-center justify-between">
                <h2 className="text-heading-lg font-bold text-foreground">Filters</h2>
                <Button type="button" variant="tertiary" size="sm" onClick={onReset}>
                    Reset
                </Button>
            </div>

            <SwitchInput
                startLabel="Only schools hiring now"
                checked={filters.isHiringOnly}
                switchContainerClassName="justify-between"
                onCheckedChange={(isHiringOnly) => onFiltersChange({ isHiringOnly })}
            />

            <Accordion
                type="multiple"
                defaultValue={["school-sector", "school-type", "school-level"]}
            >
                <AccordionItem value="school-sector">
                    <AccordionTrigger>Sector</AccordionTrigger>
                    <AccordionContent className="flex flex-col gap-1">
                        {Object.values(SchoolSectorEnum).map((sector) => (
                            <Checkbox
                                key={sector}
                                label={SCHOOL_SECTOR_LABELS[sector]}
                                checked={filters.sectors.includes(sector)}
                                onChange={(event) =>
                                    onFiltersChange({
                                        sectors: toggleValue(
                                            filters.sectors,
                                            sector,
                                            event.target.checked,
                                        ),
                                    })
                                }
                            />
                        ))}
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="school-type">
                    <AccordionTrigger>School Type</AccordionTrigger>
                    <AccordionContent className="flex flex-col gap-1">
                        {Object.values(SchoolTypeEnum).map((type) => (
                            <Checkbox
                                key={type}
                                label={SCHOOL_TYPE_LABELS[type]}
                                checked={filters.types.includes(type)}
                                onChange={(event) =>
                                    onFiltersChange({
                                        types: toggleValue(
                                            filters.types,
                                            type,
                                            event.target.checked,
                                        ),
                                    })
                                }
                            />
                        ))}
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="school-level">
                    <AccordionTrigger>Grade Level</AccordionTrigger>
                    <AccordionContent className="flex flex-col gap-1">
                        {Object.values(SchoolLevelEnum).map((level) => (
                            <Checkbox
                                key={level}
                                label={SCHOOL_LEVEL_LABELS[level]}
                                checked={filters.levels.includes(level)}
                                onChange={(event) =>
                                    onFiltersChange({
                                        levels: toggleValue(
                                            filters.levels,
                                            level,
                                            event.target.checked,
                                        ),
                                    })
                                }
                            />
                        ))}
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </aside>
    );
}
