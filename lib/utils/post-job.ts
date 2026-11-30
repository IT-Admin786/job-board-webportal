import {
  DateFormat,
  JOB_BENEFIT_LABELS,
  JOB_BENEFITS_HEADING,
  JOB_SCREENING_OPTION_RESPONSE_TYPES,
  JOB_SCREENING_YES_NO_ANSWER_OPTIONS,
  JOB_SHOW_PAY_BY_SUFFIX,
  NON_PAY_AMOUNT_CHARS_REGEX,
  PAY_AMOUNT_PREFIX,
} from "@/lib/constants";
import type {
  ApiEmployerJobDetail,
  ApiEmployerSchool,
  ApiJobProfileScreeningQuestion,
  ApiScreeningQuestion,
  ApiSuggestedScreeningQuestion,
  JobAddress,
  JobCompensation,
  JobCompensationInput,
  JobDescription,
  JobDetails,
  JobScreeningAnswer,
  JobScreeningQuestion,
  JobScreeningSimulation,
  JobScreeningSimulationResult,
} from "@/lib/schemas";
import {
  JobBenefitEnum,
  JobBenefitsFrame,
  JobContractTypeEnum,
  JobLocationTypeEnum,
  JobPayCycleEnum,
  JobScreeningQuestionInputTypeEnum,
  JobScreeningQuestionPayload,
  JobScreeningResponseTypeEnum,
  JobScreeningYesNoAnswerEnum,
  JobShowPayByEnum,
  JobStatusEnum,
  JobTemplateOption,
  JobTemplatePlaceholderValues,
  JobTemplateSource,
  LocationSelectOption,
  ScreeningQuestionInputTypeEnum,
} from "@/lib/types";
import { safeDateFormat, safeDateParse } from "./common";
import { getEnumLabel } from "./enum";
import { formatMoney } from "./format";
import { stripHtml } from "./html";

const RESPONSE_TYPE_TO_INPUT_TYPE: Record<
  JobScreeningResponseTypeEnum,
  JobScreeningQuestionInputTypeEnum
> = {
  [JobScreeningResponseTypeEnum.YES_NO]:
    JobScreeningQuestionInputTypeEnum.BOOLEAN,
  [JobScreeningResponseTypeEnum.NUMERIC]:
    JobScreeningQuestionInputTypeEnum.NUMERIC,
  [JobScreeningResponseTypeEnum.RADIO]: JobScreeningQuestionInputTypeEnum.RADIO,
  [JobScreeningResponseTypeEnum.CHECKBOX]:
    JobScreeningQuestionInputTypeEnum.CHECKBOX,
};

const INPUT_TYPE_TO_RESPONSE_TYPE: Partial<
  Record<ScreeningQuestionInputTypeEnum, JobScreeningResponseTypeEnum>
> = {
  [ScreeningQuestionInputTypeEnum.BOOLEAN]: JobScreeningResponseTypeEnum.YES_NO,
  [ScreeningQuestionInputTypeEnum.NUMERIC]:
    JobScreeningResponseTypeEnum.NUMERIC,
  [ScreeningQuestionInputTypeEnum.RADIO]: JobScreeningResponseTypeEnum.RADIO,
  [ScreeningQuestionInputTypeEnum.CHECKBOX]:
    JobScreeningResponseTypeEnum.CHECKBOX,
};

export function isJobScreeningOptionType(
  responseType: JobScreeningResponseTypeEnum,
) {
  return JOB_SCREENING_OPTION_RESPONSE_TYPES.includes(responseType);
}

/** Address as the backend expects it, with blank optional parts left out. */
export function getJobAddressPayload(address: JobAddress) {
  return Object.fromEntries(
    Object.entries(address).filter(
      ([, value]) => value !== null && value !== undefined && value !== "",
    ),
  );
}

/** Either a school's address or a custom one is sent, never both. */
export function getEmployerJobDetailsPayload(details: JobDetails) {
  const { isSchoolAddress, schoolId, address, ...rest } = details;

  return {
    ...rest,
    useSchoolAddress: isSchoolAddress || undefined,
    schoolId: isSchoolAddress ? (schoolId ?? undefined) : undefined,
    address: isSchoolAddress ? undefined : getJobAddressPayload(address),
  };
}

/** The address the job is posted at, whichever location was chosen. */
export function getJobLocationAddress(
  details: Pick<JobDetails, "isSchoolAddress" | "address">,
  schoolAddress?: JobAddress | null,
): JobAddress {
  return details.isSchoolAddress && schoolAddress
    ? schoolAddress
    : details.address;
}

