"use client";

import { useState } from "react";

import {
    CandidateApplicationCard,
    CandidateApplicationCardSkeleton,
    CandidateApplicationStatusTabs,
} from "@/components/candidate";
import { Button, Card, Tabs, TabsContent } from "@/components/ui";

import {
    CANDIDATE_APPLICATION_TABS,
    DEFAULT_PAGE_LIMIT,
    PATHS,
} from "@/lib/constants";
import { CandidateApplicationTabValue, FilterOptionEnum } from "@/lib/types";
import { pluralize } from "@/lib/utils";
import { useCandidateApplications } from "@/hooks";

function isTabValue(value: string): value is CandidateApplicationTabValue {
    return CANDIDATE_APPLICATION_TABS.some((tab) => tab.value === value);
}

export function CandidateApplications() {
    const [tab, setTab] = useState<CandidateApplicationTabValue>(
        FilterOptionEnum.ALL,
    );
    const [page, setPage] = useState(1);
    const { applications, total, counts, isLoading, isError } =
        useCandidateApplications({ tab, page });

    const changeTab = (value: string) => {
        if (!isTabValue(value)) return;

        setTab(value);
        setPage(1);
    };

    const totalPages = Math.ceil(total / DEFAULT_PAGE_LIMIT);
    const firstShown = (page - 1) * DEFAULT_PAGE_LIMIT + 1;
    const lastShown = firstShown + applications.length - 1;
    const tabLabel = CANDIDATE_APPLICATION_TABS.find(
        ({ value }) => value === tab,
    )?.label;

    return (
        <main className="flex flex-col bg-muted">
            <Tabs value={tab} onValueChange={changeTab}>
                <header className="border-b border-border bg-card">
                    <div className="mx-auto flex w-full max-w-app flex-col gap-6 px-6 pt-8">
                        <div className="flex flex-wrap items-baseline gap-3">
                            <h1 className="text-heading-lg font-bold text-foreground">
                                My Applications
                            </h1>
                            {counts && (
                                <p className="text-body-sm text-muted-foreground">
                                    {pluralize({
                                        length: counts.all,
                                        singular: "application",
                                        plural: "applications",
                                        showCount: true,
                                    })}
                                </p>
                            )}
                        </div>
                        <CandidateApplicationStatusTabs counts={counts} />
                    </div>
                </header>

                <TabsContent
                    value={tab}
                    className="mx-auto flex w-full max-w-app flex-col gap-4 px-6 py-6 md:pb-12"
                >
                    {isLoading &&
                        Array.from(
                            { length: 4 },
                            (_, index) => <CandidateApplicationCardSkeleton key={index} />,
                        )}

                    {!isLoading && isError && (
                        <Card as="div" padded="md" role="alert" align="center">
                            <p className="text-body-md text-foreground">
                                Your applications couldn&apos;t be loaded.
                            </p>
                            <p className="text-body-sm text-muted-foreground">
                                Refresh the page to try again.
                            </p>
                        </Card>
                    )}

                    {!isLoading && !isError && applications.length === 0 && (
                        <Card as="div" padded="md" align="center" className="gap-3 py-10">
                            <p className="text-body-md font-semibold text-foreground">
                                {tab === FilterOptionEnum.ALL
                                    ? "You haven't applied to any jobs yet"
                                    : `No applications in ${tabLabel}`}
                            </p>
                            <p className="text-body-sm text-muted-foreground">
                                Jobs you apply to will show up here so you can track them.
                            </p>
                            <Button href={PATHS.JOBS.LIST} size="sm">
                                Find Jobs
                            </Button>
                        </Card>
                    )}

                    {!isLoading &&
                        applications.map((application) => (
                            <CandidateApplicationCard
                                key={application.jobApplicationId}
                                application={application}
                            />
                        ))}

                    {!isLoading && total > 0 && (
                        <nav
                            aria-label="Pagination"
                            className="flex flex-wrap items-center justify-between gap-3 pt-4"
                        >
                            <p className="text-body-sm text-muted-foreground">
                                Showing {firstShown}–{lastShown} of {total} applications
                            </p>
                            <div className="flex gap-2">
                                <Button
                                    variant="ghost"
                                    className="bg-card text-foreground"
                                    disabled={page <= 1}
                                    onClick={() => setPage((current) => current - 1)}
                                >
                                    Previous
                                </Button>
                                <Button
                                    variant="ghost"
                                    className="bg-card text-foreground"
                                    disabled={page >= totalPages}
                                    onClick={() => setPage((current) => current + 1)}
                                >
                                    Next
                                </Button>
                            </div>
                        </nav>
                    )}
                </TabsContent>
            </Tabs>
        </main>
    );
}
