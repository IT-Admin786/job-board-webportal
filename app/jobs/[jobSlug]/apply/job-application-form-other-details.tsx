import { Award, Book, Plus, Trash2, Wrench } from "lucide-react";
import {
  Controller,
  useFieldArray,
  useFormContext,
  useWatch,
} from "react-hook-form";

import {
  DatePicker,
  InputWithLabel,
  SelectWithLabel,
} from "@/components/common";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
  Card,
  CardHeader,
  Checkbox,
} from "@/components/ui";

import { DateFormat } from "@/lib/constants";
import { EDUCATION_LEVEL_OPTIONS } from "@/lib/constants/job-applications";
import {
  defaultJobApplicationCertification,
  defaultJobApplicationEducation,
  defaultJobApplicationEmployment,
  JobApplication,
  JobApplicationInput,
} from "@/lib/schemas";
import {
  cn,
  getFormArrayError,
  safeDateFormat,
  safeDateParse,
} from "@/lib/utils";
import { onlyPositiveFloat } from "@/lib/utils/validation";

export function JobApplicationOtherDetails() {
  const {
    control,
    formState: { errors },
  } = useFormContext<JobApplicationInput, unknown, JobApplication>();
  const { fields, append, remove } = useFieldArray({
    name: "educations",
    control,
  });
  const {
    fields: employmentFields,
    append: appendEmployment,
    remove: removeEmployment,
  } = useFieldArray({ name: "employmentHistories", control });
  const {
    fields: certificationFields,
    append: appendCertification,
    remove: removeCertification,
  } = useFieldArray({ name: "certifications", control });

  const { hasErrors: educationHasErrors } = getFormArrayError({
    error: errors.educations,
    fallback: "Education",
  });
  const { hasErrors: employmentHasErrors } = getFormArrayError({
    error: errors.employmentHistories,
    fallback: "Experience",
  });
  const { hasErrors: certificationHasErrors } = getFormArrayError({
    error: errors.certifications,
    fallback: "Certification",
  });

  return (
    <Card className="space-y-2 w-full">
      <div>
        <CardHeader>Other Details</CardHeader>
        <h3 className="text-muted-foreground">Fill in your other details.</h3>
      </div>

      <Accordion type="single" collapsible title="Other Details">
        <AccordionItem value="education">
          <AccordionTrigger
            className={cn(
              "flex gap-2 items-center",
              educationHasErrors && "text-destructive",
            )}
          >
            <Book size={16} /> Education
          </AccordionTrigger>

          <AccordionContent className="space-y-4 h-auto">
            {fields.map((field, index) => (
              <JobApplicationEducationCard
                key={field.id}
                index={index}
                remove={remove}
              />
            ))}
            <div className="w-full text-center mt-4">
              <Button
                leadingIcon={<Plus size={16} />}
                variant="link"
                onClick={() => {
                  append({ ...defaultJobApplicationEducation });
                }}
              >
                Add Education
              </Button>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="experience">
          <AccordionTrigger
            className={cn(
              "flex gap-2 items-center",
              employmentHasErrors && "text-destructive",
            )}
          >
            <Wrench size={16} /> Experience
          </AccordionTrigger>

          <AccordionContent className="space-y-4 h-auto">
            {employmentFields.map((field, index) => (
              <JobApplicationEmploymentCard
                key={field.id}
                index={index}
                remove={removeEmployment}
              />
            ))}
            <div className="w-full text-center mt-4">
              <Button
                leadingIcon={<Plus size={16} />}
                variant="link"
                onClick={() => {
                  appendEmployment({ ...defaultJobApplicationEmployment });
                }}
              >
                Add Experience
              </Button>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="certification">
          <AccordionTrigger
            className={cn(
              "flex gap-2 items-center",
              certificationHasErrors && "text-destructive",
            )}
          >
            <Award size={16} /> Certifications
          </AccordionTrigger>

          <AccordionContent className="space-y-4 h-auto">
            {certificationFields.map((field, index) => (
              <JobApplicationCertificationCard
                key={field.id}
                index={index}
                remove={removeCertification}
              />
            ))}
            <div className="w-full text-center mt-4">
              <Button
                leadingIcon={<Plus size={16} />}
                variant="link"
                onClick={() => {
                  appendCertification({
                    ...defaultJobApplicationCertification,
                  });
                }}
              >
                Add Certification
              </Button>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </Card>
  );
}

