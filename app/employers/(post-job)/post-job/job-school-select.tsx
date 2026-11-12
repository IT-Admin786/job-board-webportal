"use client";

import { useMemo, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";

import { SelectWithLabel } from "@/components/common";

import { getEmployerSchoolsClient } from "@/lib/api";
import { ApiEmployerSchool, JobDetails } from "@/lib/schemas";
import { SelectOption } from "@/lib/types";
import { useApiSelect } from "@/hooks";
import { JobNewSchoolModal } from "./job-new-school-modal";

interface JobSchoolSelectProps {
  pickedSchool: ApiEmployerSchool | null;
  onPickSchool: (school: ApiEmployerSchool | null) => void;
  /** Unverified schools added during this posting; searches leave them out. */
  addedSchools: ApiEmployerSchool[];
  onAddSchool: (school: ApiEmployerSchool) => void;
}

/** Many schools share a name, so the city and state tell them apart. */
const toSchoolOption = (school: ApiEmployerSchool): SelectOption => ({
  label: [school.name, school.address?.city, school.address?.stateCode]
    .filter(Boolean)
    .join(", "),
  value: school.schoolId,
});

/** Lets an employer without a school pick, or add, the school a job is at. */
export function JobSchoolSelect({
  pickedSchool,
  onPickSchool,
  addedSchools,
  onAddSchool,
}: JobSchoolSelectProps) {
  const { control } = useFormContext<JobDetails>();
  const [isListOpen, setIsListOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [search, setSearch] = useState("");

  const {
    data: schools,
    selectOptions: searchedSchoolOptions,
    selectedOption: selectedSchoolOption,
    setSelectedOption: setSelectedSchoolOption,
    isLoading: areSchoolsLoading,
    setSearch: setSchoolSearch,
    onScroll: onSchoolListScroll,
  } = useApiSelect<ApiEmployerSchool>({
    queryKey: ["post-job-schools"],
    fetchFunction: getEmployerSchoolsClient,
    objectToSelectOption: toSchoolOption,
    defaultOption: pickedSchool ? toSchoolOption(pickedSchool) : null,
  });

  /** Added schools that match the search come first, without duplicates. */
  const schoolOptions = useMemo(() => {
    const query = search.trim().toLowerCase();
    const addedOptions = addedSchools
      .filter((school) => school.name.toLowerCase().includes(query))
      .map(toSchoolOption);
    const addedIds = new Set<SelectOption["value"]>(
      addedSchools.map((school) => school.schoolId),
    );

    return [
      ...addedOptions,
      ...searchedSchoolOptions.filter((option) => !addedIds.has(option.value)),
    ];
  }, [addedSchools, search, searchedSchoolOptions]);

  const changeSearch = (value: string) => {
    setSearch(value);
    setSchoolSearch(value);
  };

  const openAddModal = () => {
    setIsListOpen(false);
    setIsAddModalOpen(true);
  };

  return (
    <Controller
      name="schoolId"
      control={control}
      render={({ field, fieldState }) => {
        const pickSchool = (school: ApiEmployerSchool | null) => {
          field.onChange(school?.schoolId ?? null);
          setSelectedSchoolOption(school ? toSchoolOption(school) : null);
          onPickSchool(school);
        };

        return (
          <>
            <SelectWithLabel
              ref={field.ref}
              label="School"
              required
              placeholder="Search schools by name"
              emptyText="No schools found"
              loadingText="Loading schools..."
              isLoading={areSchoolsLoading}
              error={fieldState.error?.message}
              onAddNew={openAddModal}
              addNewLabel="Add New School"
              comboboxProps={{
                items: schoolOptions,
                filteredItems: schoolOptions,
                value: selectedSchoolOption ?? null,
                open: isListOpen,
                onOpenChange: setIsListOpen,
                onInputValueChange: changeSearch,
                onValueChange: (option) => {
                  const school = [...addedSchools, ...(schools ?? [])].find(
                    (item) => item.schoolId === option?.value,
                  );

                  pickSchool(school ?? null);
                },
              }}
              comboboxListProps={{
                onScroll: onSchoolListScroll,
                className: "max-h-60",
              }}
              comboInputProps={{ showClear: true }}
            />

            {isAddModalOpen && (
              <JobNewSchoolModal
                isOpen
                onClose={() => setIsAddModalOpen(false)}
                defaultName={search}
                onCreated={(school) => {
                  onAddSchool(school);
                  pickSchool(school);
                }}
              />
            )}
          </>
        );
      }}
    />
  );
}
