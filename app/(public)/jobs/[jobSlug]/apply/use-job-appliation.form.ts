import { zodResolver } from "@hookform/resolvers/zod";
import { notFound } from "next/navigation";
import { use, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { getSimilarJobs, searchLocationsApi } from "@/lib/api";
import {
  saveJobApplication,
  saveJobApplicationQuestionAnswers,
  updateJobApplication,
  uploadResume,
} from "@/lib/api/job-applications";
import { DEFAULT_API_ERROR_MESSAGE } from "@/lib/constants";
import {
  AddressInput,
  ApiApplicantScreeningQuestion,
  ApiJob,
  ApiJobDetail,
  defaultJobApplicationCertification,
  defaultJobApplicationEducation,
  defaultJobApplicationEmployment,
  JobApplication,
  JobApplicationCertificationInput,
  jobApplicationDefaultValues,
  JobApplicationEducationInput,
  JobApplicationEmploymentInput,
  JobApplicationInput,
  jobApplicationSchema,
  JobApplicationScreeningAnswer,
} from "@/lib/schemas";
import {
  ResumeCertification,
  ResumeContact,
  ResumeEducation,
  ResumeWorkExperience,
} from "@/lib/schemas/jobs/contact";
import { LocationSelectOption } from "@/lib/types";
import {
  JobApplicationQuestionAnswerPayload,
  OnLocationChangeFunction,
  SavedJobApplication,
} from "@/lib/types/job-application";
import {
  getAddressLabel,
  getScreeningAnswerDefaultValues,
  getScreeningAnswerPayloads,
  hasText,
} from "@/lib/utils";
import { useAuth } from "@/hooks";

export function useJobApplicationForm(
  jobResponsePromise: Promise<ApiResponse<ApiJobDetail>>,
  screeningQuestionsPromise: Promise<
    ApiResponse<ApiApplicantScreeningQuestion[]>
  >,
  autofillPromise: Promise<ApiResponse<Partial<JobApplicationInput>>> | null,
) {
  const jobResponse = use(jobResponsePromise);
  const screeningQuestionsResponse = use(screeningQuestionsPromise);
  const autofillResponse =
    autofillPromise === null ? null : use(autofillPromise);
  const { isAuthenticated } = useAuth();
  // Employers apply as candidates too: the candidate endpoints accept their session.
  const isCandidate = isAuthenticated();
  const autofillValues = isCandidate ? autofillResponse?.data : undefined;
  const [location, setLocation] = useState<LocationSelectOption | null>(() =>
    getAddressOption(autofillValues?.address),
  );
  const [submittedApplication, setSubmittedApplication] =
    useState<SavedJobApplication | null>(null);
  const [similarJobs, setSimilarJobs] = useState<ApiJob[]>([]);
  const [jobApplicationId, setJobApplicationId] = useState<string | null>(null);
  const [isResumeUploading, setIsResumeUploading] = useState<boolean>(false);
  const savedScreeningAnswerKeys = useRef(new Set<string>());

  const { data: job } = useMemo(() => jobResponse, [jobResponse]);
  const screeningQuestions = useMemo(
    () => screeningQuestionsResponse.data ?? [],
    [screeningQuestionsResponse],
  );
  const loadResponse = jobResponse.success
    ? screeningQuestionsResponse
    : jobResponse;
  const form = useForm<JobApplicationInput, unknown, JobApplication>({
    resolver: zodResolver(jobApplicationSchema),
    defaultValues: {
      ...jobApplicationDefaultValues,
      ...autofillValues,
      screeningAnswers: getScreeningAnswerDefaultValues(screeningQuestions),
    },
  });
  const { reset, trigger, getValues } = form;

  if (job == null) {
    return notFound();
  }

  // The answers API has no update, so answers already saved on an earlier
  // attempt are skipped instead of being sent again and rejected.
  const saveScreeningAnswers = async (
    applicationId: string,
    answers: JobApplicationScreeningAnswer[] | null | undefined,
  ) => {
    const payloads = getScreeningAnswerPayloads(
      applicationId,
      screeningQuestions,
      answers ?? [],
    ).filter(
      (payload) =>
        !savedScreeningAnswerKeys.current.has(getScreeningAnswerKey(payload)),
    );

    if (payloads.length === 0) {
      return true;
    }

    const response = await saveJobApplicationQuestionAnswers({
      jobApplicationId: applicationId,
      answers: payloads.map(
        ({ jobScreeningQuestionId, answerLabel, answerValue }) => ({
          jobScreeningQuestionId,
          answerLabel,
          answerValue,
        }),
      ),
    });

    if (!response.success) {
      toast.error(response.message);
      return false;
    }

    payloads.forEach((payload) =>
      savedScreeningAnswerKeys.current.add(getScreeningAnswerKey(payload)),
    );

    return true;
  };

  const onSubmit = async ({ screeningAnswers, ...data }: JobApplication) => {
    let success = false;
    let message: string | string[] = DEFAULT_API_ERROR_MESSAGE;
    let savedApplication: SavedJobApplication | undefined;

    if (!hasText(jobApplicationId)) {
      const response = await saveJobApplication(
        {
          ...data,
          jobId: job.jobId,
        },
        isCandidate,
      );

      success = response.success;
      message = response.message;
      savedApplication = response.data;

      if (success && hasText(savedApplication?.jobApplicationId)) {
        await saveScreeningAnswers(
          savedApplication.jobApplicationId,
          screeningAnswers,
        );
      }
    } else {
      const areScreeningAnswersSaved = await saveScreeningAnswers(
        jobApplicationId,
        screeningAnswers,
      );

      if (!areScreeningAnswersSaved) {
        return;
      }

      const response = await updateJobApplication(jobApplicationId, data);

      success = response.success;
      message = response.message;
      savedApplication = response.data;
    }

    if (success) {
      toast.success(message);
      reset(jobApplicationDefaultValues);
      setLocation(null);
      setSubmittedApplication({
        jobApplicationId:
          savedApplication?.jobApplicationId ?? jobApplicationId ?? "",
        appliedAt: savedApplication?.appliedAt ?? new Date().toISOString(),
      });
      window.scrollTo({ top: 0 });
      getSimilarJobs(job.slug).then((response) =>
        setSimilarJobs(response.data ?? []),
      );
    } else {
      toast.error(message);
    }
  };

  const onLocationChange: OnLocationChangeFunction = (
    onChange,
    selectedLocation,
  ) => {
    const { address, latitude = 0, longitude = 0 } = selectedLocation ?? {};

    if (
      address != null &&
      hasText(address.city) &&
      hasText(address.state) &&
      hasText(address.country) &&
      hasText(address.zipCode) &&
      Boolean(latitude) &&
      Boolean(longitude)
    ) {
      return onChange({
        city: address.city,
        state: address.state,
        stateCode: address.stateCode,
        country: address.country,
        countryCode: address.countryCode,
        latitude,
        longitude,
        zipCode: address.zipCode,
      });
    } else if (selectedLocation != null) {
      setLocation(null);
      toast.error("Invalid Address, please select a different one");
    }
    onChange(undefined);
  };

  const applyResumeDetails = async (
    file: File,
    candidate: ResumeContact | null | undefined,
  ) => {
    const resetFields = candidate == null ? {} : getResumeFields(candidate);
    const address =
      candidate == null ? null : await getResumeAddress(candidate);

    if (address !== null) {
      setLocation(getAddressOption(address));
      resetFields.address = address;
    }

    reset({
      ...getValues(),
      ...resetFields,
      resume: file,
    });
  };

  const handleResumeUpload = async (file: File | null) => {
    const isResumeValid = await trigger("resume");

    if (file === null || !isResumeValid) {
      return;
    }

    setIsResumeUploading(true);
    const formData = new FormData();
    formData.append("resume", file);
    formData.append("jobId", job.jobId);
    const response = await uploadResume(formData, isCandidate);

    if (response.success) {
      toast.success(
        Boolean(response.message)
          ? response.message
          : "Resume uploaded successfully, fields auto filled",
      );
      const responseData = response.data;

      // Guests can't update an application, so they finish by creating one
      // and the upload's application id is only kept for candidates.
      if (isCandidate && hasText(responseData?.applicationId)) {
        setJobApplicationId(responseData.applicationId);
      }

      if (responseData != null) {
        await applyResumeDetails(file, responseData.candidate);
      }
    } else {
      toast.error(response.message);
    }

    setIsResumeUploading(false);
  };

  return {
    handleResumeUpload,
    onSubmit,
    onLocationChange,
    location,
    jobApplicationId,
    isResumeUploading,
    form,
    message: loadResponse.message,
    success: loadResponse.success,
    job,
    setLocation,
    submittedApplication,
    similarJobs,
    screeningQuestions,
    isAutofilled: autofillValues !== undefined,
  };
}

function getAddressOption(
  address: AddressInput | null | undefined,
): LocationSelectOption | null {
  return address == null
    ? null
    : { value: address.zipCode, label: getAddressLabel(address) };
}

/** The application fields a scanned resume fills in, besides the address. */
function getResumeFields(
  candidate: ResumeContact,
): Partial<JobApplicationInput> {
  const fields: Partial<JobApplicationInput> = {};

  if (hasText(candidate.firstName)) {
    fields.firstName = candidate.firstName;
  }

  if (hasText(candidate.lastName)) {
    fields.lastName = candidate.lastName;
  }

  if (hasText(candidate.email)) {
    fields.email = candidate.email;
  }

  if (hasText(candidate.phone)) {
    fields.primaryMobile = candidate.phone.replaceAll(/-|\s/g, "");
  }

  if (hasText(candidate.linkedinUrl)) {
    fields.linkedinUrl = candidate.linkedinUrl;
  }

  if (candidate.education != null && candidate.education.length > 0) {
    fields.educations = candidate.education.map(toJobApplicationEducation);
  }

  if (candidate.workExperience != null && candidate.workExperience.length > 0) {
    fields.employmentHistories = candidate.workExperience.map(
      toJobApplicationEmployment,
    );
  }

  if (candidate.certifications != null && candidate.certifications.length > 0) {
    fields.certifications = candidate.certifications.map(
      toJobApplicationCertification,
    );
  }

  return fields;
}

/** The resume's address with its coordinates when found, or null when a part is missing. */
async function getResumeAddress({
  city,
  state,
  country,
  postalCode,
}: ResumeContact): Promise<AddressInput | null> {
  if (
    !hasText(state) ||
    !hasText(country) ||
    !hasText(postalCode) ||
    !hasText(city)
  ) {
    return null;
  }

  const address: AddressInput = { city, state, country, zipCode: postalCode };
  const { data: locations } = await searchLocationsApi({
    search: `${state} ${postalCode}`,
  });

  if (locations != null && locations.length > 0) {
    const [{ latitude, longitude }] = locations;

    if (hasText(latitude) && hasText(longitude)) {
      address.latitude = latitude;
      address.longitude = longitude;
    }
  }

  return address;
}

function getScreeningAnswerKey({
  jobScreeningQuestionId,
  answerValue,
}: JobApplicationQuestionAnswerPayload) {
  return `${jobScreeningQuestionId}:${answerValue}`;
}

function toJobApplicationEducation(
  education: ResumeEducation,
): JobApplicationEducationInput {
  return {
    ...defaultJobApplicationEducation,
    nameOfSchool: education.organization ?? "",
    degree: education.degree ?? "",
    graduationDate: education.endDate ?? undefined,
    isCurrentlyPersuing: education.isCurrent ?? false,
  };
}

function toJobApplicationEmployment(
  workExperience: ResumeWorkExperience,
): JobApplicationEmploymentInput {
  return {
    ...defaultJobApplicationEmployment,
    schoolName: workExperience.organization ?? "",
    title: workExperience.jobTitle ?? "",
    fromDate: workExperience.startDate ?? "",
    toDate: workExperience.endDate ?? undefined,
    currentlyWorking: workExperience.isCurrent ?? false,
  };
}

function toJobApplicationCertification(
  certification: ResumeCertification,
): JobApplicationCertificationInput {
  return {
    ...defaultJobApplicationCertification,
    certificationArea: certification.name ?? "",
    issueDate: certification.date?.date ?? undefined,
  };
}