export function getJobAddressFromSchool(
  address: NonNullable<ApiEmployerSchool["address"]>,
): JobAddress {
  return {
    addressLine1: address.addressLine1 ?? "",
    addressLine2: address.addressLine2 ?? "",
    city: address.city ?? "",
    state: address.state ?? "",
    stateCode: address.stateCode,
    zipCode: address.zipCode ?? "",
    country: address.country ?? "",
    countryCode: address.countryCode,
  };
}

export function getJobAddressLabel(address: JobAddress) {
  return [address.addressLine1, address.city, address.state, address.zipCode]
    .filter(Boolean)
    .join(", ");
}

/** Fills the address from a location search result. */
export function getJobAddressFromLocation(
  location: LocationSelectOption,
): JobAddress {
  const { address } = location;
  const street = [address?.houseNumber, address?.road]
    .filter(Boolean)
    .join(" ");

  return {
    addressLine1: street || address?.name || "",
    addressLine2: address?.suburb ?? address?.neighbourhood ?? "",
    city: address?.city ?? address?.county ?? "",
    state: address?.state ?? "",
    stateCode: address?.stateCode,
    zipCode: address?.zipCode ?? "",
    country: address?.country ?? "",
    countryCode: address?.countryCode,
    latitude: location.latitude,
    longitude: location.longitude,
  };
}

/** Editor fields with no visible text are sent as unset. */
export function getEmployerJobDescriptionPayload(description: JobDescription) {
  return Object.fromEntries(
    Object.entries(description).map(([key, value]) => [
      key,
      typeof value === "string" && !stripHtml(value) ? undefined : value,
    ]),
  );
}

/** Benefits only shape the drafted description, so they aren't sent. */
export function getEmployerJobCompensationPayload({
  benefits: _benefits,
  ...compensation
}: JobCompensation) {
  return compensation;
}

/** The whole job as the employer's update endpoint expects it. */
export function getEmployerJobPayload(
  detailsPayload: Record<string, unknown>,
  compensation: JobCompensation,
  description: JobDescription,
  status?: JobStatusEnum,
) {
  return {
    ...detailsPayload,
    ...getEmployerJobCompensationPayload(compensation),
    ...getEmployerJobDescriptionPayload(description),
    status,
  };
}

/** Keeps digits and one decimal point, shown after the dollar prefix. */
export function formatPayAmountInput(value: string) {
  const [whole, ...decimals] = value
    .replace(NON_PAY_AMOUNT_CHARS_REGEX, "")
    .split(".");
  const amount = decimals.length ? `${whole}.${decimals.join("")}` : whole;

  return amount ? `${PAY_AMOUNT_PREFIX}${amount}` : "";
}

/** The number in a pay input such as "$40000"; null when it's empty. */
export function parsePayAmount(value?: string | null) {
  const amount = value?.replace(NON_PAY_AMOUNT_CHARS_REGEX, "");

  return amount ? Number(amount) : null;
}

/** Compensation form values with the pay inputs read as numbers. */
export function getJobCompensationValues(
  values: JobCompensationInput,
): JobCompensation {
  return {
    ...values,
    minPay: parsePayAmount(values.minPay),
    maxPay: parsePayAmount(values.maxPay),
  };
}

export function getJobPayLabel({
  minPay,
  maxPay,
  showPayBy,
  doNotDisclosePay,
}: JobCompensation) {
  if (doNotDisclosePay) {
    return "Pay not disclosed";
  }

  const hasMin = typeof minPay === "number";
  const hasMax = typeof maxPay === "number";

  if (!hasMin && !hasMax) {
    return "Pay not specified";
  }

  const range =
    hasMin && hasMax
      ? `${formatMoney(minPay)} – ${formatMoney(maxPay)}`
      : formatMoney((hasMin ? minPay : maxPay) ?? 0);

  return showPayBy ? `${range}${JOB_SHOW_PAY_BY_SUFFIX[showPayBy]}` : range;
}

export function getJobScreeningQuestionPayload(
  question: JobScreeningQuestion,
): JobScreeningQuestionPayload {
  const { responseType } = question;
  const payload: JobScreeningQuestionPayload = {
    screeningQuestionId: question.screeningQuestionId ?? undefined,
    question: question.question,
    questionInputType: RESPONSE_TYPE_TO_INPUT_TYPE[responseType],
    dealBreaker: question.isEssential,
    isRequired: true,
  };

  if (isJobScreeningOptionType(responseType)) {
    payload.options = (question.options ?? []).map((option) => ({
      value: option.trim(),
      label: option.trim(),
    }));
    payload.idealAnswers = (question.idealAnswers ?? []).map((answer) => ({
      idealAnswer: answer.trim(),
    }));
  } else if (responseType === JobScreeningResponseTypeEnum.NUMERIC) {
    payload.minValue = question.minValue ?? null;
    payload.maxValue = question.isRange ? (question.maxValue ?? null) : null;
    payload.idealAnswers = [];
  } else {
    payload.idealAnswers = question.idealAnswer
      ? [{ idealAnswer: question.idealAnswer }]
      : [];
  }

  return payload;
}

