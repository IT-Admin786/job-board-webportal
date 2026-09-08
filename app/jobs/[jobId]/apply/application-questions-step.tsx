import { CommonSelect, InputWithLabel } from "@/components/common";
import { Badge, CardHeader, RadioGroup } from "@/components/ui";

import { EMPLOYER_QUESTIONS } from "@/lib/constants";

export function ApplicationQuestionsStep() {
    return (
        <>
            <div>
                <CardHeader className="text-heading-lg">
                    Employer Questions
                </CardHeader>
                <h3 className="text-muted-foreground">
                    Northstar Labs asks the following questions of all applicants.
                </h3>
            </div>
            <form className="flex flex-col gap-6 w-full">
                {EMPLOYER_QUESTIONS.map((question, index) => (
                    <div key={question.id} className="flex flex-col gap-2">
                        <div className="flex items-center justify-between gap-2">
                            <span className="text-body-md font-medium text-foreground">
                                {index + 1}. {question.prompt}
                                {question.optional ? null : (
                                    <span className="text-destructive" aria-hidden="true"> *</span>
                                )}
                            </span>
                            {question.optional ? (
                                <Badge tone="neutral">Optional</Badge>
                            ) : null}
                        </div>

                        {question.type === "select" && question.options ? (
                            <CommonSelect
                                options={question.options}
                                placeholder="Select an option"
                            />
                        ) : null}

                        {question.type === "single-choice" && question.options ? (
                            <RadioGroup
                                name={question.id}
                                legend={question.prompt}
                                hideLegend
                                options={question.options}
                            />
                        ) : null}

                        {question.type === "salary-range" ? (
                            <div className="flex items-end gap-4">
                                <InputWithLabel
                                    label="Minimum"
                                    inputProps={{
                                        inputMode: "numeric",
                                        placeholder: "$",
                                    }}
                                    containerClassName="flex-1"
                                />
                                <span className="pb-2.5 text-body-md text-muted-foreground" aria-hidden="true">
                                    to
                                </span>
                                <InputWithLabel
                                    label="Maximum"
                                    inputProps={{
                                        inputMode: "numeric",
                                        placeholder: "$",
                                    }}
                                    containerClassName="flex-1"
                                />
                            </div>
                        ) : null}

                        {question.helper ? (
                            <p className="text-caption text-muted-foreground">
                                {question.helper}
                            </p>
                        ) : null}
                    </div>
                ))}
            </form>
        </>
    )
}
