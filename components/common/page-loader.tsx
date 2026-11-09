import { Spinner } from "@/components/ui";

interface PageLoaderProps {
  message: string;
}
export function PageLoader({ message }: PageLoaderProps) {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center gap-3 bg-background">
      <Spinner className="size-10 text-primary" />
      <p className="text-body-md text-muted-foreground">{message}</p>
    </div>
  );
}
