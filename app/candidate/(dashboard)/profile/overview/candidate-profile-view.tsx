"use client";

import { FileText, Plus } from "lucide-react";
import type { ReactNode } from "react";

import {
  ProfileEmptyState,
  ProfileFactList,
  ProfileIntroModal,
  ProfileSectionCard,
  ProfileSectionEditButton,
} from "@/components/profile";
import { Button } from "@/components/ui";

import { updateCandidateProfile, updateCandidateProfilePhoto } from "@/lib/api";
import type {
  ApiContactDocument,
  CandidateProfileFormValues,
} from "@/lib/schemas";
import { CandidateProfileEditSectionEnum, type ProfileFact } from "@/lib/types";
import { hasText } from "@/lib/utils";
import { useProfileEditing } from "@/hooks";
import { CandidateAboutForm } from "./candidate-about-form";
import { CandidateBasicInformationForm } from "./candidate-basic-information-form";
import { CandidateProfileCoverLettersCard } from "./candidate-profile-cover-letters-card";
import { CandidateProfileResumeCard } from "./candidate-profile-resume-card";
import { CandidateProfileSummaryCard } from "./candidate-profile-summary-card";
import { CandidateProfileSummarySection } from "./candidate-profile-summary-section";

interface CandidateProfileViewProps {
  contactId: string;
  fullName: string;
  profileUrl?: string;
  email?: string;
  location?: string;
  completionPercent: number;
  formValues: CandidateProfileFormValues;
  basicInformationFacts: ProfileFact[];
  documents: ApiContactDocument[];
  /** Sections shown under Basic Information. */
  children: ReactNode;
}

export function CandidateProfileView({
  contactId,
  fullName,
  profileUrl,
  email,
  location,
  completionPercent,
  formValues,
  basicInformationFacts,
  documents,
  children,
}: CandidateProfileViewProps) {
  const {
    editingTarget: editingSection,
    setEditingTarget: setEditingSection,
    formProps,
  } = useProfileEditing<CandidateProfileEditSectionEnum>();
  const isEditing = editingSection !== null;
  const { firstName, lastName, bio, ...basicInformation } = formValues;
  const editIntro = () =>
    setEditingSection(CandidateProfileEditSectionEnum.INTRO);
  const editAbout = () =>
    setEditingSection(CandidateProfileEditSectionEnum.ABOUT);
  const editBasicInformation = () =>
    setEditingSection(CandidateProfileEditSectionEnum.BASIC_INFORMATION);
  const bioContent = hasText(bio) ? (
    <p className="text-body-sm whitespace-pre-line wrap-break-word text-muted-foreground">
      {bio}
    </p>
  ) : (
    <ProfileEmptyState
      isBoxed
      icon={FileText}
      title="No bio added yet"
      description="Tell employers about your background, experience, and what you're looking for."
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
          action={
            <ProfileSectionEditButton
              label="Edit photo and name"
              disabled={isEditing}
              onEdit={editIntro}
            />
          }
        >
          <CandidateProfileSummarySection
            title="About"
            action={
              hasText(bio) && (
                <ProfileSectionEditButton
                  label="Edit About"
                  disabled={isEditing}
                  onEdit={editAbout}
                />
              )
            }
          >
            {editingSection === CandidateProfileEditSectionEnum.ABOUT ? (
              <CandidateAboutForm
                contactId={contactId}
                defaultValues={{ bio }}
                {...formProps}
              />
            ) : (
              bioContent
            )}
          </CandidateProfileSummarySection>
        </CandidateProfileSummaryCard>
        {editingSection === CandidateProfileEditSectionEnum.INTRO && (
          <ProfileIntroModal
            defaultValues={{ firstName, lastName }}
            fullName={fullName}
            profileUrl={profileUrl}
            saveNames={(names) => updateCandidateProfile(contactId, names)}
            savePhoto={(photo) => updateCandidateProfilePhoto(contactId, photo)}
            {...formProps}
          />
        )}
        <CandidateProfileResumeCard documents={documents} />
        <CandidateProfileCoverLettersCard documents={documents} />
      </div>

      <div className="flex min-w-0 flex-col gap-6 lg:col-span-2">
        <ProfileSectionCard
          title="Basic Information"
          action={
            <ProfileSectionEditButton
              label="Edit Basic Information"
              disabled={isEditing}
              onEdit={editBasicInformation}
            />
          }
        >
          {editingSection ===
          CandidateProfileEditSectionEnum.BASIC_INFORMATION ? (
            <CandidateBasicInformationForm
              contactId={contactId}
              defaultValues={basicInformation}
              {...formProps}
            />
          ) : (
            <ProfileFactList
              facts={basicInformationFacts}
              isAddDisabled={isEditing}
              onAdd={editBasicInformation}
            />
          )}
        </ProfileSectionCard>
        {children}
      </div>
    </div>
  );
}
