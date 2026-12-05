import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { addDays, startOfToday } from "date-fns";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useForm, UseFormReturn, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { useStepper } from "@/components/context";

import {
  createEmployerJob,
  deleteJobScreeningQuestion,
  getEmployerJob,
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
  jobScreeningQuestionTemplates,
} from "@/lib/schemas";
import {
  JobBenefitEnum,
  JobScreeningQuestionTemplateEnum,
  JobStatusEnum,
  PostJobStepEnum,
  SelectOption,
} from "@/lib/types";
import {
  getApiMessage,
  getEmployerJobCompensationPayload,
  getEmployerJobDescriptionPayload,
  getEmployerJobDetailLink,
  getEmployerJobDetailsPayload,
  getEmployerJobPayload,
  getJobAddressFromSchool,
  getJobCompensationFromApi,
  getJobDetailsFromApi,
  getJobScreeningQuestionFromApi,
  safeDateFormat,
} from "@/lib/utils";
import { useSystemConfig } from "@/hooks";

/** Matches a saved question to the template it was added from, by its wording. */
const getQuestionTemplate = (question: string) =>
  Object.values(JobScreeningQuestionTemplateEnum).find(
    (template) =>
      template !== JobScreeningQuestionTemplateEnum.CUSTOM &&
      jobScreeningQuestionTemplates[template].question === question,
  );

const EMPLOYER_SCHOOL_QUERY_KEY = ["employer-school"];

const fetchEmployerSchool = async () => {
  const response = await getEmployerSchool();

  return response.success ? (response.data ?? null) : null;
};

/** Locations compare by what is sent, so an unchanged one isn't saved again. */
const getLocationKey = (details: JobDetails) => {
  const { address, useSchoolAddress, schoolId } =
    getEmployerJobDetailsPayload(details);

  return JSON.stringify(
    useSchoolAddress ? { useSchoolAddress, schoolId } : { address },
  );
};

