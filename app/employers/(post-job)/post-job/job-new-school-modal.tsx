"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import {
  InputWithLabel,
  LocationSearchSelect,
  SelectWithLabel,
} from "@/components/common";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Field,
  FieldError,
  FieldLabel,
} from "@/components/ui";

import { createEmployerSchool, getEmployerDistrictsClient } from "@/lib/api";
import { DEFAULT_API_ERROR_MESSAGE } from "@/lib/constants";
import {
  ApiEmployerDistrict,
  ApiEmployerSchool,
  jobAddressDefaultValues,
  NewSchool,
  newSchoolDefaultValues,
  newSchoolSchema,
} from "@/lib/schemas";
import {
  LocationSelectOption,
  ModalPropsWithoutChildren,
  SelectOption,
} from "@/lib/types";
import {
  getApiMessage,
  getJobAddressFromLocation,
  getJobAddressLabel,
  getJobAddressPayload,
} from "@/lib/utils";
import { useApiSelect } from "@/hooks";

interface JobNewSchoolModalProps extends ModalPropsWithoutChildren {
  /** Prefills the name, usually with what the employer searched for. */
  defaultName?: string;
  onCreated: (school: ApiEmployerSchool) => void;
}

const toDistrictOption = (district: ApiEmployerDistrict): SelectOption => ({
  label: district.name,
  value: district.districtId,
});

/**
 * Adds a school that isn't listed yet. It stays unverified until staff review
 * it, so it is only offered for the job being posted.
 */
export function JobNewSchoolModal({
  isOpen,
  onClose,
  defaultName = "",
  onCreated,
}: JobNewSchoolModalProps) {
  const {
    control,
    handleSubmit,
    setValue,
    formState: { isSubmitting },
  } = useForm<NewSchool>({
    resolver: zodResolver(newSchoolSchema),
    defaultValues: { ...newSchoolDefaultValues, name: defaultName },
  });

  const {
    selectOptions: districtOptions,
    selectedOption: selectedDistrictOption,
    setSelectedOption: setSelectedDistrictOption,
    isLoading: areDistrictsLoading,
    setSearch: setDistrictSearch,
    onScroll: onDistrictListScroll,
  } = useApiSelect<ApiEmployerDistrict>({
    queryKey: ["post-job-districts"],
    fetchFunction: getEmployerDistrictsClient,
    objectToSelectOption: toDistrictOption,
  });

  const changeLocation = (option: LocationSelectOption | null) => {
    setValue(
      "address",
      option ? getJobAddressFromLocation(option) : jobAddressDefaultValues,
      { shouldValidate: true },
    );
  };

  const saveSchool = async ({ name, districtId, address }: NewSchool) => {
    const response = await createEmployerSchool({
      name: name.trim(),
      districtId,
      address: getJobAddressPayload(address),
    });

    if (!response.success || !response.data) {
      toast.error(getApiMessage(response) || DEFAULT_API_ERROR_MESSAGE);
      return;
    }

    toast.success("School added.");
    onCreated(response.data);
    onClose();
  };

  /** Kept from reaching a form the dialog is rendered inside of. */
  const onFormSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.stopPropagation();
    return handleSubmit(saveSchool)(event);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-11/12 max-w-lg gap-6 overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add a School</DialogTitle>
          <DialogDescription>
            Can&apos;t find the school? Add it here. Our team reviews new
            schools before they show up in searches, so for now it is only used
            for this job.
          </DialogDescription>
        </DialogHeader>

        <form className="flex flex-col gap-6" onSubmit={onFormSubmit}>
          <Controller
            name="name"
            control={control}
            render={({ field, fieldState }) => (
              <InputWithLabel
                label="School Name"
                required
                error={fieldState.error?.message}
                inputProps={{
                  ...field,
                  placeholder: "e.g. Meridian Elementary School",
                  autoComplete: "off",
                  invalid: fieldState.invalid,
                }}
              />
            )}
          />

          <Controller
            name="districtId"
            control={control}
            render={({ field, fieldState }) => (
              <SelectWithLabel
                ref={field.ref}
                label="District"
                required
                placeholder="Search districts by name"
                emptyText="No districts found"
                loadingText="Loading districts..."
                isLoading={areDistrictsLoading}
                error={fieldState.error?.message}
                comboboxProps={{
                  items: districtOptions,
                  filteredItems: districtOptions,
                  value: selectedDistrictOption ?? null,
                  onInputValueChange: setDistrictSearch,
                  onValueChange: (option) => {
                    field.onChange(option?.value ?? "");
                    setSelectedDistrictOption(option);
                  },
                }}
                comboboxListProps={{
                  onScroll: onDistrictListScroll,
                  className: "max-h-60",
                }}
                comboInputProps={{ showClear: false }}
              />
            )}
          />

          <Controller
            name="address"
            control={control}
            render={({ field, fieldState }) => {
              const label = getJobAddressLabel(field.value);

              return (
                <Field>
                  <FieldLabel required>School Address</FieldLabel>
                  <LocationSearchSelect
                    aria-label="School address"
                    placeholder="Street, city or ZIP code"
                    comboInputProps={{ ref: field.ref }}
                    value={label ? { value: label, label } : null}
                    onValueChange={changeLocation}
                  />
                  {fieldState.error && (
                    <FieldError>{fieldState.error.message}</FieldError>
                  )}
                </Field>
              );
            }}
          />

          <DialogFooter>
            <Button
              variant="secondary"
              disabled={isSubmitting}
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button type="submit" loading={isSubmitting}>
              Add School
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
