import { Card, CardTitle } from "@/components/ui";

import { PROFILE_SECTION_NOT_AVAILABLE_MESSAGE } from "@/lib/constants";

interface CandidateProfileUnavailableCardProps {
  title: string;
}

export function CandidateProfileUnavailableCard({
  title,
}: CandidateProfileUnavailableCardProps) {
  return (
    <Card as="section" padded="md">
      <CardTitle as="h2" size="md">
        {title}
      </CardTitle>
      <p className="mt-4 text-body-sm text-muted-foreground">
        {PROFILE_SECTION_NOT_AVAILABLE_MESSAGE}
      </p>
    </Card>
  );
}
