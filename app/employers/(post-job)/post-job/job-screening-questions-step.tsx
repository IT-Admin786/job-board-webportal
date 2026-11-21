"use client";

import {
  ChevronDown,
  CirclePlay,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import { toast } from "sonner";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Badge,
  Button,
  Skeleton,
} from "@/components/ui";

import {
  createJobScreeningQuestion,
  deleteJobScreeningQuestion,
  updateJobScreeningQuestion,
} from "@/lib/api";
import {
  DEFAULT_API_ERROR_MESSAGE,
  JOB_SCREENING_QUESTION_TEMPLATE_LABELS,
  JOB_SCREENING_RESPONSE_TYPE_LABELS,
} from "@/lib/constants";
import {
  JobScreeningQuestion,
  JobScreeningQuestions,
  jobScreeningQuestionTemplates,
} from "@/lib/schemas";
import { JobScreeningQuestionTemplateEnum } from "@/lib/types";
import {
  cn,
  getApiMessage,
  getJobScreeningIdealAnswerLabel,
  getJobScreeningQuestionPayload,
} from "@/lib/utils";
import { JobScreeningQuestionModal } from "./job-screening-question-modal";
import { JobScreeningSimulation } from "./job-screening-simulation";
import { JobTemplatePicker } from "./job-template-picker";
import { PostJobStepHeader } from "./post-job-step-header";
import { useJobScreeningTemplates } from "./use-job-screening-templates";

interface ScreeningQuestionModalState {
  defaultValues: JobScreeningQuestion;
  index?: number;
}

interface JobScreeningQuestionsStepProps {
  jobId: string | null;
  jobProfileId?: string | null;
  /** Template group the questions were drafted from; null until drafted. */
  draftedGroupId: string | null;
  onDraftGroup: (groupId: string) => void;
  onSimulationChange: (isSimulating: boolean) => void;
}

