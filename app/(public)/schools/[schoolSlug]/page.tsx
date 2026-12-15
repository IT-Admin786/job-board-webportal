import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { JsonLd } from "@/components/common";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";

import { getSchoolBySlug } from "@/lib/api";
import {
  getApiMessage,
  getSchoolDetailLink,
  getSchoolJsonLd,
  getSchoolMetaDescription,
  renderHtml,
} from "@/lib/utils";
import { SchoolContact } from "./school-contact";
import { SchoolDetailTabs } from "./school-detail-tabs";
import { SchoolFacts } from "./school-facts";
import { SchoolLocation } from "./school-location";
import { SchoolOpenJobsSection } from "./school-open-jobs-section";
import { SchoolOpenJobsSkeleton } from "./school-open-jobs-skeleton";
import { SchoolProfileHeader } from "./school-profile-header";

interface SchoolDetailPageProps {
  params: Promise<{ schoolSlug: string }>;
}

export async function generateMetadata({
  params,
}: SchoolDetailPageProps): Promise<Metadata> {
  const { schoolSlug } = await params;
  const { data: school } = await getSchoolBySlug(schoolSlug);
  if (school === undefined) {
    return {};
  }

  const title = `${school.name} Jobs & School Profile`;
  const description = getSchoolMetaDescription(school);
  const image = school.coverImageUrl ?? school.logoUrl;

  return {
    title,
    description,
    alternates: { canonical: getSchoolDetailLink(school.slug) },
    openGraph: {
      type: "website",
      title,
      description,
      url: getSchoolDetailLink(school.slug),
      images:
        image !== null && image !== undefined
          ? [{ url: image, alt: school.name }]
          : undefined,
    },
    twitter: {
      card:
        school.coverImageUrl !== undefined && school.coverImageUrl !== null
          ? "summary_large_image"
          : "summary",
      title,
      description,
    },
  };
}

export default async function SchoolDetailPage({
  params,
}: SchoolDetailPageProps) {
  const { schoolSlug } = await params;
  // Awaited before anything renders, so a missing school gets a real 404 status rather than a streamed one.
  const {
    data: school,
    isNotFound,
    message,
  } = await getSchoolBySlug(schoolSlug);
  if (isNotFound) {
    notFound();
  }
  if (school === undefined) {
    throw new Error(getApiMessage({ message }));
  }

  return (
    <main className="flex min-h-screen flex-1 flex-col bg-background">
      <JsonLd data={getSchoolJsonLd(school)} />

      <SchoolProfileHeader school={school} />

      <div className="mx-auto flex w-full max-w-app flex-col gap-6 p-6 lg:flex-row lg:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          <SchoolDetailTabs
            school={school}
            openRoles={
              <Suspense fallback={<SchoolOpenJobsSkeleton hasHeading />}>
                <SchoolOpenJobsSection school={school} />
              </Suspense>
            }
            about={
              school.description !== undefined &&
              school.description !== null && (
                <Card as="section" aria-labelledby="school-about-heading">
                  <CardHeader className="mb-3">
                    <CardTitle id="school-about-heading" as="h2" size="md">
                      About {school.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="rich-text text-muted-foreground">
                    {renderHtml(school.description)}
                  </CardContent>
                </Card>
              )
            }
          />
        </div>

        <aside
          aria-label="School summary"
          className="flex w-full flex-col gap-6 lg:sticky lg:top-header lg:w-sm lg:shrink-0"
        >
          <SchoolFacts school={school} />
          <SchoolContact school={school} />
          <SchoolLocation school={school} />
        </aside>
      </div>
    </main>
  );
}
