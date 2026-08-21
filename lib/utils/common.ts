import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

export const customTwMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      // Add your custom font size keys here (omit the 'text-' prefix)
      'font-size': ['text-body-sm', 'text-body-md', 'text-body-lg', 'text-heading-sm', 'text-heading-md', 'text-heading-lg'],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return customTwMerge(clsx(inputs))
}
