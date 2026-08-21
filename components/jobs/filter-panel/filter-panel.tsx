import {
  Button,
  Field,
  FieldSet,
  FieldLegend,
  FieldLabel,
  Input,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  Checkbox,
} from "@/components/ui";
import type { FilterGroup } from "@/lib/types";
import { cn } from "@/lib/utils";

interface FilterPanelProps {
  groups: FilterGroup[];
  /** Whether to render the salary min/max range group. */
  showSalaryRange?: boolean;
  onToggleOption?: (
    groupId: string,
    optionId: string,
    checked: boolean,
  ) => void;
  onReset?: () => void;
  className?: string;
}

export function FilterPanel({
  groups,
  showSalaryRange = false,
  onToggleOption,
  onReset,
  className,
}: FilterPanelProps) {
  return (
    <aside
      className={cn("flex flex-col gap-5", className)}
      aria-label="Job filters"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-heading-lg font-bold text-foreground">Filters</h2>
        <Button
          type="button"
          className="min-h-8 font-semibold text-primary"
          onClick={onReset}
          variant="tertiary"
          size="sm"
        >
          Reset
        </Button>
      </div>

      <Accordion type="multiple" defaultValue={groups.map((group) => group.id)}>
      {
          groups.map((group) => (
            <AccordionItem value={group.id} key={group.id}>
                <AccordionTrigger>
                    {group.title}
                </AccordionTrigger>
                <AccordionContent className="flex flex-col gap-1">
                    {
                        group.options.map((option) => (
                            <Checkbox
                                key={option.id}
                                label={option.label}
                                defaultChecked={option.checked}
                                onChange={(event) =>
                                    onToggleOption?.(group.id, option.id, event.target.checked)
                                }
                            />
                        ))
                    }
                </AccordionContent>
            </AccordionItem>
          ))
      }
      </Accordion>

      {showSalaryRange ? (
        <FieldSet className="border-t border-border pt-4">
          <FieldLegend>Salary Range</FieldLegend>
          <div className="grid grid-cols-2 gap-3 pt-2">
            <Field>
              <FieldLabel htmlFor="salary-min" className="text-caption">
                Min ($)
              </FieldLabel>
              <Input id="salary-min" type="number" placeholder="Min" min={0} />
            </Field>
            <Field>
              <FieldLabel htmlFor="salary-max" className="text-caption">
                Max ($)
              </FieldLabel>
              <Input id="salary-max" type="number" placeholder="Max" min={0} />
            </Field>
          </div>
        </FieldSet>
      ) : null}
    </aside>
  );
}
