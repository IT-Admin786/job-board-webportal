"use client";

import { FileText, MonitorCog, Plus } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui";

import { PROFILE_SECTION_NOT_AVAILABLE_MESSAGE } from "@/lib/constants";
import type { CandidateProfileFormValues } from "@/lib/schemas";
import {
  CandidateProfileEditSectionEnum,
  type CandidateProfileFact,
} from "@/lib/types";
import { hasText } from "@/lib/utils";
import { useCandidateProfileEditing } from "@/hooks";
import { CandidateAboutForm } from "./candidate-about-form";
import { CandidateBasicInformationForm } from "./candidate-basic-information-form";
import { CandidateProfileEmptyState } from "./candidate-profile-empty-state";
import { CandidateProfileFactList } from "./candidate-profile-fact-list";
import { CandidateProfileSectionCard } from "./candidate-profile-section-card";
import { CandidateProfileSectionEditButton } from "./candidate-profile-section-edit-button";
import { CandidateProfileSummaryCard } from "./candidate-profile-summary-card";
import { CandidateProfileSummarySection } from "./candidate-profile-summary-section";

interface CandidateProfileViewProps {
  fullName: string;
  profileUrl?: string;
  email?: string;
  location?: string;
  completionPercent: number;
  formValues: CandidateProfileFormValues;
  basicInformationFacts: CandidateProfileFact[];
  /** Shown under the profile summary in the left column. */
  resumeCard: ReactNode;
  /** Sections shown under Basic Information. */
  children: ReactNode;
}

export function CandidateProfileView({
  fullName,
  profileUrl,
  email,
  location,
  completionPercent,
  formValues,
  basicInformationFacts,
  resumeCard,
  children,
}: CandidateProfileViewProps) {
  const {
    editingTarget: editingSection,
    setEditingTarget: setEditingSection,
    formProps,
  } = useCandidateProfileEditing<CandidateProfileEditSectionEnum>();
  const isEditing = editingSection !== null;
  const { firstName, lastName, bio, ...basicInformation } = formValues;
  const editAbout = () =>
    setEditingSection(CandidateProfileEditSectionEnum.ABOUT);
  const editBasicInformation = () =>
    setEditingSection(CandidateProfileEditSectionEnum.BASIC_INFORMATION);
  const bioContent = hasText(bio) ? (
    <p className="text-body-sm whitespace-pre-line wrap-break-word text-muted-foreground">
      {bio}
    </p>
  ) : (
    <CandidateProfileEmptyState
      isBoxed
      icon={FileText}
      title="No bio added yet"
      description="Tell employers about your background, skills, and what you're looking for."
      action={
        <Button
          variant="tertiary"
          size="sm"
          leadingIcon={<Plus className="size-4" aria-hidden="true" />}
          disabled={isEditing}
          onClick={editAbout}
        >
          Add Bio
        </Button>
      }
    />
  );

  return (
    <div className="grid items-start gap-6 lg:grid-cols-3">
      <div className="flex min-w-0 flex-col gap-6">
        <CandidateProfileSummaryCard
          fullName={fullName}
          profileUrl={profileUrl}
          email={email}
          location={location}
          completionPercent={completionPercent}
        >
          <CandidateProfileSummarySection
            title="About"
            action={
              <CandidateProfileSectionEditButton
                label="Edit About"
                disabled={isEditing}
                onEdit={editAbout}
              />
            }
          >
            {editingSection === CandidateProfileEditSectionEnum.ABOUT ? (
              <CandidateAboutForm
                defaultValues={{ firstName, lastName, bio }}
                {...formProps}
              />
            ) : (
              bioContent
            )}
          </CandidateProfileSummarySection>
          <CandidateProfileSummarySection title="Skills">
            <CandidateProfileEmptyState
              isBoxed
              icon={MonitorCog}
              title="No skills added yet"
              description={PROFILE_SECTION_NOT_AVAILABLE_MESSAGE}
            />
          </CandidateProfileSummarySection>
        </CandidateProfileSummaryCard>
        {resumeCard}
      </div>

      <div className="flex min-w-0 flex-col gap-6 lg:col-span-2">
        <CandidateProfileSectionCard
          title="Basic Information"
          action={
            <CandidateProfileSectionEditButton
              label="Edit Basic Information"
              disabled={isEditing}
              onEdit={editBasicInformation}
            />
          }
        >
          {editingSection ===
          CandidateProfileEditSectionEnum.BASIC_INFORMATION ? (
            <CandidateBasicInformationForm
              defaultValues={basicInformation}
              {...formProps}
            />
          ) : (
            <CandidateProfileFactList
              facts={basicInformationFacts}
              isAddDisabled={isEditing}
              onAdd={editBasicInformation}
            />
          )}
        </CandidateProfileSectionCard>
        {children}
      </div>
    </div>
  );
}
