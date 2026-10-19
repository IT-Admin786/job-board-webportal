"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useId } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { InputWithLabel } from "@/components/common";
import {
  Button,
  Field,
  FieldError,
  FieldLabel,
  Textarea,
} from "@/components/ui";

import { createBlogComment } from "@/lib/api/blog-comments";
import { DEFAULT_API_ERROR_MESSAGE } from "@/lib/constants";
import {
  blogCommentFormDefaultValues,
  blogCommentFormSchema,
  BlogCommentForm as BlogCommentFormValues,
} from "@/lib/schemas";

interface BlogCommentFormProps {
  blogId: string;
  parentCommentId?: string;
  onCancel?: () => void;
  onSubmitted?: () => void;
}

export function BlogCommentForm({
  blogId,
  parentCommentId,
  onCancel,
  onSubmitted,
}: BlogCommentFormProps) {
  const formId = useId();
  const isReply = Boolean(parentCommentId);
  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<BlogCommentFormValues>({
    resolver: zodResolver(blogCommentFormSchema),
    mode: "onTouched",
    defaultValues: blogCommentFormDefaultValues,
  });

  const onSubmit = async (values: BlogCommentFormValues) => {
    const response = await createBlogComment(blogId, {
      ...values,
      parentCommentId,
    });

    if (!response.success) {
      toast.error(response.message || DEFAULT_API_ERROR_MESSAGE);
      return;
    }

    toast.success(
      `${isReply ? "Reply" : "Comment"} submitted. It will appear once it's approved.`,
    );
    reset(blogCommentFormDefaultValues);
    onSubmitted?.();
  };

  return (
    <form
      className="flex flex-col gap-4"
      aria-label={isReply ? "Reply to comment" : "Post a comment"}
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      <Controller
        control={control}
        name="comment"
        render={({ field, fieldState }) => (
          <Field invalid={fieldState.invalid}>
            <FieldLabel htmlFor={`${formId}-comment`} required>
              {isReply ? "Reply" : "Comment"}
            </FieldLabel>
            <Textarea
              {...field}
              id={`${formId}-comment`}
              rows={isReply ? 3 : 4}
              placeholder={
                isReply ? "Write your reply..." : "Share your thoughts..."
              }
              disabled={isSubmitting}
              invalid={fieldState.invalid}
              autoFocus={isReply}
            />
            {fieldState.error && (
              <FieldError>{fieldState.error.message}</FieldError>
            )}
          </Field>
        )}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Controller
          control={control}
          name="email"
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Email"
              required
              error={fieldState.error?.message}
              labelProps={{ htmlFor: `${formId}-email` }}
              inputProps={{
                ...field,
                id: `${formId}-email`,
                type: "email",
                placeholder: "your@email.com",
                autoComplete: "email",
                disabled: isSubmitting,
                invalid: fieldState.invalid,
              }}
            />
          )}
        />
        <Controller
          control={control}
          name="phone"
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Phone"
              required
              error={fieldState.error?.message}
              labelProps={{ htmlFor: `${formId}-phone` }}
              inputProps={{
                ...field,
                id: `${formId}-phone`,
                type: "tel",
                inputMode: "numeric",
                placeholder: "9876543210",
                autoComplete: "tel",
                disabled: isSubmitting,
                invalid: fieldState.invalid,
              }}
            />
          )}
        />
      </div>
      <p className="text-caption text-muted-foreground">
        Your email and phone are never shown publicly.
      </p>
      <div className="flex justify-end gap-2">
        {onCancel && (
          <Button
            type="button"
            variant="ghost"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
        )}
        <Button type="submit" loading={isSubmitting}>
          {isReply ? "Post Reply" : "Post Comment"}
        </Button>
      </div>
    </form>
  );
}
