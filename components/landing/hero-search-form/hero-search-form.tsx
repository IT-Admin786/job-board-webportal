"use client";

import { Search } from "lucide-react";
import type { Route } from "next";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";

import { Select } from "@/components/common/select";
import { Button, Input } from "@/components/ui";

import { useLocationSearch } from "@/hooks";

export function HeroSearchForm() {
  const router = useRouter();
  const locationSearch = useLocationSearch();

  // Not useQueryParams: it only replace()s params on the current route, but this
  // form navigates from "/" to "/jobs" and needs coordinates to keep a literal comma.
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const keywords = String(data.get("keywords") ?? "").trim();
    const location = locationSearch.value;

    const params = new URLSearchParams();
    if (keywords) params.set("search", keywords);

    let query = params.toString();
    if (location) {
      query += `${query ? "&" : ""}coordinates=${location.latitude},${location.longitude}`;
    }

    router.push(`/jobs${query ? `?${query}` : ""}` as Route);
  };

  return (
    <form
      className="flex flex-col gap-3 md:flex-row md:items-center lg:w-full lg:max-w-3xl"
      onSubmit={handleSubmit}
      role="search"
    >
      <Input
        className="flex-1"
        name="keywords"
        aria-label="Job title or keyword"
        placeholder="Job title or keyword"
        leadingIcon={<Search size={16} />}
      />
      <Select
        name="location"
        aria-label="City or ZIP code"
        placeholder="City or ZIP code"
        {...locationSearch}
        comboInputProps={{ className: "flex-1" }}
      />
      <Button type="submit" fullWidth className="md:w-auto md:shrink-0 md:px-8">
        Search Jobs
      </Button>
    </form>
  );
}
