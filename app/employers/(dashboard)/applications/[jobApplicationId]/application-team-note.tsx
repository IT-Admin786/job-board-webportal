"use client";

import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { ApplicationNoteForm } from "@/app/employers/(dashboard)/applications/[jobApplicationId]/application-note-form";
import { ConfirmModal } from "@/components/common";
import { Button } from "@/components/ui";

import {
  deleteEmployerApplicantNote,
  updateEmployerApplicantNote,
} from "@/lib/api";
import { DateFormat, DEFAULT_API_ERROR_MESSAGE } from "@/lib/constants";
import { ApiApplicantNote, ApplicantNoteForm } from "@/lib/schemas";
import { getFullName, safeDateFormat } from "@/lib/utils";

interface ApplicationTeamNoteProps {
  jobApplicationId: string;
  note: ApiApplicantNote;
  isOwnNote: boolean;
  onChanged: () => Promise<unknown>;
}

export function ApplicationTeamNote({
  jobApplicationId,
  note,
  isOwnNote,
  onChanged,
}: ApplicationTeamNoteProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const authorName = getFullName(note.creator.firstName, note.creator.lastName);

  const handleUpdate = async (values: ApplicantNoteForm) => {
    const response = await updateEmployerApplicantNote(
      jobApplicationId,
      note.jobApplicationNoteId,
      values,
    );

    if (!response.success) {
      toast.error(response.message || DEFAULT_API_ERROR_MESSAGE);
      return false;
    }

    await onChanged();
    setIsEditing(false);
    return true;
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    const response = await deleteEmployerApplicantNote(
      jobApplicationId,
      note.jobApplicationNoteId,
    );
    setIsDeleting(false);

    if (!response.success) {
      toast.error(response.message || DEFAULT_API_ERROR_MESSAGE);
      return;
    }

    setIsConfirmingDelete(false);
    toast.success("Note deleted.");
    await onChanged();
  };

  return (
    <li className="flex gap-3 rounded-lg bg-muted p-4">
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-body-sm font-medium text-foreground">
            {authorName}
          </span>
          <span className="flex items-center gap-2">
            <time
              dateTime={note.createdAt.toISOString()}
              className="text-caption text-muted-foreground"
            >
              {safeDateFormat(note.createdAt, DateFormat.DATE_TIME)}
              {note.updatedBy && " (edited)"}
            </time>
            {isOwnNote && !isEditing && (
              <>
                <Button
                  variant="transparent"
                  size="icon-sm"
                  aria-label="Edit note"
                  className="hover:bg-muted-foreground/10"
                  onClick={() => setIsEditing(true)}
                >
                  <Pencil className="size-4" />
                </Button>
                <Button
                  variant="transparent"
                  size="icon-sm"
                  aria-label="Delete note"
                  className="text-destructive hover:bg-destructive/10"
                  onClick={() => setIsConfirmingDelete(true)}
                >
                  <Trash2 className="size-4" />
                </Button>
              </>
            )}
          </span>
        </div>
        {isEditing ? (
          <ApplicationNoteForm
            label="Edit note"
            submitLabel="Save"
            defaultValues={{ note: note.note }}
            autoFocus
            onSubmit={handleUpdate}
            onCancel={() => setIsEditing(false)}
          />
        ) : (
          <p className="text-body-sm wrap-break-word whitespace-pre-line text-muted-foreground">
            {note.note}
          </p>
        )}
      </div>
      <ConfirmModal
        isOpen={isConfirmingDelete}
        onClose={() => setIsConfirmingDelete(false)}
        title="Delete note?"
        description="This note will be removed for your whole team."
        variant="destructive"
        confirmLabel="Delete"
        isLoading={isDeleting}
        onConfirm={handleDelete}
      />
    </li>
  );
}
