import { Button, Card } from "@/components/ui";

import { PATHS } from "@/lib/constants";

export default function SchoolNotFound() {
  return (
    <main className="flex min-h-screen flex-1 items-center justify-center bg-background p-6">
      <Card align="center" className="max-w-content">
        <h1 className="text-heading-lg font-bold text-foreground">
          School not found
        </h1>
        <p className="text-body-md text-muted-foreground">
          This school may have moved or is no longer listed.
        </p>
        <Button href={PATHS.SCHOOLS.LIST}>Explore Schools</Button>
      </Card>
    </main>
  );
}
