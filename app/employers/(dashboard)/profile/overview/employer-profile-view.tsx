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

import { updateEmployerAccount, updateEmployerProfilePhoto } from "@/lib/api";
import type { ApiEmployerProfile } from "@/lib/schemas";
import { EmployerProfileEditSectionEnum } from "@/lib/types";
import {
  getEmployerBasicInformationFacts,
  getEmployerEmail,
  getEmployerPhoneLabel,
  getEmployerProfileFormValues,
  getEmployerSchoolLink,
  getEmployerSchoolName,
  getFullName,
  hasText,
} from "@/lib/utils";
import { useProfileEditing } from "@/hooks";
import { EmployerAboutForm } from "./employer-about-form";
import { EmployerBasicInformationForm } from "./employer-basic-information-form";
import { EmployerProfileBackgroundSection } from "./employer-profile-background-section";
import { EmployerProfileCompanyCard } from "./employer-profile-company-card";
import { EmployerProfileSummaryCard } from "./employer-profile-summary-card";

interface EmployerProfileViewProps {
  profile: ApiEmployerProfile;
  /** The active jobs and recruiting stats cards. */
  recruitingOverview: ReactNode;
}

export function EmployerProfileView({
  profile,
  recruitingOverview,
}: EmployerProfileViewProps) {
  const {
    editingTarget: editingSection,
    setEditingTarget: setEditingSection,
    formProps,
  } = useProfileEditing<EmployerProfileEditSectionEnum>();
  const isEditing = editingSection !== null;
  const { firstName, lastName, bio, ...basicInformation } =
    getEmployerProfileFormValues(profile);
  const fullName = getFullName(profile.firstName, profile.lastName).trim();
  const profileUrl = profile.profileUrl ?? undefined;
  const editIntro = () =>
    setEditingSection(EmployerProfileEditSectionEnum.INTRO);
  const editAbout = () =>
    setEditingSection(EmployerProfileEditSectionEnum.ABOUT);
  const editBasicInformation = () =>
    setEditingSection(EmployerProfileEditSectionEnum.BASIC_INFORMATION);
  const editSchool = () =>
    setEditingSection(EmployerProfileEditSectionEnum.SCHOOL);
  const bioContent = hasText(bio) ? (
    <p className="text-body-sm whitespace-pre-line wrap-break-word text-muted-foreground">
      {bio}
    </p>
  ) : (
    <ProfileEmptyState
      isBoxed
      icon={FileText}
      title="No bio added yet"
      description="Tell candidates about yourself, your school, and the people you hire."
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
        <EmployerProfileSummaryCard
          fullName={fullName}
          profileUrl={profileUrl}
          email={getEmployerEmail(profile)}
          phone={getEmployerPhoneLabel(profile)}
          jobTitle={profile.jobTitle ?? undefined}
          schoolName={getEmployerSchoolName(profile)}
          schoolHref={getEmployerSchoolLink(profile)}
          action={
            <ProfileSectionEditButton
              label="Edit photo and name"
              disabled={isEditing}
              onEdit={editIntro}
            />
          }
        />
        {editingSection === EmployerProfileEditSectionEnum.INTRO && (
          <ProfileIntroModal
            defaultValues={{ firstName, lastName }}
            fullName={fullName}
            profileUrl={profileUrl}
            saveNames={updateEmployerAccount}
            savePhoto={updateEmployerProfilePhoto}
            {...formProps}
          />
        )}
        <ProfileSectionCard
          title="About Me"
          action={
            hasText(bio) && (
              <ProfileSectionEditButton
                label="Edit About Me"
                disabled={isEditing}
                onEdit={editAbout}
              />
            )
          }
        >
          {editingSection === EmployerProfileEditSectionEnum.ABOUT ? (
            <EmployerAboutForm defaultValues={{ bio }} {...formProps} />
          ) : (
            bioContent
          )}
        </ProfileSectionCard>
        <EmployerProfileCompanyCard
          school={profile.school}
          unverifiedSchoolName={
            hasText(profile.unverifiedSchoolName)
              ? profile.unverifiedSchoolName
              : undefined
          }
          isEditing={editingSection === EmployerProfileEditSectionEnum.SCHOOL}
          isEditDisabled={isEditing}
          onEdit={editSchool}
          formProps={formProps}
        />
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
          EmployerProfileEditSectionEnum.BASIC_INFORMATION ? (
            <EmployerBasicInformationForm
              defaultValues={basicInformation}
              {...formProps}
            />
          ) : (
            <ProfileFactList
              facts={getEmployerBasicInformationFacts(profile)}
              isAddDisabled={isEditing}
              onAdd={editBasicInformation}
            />
          )}
        </ProfileSectionCard>
        {recruitingOverview}
        <EmployerProfileBackgroundSection
          experiences={profile.employmentHistories ?? []}
        />
      </div>
    </div>
  );
}
