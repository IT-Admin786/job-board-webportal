import type { Route } from "next";

import {
  SCHOOL_SECTOR_LABELS,
  SCHOOL_TYPE_LABELS,
  URL_PROTOCOL_AND_WWW_REGEX,
} from "@/lib/constants";
import type {
  ApiEmployerActiveJob,
  ApiEmployerProfile,
  ApiEmployerProfileSchool,
  EmployerProfileFormValues,
  EmployerSchoolFormValues,
} from "@/lib/schemas";
import type { ProfileFact } from "@/lib/types";
import {
  capitalize,
  formatPhoneNumber,
  getExternalUrl,
  hasText,
  removeDelimiters,
} from "./common";
import { formatPostedLabel } from "./format";
import { formatStudentCount, getSchoolDetailLink } from "./school";

function getEmployerMobile({ mobiles }: Pick<ApiEmployerProfile, "mobiles">) {
  return mobiles?.map(({ mobile }) => mobile).find(hasText);
}

/** A link shown without its "https://www.", such as "linkedin.com/in/jane". */
function getLinkFact(label: string, value?: string | null): ProfileFact {
  const href = getExternalUrl(value);

  return {
    label,
    value: href?.replace(URL_PROTOCOL_AND_WWW_REGEX, ""),
    href,
  };
}

/** The employer's phone as "555-123-4567"; undefined when they have none. */
export function getEmployerPhoneLabel(
  profile: Pick<ApiEmployerProfile, "mobiles">,
) {
  const mobile = getEmployerMobile(profile);

  return mobile === undefined ? undefined : formatPhoneNumber(mobile);
}

/** The employer's school, or the school name they typed when it isn't in the system. */
export function getEmployerSchoolName({
  school,
  unverifiedSchoolName,
}: Pick<ApiEmployerProfile, "school" | "unverifiedSchoolName">) {
  const schoolName = school?.name ?? unverifiedSchoolName;

  return hasText(schoolName) ? schoolName : undefined;
}

export function getEmployerEmail({
  emails,
}: Pick<ApiEmployerProfile, "emails">) {
  return emails?.map(({ email }) => email).find(hasText);
}

/** The school's public page; only verified schools have one. */
export function getEmployerSchoolLink({
  school,
}: Pick<ApiEmployerProfile, "school">): Route | undefined {
  return school?.verifiedAt != null && hasText(school.slug)
    ? getSchoolDetailLink(school.slug)
    : undefined;
}

export function getEmployerBasicInformationFacts(
  profile: ApiEmployerProfile,
): ProfileFact[] {
  return [
    {
      label: "Role / Title",
      value: hasText(profile.jobTitle) ? profile.jobTitle : undefined,
      addLabel: "Add role",
    },
    {
      label: "Department",
      value: hasText(profile.department) ? profile.department : undefined,
      addLabel: "Add department",
    },
    { label: "Work Email", value: getEmployerEmail(profile) },
    {
      label: "Phone",
      value: getEmployerPhoneLabel(profile),
      addLabel: "Add phone",
    },
    {
      ...getLinkFact("LinkedIn", profile.linkedinUrl),
      addLabel: "Connect LinkedIn",
    },
  ];
}

export function getEmployerSchoolFacts(
  school: ApiEmployerProfileSchool,
): ProfileFact[] {
  return [
    {
      label: "Sector",
      value:
        school.sector == null ? undefined : SCHOOL_SECTOR_LABELS[school.sector],
    },
    {
      label: "Type",
      value: school.type == null ? undefined : SCHOOL_TYPE_LABELS[school.type],
    },
    {
      label: "Student Count",
      value:
        school.studentCount == null
          ? undefined
          : formatStudentCount(school.studentCount),
    },
    getLinkFact("Website", school.website),
  ];
}

export function getEmployerProfileFormValues(
  profile: ApiEmployerProfile,
): EmployerProfileFormValues {
  return {
    firstName: profile.firstName,
    lastName: profile.lastName ?? "",
    bio: profile.bio ?? "",
    jobTitle: profile.jobTitle ?? "",
    department: profile.department ?? "",
    mobile: getEmployerMobile(profile) ?? "",
    linkedinUrl: profile.linkedinUrl ?? "",
  };
}

export function getEmployerSchoolFormValues(
  school: ApiEmployerProfileSchool,
): EmployerSchoolFormValues {
  return {
    sector: school.sector ?? null,
    type: school.type ?? null,
    studentCount: school.studentCount ?? null,
    website: school.website ?? "",
  };
}

/** "Full time • Remote • New York, NY • 3 days ago", skipping what the job doesn't have. */
export function getEmployerActiveJobSummary({
  contractType,
  locationType,
  city,
  stateCode,
  state,
  postedOn,
}: ApiEmployerActiveJob) {
  const region = stateCode ?? state;
  const location = [city, region].filter(hasText).join(", ");

  return [
    hasText(contractType)
      ? capitalize(removeDelimiters(contractType))
      : undefined,
    hasText(locationType)
      ? capitalize(removeDelimiters(locationType))
      : undefined,
    location,
    formatPostedLabel(postedOn),
  ].filter(hasText);
}
