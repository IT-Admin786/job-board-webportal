import { Plus } from "lucide-react";

import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui";

import { DateFormat } from "@/lib/constants";
import { ApplicationTeamNote } from "@/lib/types";
import { safeDateFormat } from "@/lib/utils";

interface TeamNotesProps {
  notes: ApplicationTeamNote[];
}

export function TeamNotes({ notes }: TeamNotesProps) {
  return (
    <Card as="section" raised aria-labelledby="team-notes-heading">
      <CardHeader className="mb-4 flex items-center justify-between gap-3 text-body-md font-normal">
        <CardTitle id="team-notes-heading" className="text-heading-sm">
          Team Notes
        </CardTitle>
        <Button
          variant="link"
          size="sm"
          leadingIcon={<Plus className="size-4" />}
        >
          Add Note
        </Button>
      </CardHeader>
      <CardContent>
        <ul className="flex flex-col gap-3" role="list">
          {notes.map((note) => (
            <li key={note.id} className="rounded-lg bg-muted p-4">
              <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                <span className="text-body-sm font-medium text-foreground">
                  {note.author}
                </span>
                <time
                  dateTime={note.createdAt}
                  className="text-caption text-muted-foreground"
                >
                  {safeDateFormat(note.createdAt, DateFormat.DATE_TIME)}
                </time>
              </div>
              <p className="text-body-sm text-muted-foreground">
                {note.content}
              </p>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
