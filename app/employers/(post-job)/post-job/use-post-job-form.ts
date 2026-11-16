import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { addDays, startOfToday } from "date-fns";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useForm, UseFormReturn } from "react-hook-form";
import { toast } from "sonner";

import { useStepper } from "@/components/context";

import {
  createEmployerJob,
  getEmployerSchool,
  updateEmployerJob,
} from "@/lib/api";
import { DateFormat, DEFAULT_API_ERROR_MESSAGE, PATHS } from "@/lib/constants";
import {
  ApiEmployerJob,
  ApiEmployerSchool,
  JobCompensation,
  jobCompensationDefaultValues,
  JobCompensationInput,
  jobCompensationSchema,
  JobDescription,
  jobDescriptionDefaultValues,
  jobDescriptionSchema,
  JobDetails,
  jobDetailsDefaultValues,
  jobDetailsSchema,
  JobScreeningQuestions,
  jobScreeningQuestionsDefaultValues,
  jobScreeningQuestionsSchema,
} from "@/lib/schemas";
import { JobStatusEnum, PostJobStepEnum, SelectOption } from "@/lib/types";
import {
  getApiMessage,
  getEmployerJobCompensationPayload,
  getEmployerJobDescriptionPayload,
  getEmployerJobDetailsPayload,
  getEmployerJobPayload,
  getJobAddressFromSchool,
  safeDateFormat,
} from "@/lib/utils";
import { useSystemConfig } from "@/hooks";

