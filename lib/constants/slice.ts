import { Config } from "@/lib/schemas";

export const configInitialState = {
  IS_AUTH_ENABLED: false,
  TOTAL_WORKING_HOURS_IN_AMERICAN_YEAR: 1662,
  IS_EMPLOYER_MODULE_ENABLED: false,
} satisfies Config;
