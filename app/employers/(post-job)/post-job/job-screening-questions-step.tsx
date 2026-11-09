"use client";

import { CirclePlay, Pencil, Plus, Trash2 } from "lucide-react";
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
} from "@/components/ui";

import {
  createJobScreeningQuestion,
  deleteJobScreeningQuestion,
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
  getApiMessage,
  getJobScreeningIdealAnswerLabel,
  getJobScreeningQuestionPayload,
} from "@/lib/utils";
import { JobScreeningQuestionModal } from "./job-screening-question-modal";
import { JobScreeningSimulation } from "./job-screening-simulation";
import { PostJobStepHeader } from "./post-job-step-header";

interface ScreeningQuestionModalState {
  defaultValues: JobScreeningQuestion;
  index?: number;
}

interface JobScreeningQuestionsStepProps {
  jobId: string | null;
  onSimulationChange: (isSimulating: boolean) => void;
}

export function JobScreeningQuestionsStep({
  jobId,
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

  const changeSimulationQuestions = (
    questions: JobScreeningQuestion[] | null,
  ) => {
    setSimulationQuestions(questions);
    onSimulationChange(Boolean(questions));
  };

  useEffect(() => () => onSimulationChange(false), [onSimulationChange]);

  /**
   * Creates the question, then deletes the version it replaces, since an
   * update can't clear values. A failed delete rolls the new question back.
   */
  const saveQuestion = async (question: JobScreeningQuestion) => {
    if (!jobId) {
      toast.error(DEFAULT_API_ERROR_MESSAGE);
      return false;
    }

    const response = await createJobScreeningQuestion(
      jobId,
      getJobScreeningQuestionPayload(question),
    );

    if (!response.success || !response.data) {
      toast.error(getApiMessage(response) || DEFAULT_API_ERROR_MESSAGE);
      return false;
    }

    const { jobScreeningQuestionId } = response.data;
    const index = modalState?.index;
    const replacedId =
      index === undefined
        ? null
        : getValues(`screeningQuestions.${index}.jobScreeningQuestionId`);

    if (replacedId) {
      const deleteResponse = await deleteJobScreeningQuestion(replacedId);

      if (!deleteResponse.success) {
        await deleteJobScreeningQuestion(jobScreeningQuestionId);
        toast.error(getApiMessage(deleteResponse) || DEFAULT_API_ERROR_MESSAGE);
        return false;
      }
    }

    const savedQuestion = { ...question, jobScreeningQuestionId };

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
        description="Help identify the most qualified applicants by asking targeted questions. Applicants must answer every question."
      />

      <section
        aria-label="Add a screening question"
        className="flex flex-col gap-3"
      >
        <h3 className="text-label-md font-semibold text-foreground">
          Start from a ready-made question
        </h3>
        <ul className="flex flex-wrap gap-2">
          {Object.values(JobScreeningQuestionTemplateEnum).map((template) => (
            <li key={template}>
              <Button
                variant="ghost"
                size="sm"
                className="rounded-full"
                leadingIcon={<Plus className="size-3.5" />}
                disabled={
                  template !== JobScreeningQuestionTemplateEnum.CUSTOM &&
                  addedTemplates.has(template)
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

      {fields.length > 0 ? (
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
