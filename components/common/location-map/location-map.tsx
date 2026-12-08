"use client";

import { ExternalLink, RotateCcw } from "lucide-react";
import { getVersion, setWorkerUrl } from "maplibre-gl";

import "maplibre-gl/dist/maplibre-gl.css";

import { useCallback, useEffect, useRef } from "react";
import Map, { MapRef, Marker, NavigationControl } from "react-map-gl/maplibre";

import { Button } from "@/components/ui";

import { cn, getGoogleMapSearchUrl } from "@/lib/utils";
import {
  LOCATION_MAP_DEFAULT_ZOOM,
  LOCATION_MAP_MARKER_COLOR,
  LOCATION_MAP_MIN_ZOOM,
  LOCATION_MAP_RESET_DURATION_MS,
  LOCATION_MAP_STYLE_URL,
  LOCATION_MAP_WORKER_URL_TEMPLATE,
} from "./location-map-constants";

interface LocationMapProps {
  latitude: number;
  longitude: number;
  zoom?: number;
  minZoom?: number;
  ariaLabel?: string;
  className?: string;
}

if (typeof window !== "undefined") {
  setWorkerUrl(
    LOCATION_MAP_WORKER_URL_TEMPLATE.replace(":version", getVersion()),
  );
}

const MAP_CONTROL_CLASS_NAME =
  "h-8 rounded-lg border-2 border-black/17 bg-white text-body-sm text-foreground hover:bg-gray-50";

export function LocationMap({
  latitude,
  longitude,
  zoom = LOCATION_MAP_DEFAULT_ZOOM,
  minZoom = LOCATION_MAP_MIN_ZOOM,
  ariaLabel = "Map of the location",
  className,
}: LocationMapProps) {
  const mapRef = useRef<MapRef>(null);

  const resetPosition = useCallback(
    ({ longitude, latitude }: { latitude: number; longitude: number }) => {
      mapRef.current?.flyTo({
        center: [longitude, latitude],
        zoom,
        duration: LOCATION_MAP_RESET_DURATION_MS,
      });
    },
    [zoom],
  );

  useEffect(() => {
    resetPosition({ longitude, latitude });
  }, [resetPosition, longitude, latitude]);

  return (
    <figure
      aria-label={ariaLabel}
      className={cn("relative h-125 w-full", className)}
    >
      <Map
        ref={mapRef}
        initialViewState={{ longitude, latitude, zoom }}
        minZoom={minZoom}
        mapStyle={LOCATION_MAP_STYLE_URL}
      >
        <NavigationControl position="top-right" />
        <Marker
          longitude={longitude}
          latitude={latitude}
          anchor="bottom"
          color={LOCATION_MAP_MARKER_COLOR}
        />
      </Map>

      <div className="absolute top-2 left-2 flex items-center gap-2">
        <Button
          variant="transparent"
          size="icon-xs"
          title="Reset position"
          aria-label="Reset position"
          onClick={() => resetPosition({ longitude, latitude })}
          className={cn("w-8", MAP_CONTROL_CLASS_NAME)}
        >
          <RotateCcw size={16} strokeWidth={3} aria-hidden="true" />
        </Button>
        <a
          href={getGoogleMapSearchUrl({ latitude, longitude }).toString()}
          target="_blank"
          rel="noopener noreferrer"
          className={cn("flex items-center gap-2 px-2", MAP_CONTROL_CLASS_NAME)}
        >
          Open in Maps
          <ExternalLink size={16} aria-hidden="true" />
        </a>
      </div>
    </figure>
  );
}
