import type { Route } from "next";

import { PATH_LABELS } from "@/lib/constants";

export type PathLabelKey = keyof typeof PATH_LABELS;

export type PathTree = Partial<{
  [x in PathLabelKey]: Route | PathTree;
}>;
