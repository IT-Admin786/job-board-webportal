import Image from "next/image";
import Link from "next/link";

import { ImagePlaceholder } from "@/components/common";

import { PATHS } from "@/lib/constants";
import { capitalize } from "@/lib/utils";

type JobCategory = {
    imageURL?: string | null;
    jobCategoryId: string;
    name: string;
    deactivatedAt?: string | null;
};
interface JobCategoryCardProps {
    category: JobCategory;
}

export async function JobCategoryCard({ category }: JobCategoryCardProps) {
    return (
        <Link
            href={{ pathname: PATHS.JOBS.LIST, query: { category: category.jobCategoryId } }}
            className="flex flex-col gap-2 items-center text-card-foreground"
        >
            <div className="w-full  flex flex-col gap-1 items-center text-center">
                {category.imageURL ? (
                    <Image
                        src={category.imageURL}
                        alt={category.name}
                        width={192}
                        height={192}
                        className="size-48 rounded-full object-cover"
                    />
                ) : (
                    <ImagePlaceholder className="w-full rounded-full aspect-square" aria-label={category.name} />
                )}

                {/* Category Info */}
                <h3 className="font-semibold text-md whitespace-normal">{capitalize(category.name)}</h3>
            </div>
        </Link>
    );
}
