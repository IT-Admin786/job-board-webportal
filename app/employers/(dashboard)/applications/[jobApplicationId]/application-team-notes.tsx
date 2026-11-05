"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, TriangleAlert } from "lucide-react";
import { toast } from "sonner";

import { ApplicationNoteForm } from "@/app/employers/(dashboard)/applications/[jobApplicationId]/application-note-form";
import { ApplicationTeamNote } from "@/app/employers/(dashboard)/applications/[jobApplicationId]/application-team-note";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Skeleton,
} from "@/components/ui";

import { useAuth } from "@/hooks";
import {
  createEmployerApplicantNote,
  getEmployerApplicantNotes,
} from "@/lib/api";
import {
  APPLICANT_NOTES_PAGE_LIMIT,
  DEFAULT_API_ERROR_MESSAGE,
} from "@/lib/constants";
import { ApplicantNoteForm } from "@/lib/schemas";
import { useState } from "react";

interface ApplicationTeamNotesProps {
  jobApplicationId: string;
}

export function ApplicationTeamNotes({
  jobApplicationId,
}: ApplicationTeamNotesProps) {
  const queryClient = useQueryClient();
  const currentContactId = useAuth({ key: "contact" })?.contactId;

  const [isAddingNote, setIsAddingNote] = useState(false);


  const {
    data: notes,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["employer-applicant-notes", jobApplicationId],
    queryFn: async () => {
      const response = await getEmployerApplicantNotes(jobApplicationId, {
        limit: String(APPLICANT_NOTES_PAGE_LIMIT),
      });

      if (!response.success) throw new Error(String(response.message));

      return response.data;
    },
  });

  const refreshNotesAndActivity = () =>
    Promise.all([
      queryClient.invalidateQueries({
        queryKey: ["employer-applicant-notes", jobApplicationId],
      }),
      queryClient.invalidateQueries({
        queryKey: ["employer-applicant-activities", jobApplicationId],
      }),
    ]);

  const handleCreate = async (values: ApplicantNoteForm) => {
    const response = await createEmployerApplicantNote(
      jobApplicationId,
      values,
    );

    if (!response.success) {
      toast.error(response.message || DEFAULT_API_ERROR_MESSAGE);
      return false;
    }

    toast.success("Note added.");
    await refreshNotesAndActivity();
    return true;
  };

  const errorMessage = isError
    ? "Team notes couldn't be loaded. Refresh the page to try again."
    : undefined;

  return (
    <Card as="section" raised aria-labelledby="team-notes-heading">
      <CardHeader className="flex justify-between mb-4">
        <CardTitle id="team-notes-heading" className="text-heading-sm">
          Team Notes
        </CardTitle>
        {!isAddingNote && (
          <div
            className="flex gap-1 items-center text-sm text-primary cursor-pointer hover:underline"
            aria-expanded={isAddingNote}
            onClick={() => setIsAddingNote(true)}
          >
            <Plus strokeWidth={3.5} className="size-3" />
            Add Note
          </div>
        )}
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {isAddingNote && (
          <ApplicationNoteForm
            label="Add a note"
            submitLabel="Add Note"
            onCancel={() => setIsAddingNote(false)}
            onSubmit={handleCreate}
          />
        )}

        {isPending && <Skeleton className="h-20 w-full rounded-lg" />}

        {errorMessage && (
          <p
            role="alert"
            className="flex items-center justify-center gap-2 text-body-md"
          >
            <TriangleAlert size={20} />
            {errorMessage}
          </p>
        )}

        {notes?.length === 0 && (
          <p className="text-body-sm text-muted-foreground">
            No notes yet. Notes are only visible to your team.
          </p>
        )}

        {notes && notes.length > 0 && (
          <ul className="flex flex-col gap-3" role="list">
            {notes.map((note) => (
              <ApplicationTeamNote
                key={note.jobApplicationNoteId}
                jobApplicationId={jobApplicationId}
                note={note}
                isOwnNote={note.createdBy === currentContactId}
                onChanged={refreshNotesAndActivity}
              />
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
