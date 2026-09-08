"use client";

import { MapPin } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";

import { Button } from "@/components/ui";

import type { JobMapMarker } from "@/lib/types";
import { cn } from "@/lib/utils";

interface MapPlaceholderProps {
  markers: JobMapMarker[];
  /** Id of the marker currently highlighted, e.g. synced with the job list. */
  activeMarkerId?: string;
  onMarkerSelect?: (_markerId: string) => void;
  className?: string;
}

export function MapPlaceholder({
  markers,
  activeMarkerId,
  onMarkerSelect,
  className,
}: MapPlaceholderProps) {
  return (
    <div
      className={cn(
        "relative min-h-96 w-full overflow-hidden rounded-xl border border-border bg-muted",
        className,
      )}
      role="img"
      aria-label="Map showing job locations"
    >
      {markers.map((marker) => {
        const active = marker.id === activeMarkerId;

        return (
          <div
            key={marker.id}
            className="absolute -translate-x-1/2 -translate-y-full"
            style={{ left: `${marker.x * 100}%`, top: `${marker.y * 100}%` }}
          >
            <Button
              type="button"
              className={cn(
                "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-label-sm font-semibold shadow-sm",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground",
              )}
              aria-pressed={active}
              aria-label={`${marker.jobTitle} at ${marker.companyName}, ${marker.salaryLabel}`}
              onClick={() => onMarkerSelect?.(marker.id)}
            >
              <MapPin size={12} />
              {marker.label}
            </Button>

            {active ? (
              <Link
                href={marker.detailHref as Route}
                className="mt-1 block w-max max-w-48 rounded-md border border-border bg-card px-2 py-1 text-caption shadow-md"
              >
                <span className="block font-semibold text-foreground">
                  {marker.jobTitle}
                </span>
                <span className="block text-muted-foreground">
                  {marker.companyName}
                </span>
              </Link>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
