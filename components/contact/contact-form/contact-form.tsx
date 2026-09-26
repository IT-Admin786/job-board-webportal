"use client";

import { useForm } from "react-hook-form";

import { InputWithLabel } from "@/components/common";
import { Button, Field, FieldError, FieldLabel, Textarea } from "@/components/ui";

import { CONTACT_MESSAGE_MIN_LENGTH, EMAIL_PATTERN } from "@/lib/constants";
import type { ContactFormValues } from "@/lib/types";

export function ContactForm() {
  const {
    register,
    formState: { errors },
  } = useForm<ContactFormValues>({ mode: "onTouched" });

  return (
    <form className="grid grid-cols-1 gap-4 md:grid-cols-2" noValidate>
      <InputWithLabel
        label="Full Name"
        required
        error={errors.name?.message}
        inputProps={{
          type: "text",
          placeholder: "Enter your full name",
          invalid: Boolean(errors.name),
          ...register("name", { required: "Name is required" }),
        }}
      />

      <InputWithLabel
        label="Email Address"
        required
        error={errors.email?.message}
        inputProps={{
          type: "email",
          placeholder: "Enter your email address",
          invalid: Boolean(errors.email),
          ...register("email", {
            required: "Email is required",
            pattern: { value: EMAIL_PATTERN, message: "Enter a valid email address" },
          }),
        }}
      />

      <InputWithLabel
        label="Subject"
        required
        containerClassName="md:col-span-2"
        error={errors.subject?.message}
        inputProps={{
          type: "text",
          placeholder: "What is this about?",
          invalid: Boolean(errors.subject),
          ...register("subject", { required: "Subject is required" }),
        }}
      />

      <Field className="md:col-span-2" invalid={Boolean(errors.message)}>
        <FieldLabel required>Message</FieldLabel>
        <Textarea
          rows={5}
          placeholder="How can we help?"
          invalid={Boolean(errors.message)}
          {...register("message", {
            required: "Message is required",
            minLength: {
              value: CONTACT_MESSAGE_MIN_LENGTH,
              message: `Message must be at least ${CONTACT_MESSAGE_MIN_LENGTH} characters`,
            },
          })}
        />
        {errors.message ? <FieldError>{errors.message.message}</FieldError> : null}
      </Field>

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
