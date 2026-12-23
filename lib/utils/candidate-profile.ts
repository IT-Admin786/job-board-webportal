import {
  CANDIDATE_HOME_ADDRESS_LABEL,
  CANDIDATE_LOCATION_FIELDS,
  CANDIDATE_PREFERRED_CONTACT_METHOD_OPTIONS,
  DateFormat,
  getGenderOptions,
  URL_PROTOCOL_AND_WWW_REGEX,
} from "@/lib/constants";
import { PURSUABLE_EDUCATION_LEVELS } from "@/lib/constants/job-applications";
import type {
  ApiApplicantEducation,
  ApiApplicantEmploymentHistory,
  ApiCandidateCertification,
  ApiCandidateEducation,
  ApiCandidateProfile,
  CandidateCertificationFormValues,
  CandidateEducationFormValues,
  CandidateExperienceFormValues,
  CandidateProfileFormValues,
} from "@/lib/schemas";
import type {
  CandidateProfileFact,
  CandidateProfilePayload,
} from "@/lib/types";
import { EducationLevel } from "@/lib/types/job-application";
import {
  formatMonthYear,
  formatPhoneNumber,
  getExternalUrl,
  hasText,
  safeDateFormat,
  safeDateParse,
} from "./common";
import { getCertificationExpiryLabel } from "./employer";
import { isEnumValue } from "./enum";

function getCandidateProfileMobile({
  mobiles,
}: Pick<ApiCandidateProfile, "mobiles">) {
  return mobiles?.map(({ mobile }) => mobile).find(hasText);
}

function getCandidateHomeAddress({
  addresses,
}: Pick<ApiCandidateProfile, "addresses">) {
  return addresses?.find(({ label }) => label === CANDIDATE_HOME_ADDRESS_LABEL);
}

/** "City, State ZIP" of the candidate's home address; undefined when they have none. */
export function getCandidateLocationLabel(
  profile: Pick<ApiCandidateProfile, "addresses">,
) {
  const homeAddress = getCandidateHomeAddress(profile);

  return homeAddress === undefined
    ? undefined
    : `${homeAddress.city}, ${homeAddress.state} ${homeAddress.zipCode}`;
}

export function getCandidateBasicInformationFacts(
  profile: ApiCandidateProfile,
): CandidateProfileFact[] {
  const mobile = getCandidateProfileMobile(profile);
  const linkedinUrl = getExternalUrl(profile.linkedinUrl);

  return [
    {
      label: "Gender",
      value: getGenderOptions().find(({ value }) => value === profile.gender)
        ?.label,
      addLabel: "Add gender",
    },
    {
      label: "Date of Birth",
      value:
        safeDateFormat(
          safeDateParse(profile.dob, DateFormat.DATE_IN_Y_M_D),
          DateFormat.MEDIUM_DATE,
          null,
        ) ?? undefined,
      addLabel: "Add date of birth",
    },
    {
      label: "Phone",
      value: mobile === undefined ? undefined : formatPhoneNumber(mobile),
      addLabel: "Add phone",
    },
    {
      label: "Email",
      value: profile.emails?.at(0)?.email,
    },
    {
      label: "Location",
      value: getCandidateLocationLabel(profile),
      addLabel: "Add location",
    },
    {
      label: "Preferred Contact",
      value: CANDIDATE_PREFERRED_CONTACT_METHOD_OPTIONS.find(
        ({ value }) => value === profile.preferredContactMethod,
      )?.label,
      addLabel: "Add contact preference",
    },
    {
      label: "LinkedIn",
      value: linkedinUrl?.replace(URL_PROTOCOL_AND_WWW_REGEX, ""),
      href: linkedinUrl,
      addLabel: "Connect LinkedIn",
    },
  ];
}

export function getCandidateProfileFormValues(
  profile: ApiCandidateProfile,
): CandidateProfileFormValues {
  const homeAddress = getCandidateHomeAddress(profile);

  return {
    firstName: profile.firstName,
    lastName: profile.lastName ?? "",
    gender: profile.gender ?? null,
    dob: profile.dob ?? "",
    linkedinUrl: profile.linkedinUrl ?? "",
    bio: profile.bio ?? "",
    mobile: getCandidateProfileMobile(profile) ?? "",
    preferredContactMethod: profile.preferredContactMethod ?? null,
    city: homeAddress?.city ?? "",
    state: homeAddress?.state ?? "",
    zipCode: homeAddress?.zipCode ?? "",
  };
}