export function JobScreeningQuestionsStep({
  jobId,
  jobProfileId,
  draftedGroupId,
  onDraftGroup,
  onSimulationChange,
}: JobScreeningQuestionsStepProps) {
  const { control, getValues } = useFormContext<JobScreeningQuestions>();
  const { fields, append, update, remove } = useFieldArray({
    control,
    name: "screeningQuestions",
    keyName: "fieldKey",
  });
  const [modalState, setModalState] =
    useState<ScreeningQuestionModalState | null>(null);
  const [removingIndex, setRemovingIndex] = useState<number | null>(null);
  const [simulationQuestions, setSimulationQuestions] = useState<
    JobScreeningQuestion[] | null
  >(null);
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const {
    templateGroups,
    templateQuestions,
    isLoading,
    isApplying,
    applyGroup,
  } = useJobScreeningTemplates({
    jobId,
    jobProfileId,
    draftedGroupId,
    onDraftGroup,
    append,
    remove,
  });
  const isDrafting = isApplying || (isLoading && !draftedGroupId);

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

  const addedTemplates = new Set(fields.map(({ template }) => template));
  const addedTemplateIds = new Set(
    fields.map(
      ({ jobScreeningQuestionTemplateId }) => jobScreeningQuestionTemplateId,
    ),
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
        description="Our AI added questions suited to this role. Help identify the most qualified applicants by asking targeted questions. Applicants must answer every question."
      />

      <section
        aria-label="Add a screening question"
        className="flex flex-col gap-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-label-md font-semibold text-foreground">
            Start from a ready-made question
          </h3>
          {templateGroups.length > 0 && (
            <Button
              variant="tertiary"
              size="sm"
              aria-expanded={isPickerOpen}
              disabled={isDrafting}
              leadingIcon={<Sparkles className="size-4" aria-hidden="true" />}
              trailingIcon={
                <ChevronDown
                  className={cn(
                    "size-4 transition-transform motion-reduce:transition-none",
                    isPickerOpen && "rotate-180",
                  )}
                  aria-hidden="true"
                />
              }
              onClick={() => setIsPickerOpen((isOpen) => !isOpen)}
            >
              Switch AI template
            </Button>
          )}
        </div>
        {isPickerOpen && (
          <JobTemplatePicker
            templates={templateGroups}
            selectedId={draftedGroupId}
            description="Picking a template replaces the questions added from a template. Questions you wrote yourself stay."
            disabled={isDrafting}
            onSelect={applyGroup}
          />
        )}
        <ul className="flex flex-wrap gap-2">
          {templateQuestions.map((question) => (
            <li key={question.jobScreeningQuestionTemplateId}>
              <Button
                variant="ghost"
                size="sm"
                className="rounded-full"
                leadingIcon={<Plus className="size-3.5" />}
                disabled={
                  isDrafting ||
                  addedTemplateIds.has(question.jobScreeningQuestionTemplateId)
                }
                onClick={() => setModalState({ defaultValues: question })}
              >
                {question.question}
              </Button>
            </li>
          ))}
          {Object.values(JobScreeningQuestionTemplateEnum).map((template) => (
            <li key={template}>
              <Button
                variant="ghost"
                size="sm"
                className="rounded-full"
                leadingIcon={<Plus className="size-3.5" />}
                disabled={
                  isDrafting ||
                  (template !== JobScreeningQuestionTemplateEnum.CUSTOM &&
                    addedTemplates.has(template))
                }
                onClick={() =>
                  setModalState({
                    defaultValues: {
                      ...jobScreeningQuestionTemplates[template],
                      template,
                    },
                  })
                }
              >
                {JOB_SCREENING_QUESTION_TEMPLATE_LABELS[template]}
              </Button>
            </li>
          ))}
        </ul>
      </section>

      {isDrafting ? (
        <JobScreeningQuestionsSkeleton />
      ) : fields.length > 0 ? (
        <section aria-label="Added questions" className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-label-md font-semibold text-foreground">
              Added Questions ({fields.length})
            </h3>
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

          <Accordion
            type="multiple"
            className="rounded-lg border border-border px-4"
          >
            {fields.map(({ fieldKey, ...question }, index) => (
              <AccordionItem key={fieldKey} value={fieldKey}>
                <div className="relative">
                  <AccordionTrigger className="items-center hover:no-underline">
                    <span className="flex min-w-0 flex-1 flex-col items-start gap-1 pr-20">
                      <Badge>
                        {
                          JOB_SCREENING_RESPONSE_TYPE_LABELS[
                            question.responseType
                          ]
                        }
                      </Badge>
                      <span className="truncate text-body-md">
                        {question.question}
                      </span>
                    </span>
                  </AccordionTrigger>
                  <div className="absolute top-1/2 right-6 flex -translate-y-1/2 gap-1">
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      className="border-transparent"
                      aria-label={`Edit question ${index + 1}`}
                      disabled={removingIndex !== null}
                      onClick={() =>
                        setModalState({ defaultValues: question, index })
                      }
                    >
                      <Pencil className="size-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      className="border-transparent hover:text-destructive"
                      aria-label={`Remove question ${index + 1}`}
                      loading={removingIndex === index}
                      disabled={removingIndex !== null}
                      onClick={() => removeQuestion(index)}
                    >
                      <Trash2 className="size-3.5" />
                    </Button>
                  </div>
                </div>
                <AccordionContent>
                  <dl className="grid gap-3 pb-2 text-body-sm sm:grid-cols-2">
                    {question.options && (
                      <div className="sm:col-span-2">
                        <dt className="text-muted-foreground">Options</dt>
                        <dd className="font-medium">
                          {question.options.join(", ")}
                        </dd>
                      </div>
                    )}
                    <div>
                      <dt className="text-muted-foreground">Ideal Answer</dt>
                      <dd className="font-medium">
                        {getJobScreeningIdealAnswerLabel(question)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Deal Breaker</dt>
                      <dd className="font-medium">
                        {question.isEssential ? "Yes" : "No"}
                      </dd>
                    </div>
                  </dl>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      ) : (
        <p className="rounded-lg border border-dashed border-border p-6 text-center text-body-sm text-muted-foreground">
          No screening questions yet. Questions are optional, so you can
          continue without adding any.
        </p>
      )}

      {modalState && (
        <JobScreeningQuestionModal
          isOpen
          onClose={() => setModalState(null)}
          defaultValues={modalState.defaultValues}
          isEdit={modalState.index !== undefined}
          onSave={saveQuestion}
        />
      )}
    </>
  );
}

function JobScreeningQuestionsSkeleton() {
  return (
    <div className="flex flex-col gap-3" aria-busy="true">
      <span className="sr-only">AI is adding screening questions...</span>
      <Skeleton className="h-5 w-40" />
      <Skeleton className="h-48 w-full rounded-lg" />
    </div>
  );
}