function toDate(value: string | undefined | null) {
  return safeDateParse(value, DateFormat.DATE_IN_Y_M_D) ?? undefined;
}

function toDateString(date: Date | undefined) {
  return safeDateFormat(date, DateFormat.DATE_IN_Y_M_D, null) ?? undefined;
}

type JobApplicationEducationCardProps = {
  index: number;
  remove: (index: number) => void;
};

function JobApplicationEducationCard({
  index,
  remove,
}: JobApplicationEducationCardProps) {
  const { control, resetField } = useFormContext<
    JobApplicationInput,
    unknown,
    JobApplication
  >();
  const educationLevel = useWatch({
    control,
    name: `educations.${index}.educationLevel`,
  });
  const selectedOption =
    EDUCATION_LEVEL_OPTIONS.find((item) => item.value === educationLevel) ||
    null;

  const isCurrentlyStudent = useWatch({
    control,
    name: `educations.${index}.isCurrentlyStudent`,
  });
  return (
    <Card className="grid md:grid-cols-2 gap-4">
      <div className="col-span-2 text-right">
        <Button
          size="icon-xs"
          className="rounded-md"
          variant="danger-outline"
          onClick={() => {
            remove(index);
          }}
        >
          <Trash2 size={14} />
        </Button>
        <Controller
          control={control}
          name={`educations.${index}.educationLevel`}
          render={({ field, fieldState: { error } }) => {
            return (
              <SelectWithLabel
                label="Education Level"
                containerClassName="col-span-2"
                comboboxProps={{
                  items: EDUCATION_LEVEL_OPTIONS,
                  value: selectedOption,
                  onValueChange: (option) => {
                    field.onChange(option?.value);
                  },
                }}
                error={error?.message}
                placeholder="Select an education level"
              />
            );
          }}
        />
      </div>

      <Controller
        control={control}
        name={`educations.${index}.degree`}
        render={({ field, fieldState: { error, invalid } }) => (
          <InputWithLabel
            label="Degree"
            inputProps={{
              ...field,
              invalid,
            }}
            required
            error={error?.message}
          />
        )}
      />

      <Controller
        control={control}
        name={`educations.${index}.major`}
        render={({ field, fieldState: { error, invalid } }) => (
          <InputWithLabel
            label="Major"
            inputProps={{
              ...field,
              invalid,
            }}
            error={error?.message}
          />
        )}
      />

      <Controller
        control={control}
        name={`educations.${index}.nameOfSchool`}
        render={({ field, fieldState: { error, invalid } }) => (
          <InputWithLabel
            label="School Name"
            inputProps={{
              ...field,
              invalid,
            }}
            error={error?.message}
            required
            containerClassName="col-span-2"
          />
        )}
      />

      <Controller
        control={control}
        name={`educations.${index}.schoolCountry`}
        render={({ field, fieldState: { error, invalid } }) => (
          <InputWithLabel
            label="School Country"
            inputProps={{
              ...field,
              invalid,
            }}
            error={error?.message}
            required
          />
        )}
      />

      <Controller
        control={control}
        name={`educations.${index}.gpa`}
        render={({ field, fieldState: { error, invalid } }) => (
          <InputWithLabel
            label="GPA"
            inputProps={{
              ...field,
              onKeyDown: onlyPositiveFloat,
              invalid: invalid,
            }}
            error={error?.message}
            required
          />
        )}
      />

      <Controller
        control={control}
        name={`educations.${index}.isCurrentlyStudent`}
        render={({ field: { value, onChange, ...field } }) => (
          <Checkbox
            label="Currently Pursuing"
            {...field}
            checked={value ?? false}
            onChange={(event) => {
              onChange(event.target.checked);
              resetField(`educations.${index}.attendedTo`);
            }}
            className="col-span-2"
          />
        )}
      />

      <Controller
        control={control}
        name={`educations.${index}.attendedFrom`}
        render={({ field, fieldState: { error } }) => (
          <DatePicker
            label="Attended From"
            selected={toDate(field.value)}
            onSelect={(date) => field.onChange(toDateString(date))}
            error={error?.message}
            required
            fieldClassName="w-full"
          />
        )}
      />

      <Controller
        control={control}
        name={`educations.${index}.attendedTo`}
        render={({ field, fieldState: { error } }) => (
          <DatePicker
            label="Attended To"
            selected={toDate(field.value)}
            onSelect={(date) => field.onChange(toDateString(date))}
            error={error?.message}
            required={
              isCurrentlyStudent !== undefined || isCurrentlyStudent !== null
                ? !isCurrentlyStudent
                : true
            }
            disabled={isCurrentlyStudent ?? undefined}
            fieldClassName="w-full"
          />
        )}
      />

      <Controller
        control={control}
        name={`educations.${index}.graduationDate`}
        render={({ field, fieldState: { error } }) => (
          <DatePicker
            label="Graduation Date"
            selected={toDate(field.value)}
            onSelect={(date) => field.onChange(toDateString(date))}
            error={error?.message}
            fieldClassName="w-full"
          />
        )}
      />
    </Card>
  );
}

