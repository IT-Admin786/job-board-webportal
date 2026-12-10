import { ArrowRight, Globe, MapPin, School, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Avatar, Badge, Button, Card } from "@/components/ui";

import {
    FALLBACK_VALUE,
    SCHOOL_LEVEL_LABELS,
    SCHOOL_SECTOR_LABELS,
    SCHOOL_SECTOR_TONES,
    SCHOOL_TYPE_LABELS,
} from "@/lib/constants";
import type { ApiSchoolPublic } from "@/lib/schemas";
import {
    formatStudentCount,
    getSchoolDetailLink,
    getSchoolLocationLabel,
    getSchoolOpenJobsLink,
    pluralize,
} from "@/lib/utils";

interface SchoolCardProps {
    school: ApiSchoolPublic;
}

export function SchoolCard({ school }: SchoolCardProps) {
    const titleId = `school-${school.schoolId}`;
    const isHiring = school.openJobsCount > 0;

    return (
        <Card
            padded="none"
            interactive
            aria-labelledby={titleId}
            className="flex h-full flex-col overflow-hidden"
        >
            <div className="relative">
                {school.coverImageUrl ? (
                    <Image
                        src={school.coverImageUrl}
                        alt={`${school.name} campus`}
                        width={640}
                        height={320}
                        unoptimized
                        className="h-32 w-full border-b border-border object-cover"
                    />
                ) : (
                    <div
                        className="flex h-32 items-center justify-end overflow-hidden border-b border-border bg-linear-to-br from-primary-50 to-primary-100 pr-6"
                        aria-hidden="true"
                    >
                        <School className="size-24 -rotate-12 text-primary-500/15" />
                    </div>
                )}

                {isHiring && (
                    <Badge
                        tone="success"
                        icon={<Sparkles size={12} aria-hidden="true" />}
                        className="absolute right-3 top-3 shadow-sm"
                    >
                        Hiring now
                    </Badge>
                )}

                <Avatar
                    name={school.name}
                    imageUrl={school.logoUrl ?? undefined}
                    size={48}
                    className="absolute -bottom-6 left-4 bg-primary-subtle text-primary ring-4 ring-card"
                />
            </div>

            <div className="flex flex-1 flex-col gap-3 px-4 pb-4 pt-9">
                <header className="flex flex-col gap-0.5">
                    <h2
                        id={titleId}
                        className="line-clamp-1 text-heading-sm font-semibold text-foreground"
                    >
                        <Link
                            href={getSchoolDetailLink(school.slug)}
                            className="hover:text-primary hover:underline"
                        >
                            {school.name}
                        </Link>
                    </h2>
                    {school.district?.name && (
                        <p className="line-clamp-1 text-body-sm text-muted-foreground">
                            {school.district.name}
                        </p>
                    )}
                </header>

                <p className="inline-flex items-center gap-1 text-body-sm text-muted-foreground">
                    <MapPin size={16} aria-hidden="true" />
                    {getSchoolLocationLabel(school)}
                </p>

                {school.description && (
                    <p className="line-clamp-2 text-body-sm text-muted-foreground">
                        {school.description}
                    </p>
                )}

                {(school.sector || school.type || school.levels.length > 0) && (
                    <ul
                        className="flex flex-wrap gap-2"
                        aria-label="School sector, type and levels"
                    >
                        {school.sector && (
                            <li>
                                <Badge tone={SCHOOL_SECTOR_TONES[school.sector]}>
                                    {SCHOOL_SECTOR_LABELS[school.sector]}
                                </Badge>
                            </li>
                        )}
                        {school.type && (
                            <li>
                                <Badge>{SCHOOL_TYPE_LABELS[school.type]}</Badge>
                            </li>
                        )}
                        {school.levels.map((level) => (
                            <li key={level}>
                                <Badge>{SCHOOL_LEVEL_LABELS[level]}</Badge>
                            </li>
                        ))}
                    </ul>
                )}

                <dl className="mt-auto grid grid-cols-2 gap-3 border-t border-border pt-3">
                    <div className="flex flex-col">
                        <dt className="text-caption text-muted-foreground">Students</dt>
                        <dd className="text-body-md font-semibold text-foreground">
                            {school.studentCount
                                ? formatStudentCount(school.studentCount)
                                : FALLBACK_VALUE}
                        </dd>
                    </div>
                    <div className="flex flex-col">
                        <dt className="text-caption text-muted-foreground">Open roles</dt>
                        <dd
                            className={
                                isHiring
                                    ? "text-body-md font-semibold text-success-600"
                                    : "text-body-md font-semibold text-muted-foreground"
                            }
                        >
                            {isHiring ? school.openJobsCount : "None right now"}
                        </dd>
                    </div>
                </dl>

                <footer className="flex items-center gap-2">
                    {isHiring ? (
                        <Button
                            href={getSchoolOpenJobsLink(school.slug)}
                            variant="secondary"
                            size="sm"
                            className="flex-1"
                            aria-label={`View open roles at ${school.name}`}
                        >
                            View{" "}
                            {pluralize({
                                length: school.openJobsCount,
                                singular: "open role",
                                plural: "open roles",
                                showCount: true,
                                empty: "No open roles",
                            })}
                            <ArrowRight size={16} aria-hidden="true" />
                        </Button>
                    ) : (
                        <Button
                            href={getSchoolDetailLink(school.slug)}
                            variant="secondary"
                            size="sm"
                            className="flex-1"
                            aria-label={`View ${school.name} profile`}
                        >
                            View school profile
                            <ArrowRight size={16} aria-hidden="true" />
                        </Button>
                    )}

                    {school.website && (
                        <a
                            href={school.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Visit ${school.name} website (opens in a new tab)`}
                            className="inline-flex size-control-sm items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                        >
                            <Globe size={16} aria-hidden="true" />
                        </a>
                    )}
                </footer>
            </div>
        </Card>
    );
}
