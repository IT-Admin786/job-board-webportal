import Image from "next/image";

import { DetailRow } from "@/components/common";
import { JobCard } from "@/components/jobs";
import { Button, Card, CardHeader } from "@/components/ui";

import { PATHS } from "@/lib/constants";
import type { JobCardJob } from "@/lib/schemas/jobs";
import { JobContractTypeEnum, JobLocationTypeEnum, JobPayCycleEnum } from "@/lib/types";

const applicationData = {
    position: "Senior Frontend Engineer",
    company: "Northstar Labs",
    submittedDate: "July 24, 2025",
    referenceNo: "APP-2025-07-NL-4829"
};

const similarJobs: JobCardJob[] = [
    {
        jobId: "product-designer",
        slug: "product-designer",
        title: "Product Designer",
        contractType: JobContractTypeEnum.FULL_TIME,
        locationType: JobLocationTypeEnum.ON_SITE,
        minPay: 110000,
        maxPay: 135000,
        paymentCycle: JobPayCycleEnum.DAILY,
        postedOn: "2026-09-28",
        address: { city: "Brooklyn", stateCode: "NY" },
    },
    {
        jobId: "engineering-manager",
        slug: "engineering-manager",
        title: "Engineering Manager",
        contractType: JobContractTypeEnum.FULL_TIME,
        locationType: JobLocationTypeEnum.ON_SITE,
        minPay: 140000,
        maxPay: 170000,
        paymentCycle: JobPayCycleEnum.HOURLY,
        postedOn: "2026-09-27",
        address: { city: "Brooklyn", stateCode: "NY" },
    },
    {
        jobId: "ux-engineer",
        slug: "ux-engineer",
        title: "UX Engineer",
        contractType: JobContractTypeEnum.FULL_TIME,
        locationType: JobLocationTypeEnum.HYBRID,
        minPay: 105000,
        maxPay: 130000,
        paymentCycle: JobPayCycleEnum.ANNUALLY,
        postedOn: "2026-09-25",
        address: { city: "New York", stateCode: "NY" },
    },
];

const ApplicationConfirmation = () => {
    return (
        <>
            <main className="flex flex-col lg:flex-row lg:items-stretch justify-center items-center w-full max-w-content mx-auto gap-8 py-8 px-2">
                <Card className="flex flex-col gap-4 justify-center items-center p-2 w-full lg:w-4/10 lg:p-12" role="status">
                    <Image
                        src="/images/check-success.gif"
                        alt=""
                        aria-hidden="true"
                        width={100}
                        height={100}
                    />
                    <h1 className="text-heading-lg font-bold text-foreground">Application Submitted!</h1>
                    <p className="text-center text-sm">Your application for Senior Frontend Engineer at Northstar Labs has been received</p>
                    <Card className="w-full">
                        <dl>
                            <DetailRow label="Position" value={applicationData.position} variant="bold" />
                            <DetailRow label="Company" value={applicationData.company} variant="normal" />
                            <DetailRow label="Submitted" value={applicationData.submittedDate} variant="normal" />
                            <DetailRow label="Reference" value={applicationData.referenceNo} variant="link" />
                        </dl>
                    </Card>
                    <div className="flex flex-col gap-3 w-full">
                        <Button variant="primary" href="/">View Application Status</Button>
                        <Button variant="ghost" href={PATHS.JOBS.LIST}>Return to Job Search</Button>
                    </div>
                </Card>
                <section className="w-full lg:w-1/4 flex flex-col gap-6 justify-items-start">
                    <CardHeader aria-labelledby="similar-jobs-heading">Similar Jobs for You</CardHeader>
                    <ul className="grid grid-cols-2 lg:grid-cols-1 gap-2" role="list">
                        {similarJobs.map((job) => (
                            <li key={job.jobId}>
                                <JobCard job={job} variant="compact" />
                            </li>
                        ))}
                    </ul>
                </section>
            </main>
        </>
    )
}

export default ApplicationConfirmation