type JobApplicationEmploymentCardProps = {
  index: number;
  remove: (index: number) => void;
};

function JobApplicationEmploymentCard({
  index,
  remove,
}: JobApplicationEmploymentCardProps) {
  const { control, setValue } = useFormContext<
    JobApplicationInput,
    unknown,
    JobApplication
  >();
  const [currentlyWorking, fromDate] = useWatch({
    control,
    name: [
      `employmentHistories.${index}.currentlyWorking`,
      `employmentHistories.${index}.fromDate`,
    ],
  });

  return (
    <Card className="gap-4 grid md:grid-cols-2">
      <div className="col-span-2 text-right">
        <Button
          size="icon-xs"
          className="rounded-md"
          variant="danger-outline"
          onClick={() => {
            remove(index);
          }}
        >
          <Trash2 size={14} />
        </Button>
        <Controller
          control={control}
          name={`employmentHistories.${index}.title`}
          render={({ field, fieldState: { error, invalid } }) => (
            <InputWithLabel
              label={
                <div className="flex items-end gap-2 justify-between w-full">
                  <span className="flex items-center gap-2">
                    Title <span className="text-destructive">*</span>
                  </span>
                </div>
              }
              inputProps={{
                ...field,
                invalid,
                placeholder: "E.g. Special Education Teacher",
              }}
              error={error?.message}
              containerClassName="col-span-2"
            />
          )}
        />
      </div>

      <Controller
        control={control}
        name={`employmentHistories.${index}.schoolName`}
        render={({ field, fieldState: { error, invalid } }) => (
          <InputWithLabel
            label="Institute Name"
            inputProps={{
              ...field,
              invalid,
              placeholder: "E.g. Campbell Elementary School",
            }}
            error={error?.message}
            required
            containerClassName="col-span-2"
          />
        )}
      />

      <Controller
        control={control}
        name={`employmentHistories.${index}.currentlyWorking`}
        render={({ field: { value, onChange, ...field } }) => (
          <Checkbox
            label="Currently Working"
            {...field}
            checked={value ?? false}
            onChange={(event) => {
              const isChecked = event.target.checked;
              onChange(isChecked);
              if (isChecked) {
                setValue(`employmentHistories.${index}.toDate`, undefined, {
                  shouldValidate: true,
                });
              }
            }}
            className="col-span-2"
          />
        )}
      />

      <Controller
        control={control}
        name={`employmentHistories.${index}.fromDate`}
        render={({ field, fieldState: { error } }) => (
          <DatePicker
            label="From Date"
            selected={toDate(field.value)}
            onSelect={(date) => field.onChange(toDateString(date))}
            maxDate={new Date()}
            error={error?.message}
            required
            fieldClassName="w-full"
          />
        )}
      />

      <Controller
        control={control}
        name={`employmentHistories.${index}.toDate`}
        render={({ field, fieldState: { error } }) => (
          <DatePicker
            label="To Date"
            selected={toDate(field.value)}
            onSelect={(date) => field.onChange(toDateString(date))}
            minDate={toDate(fromDate)}
            maxDate={new Date()}
            disabled={currentlyWorking ?? undefined}
            error={error?.message}
            required={!currentlyWorking}
            fieldClassName="w-full"
          />
        )}
      />
    </Card>
  );
}

