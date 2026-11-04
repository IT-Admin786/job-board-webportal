import type { ReactNode } from "react";

interface PostJobStepHeaderProps {
  title: string;
  description: string;
  actions?: ReactNode;
}

export function PostJobStepHeader({
  title,
  description,
  actions,
}: PostJobStepHeaderProps) {
  return (
    <header className="flex flex-wrap items-start justify-between gap-3">
      <div className="flex flex-col gap-1">
        <h2 className="text-heading-lg font-bold text-foreground">{title}</h2>
        <p className="text-body-md text-muted-foreground">{description}</p>
      </div>
      {actions}
    </header>
  );
}