/**
 * The fields the candidate changed, as the profile update endpoints take
 * them: an emptied field is sent as `null` to clear it. Fields in
 * `linkedFields` are sent together when any of them changed.
 */
export function getChangedFieldsPayload<TValues extends object>(
  values: TValues,
  dirtyFields: Partial<Record<string, unknown>>,
  linkedFields: readonly string[] = [],
): CandidateProfilePayload<TValues> {
  const isLinkedFieldChanged = linkedFields.some(
    (field) => dirtyFields[field] === true,
  );

  return Object.fromEntries(
    Object.entries(values)
      .filter(
        ([field]) =>
          dirtyFields[field] === true ||
          (isLinkedFieldChanged && linkedFields.includes(field)),
      )
      .map(([field, value]) => [field, value === "" ? null : value]),
  ) as CandidateProfilePayload<TValues>;
}

/** PUT /candidate/profile body; the location is always sent whole. */
export function getCandidateProfilePayload(
  values: Partial<CandidateProfileFormValues>,
  dirtyFields: Partial<Record<string, unknown>>,
) {
  return getChangedFieldsPayload(
    values,
    dirtyFields,
    CANDIDATE_LOCATION_FIELDS,
  );
}

export function getCandidateEducationFormValues(
  education?: ApiCandidateEducation,
): CandidateEducationFormValues {
  const educationLevel = isEnumValue(EducationLevel, education?.educationLevel)
    ? education.educationLevel
    : EducationLevel.UNDERGRADUATE;

  return {
    educationLevel,
    nameOfSchool: education?.nameOfSchool ?? "",
    degree: education?.degree ?? "",
    gpa: education?.gpa ?? "",
    state: education?.state ?? "",
    graduationDate: education?.graduationDate ?? "",
    isCurrentlyPersuing:
      education?.isCurrentlyPersuing === true &&
      PURSUABLE_EDUCATION_LEVELS.includes(educationLevel),
  };
}

export function getCandidateCertificationFormValues(
  certification?: ApiCandidateCertification,
): CandidateCertificationFormValues {
  return {
    certificationArea: certification?.certificationArea ?? "",
    certificateId: certification?.certificateId ?? "",
    issueDate: certification?.issueDate ?? "",
    expirationDate: certification?.expirationDate ?? "",
    doesNotExpire: certification?.doesNotExpire ?? false,
  };
}

export function getCandidateExperienceFormValues(
  experience?: ApiApplicantEmploymentHistory,
): CandidateExperienceFormValues {
  if (experience === undefined) {
    return {
      title: "",
      schoolName: "",
      employerName: "",
      employerCity: "",
      employerState: "",
      fromDate: "",
      toDate: "",
      currentlyWorking: false,
      description: "",
    };
  }

  const currentlyWorking = experience.currentlyWorking === true;

  return {
    title: experience.title,
    schoolName: experience.schoolName,
    employerName: experience.employerName ?? "",
    employerCity: experience.employerCity ?? "",
    employerState: experience.employerState ?? "",
    fromDate: experience.fromDate,
    toDate: currentlyWorking ? "" : (experience.toDate ?? ""),
    currentlyWorking,
    description: experience.description ?? "",
  };
}

/** "Degree · State · Graduation", skipping what is missing. */
export function getEducationSummary(education: ApiApplicantEducation) {
  return [
    hasText(education.degree) ? education.degree : education.educationLevel,
    education.state,
    education.isCurrentlyPersuing === true
      ? "Currently enrolled"
      : formatMonthYear(education.graduationDate),
  ]
    .filter(hasText)
    .join(" · ");
}

/** "Issued · Expires", skipping what is missing. */
export function getCertificationSummary(
  certification: ApiCandidateCertification,
) {
  const issuedOn = formatMonthYear(certification.issueDate);

  return [
    issuedOn === null ? null : `Issued ${issuedOn}`,
    getCertificationExpiryLabel(certification),
  ]
    .filter(hasText)
    .join(" · ");
}

/**
 * PUT body for an education: the changed fields, plus clearing "currently
 * pursuing" on a saved school level, which can't be in progress.
 */
export function getCandidateEducationUpdatePayload(
  education: ApiCandidateEducation,
  values: CandidateEducationFormValues,
  dirtyFields: Partial<Record<string, unknown>>,
) {
  const payload = getChangedFieldsPayload(values, dirtyFields);

  return education.isCurrentlyPersuing === true && !values.isCurrentlyPersuing
    ? { ...payload, isCurrentlyPersuing: false }
    : payload;
}