export function getJobScreeningIdealAnswerLabel(
  question: JobScreeningQuestion,
) {
  if (isJobScreeningOptionType(question.responseType)) {
    return question.idealAnswers?.length
      ? question.idealAnswers.join(", ")
      : "-";
  }

  if (question.responseType === JobScreeningResponseTypeEnum.NUMERIC) {
    if (question.isRange) {
      return `${question.minValue} – ${question.maxValue}`;
    }

    return typeof question.minValue === "number"
      ? `At least ${question.minValue}`
      : "-";
  }

  return (
    JOB_SCREENING_YES_NO_ANSWER_OPTIONS.find(
      (option) => option.value === question.idealAnswer,
    )?.label ?? "-"
  );
}

export function getJobScreeningAnswerLabel(
  question: JobScreeningQuestion,
  answer: JobScreeningAnswer,
) {
  if (Array.isArray(answer)) {
    return answer.length ? answer.join(", ") : "-";
  }

  if (question.responseType === JobScreeningResponseTypeEnum.YES_NO) {
    return (
      JOB_SCREENING_YES_NO_ANSWER_OPTIONS.find(
        (option) => option.value === answer,
      )?.label ?? "-"
    );
  }

  return answer || "-";
}

export function isJobScreeningAnswerMatch(
  question: JobScreeningQuestion,
  answer: JobScreeningAnswer,
) {
  const idealAnswers = question.idealAnswers ?? [];

  switch (question.responseType) {
    case JobScreeningResponseTypeEnum.YES_NO:
      return !question.idealAnswer || answer === question.idealAnswer;

    case JobScreeningResponseTypeEnum.NUMERIC: {
      if (typeof answer !== "string" || !answer.trim()) return false;

      const value = Number(answer);

      if (Number.isNaN(value)) return false;

      const meetsMinimum =
        typeof question.minValue !== "number" || value >= question.minValue;
      const meetsMaximum =
        !question.isRange ||
        typeof question.maxValue !== "number" ||
        value <= question.maxValue;

      return meetsMinimum && meetsMaximum;
    }

    case JobScreeningResponseTypeEnum.RADIO:
      return (
        typeof answer === "string" &&
        Boolean(answer) &&
        (idealAnswers.length === 0 || idealAnswers.includes(answer))
      );

    case JobScreeningResponseTypeEnum.CHECKBOX:
      return (
        Array.isArray(answer) &&
        answer.length > 0 &&
        (idealAnswers.length === 0 ||
          answer.some((selected) => idealAnswers.includes(selected)))
      );

    default:
      return false;
  }
}

export function getJobScreeningSimulationDefaultValues(
  questions: JobScreeningQuestion[],
): JobScreeningSimulation {
  return {
    answers: questions.map((question) =>
      question.responseType === JobScreeningResponseTypeEnum.CHECKBOX ? [] : "",
    ),
  };
}

export function getJobScreeningSimulationResult(
  questions: JobScreeningQuestion[],
  answers: JobScreeningAnswer[],
): JobScreeningSimulationResult {
  const results = questions.map((question, index) => ({
    question,
    answer: answers[index],
    isMatch: isJobScreeningAnswerMatch(question, answers[index]),
  }));
  const matchedCount = results.filter(({ isMatch }) => isMatch).length;
  const totalCount = results.length;

  return {
    results,
    matchedCount,
    totalCount,
    score: totalCount ? Math.round((matchedCount / totalCount) * 100) : 0,
    isShortlisted: results.every(
      ({ question, isMatch }) => !question.isEssential || isMatch,
    ),
  };
}

/**
 * Values for a template's placeholder chips. The job isn't posted yet, so
 * "Posted On" is today, the date it goes live if published now. Status is left
 * out, since it isn't known until the job is published or saved as a draft.
 */
