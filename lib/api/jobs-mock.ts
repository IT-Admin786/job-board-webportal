import { jobApiDataSchema } from "@/lib/schemas/jobs";
import { JobContractTypeEnum, JobLocationTypeEnum, JobPayCycleEnum } from "@/lib/types";

/** Mock data has no real API response behind it, so posted dates are unknown here. */
const JOB_RECORDS = [
  {
    jobId: "data-scientist-notion",
    slug: "data-scientist-notion",
    title: "Data Scientist",
    contractType: JobContractTypeEnum.FULL_TIME,
    locationType: JobLocationTypeEnum.HYBRID,
    minPay: 130000,
    maxPay: 175000,
    doNotDisclosePay: false,
    paymentCycle: JobPayCycleEnum.ANNUALLY,
    postedOn: null,
    featured: true,
  },
  {
    jobId: "senior-product-designer-figma",
    slug: "senior-product-designer-figma",
    title: "Senior Product Designer",
    contractType: JobContractTypeEnum.FULL_TIME,
    locationType: JobLocationTypeEnum.REMOTE,
    minPay: 140000,
    maxPay: 180000,
    doNotDisclosePay: false,
    paymentCycle: JobPayCycleEnum.ANNUALLY,
    postedOn: null,
    featured: true,
  },
  {
    jobId: "frontend-engineer-stripe",
    slug: "frontend-engineer-stripe",
    title: "Frontend Engineer",
    contractType: JobContractTypeEnum.FULL_TIME,
    locationType: JobLocationTypeEnum.ON_SITE,
    minPay: 135000,
    maxPay: 165000,
    doNotDisclosePay: false,
    paymentCycle: JobPayCycleEnum.ANNUALLY,
    postedOn: null,
    featured: true,
  },
  {
    jobId: "marketing-manager-airbnb",
    slug: "marketing-manager-airbnb",
    title: "Marketing Manager",
    contractType: JobContractTypeEnum.FULL_TIME,
    locationType: JobLocationTypeEnum.HYBRID,
    minPay: 110000,
    maxPay: 140000,
    doNotDisclosePay: false,
    paymentCycle: JobPayCycleEnum.ANNUALLY,
    postedOn: null,
    featured: true,
  },
];

export function getJobs() {
  return jobApiDataSchema.parse(JOB_RECORDS);
}
