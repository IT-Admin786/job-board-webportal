import type { Route } from "next";

import { PATH_LABELS } from "@/lib/constants";

export type PathLabelKey = keyof typeof PATH_LABELS;

export type PathTree = Partial<{
  [x in PathLabelKey]: Route | PathTree;
}>;

export interface RadioOption {
  value: string;
  label: string;
}

export interface PluralizeOptions {
  length: number;
  singular: string;
  plural: string;
  showCount?: boolean;
}

export interface ShareTarget {
  title: string;
  url: string;
}
export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}