export function usePostJobForm() {
  const router = useRouter();
  const { step, setStep } = useStepper();
  const [savedJob, setSavedJob] = useState<ApiEmployerJob | null>(null);
  const [publishedAt, setPublishedAt] = useState<Date | null>(null);
  const [postMessage, setPostMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);
  const [profileOption, setProfileOption] = useState<SelectOption | null>(null);
  /** While true, the job title follows the job profile and can't be edited. */
  const [isTitleSameAsProfile, setIsTitleSameAsProfile] =
    useState<boolean>(true);
  /** The chosen profile's category, which the job takes on the backend. */
  const [categoryLabel, setCategoryLabel] = useState<string | null>(null);
  const [pickedSchool, setPickedSchool] = useState<ApiEmployerSchool | null>(
    null,
  );
  /**
   * Schools the employer added during this posting. They are unverified, so
   * searches leave them out; kept here so they survive step changes.
   */
  const [addedSchools, setAddedSchools] = useState<ApiEmployerSchool[]>([]);
  /**
   * Location last sent, so an unchanged custom address isn't saved again as a
   * new row.
   */
  const savedLocationRef = useRef<string | null>(null);
  const jobExpiringSoonDays = useSystemConfig({
    key: "JOB_EXPIRING_SOON_DAYS",
  });

  const detailForm = useForm<JobDetails>({
    resolver: zodResolver(jobDetailsSchema),
    defaultValues: {
      ...jobDetailsDefaultValues,
      expiresAt: safeDateFormat(
        addDays(startOfToday(), Math.max(1, jobExpiringSoonDays)),
        DateFormat.DATE_IN_Y_M_D,
        "",
      ),
    },
  });

  const { data: school, isPending: isSchoolLoading } = useQuery({
    queryKey: ["employer-school"],
    queryFn: async () => {
      const response = await getEmployerSchool();

      return response.success ? (response.data ?? null) : null;
    },
  });

  const compensationForm = useForm<
    JobCompensationInput,
    unknown,
    JobCompensation
  >({
    resolver: zodResolver(jobCompensationSchema),
    defaultValues: jobCompensationDefaultValues,
  });

  const descriptionForm = useForm<JobDescription>({
    resolver: zodResolver(jobDescriptionSchema),
    defaultValues: jobDescriptionDefaultValues,
  });

  const screeningForm = useForm<JobScreeningQuestions>({
    resolver: zodResolver(jobScreeningQuestionsSchema),
    defaultValues: jobScreeningQuestionsDefaultValues,
  });

  /**
   * Validates through handleSubmit rather than trigger(), so the form counts as
   * submitted and re-validates on change, clearing each error once it's fixed.
   * handleSubmit also focuses the first invalid field that has a ref.
   */
  const isFormValid = (form: Pick<UseFormReturn, "handleSubmit">) =>
    new Promise<boolean>((resolve) =>
      form.handleSubmit(
        () => resolve(true),
        () => resolve(false),
      )(),
    );

  const saveJob = async (
    payload: Record<string, unknown>,
  ): Promise<boolean> => {
    const jobId = savedJob?.jobId;
    const response = jobId
      ? await updateEmployerJob(jobId, payload)
      : await createEmployerJob(payload);

    if (!response.success || !response.data) {
      toast.error(getApiMessage(response) || DEFAULT_API_ERROR_MESSAGE);
      return false;
    }

    setSavedJob(response.data);

    if (!jobId) {
      setPostMessage(getApiMessage(response));
    }

    return true;
  };

  /** Saves with the job details, leaving out a location that was already sent. */
  const saveWithDetails = async (
    getPayload: (
      detailsPayload: Record<string, unknown>,
    ) => Record<string, unknown>,
  ) => {
    const { address, useSchoolAddress, schoolId, ...detailsPayload } =
      getEmployerJobDetailsPayload(
        jobDetailsSchema.parse(detailForm.getValues()),
      );
    const location = useSchoolAddress
      ? { useSchoolAddress, schoolId }
      : { address };
    const serializedLocation = JSON.stringify(location);
    const isLocationSaved = serializedLocation === savedLocationRef.current;
    const isSaved = await saveJob(
      getPayload(
        isLocationSaved ? detailsPayload : { ...detailsPayload, ...location },
      ),
    );

    if (isSaved) {
      savedLocationRef.current = serializedLocation;
    }

    return isSaved;
  };

  const saveDetails = async () => {
    if (!(await isFormValid(detailForm))) return false;

    return saveWithDetails((detailsPayload) => detailsPayload);
  };

  const saveCompensation = async () => {
    if (!(await isFormValid(compensationForm))) return false;

    return saveJob(
      getEmployerJobCompensationPayload(
        jobCompensationSchema.parse(compensationForm.getValues()),
      ),
    );
  };

  const saveDescription = async () => {
    if (!(await isFormValid(descriptionForm))) return false;

    return saveJob(
      getEmployerJobDescriptionPayload(
        jobDescriptionSchema.parse(descriptionForm.getValues()),
      ),
    );
  };

  const STEP_FORMS = {
    [PostJobStepEnum.DETAILS]: detailForm,
    [PostJobStepEnum.COMPENSATION]: compensationForm,
    [PostJobStepEnum.DESCRIPTION]: descriptionForm,
    [PostJobStepEnum.SCREENING]: screeningForm,
  };

  /** Moves to the first step with invalid values; false when all are valid. */
  const goToFirstInvalidStep = async () => {
    for (const [formStep, form] of Object.entries(STEP_FORMS)) {
      if (!(await isFormValid(form))) {
        setStep(Number(formStep));
        toast.error("Fix the highlighted fields before you continue.");
        return true;
      }
    }

    return false;
  };

  const saveWholeJob = async (status?: JobStatusEnum) => {
    if (await goToFirstInvalidStep()) return false;

    return saveWithDetails((detailsPayload) =>
      getEmployerJobPayload(
        detailsPayload,
        jobCompensationSchema.parse(compensationForm.getValues()),
        jobDescriptionSchema.parse(descriptionForm.getValues()),
        status,
      ),
    );
  };

  const saveStep = async (stepToSave: number): Promise<boolean> => {
    switch (stepToSave) {
      case PostJobStepEnum.DETAILS:
        return saveDetails();
      case PostJobStepEnum.COMPENSATION:
        return saveCompensation();
      case PostJobStepEnum.DESCRIPTION:
        return saveDescription();
      case PostJobStepEnum.SCREENING:
        return isFormValid(screeningForm);
      case PostJobStepEnum.REVIEW:
        return saveWholeJob();
      default:
        return false;
    }
  };

  const withSaving = async (action: () => Promise<boolean>) => {
    setIsSaving(true);

    try {
      return await action();
    } catch {
      toast.error(DEFAULT_API_ERROR_MESSAGE);
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const goToStep = async (nextStep: number) => {
    if (nextStep < step) {
      setStep(nextStep);
      return;
    }

    const isSaved = await withSaving(() => saveStep(step));

    if (isSaved) {
      setStep(nextStep);
    }
  };

  const exitToListing = (message: string) => {
    toast.success(message);
    router.push(PATHS.EMPLOYER.JOBS);
  };

  const saveDraft = async () => {
    const isSaved = await withSaving(() => saveStep(step));

    if (isSaved) {
      exitToListing("Job saved as a draft.");
    }
  };

  const publishJob = async () => {
    const isPublished = await withSaving(() =>
      saveWholeJob(JobStatusEnum.OPEN),
    );

    if (isPublished) {
      setPublishedAt(new Date());
    }
  };

  const addSchool = (newSchool: ApiEmployerSchool) =>
    setAddedSchools((schools) => [newSchool, ...schools]);

  /** The school where the job is posted: the employer's own, or a picked one. */
  const locationSchool = school ?? pickedSchool;
  const schoolAddress = useMemo(
    () =>
      locationSchool?.address
        ? getJobAddressFromSchool(locationSchool.address)
        : null,
    [locationSchool],
  );

  /**
   * Starts on a school unless the employer's own school has no address. null
   * while loading. Only primitives are watched, so a refetch keeps the
   * employer's choice.
   */
  const startsAtSchool = isSchoolLoading
    ? null
    : !school || Boolean(school.address);
  const linkedSchoolId = school?.schoolId ?? null;

  const applyStartingSchool = () => {
    if (startsAtSchool === null) return;

    detailForm.setValue("isSchoolAddress", startsAtSchool);
    detailForm.setValue("schoolId", linkedSchoolId);
  };

  const postAnotherJob = () => {
    detailForm.reset();
    compensationForm.reset();
    descriptionForm.reset();
    screeningForm.reset();
    setProfileOption(null);
    setIsTitleSameAsProfile(true);
    setCategoryLabel(null);
    setPickedSchool(null);
    setSavedJob(null);
    setPublishedAt(null);
    setPostMessage("");
    savedLocationRef.current = null;
    applyStartingSchool();
    setStep(PostJobStepEnum.DETAILS);
  };

  useEffect(() => {
    if (startsAtSchool === null) return;

    detailForm.setValue("isSchoolAddress", startsAtSchool);
    detailForm.setValue("schoolId", linkedSchoolId);
  }, [startsAtSchool, linkedSchoolId, detailForm]);

  return {
    step,
    jobId: savedJob?.jobId ?? null,
    publishedJob: publishedAt ? savedJob : null,
    publishedAt,
    publishMessage: postMessage,
    isSaving,
    isSimulating,
    setIsSimulating,
    profileOption,
    setProfileOption,
    isTitleSameAsProfile,
    setIsTitleSameAsProfile,
    categoryLabel,
    setCategoryLabel,
    school,
    pickedSchool,
    setPickedSchool,
    addedSchools,
    addSchool,
    locationSchool,
    schoolAddress,
    isSchoolLoading,
    detailForm,
    compensationForm,
    descriptionForm,
    screeningForm,
    goToStep,
    saveDraft,
    publishJob,
    postAnotherJob,
  };
}
