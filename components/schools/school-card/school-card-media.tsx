import { School, Sparkles } from "lucide-react";
import Image from "next/image";

import { Avatar, Badge } from "@/components/ui";

import type { ApiSchoolPublic } from "@/lib/schemas";
import { hasText } from "@/lib/utils";

interface SchoolCardMediaProps {
  school: ApiSchoolPublic;
  isHiring: boolean;
}

export function SchoolCardMedia({ school, isHiring }: SchoolCardMediaProps) {
  return (
    <div className="relative">
      {hasText(school.coverImageUrl) ? (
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
        imageFit="contain"
        className="absolute -bottom-6 left-4 bg-primary-subtle text-primary ring-4 ring-card"
      />
    </div>
  );
}
