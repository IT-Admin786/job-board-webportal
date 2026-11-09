import { Info } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface InfoTooltipProps {
  content: ReactNode;
  ariaLabel?: string;
}

export function InfoTooltip({
  content,
  ariaLabel = "More information",
}: InfoTooltipProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="transparent"
          size="icon-2xs"
          aria-label={ariaLabel}
          className="rounded-full border-0 text-muted-foreground hover:text-foreground"
        >
          <Info className="size-4" />
        </Button>
      </TooltipTrigger>
      <TooltipContent className="max-w-xs">{content}</TooltipContent>
    </Tooltip>
  );
}
