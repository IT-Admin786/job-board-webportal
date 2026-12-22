"use client";

import { Plus } from "lucide-react";
import { useState, type ReactNode } from "react";

import { Button } from "@/components/ui";

import { NEW_CANDIDATE_PROFILE_ENTRY } from "@/lib/constants";
import type {
  CandidateProfileEditFormProps,
  CandidateProfileRecordsEmptyState,
} from "@/lib/types";
import { useCandidateProfileEditing } from "@/hooks";
import { CandidateProfileEmptyState } from "./candidate-profile-empty-state";
import { CandidateProfileExpandableList } from "./candidate-profile-expandable-list";
import { CandidateProfileSectionCard } from "./candidate-profile-section-card";
import { CandidateProfileSectionEditButton } from "./candidate-profile-section-edit-button";

interface CandidateProfileRecordsSectionProps<TRecord> {
  title: string;
  /** Singular name for the Add button and empty state, such as "education". */
  recordName: string;
  /** What the section shows before the first record is added. */
  emptyState: CandidateProfileRecordsEmptyState;
  records: TRecord[];
  getRecordId: (record: TRecord) => string;
  getRecordTitle: (record: TRecord) => string;
  /** The lines under the record's title. */
  renderRecordDetails: (record: TRecord) => ReactNode;
  /** The inline form; `record` is undefined when a new one is being added. */
  renderForm: (
    record: TRecord | undefined,
    formProps: CandidateProfileEditFormProps,
  ) => ReactNode;
}

export function CandidateProfileRecordsSection<TRecord>({
  title,
  recordName,
  emptyState,
  records,
  getRecordId,
  getRecordTitle,
  renderRecordDetails,
  renderForm,
}: CandidateProfileRecordsSectionProps<TRecord>) {
  const [isExpanded, setIsExpanded] = useState(false);
  const { editingTarget, setEditingTarget, formProps } =
    useCandidateProfileEditing<string>();
  const isEditing = editingTarget !== null;
  const isAdding = editingTarget === NEW_CANDIDATE_PROFILE_ENTRY;

  const startAdding = () => {
    setIsExpanded(true);
    setEditingTarget(NEW_CANDIDATE_PROFILE_ENTRY);
  };

  return (
    <CandidateProfileSectionCard
      title={title}
      action={
        records.length > 0 && (
          <Button
            variant="tertiary"
            size="sm"
            aria-label={`Add ${recordName}`}
            leadingIcon={<Plus className="size-4" aria-hidden="true" />}
            disabled={isEditing}
            onClick={startAdding}
          >
            Add
          </Button>
        )
      }
    >
      <div className="flex flex-col gap-4">
        {records.length === 0 && !isAdding && (
          <CandidateProfileEmptyState
            icon={emptyState.icon}
            title={`No ${recordName} added yet`}
            description={emptyState.description}
            action={
              <Button
                size="sm"
                leadingIcon={<Plus className="size-4" aria-hidden="true" />}
                disabled={isEditing}
                onClick={startAdding}
              >
                {emptyState.actionLabel}
              </Button>
            }
          />
        )}

        {records.length > 0 && (
          <CandidateProfileExpandableList
            isExpanded={isExpanded}
            onExpandedChange={setIsExpanded}
            isToggleDisabled={isEditing}
            items={records.map((record) => {
              const recordId = getRecordId(record);
              const recordTitle = getRecordTitle(record);

              return {
                id: recordId,
                content:
                  editingTarget === recordId ? (
                    renderForm(record, formProps)
                  ) : (
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 wrap-break-word">
                        <p className="text-body-md font-semibold text-foreground">
                          {recordTitle}
                        </p>
                        {renderRecordDetails(record)}
                      </div>
                      <CandidateProfileSectionEditButton
                        label={`Edit ${recordTitle}`}
                        disabled={isEditing}
                        onEdit={() => setEditingTarget(recordId)}
                      />
                    </div>
                  ),
              };
            })}
          />
        )}

        {isAdding && (
          <div className="rounded-lg border border-border p-4">
            {renderForm(undefined, formProps)}
          </div>
        )}
      </div>
    </CandidateProfileSectionCard>
  );
}
