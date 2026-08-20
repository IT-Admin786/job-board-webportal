import { BadgeVariantsProps } from "@/components/ui";

export interface SelectOption {
  value: string;
  label: string;
}

export type BadgeTone = NonNullable<BadgeVariantsProps["tone"]>;
