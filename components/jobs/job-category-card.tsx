import Link from "next/link";

import { PATHS } from "@/lib/constants";
import { capitalize, slugify } from "@/lib/utils";

interface JobCategory {
    imageURL?: string | null;
    jobCategoryId: string;
    name: string;
    deactivatedAt?: string | null;
}

export async function JobCategoryCard({ category }: { category: JobCategory }) {
    return (
        <Link
            href={{ pathname: PATHS.JOBS.LIST, query: { category: slugify(category.name) } }}
            className="flex flex-col gap-2 items-center text-card-foreground"
        >
            <img
                src={category.imageURL ?? "/images/category-fallback.jpg"}
                alt={category.name}
                className="size-48 rounded-full"
            />

            {/* Category Info */}
            <div className="flex flex-col gap-1 items-center text-center w-3/10">
                <h3 className="font-semibold text-md whitespace-normal">{capitalize(category.name)}</h3>
            </div>
        </Link>
    );
}
