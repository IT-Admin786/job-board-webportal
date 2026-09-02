import { FileUpload, InputWithLabel } from "@/components/common";
import { CardHeader } from "@/components/ui";

export function ApplicationResumeStep() {
    return (
        <>
            <div>
                <CardHeader className="text-heading-lg">
                    Resume &amp; Documents
                </CardHeader>
                <h3 className="text-muted-foreground">
                    Upload your resume and any supporting documents.
                </h3>
            </div>
            <form className="flex flex-col gap-4 w-full">
                <FileUpload
                    label="Resume"
                    description="PDF, DOCX up to 5MB"
                    accept=".pdf,.doc,.docx"
                    required
                />

                <FileUpload
                    label="Cover Letter"
                    description="PDF, DOCX up to 5MB"
                    accept=".pdf,.doc,.docx"
                />

                <InputWithLabel
                    label="Portfolio URL"
                    inputProps={{
                        type: "url",
                        placeholder: "https://",
                    }}
                    description="Optional"
                />
            </form>
        </>
    )
}
