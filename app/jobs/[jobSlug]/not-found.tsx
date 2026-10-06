import { Button, Card } from "@/components/ui";

export default function JobNotFound() {
  return (
    <main className="flex min-h-screen flex-1 items-center justify-center bg-background p-6">
      <Card align="center" className="max-w-content">
        <h1 className="text-heading-lg font-bold text-foreground">
          Job not found
        </h1>
        <p className="text-body-md text-muted-foreground">
          This job posting may have been filled or removed.
        </p>
        <Button href="/jobs">Back to Job Search</Button>
      </Card>
    </main>
  );
}
