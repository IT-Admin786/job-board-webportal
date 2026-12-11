import { MapPin } from "lucide-react";

import { LocationMap } from "@/components/common";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";

import type { ApiSchoolDetail } from "@/lib/schemas";
import { getSchoolStreetAddress } from "@/lib/utils";

interface SchoolLocationProps {
  school: ApiSchoolDetail;
}

export function SchoolLocation({ school }: SchoolLocationProps) {
  const streetAddress = getSchoolStreetAddress(school);
  const [longitude, latitude] = school.address?.location?.coordinates ?? [];

  if (!streetAddress) return null;

  return (
    <Card as="section" aria-labelledby="school-location-heading">
      <CardHeader className="mb-3">
        <CardTitle id="school-location-heading" as="h2" size="md">
          Location
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <address className="flex items-start gap-2 text-body-md not-italic text-muted-foreground">
          <MapPin size={16} aria-hidden="true" className="mt-1 shrink-0" />
          {streetAddress}
        </address>
        {latitude !== undefined && longitude !== undefined && (
          <LocationMap
            latitude={latitude}
            longitude={longitude}
            ariaLabel={`Map of ${school.name}`}
            className="h-60"
          />
        )}
      </CardContent>
    </Card>
  );
}
