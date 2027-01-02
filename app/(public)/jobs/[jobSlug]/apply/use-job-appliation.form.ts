import { zodResolver } from "@hookform/resolvers/zod";
import { notFound } from "next/navigation";
import { use, useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { useStepper } from "@/components/context";

import {
  getSimilarJobs,
  searchLocationsApi,
  sendCandidateOtp,
} from "@/lib/api";
import {
  saveJobApplication,
  submitCandidateJobApplication,
  submitJobApplicationScreeningAnswers,
  updateJobApplication,
  uploadResume,
} from "@/lib/api/job-applications";
import {
  AddressInput,
  ApiApplicantScreeningQuestion,
  ApiJob,
  ApiJobDetail,
  defaultJobApplicationCertification,
  defaultJobApplicationEducation,
  defaultJobApplicationEmployment,
  JobApplication,
  JobApplicationAddress,
  JobApplicationCertificationInput,
  jobApplicationDefaultValues,
  JobApplicationEducationInput,
  JobApplicationEmploymentInput,
  JobApplicationInput,
  jobApplicationSchema,
  JobApplicationScreeningAnswers,
  JobApplicationScreeningAnswersInput,
  jobApplicationScreeningAnswersSchema,
} from "@/lib/schemas";
import {
  ResumeCertification,
  ResumeContact,
  ResumeEducation,
  ResumeWorkExperience,
} from "@/lib/schemas/jobs/contact";
import { JobApplicationStatusEnum, LocationSelectOption } from "@/lib/types";
import {
  JobApplicationScreeningAnswerPayload,
  JobApplicationStepEnum,
  OnLocationChangeFunction,
  SavedJobApplication,
  VerificationOtpStatusEnum,
} from "@/lib/types/job-application";
import {
  getAddressLabel,
  getApiMessage,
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
  autofillPromise: Promise<ApiResponse<Partial<JobApplicationInput>>> | null,
) {
  const jobResponse = use(jobResponsePromise);
  const screeningQuestionsResponse = use(screeningQuestionsPromise);
  const autofillResponse =
    autofillPromise === null ? null : use(autofillPromise);
  const { step, setStep } = useStepper();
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
  /**
   * The application the details are saved to: the resume upload's draft, or
   * the one created by the first details save. Guests also keep its token.
   */
  const [savedApplication, setSavedApplication] =
    useState<SavedJobApplication | null>(null);
  const [pendingAnswers, setPendingAnswers] = useState<
    JobApplicationScreeningAnswerPayload[]
  >([]);
  const [verificationEmail, setVerificationEmail] = useState<string | null>(
    null,
  );
  const [verificationOtpStatus, setVerificationOtpStatus] = useState(
    VerificationOtpStatusEnum.SENDING,
  );
  const [isResumeUploading, setIsResumeUploading] = useState<boolean>(false);

  const { data: job } = useMemo(() => jobResponse, [jobResponse]);
  const screeningQuestions = useMemo(
    () => screeningQuestionsResponse.data ?? [],
    [screeningQuestionsResponse],
  );
  const loadResponse = jobResponse.success
    ? screeningQuestionsResponse
    : jobResponse;
  const detailsForm = useForm<JobApplicationInput, unknown, JobApplication>({
    resolver: zodResolver(jobApplicationSchema),
    defaultValues: { ...jobApplicationDefaultValues, ...autofillValues },
  });
  const screeningForm = useForm<
    JobApplicationScreeningAnswersInput,
    unknown,
    JobApplicationScreeningAnswers
  >({
    resolver: zodResolver(jobApplicationScreeningAnswersSchema),
    defaultValues: {
      screeningAnswers: getScreeningAnswerDefaultValues(screeningQuestions),
    },
  });
  const { reset, trigger, getValues } = detailsForm;
  const hasScreeningStep = screeningQuestions.length > 0;
  const applicationSteps = getApplicationSteps(hasScreeningStep);
  const isStepAvailable = getIsStepAvailable(applicationSteps[step - 1], {
    hasSavedApplication: savedApplication !== null,
    hasSubmittedApplication: submittedApplication !== null,
  });

  // The stepper outlives this form, so it can point at a step whose data is
  // gone, such as the screening step without a saved application.
  useEffect(() => {
    if (!isStepAvailable) {
      setStep(1);
    }
  }, [isStepAvailable, setStep]);

  if (job == null) {
    return notFound();
  }

  const goToStep = (nextStep: JobApplicationStepEnum) => {
    setStep(applicationSteps.indexOf(nextStep) + 1);
    window.scrollTo({ top: 0 });
  };

  // Only sends the code, so a retry after a failed send never resubmits
  // the application.
  const sendVerificationOtp = async (email: string) => {
    const otpResponse = await sendCandidateOtp({ email });

    if (otpResponse.success) {
      setVerificationOtpStatus(VerificationOtpStatusEnum.SENT);
      return;
    }

    setVerificationOtpStatus(VerificationOtpStatusEnum.FAILED);
    toast.error(otpResponse.message);
  };

  const completeApplication = (
    { jobApplicationId, appliedAt, status }: SavedJobApplication,
    email: string,
  ) => {
    reset(jobApplicationDefaultValues);
    screeningForm.reset({
      screeningAnswers: getScreeningAnswerDefaultValues(screeningQuestions),
    });
    setLocation(null);
    setSavedApplication(null);
    setSubmittedApplication({
      jobApplicationId,
      appliedAt: appliedAt ?? new Date(),
      status,
    });
    goToStep(JobApplicationStepEnum.SUBMITTED);

    if (!isCandidate) {
      setVerificationEmail(email);
      setVerificationOtpStatus(VerificationOtpStatusEnum.SENDING);
      void sendVerificationOtp(email);
    }

    void getSimilarJobs(job.slug).then((similarJobsResponse) =>
      setSimilarJobs(similarJobsResponse.data ?? []),
    );
  };

  // Saving the answers also submits the application, so a job with screening
  // questions has its own endpoint.
  const submitApplication = (
    jobApplicationId: string,
    answers: JobApplicationScreeningAnswerPayload[],
  ) =>
    hasScreeningStep
      ? submitJobApplicationScreeningAnswers(jobApplicationId, { answers })
      : submitCandidateJobApplication(jobApplicationId);

  const submitAndComplete = async (
    application: SavedJobApplication,
    email: string,
    answers: JobApplicationScreeningAnswerPayload[] = [],
  ) => {
    const submitResponse = await submitApplication(
      application.jobApplicationId,
      answers,
    );

    if (!submitResponse.success) {
      toast.error(submitResponse.message);
      return;
    }

    toast.success(getApiMessage(submitResponse));
    completeApplication(
      { ...application, status: JobApplicationStatusEnum.APPLIED },
      email,
    );
  };

  // Creates the application, or updates the draft it already has, so going
  // back and continuing again never creates a duplicate.
  const saveDetails = async (data: JobApplication) => {
    const saveResponse =
      savedApplication === null
        ? await saveJobApplication({ ...data, jobId: job.jobId }, isCandidate)
        : await updateJobApplication(
            savedApplication.jobApplicationId,
            data,
            isCandidate,
            savedApplication.token,
          );
    const jobApplicationId =
      saveResponse.data?.jobApplicationId ?? savedApplication?.jobApplicationId;

    if (!saveResponse.success || jobApplicationId === undefined) {
      toast.error(saveResponse.message);
      return;
    }

    const application: SavedJobApplication = {
      jobApplicationId,
      appliedAt: saveResponse.data?.appliedAt,
      status: saveResponse.data?.status,
      token: saveResponse.data?.token ?? savedApplication?.token,
    };

    setSavedApplication(application);

    if (hasScreeningStep) {
      goToStep(JobApplicationStepEnum.SCREENING);
      return;
    }

    // Creating an application only saves a draft, while updating a complete
    // one already submits it.
    if (isCandidate && application.status === JobApplicationStatusEnum.DRAFT) {
      await submitAndComplete(application, data.email);
      return;
    }

    toast.success(getApiMessage(saveResponse));
    completeApplication(application, data.email);
  };

  const submitScreeningAnswers = async ({
    screeningAnswers,
  }: JobApplicationScreeningAnswers) => {
    if (savedApplication === null) {
      goToStep(JobApplicationStepEnum.DETAILS);
      return;
    }

    const answers = getScreeningAnswerPayloads(
      screeningQuestions,
      screeningAnswers,
    );

    // The answers need the candidate's session, so a guest's are kept until
    // their email is verified.
    if (!isCandidate) {
      setPendingAnswers(answers);
      completeApplication(
        { ...savedApplication, status: JobApplicationStatusEnum.DRAFT },
        getValues("email"),
      );
      return;
    }

    await submitAndComplete(savedApplication, getValues("email"), answers);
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
      setLocation(getAddressOption(candidateAddress));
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
        setSavedApplication({
          jobApplicationId: uploadedApplicationId,
          token: uploadToken ?? undefined,
        });
      }

      if (responseData != null) {
        await fillFieldsFromResume(file, responseData.candidate);
      }
    }

    setIsResumeUploading(false);
  };

  return {
    handleResumeUpload,
    saveDetails,
    submitScreeningAnswers,
    goToStep,
    onLocationChange,
    location,
    isResumeUploading,
    detailsForm,
    screeningForm,
    hasScreeningStep,
    applicationSteps,
    message: loadResponse.message,
    jobResponseSuccess: loadResponse.success,
    job,
    setLocation,
    submittedApplication,
    similarJobs,
    screeningQuestions,
    verificationEmail,
    verificationOtpStatus,
    sendVerificationOtp,
    submitVerifiedApplication: (jobApplicationId: string) =>
      submitApplication(jobApplicationId, pendingAnswers),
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

function getApplicationSteps(hasScreeningStep: boolean) {
  return hasScreeningStep
    ? [
        JobApplicationStepEnum.DETAILS,
        JobApplicationStepEnum.SCREENING,
        JobApplicationStepEnum.SUBMITTED,
      ]
    : [JobApplicationStepEnum.DETAILS, JobApplicationStepEnum.SUBMITTED];
}

interface StepAvailability {
  hasSavedApplication: boolean;
  hasSubmittedApplication: boolean;
}

function getIsStepAvailable(
  applicationStep: JobApplicationStepEnum | undefined,
  { hasSavedApplication, hasSubmittedApplication }: StepAvailability,
) {
  switch (applicationStep) {
    case JobApplicationStepEnum.DETAILS:
      return true;
    case JobApplicationStepEnum.SCREENING:
      return hasSavedApplication;
    case JobApplicationStepEnum.SUBMITTED:
      return hasSubmittedApplication;
    case undefined:
      return false;
  }
}

function getAddressFromLocation(
  selectedLocation: LocationSelectOption | null,
): JobApplicationAddress | null {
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
    zipCode: address.zipCode,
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