export function getJobTemplatePlaceholderValues({
  details,
  compensation,
  categoryLabel,
  schoolName,
  schoolAddress,
}: JobTemplateSource): JobTemplatePlaceholderValues {
  const {
    contractType,
    paymentCycle,
    showPayBy,
    minPay,
    maxPay,
    expectedHours,
  } = compensation;
  const expiresAt = safeDateParse(details.expiresAt, DateFormat.DATE_IN_Y_M_D);

  return {
    title: details.title,
    category: categoryLabel,
    school: schoolName,
    address: getJobAddressLabel(getJobLocationAddress(details, schoolAddress)),
    postedOn: safeDateFormat(new Date(), DateFormat.DATE, "") ?? "",
    expiresAt: safeDateFormat(expiresAt, DateFormat.DATE, "") ?? "",
    noOfPositions: String(details.noOfPositions),
    contractType: getEnumLabel(JobContractTypeEnum, contractType),
    minPay: typeof minPay === "number" ? formatMoney(minPay) : "",
    maxPay: typeof maxPay === "number" ? formatMoney(maxPay) : "",
    expectedHours: expectedHours == null ? "" : String(expectedHours),
    showPayBy: getEnumLabel(JobShowPayByEnum, showPayBy),
    paymentCycle: getEnumLabel(JobPayCycleEnum, paymentCycle),
  };
}

/**
 * Swaps a template's placeholder chips (`span[data-field-path]`) for the job's
 * values. A chip with no value becomes "[Its Label]" so it's easy to spot and
 * fill in by hand, matching the admin panel.
 */
export function fillJobTemplate(
  html: string,
  values: JobTemplatePlaceholderValues,
): string {
  if (typeof window === "undefined" || !html) return html;

  const document = new DOMParser().parseFromString(html, "text/html");

  document.querySelectorAll("span[data-field-path]").forEach((chip) => {
    const field = chip.getAttribute("data-field-path") ?? "";
    const value = values[field as keyof JobTemplatePlaceholderValues];

    chip.replaceWith(
      document.createTextNode(value || `[${chip.textContent ?? field}]`),
    );
  });

  return document.body.innerHTML;
}

/**
 * The picked benefits as a titled list between the frame's intro and closing
 * lines; empty when none are picked.
 */
export function getJobBenefitsHtml(
  benefits: JobBenefitEnum[],
  frame: JobBenefitsFrame,
): string {
  if (benefits.length === 0) return "";

  const items = benefits
    .map((benefit) => `<li><p>${JOB_BENEFIT_LABELS[benefit]}</p></li>`)
    .join("");

  return `<h3>${JOB_BENEFITS_HEADING}</h3>${frame.header}<ul>${items}</ul>${frame.footer}`;
}

/**
 * A full description draft: the profile template followed by the picked
 * benefits, with placeholders filled.
 */
export function composeJobDescription({
  template,
  benefits,
  frame,
  values,
}: {
  template?: JobTemplateOption;
  benefits: JobBenefitEnum[];
  frame: JobBenefitsFrame;
  values: JobTemplatePlaceholderValues;
}): string {
  const html = `${template?.content ?? ""}${getJobBenefitsHtml(benefits, frame)}`;

  return fillJobTemplate(html, values);
}

/** True when both lists hold the same benefits, in any order. */
export function haveSameBenefits(
  first: JobBenefitEnum[],
  second: JobBenefitEnum[],
): boolean {
  const secondSet = new Set(second);

  return (
    first.length === second.length &&
    first.every((benefit) => secondSet.has(benefit))
  );
}

/** A saved job's address in the wizard's shape, keys in schema order. */
export function getJobAddressFromApi(
  address: NonNullable<ApiEmployerJobDetail["address"]>,
): JobAddress {
  const [longitude, latitude] = address.location?.coordinates ?? [];

  return {
    addressLine1: address.addressLine1 ?? "",
    addressLine2: address.addressLine2 ?? "",
    city: address.city,
    state: address.state,
    stateCode: address.stateCode,
    zipCode: String(address.zipCode),
    country: address.country,
    countryCode: address.countryCode,
    latitude,
    longitude,
  };
}

/**
 * A saved job's step one values. The job counts as posted at the employer's
 * school only when its address is the school's; otherwise the saved address
 * is kept as a custom one.
 */
