import { zodResolver } from "@hookform/resolvers/zod";
import { notFound } from "next/navigation";
import { use, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { getSimilarJobs, searchLocationsApi } from "@/lib/api";
import {
  saveJobApplication,
  updateJobApplication,
  uploadResume,
} from "@/lib/api/job-applications";
import { DEFAULT_API_ERROR_MESSAGE } from "@/lib/constants";
import {
  AddressInput,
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
} from "@/lib/schemas";
import {
  ResumeCertification,
  ResumeEducation,
  ResumeWorkExperience,
} from "@/lib/schemas/jobs/contact";
import { LocationSelectOption } from "@/lib/types";
import {
  OnLocationChangeFunction,
  SavedJobApplication,
} from "@/lib/types/job-application";
import { getAddressLabel } from "@/lib/utils";

export function useJobApplicationForm(
  jobResponsePromise: Promise<ApiResponse<ApiJobDetail>>,
) {
  const response = use(jobResponsePromise);
  const [location, setLocation] = useState<LocationSelectOption | null>(null);
  const [submittedApplication, setSubmittedApplication] =
    useState<SavedJobApplication | null>(null);
  const [similarJobs, setSimilarJobs] = useState<ApiJob[]>([]);
  const [jobApplicationId, setJobApplicationId] = useState<string | null>(null);
  const [isResumeUploading, setIsResumeUploading] = useState<boolean>(false);

  const { data: job, message, success } = useMemo(() => response, [response]);
  const form = useForm<JobApplicationInput, unknown, JobApplication>({
    resolver: zodResolver(jobApplicationSchema),
    defaultValues: jobApplicationDefaultValues,
  });
  const { reset, trigger } = form;

  if (!job) {
    return notFound();
  }

  const onSubmit = async (data: JobApplication) => {
    let success = false;
    let message: string | string[] = DEFAULT_API_ERROR_MESSAGE;
    let savedApplication: SavedJobApplication | undefined;

    if (!jobApplicationId) {
      const response = await saveJobApplication({
        ...data,
        jobId: job.jobId,
      });

      success = response.success;
      message = response.message;
      savedApplication = response.data;
    } else {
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
      window.history.replaceState(
        null,
        "",
        window.location.pathname.replace(/\/apply$/, ""),
      );
      window.scrollTo({ top: 0 });
      getSimilarJobs(job.slug).then((response) =>
        setSimilarJobs(response.data ?? []),
      );
    } else {
      toast.error(message);
    }
  };

  const onLocationChange: OnLocationChangeFunction = (onChange, location) => {
    const address = location?.address;

    if (
      address &&
      address?.city &&
      address?.state &&
      address?.country &&
      address?.zipCode &&
      location?.latitude &&
      location?.longitude
    ) {
      return onChange({
        city: address.city,
        state: address.state,
        stateCode: address.stateCode,
        country: address.country,
        countryCode: address.countryCode,
        latitude: location.latitude,
        longitude: location.longitude,
        zipCode: Number(address.zipCode),
      });
    } else if (location) {
      setLocation(null);
      toast.error("Invalid Address, please select a different one");
    }
    onChange(undefined);
  };

  const handleResumeUpload = async (file: File | null) => {
    const isResumeValid = await trigger("resume");

    if (file && isResumeValid) {
      setIsResumeUploading(true);
      const formData = new FormData();
      formData.append("resume", file);
      formData.append("jobId", job.jobId);
      const response = await uploadResume(formData);

      if (response.success) {
        toast.success(
          response.message ||
            "Resume uploaded successfully, fields auto filled",
        );
        const responseData = response.data;

        if (responseData && responseData.applicationId) {
          if (responseData.applicationId) {
            setJobApplicationId(responseData.applicationId);
          }

          const candidate = responseData.candidate;

          const resetFields: Partial<JobApplicationInput> = {};

          if (candidate) {
            if (candidate.firstName) {
              resetFields.firstName = candidate.firstName;
            }

            if (candidate.lastName) {
              resetFields.lastName = candidate.lastName;
            }
            if (candidate.email) {
              resetFields.email = candidate.email;
            }

            if (candidate.phone) {
              resetFields.primaryMobile = candidate.phone.replaceAll(
                /-|\s/g,
                "",
              );
            }

            if (candidate.linkedinUrl) {
              resetFields.linkedinUrl = candidate.linkedinUrl;
            }

            const candidateState = candidate.state;
            const candidateCountry = candidate.country;
            const candidateZipCode = candidate.postalCode;
            const candidateCity = candidate.city;

            if (
              candidateState &&
              candidateCountry &&
              candidateZipCode &&
              candidateCity
            ) {
              const addressResponse = await searchLocationsApi({
                search: `${candidateState} ${candidateZipCode}`,
              });

              const generatedAddress: AddressInput = {
                city: candidateCity,
                state: candidateState,
                country: candidateCountry,
                zipCode: candidateZipCode,
              };

              if (addressResponse.data?.length) {
                const firstLocation = addressResponse.data[0];

                if (
                  firstLocation &&
                  firstLocation.latitude &&
                  firstLocation.longitude
                ) {
                  generatedAddress.latitude = firstLocation.latitude;
                  generatedAddress.longitude = firstLocation.longitude;
                }
              }

              setLocation({
                value: candidateZipCode,
                label: getAddressLabel(generatedAddress),
              });
              resetFields.address = generatedAddress;
            }

            if (candidate.education?.length) {
              resetFields.educations = candidate.education.map(
                toJobApplicationEducation,
              );
            }

            if (candidate.workExperience?.length) {
              resetFields.employmentHistories = candidate.workExperience.map(
                toJobApplicationEmployment,
              );
            }

            if (candidate.certifications?.length) {
              resetFields.certifications = candidate.certifications.map(
                toJobApplicationCertification,
              );
            }
          }

          reset({
            ...resetFields,
            resume: file,
          });
          setLocation(null);
        }
      } else {
        toast.error(response.message);
      }

      setIsResumeUploading(false);
    }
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
  };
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