/** Posts a new job, or finishes a draft when `editJobId` is given. */
export function usePostJobForm(editJobId?: string) {
  const router = useRouter();
  const queryClient = useQueryClient();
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
   * Benefits the current description draft was written with, kept here so
   * they survive step changes.
   */
  const [draftedBenefits, setDraftedBenefits] = useState<
    JobBenefitEnum[] | null
  >(null);
  /**
   * Location last sent, so an unchanged custom address isn't saved again as a
   * new row.
   */
  const savedLocationRef = useRef<string | null>(null);
  const [prefilledJobId, setPrefilledJobId] = useState<string | null>(null);
  /**
   * Set once a draft is filled in, so the effect's unstable dependencies
   * (such as setStep) re-running it don't reload the draft over the
   * employer's changes.
   */
  const prefilledJobIdRef = useRef<string | null>(null);
  const jobExpiringSoonDays = useSystemConfig({
    key: "JOB_EXPIRING_SOON_DAYS",
  });

  const getNewDetailValues = (): JobDetails => ({
    ...jobDetailsDefaultValues,
    expiresAt: safeDateFormat(
      addDays(startOfToday(), Math.max(1, jobExpiringSoonDays)),
      DateFormat.DATE_IN_Y_M_D,
      "",
    ),
  });

  const detailForm = useForm<JobDetails>({
    mode: "onChange",
    resolver: zodResolver(jobDetailsSchema),
    defaultValues: getNewDetailValues(),
  });

  const { data: school, isPending: isSchoolLoading } = useQuery({
    queryKey: EMPLOYER_SCHOOL_QUERY_KEY,
    queryFn: fetchEmployerSchool,
  });

  const compensationForm = useForm<
    JobCompensationInput,
    unknown,
    JobCompensation
  >({
    mode: "onChange",
    resolver: zodResolver(jobCompensationSchema),
    defaultValues: jobCompensationDefaultValues,
  });

  const descriptionForm = useForm<JobDescription>({
    mode: "onChange",
    resolver: zodResolver(jobDescriptionSchema),
    defaultValues: jobDescriptionDefaultValues,
  });

  const screeningForm = useForm<JobScreeningQuestions>({
    mode: "onChange",
    resolver: zodResolver(jobScreeningQuestionsSchema),
    defaultValues: jobScreeningQuestionsDefaultValues,
  });
  const screeningQuestions = useWatch({
    control: screeningForm.control,
    name: "screeningQuestions",
  });

  /**
   * Deletes every screening question, so the screening step adds the new job
   * profile's questions. Questions that fail to delete are kept.
   */
  const clearScreeningQuestions = async () => {
    const questions = screeningForm.getValues("screeningQuestions");
    const deleted = await Promise.all(
      questions.map(
        async ({ jobScreeningQuestionId }) =>
          !jobScreeningQuestionId ||
          (await deleteJobScreeningQuestion(jobScreeningQuestionId)).success,
      ),
    );
    const remaining = questions.filter((_, index) => !deleted[index]);

    screeningForm.setValue("screeningQuestions", remaining);

    if (remaining.length > 0) {
      toast.error("Some screening questions couldn't be removed. Try again.");
      return false;
    }

    return true;
  };

  /**
   * Validates through handleSubmit rather than trigger(), so the first invalid
   * field that has a ref gets focus.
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
    queryClient.invalidateQueries({ queryKey: ["employer-job", jobId] });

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
    const details = jobDetailsSchema.parse(detailForm.getValues());
    const { address, useSchoolAddress, schoolId, ...detailsPayload } =
      getEmployerJobDetailsPayload(details);
    const location = useSchoolAddress
      ? { useSchoolAddress, schoolId }
      : { address };
    const serializedLocation = getLocationKey(details);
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
    detailForm.reset(getNewDetailValues());
    compensationForm.reset(jobCompensationDefaultValues);
    descriptionForm.reset(jobDescriptionDefaultValues);
    screeningForm.reset(jobScreeningQuestionsDefaultValues);
    setProfileOption(null);
    setIsTitleSameAsProfile(true);
    setCategoryLabel(null);
    setPickedSchool(null);
    setDraftedBenefits(null);
    setSavedJob(null);
    setPublishedAt(null);
    setPostMessage("");
    savedLocationRef.current = null;
    applyStartingSchool();
    setStep(PostJobStepEnum.DETAILS);

    if (editJobId) {
      prefilledJobIdRef.current = null;
      router.replace(PATHS.EMPLOYER.POST_JOB);
    }
  };

  useEffect(() => {
    if (startsAtSchool === null || editJobId) return;

    detailForm.setValue("isSchoolAddress", startsAtSchool);
    detailForm.setValue("schoolId", linkedSchoolId);
  }, [startsAtSchool, linkedSchoolId, detailForm, editJobId]);

  /** Fills every step from the draft, once the employer's school is known. */
  useEffect(() => {
    if (!editJobId || prefilledJobIdRef.current === editJobId) return;

    let isCancelled = false;

    const loadDraft = async () => {
      const [jobResponse, employerSchool] = await Promise.all([
        getEmployerJob(editJobId),
        queryClient.fetchQuery({
          queryKey: EMPLOYER_SCHOOL_QUERY_KEY,
          queryFn: fetchEmployerSchool,
        }),
      ]);
      const job = jobResponse.data?.job;

      if (isCancelled) return;

      if (!jobResponse.success || !job) {
        toast.error(
          getApiMessage(jobResponse) || "This job couldn't be loaded.",
        );
        router.replace(PATHS.EMPLOYER.JOBS);
        return;
      }

      if (job.status !== JobStatusEnum.PENDING) {
        toast.error("Only draft jobs can be edited.");
        router.replace(getEmployerJobDetailLink(job.jobId));
        return;
      }

      const details = getJobDetailsFromApi(job, employerSchool);
      const screeningQuestions = (job.screeningQuestions ?? []).flatMap(
        (apiQuestion) => {
          const question = getJobScreeningQuestionFromApi(apiQuestion);

          return question
            ? [
                {
                  ...question,
                  template: getQuestionTemplate(question.question),
                },
              ]
            : [];
        },
      );
      const { profile } = job;

      detailForm.reset(details);
      compensationForm.reset(
        getJobCompensationFromApi(job, jobCompensationDefaultValues),
      );
      descriptionForm.reset({ description: job.description ?? "" });
      screeningForm.reset({ screeningQuestions });
      setProfileOption(
        profile ? { label: profile.name, value: profile.jobProfileId } : null,
      );
      setIsTitleSameAsProfile(profile?.name === job.title);
      setCategoryLabel(job.category?.name ?? profile?.category?.name ?? null);
      setSavedJob({
        jobId: job.jobId,
        title: job.title,
        slug: job.slug,
        status: job.status,
      });
      savedLocationRef.current = getLocationKey(
        jobDetailsSchema.safeParse(details).data ?? details,
      );
      setStep(PostJobStepEnum.DETAILS);
      prefilledJobIdRef.current = job.jobId;
      setPrefilledJobId(job.jobId);
    };

    loadDraft().catch(() => {
      if (isCancelled) return;

      toast.error(DEFAULT_API_ERROR_MESSAGE);
      router.replace(PATHS.EMPLOYER.JOBS);
    });

    return () => {
      isCancelled = true;
    };
  }, [
    editJobId,
    queryClient,
    router,
    setStep,
    detailForm,
    compensationForm,
    descriptionForm,
    screeningForm,
  ]);

  return {
    step,
    isEditing: Boolean(editJobId),
    isJobLoading: Boolean(editJobId) && prefilledJobId !== editJobId,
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
    draftedBenefits,
    setDraftedBenefits,
    hasScreeningQuestions: screeningQuestions.length > 0,
    clearScreeningQuestions,
    goToStep,
    saveDraft,
    publishJob,
    postAnotherJob,
  };
}