export function getJobDetailsFromApi(
  job: ApiEmployerJobDetail,
  school: ApiEmployerSchool | null,
): JobDetails {
  const address: JobAddress = job.address
    ? getJobAddressFromApi(job.address)
    : {
        addressLine1: "",
        addressLine2: "",
        city: "",
        state: "",
        zipCode: "",
        country: "",
      };
  const isSchoolAddress = Boolean(
    school?.address &&
    job.schoolId === school.schoolId &&
    getJobAddressLabel(address) ===
      getJobAddressLabel(getJobAddressFromSchool(school.address)),
  );
  const expiresAt = safeDateParse(
    job.expiresAt?.slice(0, 10),
    DateFormat.DATE_IN_Y_M_D,
  );

  return {
    title: job.title,
    jobProfileId: job.jobProfileId ?? job.profile?.jobProfileId ?? "",
    noOfPositions: job.noOfPositions ?? 1,
    locationType: job.locationType ?? JobLocationTypeEnum.ON_SITE,
    expiresAt: expiresAt
      ? safeDateFormat(expiresAt, DateFormat.DATE_IN_Y_M_D, "")
      : "",
    urgentlyNeeded: job.urgentlyNeeded ?? false,
    isSchoolAddress,
    schoolId: school?.schoolId ?? null,
    address,
  };
}

/** A saved job's pay values, with amounts formatted as the pay inputs show them. */
export function getJobCompensationFromApi(
  job: ApiEmployerJobDetail,
  defaults: JobCompensationInput,
): JobCompensationInput {
  const toPayInput = (amount?: number | null) =>
    typeof amount === "number" ? formatPayAmountInput(String(amount)) : null;
  const showPayBy = Object.values(JobShowPayByEnum).find(
    (value) => value === String(job.showPayBy),
  );

  return {
    contractType: job.contractType ?? defaults.contractType,
    paymentCycle: job.paymentCycle ?? defaults.paymentCycle,
    showPayBy: showPayBy ?? defaults.showPayBy,
    minPay: toPayInput(job.minPay),
    maxPay: toPayInput(job.maxPay),
    doNotDisclosePay: job.doNotDisclosePay ?? false,
    expectedHours: job.expectedHours ?? null,
    benefits: [],
  };
}

/** A saved screening question in the wizard's shape; null for unsupported types. */
export function getJobScreeningQuestionFromApi(
  question: ApiScreeningQuestion,
): JobScreeningQuestion | null {
  const responseType = INPUT_TYPE_TO_RESPONSE_TYPE[question.questionInputType];

  if (!responseType) return null;

  const idealAnswers = question.idealAnswers.map(
    ({ idealAnswer }) => idealAnswer,
  );
  const base = {
    jobScreeningQuestionId: question.jobScreeningQuestionId,
    screeningQuestionId: question.screeningQuestionId,
    question: question.question,
    responseType,
    isEssential: question.dealBreaker,
  };

  if (isJobScreeningOptionType(responseType)) {
    return {
      ...base,
      options: question.options.map(({ value }) => value),
      idealAnswers,
    };
  }

  if (responseType === JobScreeningResponseTypeEnum.NUMERIC) {
    return {
      ...base,
      isRange: typeof question.maxValue === "number",
      minValue: question.minValue ?? null,
      maxValue: question.maxValue ?? null,
    };
  }

  return { ...base, idealAnswer: idealAnswers[0] ?? null };
}

/**
 * A suggested screening question in the wizard's shape; null for unsupported
 * types. A job profile's question brings its deal breaker flag and ideal
 * answers. Options show their labels, so ideal answers stored as option
 * values are swapped for the matching labels.
 */
export function getJobScreeningQuestionFromSuggestion(
  suggestion: ApiSuggestedScreeningQuestion,
  profileQuestion?: Pick<
    ApiJobProfileScreeningQuestion,
    "dealBreaker" | "idealAnswers"
  >,
): JobScreeningQuestion | null {
  const responseType = INPUT_TYPE_TO_RESPONSE_TYPE[suggestion.inputType];

  if (!responseType) return null;

  const options = suggestion.options ?? [];

  const idealAnswers = (profileQuestion?.idealAnswers ?? []).map(
    ({ idealAnswer }) => idealAnswer,
  );
  const base = {
    screeningQuestionId: suggestion.screeningQuestionId,
    question: suggestion.question,
    responseType,
    isEssential: profileQuestion?.dealBreaker ?? false,
  };

  if (isJobScreeningOptionType(responseType)) {
    return {
      ...base,
      options: options.map(({ label }) => label),
      idealAnswers: idealAnswers.map(
        (answer) =>
          options.find(({ value }) => value === answer)?.label ?? answer,
      ),
    };
  }

  if (responseType === JobScreeningResponseTypeEnum.NUMERIC) {
    const minValue = Number.parseInt(idealAnswers[0] ?? "", 10);

    return {
      ...base,
      isRange: false,
      minValue: Number.isNaN(minValue) ? null : minValue,
      maxValue: null,
    };
  }

  return {
    ...base,
    idealAnswer: idealAnswers[0] ?? JobScreeningYesNoAnswerEnum.YES,
  };
}
