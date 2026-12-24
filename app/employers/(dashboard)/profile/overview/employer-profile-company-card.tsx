"use client";

import { Plus, School } from "lucide-react";

import {
  ProfileEmptyState,
  ProfileFactList,
  ProfileSectionCard,
  ProfileSectionEditButton,
} from "@/components/profile";
import { Button } from "@/components/ui";

import type { ApiEmployerProfileSchool } from "@/lib/schemas";
import type { ProfileEditFormProps } from "@/lib/types";
import {
  getEmployerSchoolFacts,
  getEmployerSchoolFormValues,
} from "@/lib/utils";
import { EmployerSchoolForm } from "./employer-school-form";

interface EmployerProfileCompanyCardProps {
  school?: ApiEmployerProfileSchool | null;
  /** The school name the employer typed, while it isn't in the system. */
  unverifiedSchoolName?: string;
  isEditing: boolean;
  /** True while another section is being edited. */
  isEditDisabled: boolean;
  onEdit: () => void;
  formProps: ProfileEditFormProps;
}

export function EmployerProfileCompanyCard({
  school,
  unverifiedSchoolName,
  isEditing,
  isEditDisabled,
  onEdit,
  formProps,
}: EmployerProfileCompanyCardProps) {
  const schoolFacts = school == null ? [] : getEmployerSchoolFacts(school);
  const hasSchoolDetails = schoolFacts.some(({ value }) => value !== undefined);

  const renderSchool = (linkedSchool: ApiEmployerProfileSchool) => {
    if (isEditing) {
      return (
        <EmployerSchoolForm
          defaultValues={getEmployerSchoolFormValues(linkedSchool)}
          {...formProps}
        />
      );
    }

    return hasSchoolDetails ? (
      <ProfileFactList
        className="sm:grid-cols-1 xl:grid-cols-1"
        facts={schoolFacts}
      />
    ) : (
      <ProfileEmptyState
        isBoxed
        icon={School}
        title="No school details yet"
        description="Add your school's sector, type, student count, and website."
        action={
          <Button
            variant="tertiary"
            size="sm"
            leadingIcon={<Plus className="size-4" aria-hidden="true" />}
            disabled={isEditDisabled}
            onClick={onEdit}
          >
            Add Details
          </Button>
        }
      />
    );
  };

  const renderContent = () => {
    if (school != null) {
      return (
        <>
          <h3 className="text-body-md font-semibold text-foreground">
            {school.name}
          </h3>
          {renderSchool(school)}
        </>
      );
    }

    if (unverifiedSchoolName !== undefined) {
      return (
        <>
          <h3 className="text-body-md font-semibold text-foreground">
            {unverifiedSchoolName}
          </h3>
          <p className="text-body-sm text-muted-foreground">
            You can add its details once your school is verified.
          </p>
        </>
      );
    }

    return (
      <p className="text-body-sm text-muted-foreground">
        No school is linked to your account yet.
      </p>
    );
  };

  return (
    <ProfileSectionCard
      title="Associated School"
      action={
        hasSchoolDetails && (
          <ProfileSectionEditButton
            label="Edit school details"
            disabled={isEditDisabled}
            onEdit={onEdit}
          />
        )
      }
    >
      {renderContent()}
    </ProfileSectionCard>
  );
}
