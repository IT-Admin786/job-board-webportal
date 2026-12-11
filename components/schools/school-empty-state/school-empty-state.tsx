import { School } from "lucide-react";

import { Button, Card } from "@/components/ui";

interface SchoolEmptyStateProps {
  onClearFilters: () => void;
}

export function SchoolEmptyState({ onClearFilters }: SchoolEmptyStateProps) {
  return (
    <Card as="section" align="center" className="gap-3 py-16">
      <School className="size-16 text-gray-300" aria-hidden="true" />
      <h2 className="text-heading-sm font-semibold text-foreground">
        No schools match your search
      </h2>
      <p className="max-w-sm text-body-sm text-muted-foreground">
        Try a different name or city, or remove some filters to see more
        schools.
      </p>
      <Button size="sm" variant="secondary" onClick={onClearFilters}>
        Clear all filters
      </Button>
    </Card>
  );
}
