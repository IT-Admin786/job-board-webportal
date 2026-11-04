import type { ReactNode } from "react";

interface PostJobFieldProps {
  /** Form field name, matched against form errors to focus the first one. */
  name: string;
  children: ReactNode;
}

export function PostJobField({ name, children }: PostJobFieldProps) {
  return <div data-field={name}>{children}</div>;
}
