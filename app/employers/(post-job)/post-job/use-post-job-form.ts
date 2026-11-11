import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useForm, UseFormReturn } from "react-hook-form";
import { toast } from "sonner";

import { useStepper } from "@/components/context";

import {
  createEmployerJob,
  getEmployerSchool,
  updateEmployerJob,
} from "@/lib/api";
import { DEFAULT_API_ERROR_MESSAGE, PATHS } from "@/lib/constants";
import {
  ApiEmployerJob,
  ApiEmployerSchool,
  JobCompensation,
  jobCompensationDefaultValues,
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
  getEmployerJobDescriptionPayload,
  getEmployerJobDetailsPayload,
  getEmployerJobPayload,
  getJobAddressFromSchool,
} from "@/lib/utils";

function applySchoolAddress(
  detailForm: UseFormReturn<JobDetails>,
  address: ApiEmployerSchool["address"],
) {
  if (!address) return;

  detailForm.setValue("isSchoolAddress", true);
  detailForm.setValue("address", getJobAddressFromSchool(address), {
    shouldValidate: true,
  });
}

export function usePostJobForm() {
  const router = useRouter();
  const { step, setStep } = useStepper();
  const [savedJob, setSavedJob] = useState<ApiEmployerJob | null>(null);
  const [publishedAt, setPublishedAt] = useState<Date | null>(null);
  const [postMessage, setPostMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);
  const [profileOption, setProfileOption] = useState<SelectOption | null>(null);
  const [categoryOption, setCategoryOption] = useState<SelectOption | null>(
    null,
  );
  /** Address last sent, so an unchanged one isn't saved again as a new row. */
  const savedAddressRef = useRef<string | null>(null);

  const detailForm = useForm<JobDetails>({
    resolver: zodResolver(jobDetailsSchema),
    defaultValues: jobDetailsDefaultValues,
  });

  const { data: school, isPending: isSchoolLoading } = useQuery({
    queryKey: ["employer-school"],
    queryFn: async () => {
      const response = await getEmployerSchool();

      return response.success ? (response.data ?? null) : null;
    },
  });

  const compensationForm = useForm<JobCompensation>({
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

  /** Saves with the job details, leaving out an address that was already sent. */
  const saveWithDetails = async (
    getPayload: (
      detailsPayload: Record<string, unknown>,
    ) => Record<string, unknown>,
  ) => {
    const { address, ...detailsPayload } = getEmployerJobDetailsPayload(
      jobDetailsSchema.parse(detailForm.getValues()),
    );
    const serializedAddress = address ? JSON.stringify(address) : null;
    const isAddressSaved = serializedAddress === savedAddressRef.current;
    const isSaved = await saveJob(
      getPayload(
        isAddressSaved ? detailsPayload : { ...detailsPayload, address },
      ),
    );

    if (isSaved) {
      savedAddressRef.current = serializedAddress;
    }

    return isSaved;
  };

  const saveDetails = async () => {
    if (!(await isFormValid(detailForm))) return false;

    return saveWithDetails((detailsPayload) => detailsPayload);
  };

  const saveCompensation = async () => {
    if (!(await isFormValid(compensationForm))) return false;

    return saveJob(jobCompensationSchema.parse(compensationForm.getValues()));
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

  const saveDraft = async () => {
    const isSaved = await withSaving(() => saveStep(step));

    if (isSaved) {
      toast.success("Job saved as a draft.");
      router.push(PATHS.EMPLOYER.DASHBOARD);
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

  const postAnotherJob = () => {
    detailForm.reset(jobDetailsDefaultValues);
    compensationForm.reset(jobCompensationDefaultValues);
    descriptionForm.reset(jobDescriptionDefaultValues);
    screeningForm.reset(jobScreeningQuestionsDefaultValues);
    setProfileOption(null);
    setCategoryOption(null);
    setSavedJob(null);
    setPublishedAt(null);
    setPostMessage("");
    savedAddressRef.current = null;
    applySchoolAddress(detailForm, school?.address);
    setStep(PostJobStepEnum.DETAILS);
  };

  useEffect(() => {
    applySchoolAddress(detailForm, school?.address);
  }, [school, detailForm]);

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
    categoryOption,
    setCategoryOption,
    school,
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
