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

export type AddressLabelParams = {
  city?: string | null;
  state?: string | null;
  zipCode?: string | number | null;
  addressLine1?: string | null;
};

export interface PluralizeOptions {
  length: number;
  singular: string;
  plural: string;
  /** Shown as-is when `length` is 0, e.g. "No applicants". */
  empty: string;
  showCount?: boolean;
}

export interface CommonSchemaOptions {
  name?: string;
  regex?: RegExp;
}

/** Select value meaning "don't filter by this field". */
export enum FilterOptionEnum {
  ALL = "all",
}

export enum GenderEnum {
  MALE = "MALE",
  FEMALE = "FEMALE",
  OTHER = "OTHER",
  PREFER_NOT_TO_SAY = "PREFER_NOT_TO_SAY",
}
