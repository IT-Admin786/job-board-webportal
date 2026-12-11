"use client";

import { Search } from "lucide-react";
import Form from "next/form";
import { usePathname } from "next/navigation";

import { Button, Input } from "@/components/ui";

import { PATHS } from "@/lib/constants";

/** "/schools/harry-bridges-span-ca" → "harry bridges span ca", a starting point the reader can edit. */
function getSearchFromPathname(pathname: string) {
  const slug = pathname.split("/").filter(Boolean).at(-1) ?? "";

  try {
    return decodeURIComponent(slug).replace(/[-_]+/g, " ").trim();
  } catch {
    return "";
  }
}

/** Searches the school directory, starting from the words in the broken link. */
export function SchoolNotFoundSearch() {
  const pathname = usePathname();

  return (
    <Form action={PATHS.SCHOOLS.LIST} className="flex flex-col gap-3">
      <label
        htmlFor="school-not-found-search"
        className="text-body-sm font-medium text-foreground"
      >
        Looking for a particular school?
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input
          id="school-not-found-search"
          type="search"
          name="search"
          defaultValue={getSearchFromPathname(pathname)}
          placeholder="School name or district"
          leadingIcon={<Search size={18} aria-hidden="true" />}
          containerClassName="flex-1"
        />
        <Button type="submit" variant="secondary">
          Search schools
        </Button>
      </div>
    </Form>
  );
}
