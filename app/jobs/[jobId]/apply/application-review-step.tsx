import { Button, Card, CardHeader, Checkbox } from "@/components/ui";

import { APPLICATION_PRIVACY_NOTICE, APPLICATION_REVIEW_SECTIONS } from "@/lib/constants";

export function ApplicationReviewStep() {
    return (
        <>
            <div>
                <CardHeader className="text-heading-lg">
                    Review Your Application
                </CardHeader>
                <h3 className="text-muted-foreground">
                    Please review all information before submitting.
                </h3>
            </div>
            <div className="flex flex-col gap-6 w-full">
                {APPLICATION_REVIEW_SECTIONS.map((section) => (
                    <Card
                        key={section.id}
                        as="section"
                    >
                        <div className="flex items-center justify-between gap-2">
                            <h4 className="text-body-md font-semibold text-foreground">
                                {section.title}
                            </h4>

                            <Button variant="link">Edit</Button>
                        </div>

                        <dl className="flex flex-col gap-1.5">
                            {section.rows.map((row) => (
                                <div key={row.label} className="flex items-center justify-between gap-2">
                                    <dt className="text-body-sm text-muted-foreground">{row.label}</dt>
                                    <dd className="text-body-sm font-medium text-foreground">{row.value}</dd>
                                </div>
                            ))}
                        </dl>
                    </Card>
                ))}

                <p className="text-caption text-muted-foreground">
                    {APPLICATION_PRIVACY_NOTICE}
                </p>

                <Checkbox label="I certify that the information provided is accurate and complete to the best of my knowledge. I understand that misrepresentation may result in withdrawal of any offer from Northstar Labs." />
            </div>
        </>
    )
}
