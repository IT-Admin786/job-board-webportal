"use client";

import {
  Check,
  ChevronDown,
  CirclePlay,
  Lightbulb,
  Pencil,
  Plus,
  RefreshCw,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import { toast } from "sonner";

import { ConfirmModal, Select, SwitchInput } from "@/components/common";
import { Badge, Button, Skeleton } from "@/components/ui";

import {
  createJobScreeningQuestion,
  deleteJobScreeningQuestion,
  getScreeningQuestionCategories,
  updateJobScreeningQuestion,
} from "@/lib/api";
import {
  DEFAULT_API_ERROR_MESSAGE,
  JOB_SCREENING_QUESTION_TEMPLATE_LABELS,
  JOB_SCREENING_RESPONSE_TYPE_ICONS,
  JOB_SCREENING_RESPONSE_TYPE_LABELS,
} from "@/lib/constants";
import {
  ApiScreeningQuestionCategory,
  JobScreeningQuestion,
  JobScreeningQuestions,
  jobScreeningQuestionTemplates,
} from "@/lib/schemas";
import {
  JobScreeningQuestionsDraft,
  JobScreeningQuestionTemplateEnum,
  SelectOption,
} from "@/lib/types";
import { getApiMessage, getJobScreeningQuestionPayload } from "@/lib/utils";
import { useApiSelect, useSuggestedScreeningQuestions } from "@/hooks";
import { JobScreeningQuestionModal } from "./job-screening-question-modal";
import { JobScreeningSimulation } from "./job-screening-simulation";
import { PostJobStepHeader } from "./post-job-step-header";
import { useJobProfileScreeningQuestionsDraft } from "./use-job-profile-screening-questions-draft";

const toCategoryOption = (
  category: ApiScreeningQuestionCategory,
): SelectOption => ({
  value: category.screeningQuestionCategoryId,
  label: category.name,
});

interface ScreeningQuestionModalState {
  defaultValues: JobScreeningQuestion;
  index?: number;
}

interface ScreeningQuestionSuggestion {
  key: string;
  question: string;
  isAdded: boolean;
  defaultValues: JobScreeningQuestion;
}

interface JobScreeningQuestionsStepProps {
  jobId: string | null;
  jobProfileId?: string | null;
  /** What the current questions were drafted for; null when not drafted. */
  draft: JobScreeningQuestionsDraft | null;
  onDraft: (draft: JobScreeningQuestionsDraft) => void;
  onSimulationChange: (isSimulating: boolean) => void;
}

export function JobScreeningQuestionsStep({
  jobId,
  jobProfileId,
  draft,
  onDraft,
  onSimulationChange,
}: JobScreeningQuestionsStepProps) {
  const { control, getValues } = useFormContext<JobScreeningQuestions>();
  const { fields, append, update, remove, replace } = useFieldArray({
    control,
    name: "screeningQuestions",
    keyName: "fieldKey",
  });
  const [modalState, setModalState] =
    useState<ScreeningQuestionModalState | null>(null);
  const [removingIndex, setRemovingIndex] = useState<number | null>(null);
  const [togglingIndex, setTogglingIndex] = useState<number | null>(null);
  const [simulationQuestions, setSimulationQuestions] = useState<
    JobScreeningQuestion[] | null
  >(null);
  const [selectedCategory, setSelectedCategory] = useState<SelectOption | null>(
    null,
  );
  const [isRedraftConfirmOpen, setIsRedraftConfirmOpen] = useState(false);
  const {
    selectOptions: categoryOptions,
    debouncedSearch: categorySearch,
    setSearch: setCategorySearch,
    onScroll: onCategoryListScroll,
  } = useApiSelect<ApiScreeningQuestionCategory>({
    queryKey: ["employer-screening-question-categories"],
    fetchFunction: getScreeningQuestionCategories,
    objectToSelectOption: toCategoryOption,
  });
  const {
    suggestions,
    hasMoreSuggestions,
    isLoadingMoreSuggestions,
    loadMoreSuggestions,
  } = useSuggestedScreeningQuestions(selectedCategory?.value?.toString());
  const { isDrafting, hasProfileChanged, redraftWithProfile } =
    useJobProfileScreeningQuestionsDraft({
      jobId,
      jobProfileId,
      draft,
      onDraft,
      replace,
    });

  const changeSimulationQuestions = (
    questions: JobScreeningQuestion[] | null,
  ) => {
    setSimulationQuestions(questions);
    onSimulationChange(Boolean(questions));
  };

  useEffect(() => () => onSimulationChange(false), [onSimulationChange]);

  /**
   * Updates a saved question in place, so its wording can stay the same; the
   * payload sends every value, which replaces the old options and answers. A
   * new question is created.
   */
  const saveQuestion = async (question: JobScreeningQuestion) => {
    if (!jobId) {
      toast.error(DEFAULT_API_ERROR_MESSAGE);
      return false;
    }

    const index = modalState?.index;
    const savedId =
      index === undefined
        ? null
        : getValues(`screeningQuestions.${index}.jobScreeningQuestionId`);
    const payload = getJobScreeningQuestionPayload(question);
    const response = savedId
      ? await updateJobScreeningQuestion(savedId, payload)
      : await createJobScreeningQuestion(jobId, payload);

    if (!response.success || !response.data) {
      toast.error(getApiMessage(response) || DEFAULT_API_ERROR_MESSAGE);
      return false;
    }

    const savedQuestion = {
      ...question,
      jobScreeningQuestionId: response.data.jobScreeningQuestionId,
    };

    if (index === undefined) {
      append(savedQuestion);
    } else {
      update(index, savedQuestion);
    }

    return true;
  };

  const removeQuestion = async (index: number) => {
    const questionId = getValues(
      `screeningQuestions.${index}.jobScreeningQuestionId`,
    );

    if (questionId) {
      setRemovingIndex(index);
      const response = await deleteJobScreeningQuestion(questionId);
      setRemovingIndex(null);

      if (!response.success) {
        toast.error(getApiMessage(response) || DEFAULT_API_ERROR_MESSAGE);
        return;
      }
    }

    remove(index);
  };

  const toggleEssential = async (index: number, isEssential: boolean) => {
    const question = {
      ...getValues(`screeningQuestions.${index}`),
      isEssential,
    };

    if (question.jobScreeningQuestionId) {
      setTogglingIndex(index);
      const response = await updateJobScreeningQuestion(
        question.jobScreeningQuestionId,
        getJobScreeningQuestionPayload(question),
      );
      setTogglingIndex(null);

      if (!response.success) {
        toast.error(getApiMessage(response) || DEFAULT_API_ERROR_MESSAGE);
        return;
      }
    }

    update(index, question);
  };

  const isMutatingQuestion = removingIndex !== null || togglingIndex !== null;
  const addedScreeningQuestionIds = new Set(
    fields.map(({ screeningQuestionId }) => screeningQuestionId),
  );
  const addedQuestions = new Set(fields.map(({ question }) => question));
  const visibleSuggestions: ScreeningQuestionSuggestion[] = suggestions.map(
    ({ screeningQuestionId, question }) => ({
      key: screeningQuestionId,
      question: question.question,
      isAdded:
        addedScreeningQuestionIds.has(screeningQuestionId) ||
        addedQuestions.has(question.question),
      defaultValues: question,
    }),
  );

  if (simulationQuestions) {
    return (
      <JobScreeningSimulation
        questions={simulationQuestions}
        onExit={() => changeSimulationQuestions(null)}
      />
    );
  }

  return (
    <>
      <PostJobStepHeader
        title="Screening Questions"
        description="We added questions suited to this role. Help identify the most qualified applicants by asking targeted questions. Applicants must answer every question."
      />

      {isDrafting ? (
        <JobScreeningQuestionsSkeleton />
      ) : fields.length > 0 ? (
        <section aria-label="Added questions" className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-heading-sm font-semibold text-foreground">
              Added Questions
              <Badge tone="primary">{fields.length}</Badge>
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              {hasProfileChanged && suggestions && (
                <Button
                  variant="tertiary"
                  size="sm"
                  leadingIcon={
                    <RefreshCw className="size-4" aria-hidden="true" />
                  }
                  disabled={isMutatingQuestion}
                  onClick={() => setIsRedraftConfirmOpen(true)}
                >
                  Regenerate with new job profile
                </Button>
              )}
              <Button
                variant="secondary"
                size="sm"
                leadingIcon={<CirclePlay className="size-4" />}
                onClick={() =>
                  changeSimulationQuestions(getValues("screeningQuestions"))
                }
              >
                Try out your questions
              </Button>
            </div>
          </div>

          <ul className="flex flex-col gap-2">
            {fields.map(({ fieldKey, ...question }, index) => {
              const ResponseTypeIcon =
                JOB_SCREENING_RESPONSE_TYPE_ICONS[question.responseType];

              return (
                <li
                  key={fieldKey}
                  className="overflow-hidden rounded-lg border border-border bg-card"
                >
                  <div className="flex items-center gap-3 bg-primary-subtle py-1 pr-2 pl-4">
                    <p
                      className="flex min-w-0 flex-1 gap-2 text-body-md font-semibold text-primary"
                      title={question.question}
                    >
                      <span className="shrink-0">Q{index + 1}.</span>
                      <span className="truncate">{question.question}</span>
                    </p>
                    <div className="flex shrink-0 gap-1">
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        className="border-transparent hover:bg-card"
                        aria-label={`Edit question ${index + 1}`}
                        disabled={isMutatingQuestion}
                        onClick={() =>
                          setModalState({ defaultValues: question, index })
                        }
                      >
                        <Pencil className="size-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        className="border-transparent hover:bg-card hover:text-destructive"
                        aria-label={`Remove question ${index + 1}`}
                        loading={removingIndex === index}
                        disabled={isMutatingQuestion}
                        onClick={() => removeQuestion(index)}
                      >
                        <Trash2 className="size-3.5" />
                      </Button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-3 px-4 py-1.5">
                    <Badge
                      icon={
                        <ResponseTypeIcon
                          className="size-3"
                          aria-hidden="true"
                        />
                      }
                    >
                      {
                        JOB_SCREENING_RESPONSE_TYPE_LABELS[
                          question.responseType
                        ]
                      }
                    </Badge>
                    <SwitchInput
                      endLabel="Essential"
                      switchContainerClassName="text-caption"
                      aria-label={`Question ${index + 1} is essential`}
                      className="w-fit shrink-0"
                      checked={question.isEssential}
                      disabled={isMutatingQuestion}
                      onCheckedChange={(checked) =>
                        toggleEssential(index, checked)
                      }
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ) : (
        <p className="rounded-lg border border-dashed border-border p-6 text-center text-body-sm text-muted-foreground">
          No screening questions yet. Questions are optional, so you can
          continue without adding any.
        </p>
      )}

      <section
        aria-labelledby="suggested-questions-title"
        className="mt-4 flex flex-col gap-4 rounded-xl bg-muted p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary-subtle text-primary">
              <Lightbulb className="size-5" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-0.5">
              <h3
                id="suggested-questions-title"
                className="text-heading-sm font-semibold text-foreground"
              >
                Suggested Questions
              </h3>
              <p className="text-body-sm text-muted-foreground">
                Pick a ready-made question or write your own.
              </p>
            </div>
          </div>
          {(categoryOptions.length > 0 || categorySearch) && (
            <Select
              items={categoryOptions}
              value={selectedCategory}
              placeholder="All categories"
              emptyText="No categories found"
              disabled={isDrafting}
              comboInputProps={{
                "aria-label": "Question category",
                className: "w-full sm:w-64",
              }}
              comboboxListProps={{ onScroll: onCategoryListScroll }}
              onInputValueChange={setCategorySearch}
              onValueChange={setSelectedCategory}
            />
          )}
        </div>
        <ul className="flex flex-wrap gap-2">
          {visibleSuggestions.map((suggestion) => (
            <li key={suggestion.key}>
              <Button
                variant="ghost"
                size="sm"
                className="h-auto rounded-full border-dashed bg-card py-1.5 text-left whitespace-normal text-foreground hover:border-primary hover:bg-primary-subtle hover:text-primary"
                leadingIcon={
                  suggestion.isAdded ? (
                    <Check className="size-3.5 shrink-0" />
                  ) : (
                    <Plus className="size-3.5 shrink-0" />
                  )
                }
                disabled={isDrafting || suggestion.isAdded}
                onClick={() =>
                  setModalState({ defaultValues: suggestion.defaultValues })
                }
              >
                {suggestion.question}
              </Button>
            </li>
          ))}
          <li>
            <Button
              variant="tertiary"
              size="sm"
              className="rounded-full"
              leadingIcon={<Pencil className="size-3.5" />}
              disabled={isDrafting}
              onClick={() =>
                setModalState({
                  defaultValues: {
                    ...jobScreeningQuestionTemplates[
                      JobScreeningQuestionTemplateEnum.CUSTOM
                    ],
                    template: JobScreeningQuestionTemplateEnum.CUSTOM,
                  },
                })
              }
            >
              {
                JOB_SCREENING_QUESTION_TEMPLATE_LABELS[
                  JobScreeningQuestionTemplateEnum.CUSTOM
                ]
              }
            </Button>
          </li>
        </ul>
        {hasMoreSuggestions && (
          <Button
            variant="tertiary"
            size="sm"
            className="self-start"
            trailingIcon={<ChevronDown className="size-4" aria-hidden="true" />}
            loading={isLoadingMoreSuggestions}
            onClick={() => loadMoreSuggestions()}
          >
            Show more
          </Button>
        )}
      </section>

      {modalState && (
        <JobScreeningQuestionModal
          isOpen
          onClose={() => setModalState(null)}
          defaultValues={modalState.defaultValues}
          isEdit={modalState.index !== undefined}
          onSave={saveQuestion}
        />
      )}

      <ConfirmModal
        isOpen={isRedraftConfirmOpen}
        onClose={() => setIsRedraftConfirmOpen(false)}
        title="Regenerate screening questions?"
        description="Every question on this job, including ones you added or edited, is replaced with the new job profile's questions."
        variant="destructive"
        confirmLabel="Regenerate"
        onConfirm={() => {
          setIsRedraftConfirmOpen(false);
          redraftWithProfile();
        }}
      />
    </>
  );
}

function JobScreeningQuestionsSkeleton() {
  return (
    <div className="flex flex-col gap-3" aria-busy="true">
      <span className="sr-only">Adding screening questions...</span>
      <Skeleton className="h-5 w-40" />
      <Skeleton className="h-48 w-full rounded-lg" />
    </div>
  );
}