type JobApplicationCertificationCardProps = {
  index: number;
  remove: (index: number) => void;
};

function JobApplicationCertificationCard({
  index,
  remove,
}: JobApplicationCertificationCardProps) {
  const { control, setValue } = useFormContext<
    JobApplicationInput,
    unknown,
    JobApplication
  >();
  const [issueDate, doesNotExpire] = useWatch({
    control,
    name: [
      `certifications.${index}.issueDate`,
      `certifications.${index}.doesNotExpire`,
    ],
  });

  return (
    <Card className="gap-4 grid md:grid-cols-2">
      <div className="col-span-2 text-right">
        <Button
          size="icon-xs"
          className="rounded-md"
          variant="danger-outline"
          onClick={() => {
            remove(index);
          }}
        >
          <Trash2 size={14} />
        </Button>

        <Controller
          control={control}
          name={`certifications.${index}.certificationArea`}
          render={({ field, fieldState: { error, invalid } }) => (
            <InputWithLabel
              label="Certification Area"
              inputProps={{
                ...field,
                invalid,
                placeholder: "E.g. Speech Language Pathology",
              }}
              error={error?.message}
              containerClassName="col-span-2"
            />
          )}
        />
      </div>

      <Controller
        control={control}
        name={`certifications.${index}.certificateId`}
        render={({ field, fieldState: { error, invalid } }) => (
          <InputWithLabel
            label="Certificate ID"
            inputProps={{
              ...field,
              invalid,
              placeholder: "E.g. SPA9756",
            }}
            error={error?.message}
          />
        )}
      />

      <Controller
        control={control}
        name={`certifications.${index}.certificationState`}
        render={({ field, fieldState: { error, invalid } }) => (
          <InputWithLabel
            label="State"
            inputProps={{
              ...field,
              invalid,
              placeholder: "E.g. California",
            }}
            error={error?.message}
          />
        )}
      />

      <Controller
        control={control}
        name={`certifications.${index}.doesNotExpire`}
        render={({ field: { value, onChange, ...field } }) => (
          <Checkbox
            label="Does Not Expire"
            {...field}
            checked={value ?? false}
            onChange={(event) => {
              const isChecked = event.target.checked;
              onChange(isChecked);
              if (isChecked) {
                setValue(`certifications.${index}.expirationDate`, undefined, {
                  shouldValidate: true,
                });
              }
            }}
            className="col-span-2"
          />
        )}
      />
      <Controller
        control={control}
        name={`certifications.${index}.issueDate`}
        render={({ field, fieldState: { error } }) => (
          <DatePicker
            label="Issue Date"
            selected={toDate(field.value)}
            onSelect={(date) => field.onChange(toDateString(date))}
            maxDate={new Date()}
            error={error?.message}
            fieldClassName="w-full"
          />
        )}
      />

      <Controller
        control={control}
        name={`certifications.${index}.expirationDate`}
        render={({ field, fieldState: { error } }) => (
          <DatePicker
            label="Expiration Date"
            selected={toDate(field.value)}
            onSelect={(date) => field.onChange(toDateString(date))}
            minDate={toDate(issueDate)}
            disabled={doesNotExpire ?? undefined}
            error={error?.message}
            required={!doesNotExpire}
            fieldClassName="w-full"
          />
        )}
      />
    </Card>
  );
}
