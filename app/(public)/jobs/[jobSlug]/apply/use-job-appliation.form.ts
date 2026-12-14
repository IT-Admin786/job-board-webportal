import { zodResolver } from "@hookform/resolvers/zod";
import { notFound } from "next/navigation";
import { use, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import {
  getSimilarJobs,
  searchLocationsApi,
  sendCandidateOtp,
} from "@/lib/api";
import {
  saveJobApplication,
  saveJobApplicationQuestionAnswers,
  updateJobApplication,
  uploadResume,
} from "@/lib/api/job-applications";
import {
  Address,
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
  isNonEmptyString,
} from "@/lib/utils";
import { useAuth } from "@/hooks";

export function useJobApplicationForm(
  jobResponsePromise: Promise<ApiResponse<ApiJobDetail>>,
  screeningQuestionsPromise: Promise<
    ApiResponse<ApiApplicantScreeningQuestion[]>
  >,
) {
  const response = use(jobResponsePromise);
  const screeningQuestionsResponse = use(screeningQuestionsPromise);
  const [location, setLocation] = useState<LocationSelectOption | null>(null);
  const [submittedApplication, setSubmittedApplication] =
    useState<SavedJobApplication | null>(null);
  const [similarJobs, setSimilarJobs] = useState<ApiJob[]>([]);
  const [jobApplicationId, setJobApplicationId] = useState<string | null>(null);
  const [guestApplicationToken, setGuestApplicationToken] = useState<
    string | null
  >(null);
  const [verificationEmail, setVerificationEmail] = useState<string | null>(
    null,
  );
  const [isResumeUploading, setIsResumeUploading] = useState<boolean>(false);
  const savedScreeningAnswerKeys = useRef(new Set<string>());
  const { isAuthenticated, isEmployer } = useAuth();
  const isCandidate = isAuthenticated() && !isEmployer();

  const { data: job } = useMemo(() => response, [response]);
  const screeningQuestions = useMemo(
    () => screeningQuestionsResponse.data ?? [],
    [screeningQuestionsResponse],
  );
  const { success, message } = response.success
    ? screeningQuestionsResponse
    : response;
  const form = useForm<JobApplicationInput, unknown, JobApplication>({
    resolver: zodResolver(jobApplicationSchema),
    defaultValues: {
      ...jobApplicationDefaultValues,
      screeningAnswers: getScreeningAnswerDefaultValues(screeningQuestions),
    },
  });
  const { reset, trigger, getValues } = form;

  if (job === undefined) {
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

    const answersResponse = await saveJobApplicationQuestionAnswers({
      jobApplicationId: applicationId,
      answers: payloads.map(
        ({ jobScreeningQuestionId, answerLabel, answerValue }) => ({
          jobScreeningQuestionId,
          answerLabel,
          answerValue,
        }),
      ),
    });

    if (!answersResponse.success) {
      toast.error(answersResponse.message);
      return false;
    }

    payloads.forEach((payload) =>
      savedScreeningAnswerKeys.current.add(getScreeningAnswerKey(payload)),
    );

    return true;
  };

  const createApplication = async (
    data: Omit<JobApplication, "screeningAnswers">,
    screeningAnswers: JobApplication["screeningAnswers"],
  ): Promise<ApiResponse<SavedJobApplication> | null> => {
    const createResponse = await saveJobApplication(
      {
        ...data,
        jobId: job.jobId,
      },
      isCandidate,
    );
    const createdApplication = createResponse.data;

    if (!createResponse.success || createdApplication === undefined) {
      return createResponse;
    }

    const areScreeningAnswersSaved = await saveScreeningAnswers(
      createdApplication.jobApplicationId,
      screeningAnswers,
    );

    // Kept so the next submit updates this application instead of
    // creating a duplicate.
    if (!areScreeningAnswersSaved) {
      setJobApplicationId(createdApplication.jobApplicationId);
      setGuestApplicationToken(createdApplication.token ?? null);
      return null;
    }

    return createResponse;
  };

  const updateApplication = async (
    applicationId: string,
    data: Omit<JobApplication, "screeningAnswers">,
    screeningAnswers: JobApplication["screeningAnswers"],
  ): Promise<ApiResponse<SavedJobApplication> | null> => {
    const areScreeningAnswersSaved = await saveScreeningAnswers(
      applicationId,
      screeningAnswers,
    );

    if (!areScreeningAnswersSaved) {
      return null;
    }

    return updateJobApplication(
      applicationId,
      data,
      isCandidate,
      guestApplicationToken ?? undefined,
    );
  };

  const sendVerificationOtp = async (email: string) => {
    const otpResponse = await sendCandidateOtp({ email });

    if (otpResponse.success) {
      setVerificationEmail(email);
    } else {
      toast.error(otpResponse.message);
    }
  };

  const onSubmit = async ({ screeningAnswers, ...data }: JobApplication) => {
    const submitResponse =
      jobApplicationId === null
        ? await createApplication(data, screeningAnswers)
        : await updateApplication(jobApplicationId, data, screeningAnswers);

    if (submitResponse === null) {
      return;
    }

    if (!submitResponse.success) {
      toast.error(submitResponse.message);
      return;
    }

    toast.success(submitResponse.message);

    if (!isCandidate) {
      await sendVerificationOtp(data.email);
    }

    const savedApplication = submitResponse.data;

    reset(jobApplicationDefaultValues);
    setLocation(null);
    setJobApplicationId(null);
    setGuestApplicationToken(null);
    setSubmittedApplication({
      jobApplicationId:
        savedApplication?.jobApplicationId ?? jobApplicationId ?? "",
      appliedAt: savedApplication?.appliedAt ?? new Date().toISOString(),
    });
    window.scrollTo({ top: 0 });
    void getSimilarJobs(job.slug).then((similarJobsResponse) =>
      setSimilarJobs(similarJobsResponse.data ?? []),
    );
  };

  const onLocationChange: OnLocationChangeFunction = (
    onChange,
    selectedLocation,
  ) => {
    const address = getAddressFromLocation(selectedLocation);

    if (address !== null) {
      return onChange(address);
    }

    if (selectedLocation !== null) {
      setLocation(null);
      toast.error("Invalid Address, please select a different one");
    }
    onChange(undefined);
  };

  const fillFieldsFromResume = async (
    file: File,
    candidate: ResumeContact | null | undefined,
  ) => {
    const resetFields =
      candidate == null ? {} : getResumeResetFields(candidate);
    const candidateAddress =
      candidate == null ? null : await getCandidateAddress(candidate);

    if (candidateAddress !== null) {
      setLocation({
        value: candidateAddress.zipCode,
        label: getAddressLabel(candidateAddress),
      });
      resetFields.address = candidateAddress;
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
    const uploadResponse = await uploadResume(formData, isCandidate);
    const responseData = uploadResponse.data;

    if (!uploadResponse.success) {
      toast.error(uploadResponse.message);
    } else {
      toast.success(
        uploadResponse.message.length > 0
          ? uploadResponse.message
          : "Resume uploaded successfully, fields auto filled",
      );

      const uploadedApplicationId = responseData?.applicationId;
      const uploadToken = responseData?.token;

      // Guests can update the upload's draft only with its token, so
      // without one they finish by creating an application.
      if (
        isNonEmptyString(uploadedApplicationId) &&
        (isCandidate || isNonEmptyString(uploadToken))
      ) {
        setJobApplicationId(uploadedApplicationId);
        setGuestApplicationToken(uploadToken ?? null);
      }

      if (responseData != null) {
        await fillFieldsFromResume(file, responseData.candidate);
      }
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
    message,
    success,
    job,
    setLocation,
    submittedApplication,
    similarJobs,
    screeningQuestions,
    verificationEmail,
    skipEmailVerification: () => setVerificationEmail(null),
  };
}

function getAddressFromLocation(
  selectedLocation: LocationSelectOption | null,
): Address | null {
  const address = selectedLocation?.address;

  if (
    selectedLocation == null ||
    address == null ||
    !isNonEmptyString(address.city) ||
    !isNonEmptyString(address.state) ||
    !isNonEmptyString(address.country) ||
    !isNonEmptyString(address.zipCode) ||
    selectedLocation.latitude == null ||
    selectedLocation.longitude == null
  ) {
    return null;
  }

  return {
    city: address.city,
    state: address.state,
    stateCode: address.stateCode,
    country: address.country,
    countryCode: address.countryCode,
    latitude: selectedLocation.latitude,
    longitude: selectedLocation.longitude,
    zipCode: Number(address.zipCode),
  };
}

function getResumeResetFields(
  candidate: ResumeContact,
): Partial<JobApplicationInput> {
  const resetFields: Partial<JobApplicationInput> = {};

  if (isNonEmptyString(candidate.firstName)) {
    resetFields.firstName = candidate.firstName;
  }

  if (isNonEmptyString(candidate.lastName)) {
    resetFields.lastName = candidate.lastName;
  }

  if (isNonEmptyString(candidate.email)) {
    resetFields.email = candidate.email;
  }

  if (isNonEmptyString(candidate.phone)) {
    resetFields.primaryMobile = candidate.phone.replaceAll(/-|\s/g, "");
  }

  if (isNonEmptyString(candidate.linkedinUrl)) {
    resetFields.linkedinUrl = candidate.linkedinUrl;
  }

  return {
    ...resetFields,
    ...getResumeHistoryResetFields(candidate),
  };
}

function getResumeHistoryResetFields({
  education,
  workExperience,
  certifications,
}: ResumeContact): Partial<JobApplicationInput> {
  const resetFields: Partial<JobApplicationInput> = {};

  if (education != null && education.length > 0) {
    resetFields.educations = education.map(toJobApplicationEducation);
  }

  if (workExperience != null && workExperience.length > 0) {
    resetFields.employmentHistories = workExperience.map(
      toJobApplicationEmployment,
    );
  }

  if (certifications != null && certifications.length > 0) {
    resetFields.certifications = certifications.map(
      toJobApplicationCertification,
    );
  }

  return resetFields;
}

async function getCandidateAddress({
  state,
  country,
  postalCode,
  city,
}: ResumeContact): Promise<AddressInput | null> {
  if (
    !isNonEmptyString(state) ||
    !isNonEmptyString(country) ||
    !isNonEmptyString(postalCode) ||
    !isNonEmptyString(city)
  ) {
    return null;
  }

  const addressResponse = await searchLocationsApi({
    search: `${state} ${postalCode}`,
  });
  const firstLocation = addressResponse.data?.[0];

  const generatedAddress: AddressInput = {
    city,
    state,
    country,
    zipCode: postalCode,
  };

  if (firstLocation?.latitude != null && firstLocation.longitude != null) {
    generatedAddress.latitude = firstLocation.latitude;
    generatedAddress.longitude = firstLocation.longitude;
  }

  return generatedAddress;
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
