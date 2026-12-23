"use client";

import { Plus } from "lucide-react";
import { useState, type ReactNode } from "react";

import { ProfileEmptyState } from "@/components/profile/profile-empty-state";
import { ProfileExpandableList } from "@/components/profile/profile-expandable-list";
import { ProfileSectionCard } from "@/components/profile/profile-section-card";
import { ProfileSectionEditButton } from "@/components/profile/profile-section-edit-button";
import { Button } from "@/components/ui";

import { NEW_CANDIDATE_PROFILE_ENTRY } from "@/lib/constants";
import type {
  ProfileEditFormProps,
  ProfileRecordsEmptyState,
} from "@/lib/types";
import { useProfileEditing } from "@/hooks";

interface ProfileRecordsSectionProps<TRecord> {
  title: string;
  /** Singular name for the Add button and empty state, such as "education". */
  recordName: string;
  /** What the section shows before the first record is added. */
  emptyState: ProfileRecordsEmptyState;
  records: TRecord[];
  getRecordId: (record: TRecord) => string;
  getRecordTitle: (record: TRecord) => string;
  /** The lines under the record's title. */
  renderRecordDetails: (record: TRecord) => ReactNode;
  /** The inline form; `record` is undefined when a new one is being added. */
  renderForm: (
    record: TRecord | undefined,
    formProps: ProfileEditFormProps,
  ) => ReactNode;
}

export function ProfileRecordsSection<TRecord>({
  title,
  recordName,
  emptyState,
  records,
  getRecordId,
  getRecordTitle,
  renderRecordDetails,
  renderForm,
}: ProfileRecordsSectionProps<TRecord>) {
  const [isExpanded, setIsExpanded] = useState(false);
  const { editingTarget, setEditingTarget, formProps } =
    useProfileEditing<string>();
  const isEditing = editingTarget !== null;
  const isAdding = editingTarget === NEW_CANDIDATE_PROFILE_ENTRY;

  const startAdding = () => {
    setIsExpanded(true);
    setEditingTarget(NEW_CANDIDATE_PROFILE_ENTRY);
  };

  return (
    <ProfileSectionCard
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
          <ProfileEmptyState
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
          <ProfileExpandableList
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
                      <ProfileSectionEditButton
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
    </ProfileSectionCard>
  );
}
