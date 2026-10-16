import { Bookmark, MapPin } from "lucide-react";

import { Avatar, Badge, Button, Card, CardTitle } from "@/components/ui";

import type { BlogRelatedJob } from "@/lib/types";
import { getAvatarToneClassName } from "@/lib/utils";

interface BlogRelatedJobCardProps {
  job: BlogRelatedJob;
}

export function BlogRelatedJobCard({ job }: BlogRelatedJobCardProps) {
  return (
    <Card padded="sm" interactive className="flex h-full flex-col gap-2">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <Avatar
            name={job.company}
            size={32}
            shape="circle"
            className={getAvatarToneClassName(job.company)}
          />
          <div>
            <CardTitle className="text-caption font-medium">
              {job.title}
            </CardTitle>
            <p className="text-caption text-muted-foreground">{job.company}</p>
          </div>
        </div>
        <Button
          variant="tertiary"
          size="icon-xs"
          aria-label={`Save ${job.title}`}
        >
          <Bookmark size={14} aria-hidden="true" />
        </Button>
      </div>
      <p className="flex items-center gap-1 text-caption text-muted-foreground">
        <MapPin size={12} aria-hidden="true" />
        {job.location}
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <Badge>{job.type}</Badge>
        {job.tag && <Badge tone="success">{job.tag}</Badge>}
      </div>
      <p className="text-body-md font-semibold text-primary">{job.salary}</p>
    </Card>
  );
}
