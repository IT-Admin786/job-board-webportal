"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import { InputWithLabel } from "@/components/common";
import { Button, Field, FieldError, FieldLabel, Textarea } from "@/components/ui";

import {
  ContactUs,
  contactUsDefaultValues,
  contactUsSchema,
} from "@/lib/schemas";
import { debugLog } from "@/lib/utils";

export function ContactForm() {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<ContactUs>({
    resolver: zodResolver(contactUsSchema),
    mode: "onTouched",
    defaultValues: contactUsDefaultValues,
  });

  const onSubmit = (payload: ContactUs) => {
    debugLog.info(payload)
  }

  return (
    <form className="grid grid-cols-1 gap-4 md:grid-cols-2" onSubmit={handleSubmit(onSubmit)}>
      <Controller
        control={control}
        name="name"
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Full Name"
            required
            error={fieldState.error?.message}
            inputProps={{
              ...field,
              type: "text",
              placeholder: "Enter your full name",
              autoComplete: "off",
              disabled: isSubmitting,
              invalid: fieldState.invalid,
            }}
          />
        )}
      />

      <Controller
        control={control}
        name="email"
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Email Address"
            required
            error={fieldState.error?.message}
            inputProps={{
              ...field,
              type: "email",
              placeholder: "Enter your email address",
              autoComplete: "off",
              disabled: isSubmitting,
              invalid: fieldState.invalid,
            }}
          />
        )}
      />

      <Controller
        control={control}
        name="subject"
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Subject"
            required
            containerClassName="md:col-span-2"
            error={fieldState.error?.message}
            inputProps={{
              ...field,
              type: "text",
              placeholder: "What is this about?",
              autoComplete: "off",
              disabled: isSubmitting,
              invalid: fieldState.invalid,
            }}
          />
        )}
      />

      <Controller
        control={control}
        name="message"
        render={({ field, fieldState }) => (
          <Field className="md:col-span-2" invalid={fieldState.invalid}>
            <FieldLabel required>Message</FieldLabel>
            <Textarea
              rows={5}
              placeholder="How can we help?"
              {...field}
              disabled={isSubmitting}
              invalid={fieldState.invalid}
            />
            {fieldState.error && (
              <FieldError>{fieldState.error.message}</FieldError>
            )}
          </Field>
        )}
      />

      <div className="md:col-span-2">
        <Button
          type="submit"
          disabled
          title="Coming soon"
        >
          Send Message (Coming Soon)
        </Button>
      </div>
    </form>
  );
}
