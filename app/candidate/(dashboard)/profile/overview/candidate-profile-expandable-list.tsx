"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui";

import { PROFILE_SECTION_VISIBLE_ITEM_COUNT } from "@/lib/constants";
import type { CandidateProfileListItem } from "@/lib/types";

interface CandidateProfileExpandableListProps {
  items: CandidateProfileListItem[];
  /** Controls whether every item shows; the list manages that itself when omitted. */
  isExpanded?: boolean;
  onExpandedChange?: (isExpanded: boolean) => void;
}

export function CandidateProfileExpandableList({
  items,
  isExpanded,
  onExpandedChange,
}: CandidateProfileExpandableListProps) {
  const listId = useId();
  const [isExpandedState, setIsExpandedState] = useState(false);
  const showsAll = isExpanded ?? isExpandedState;
  const hiddenCount = items.length - PROFILE_SECTION_VISIBLE_ITEM_COUNT;
  const visibleItems =
    showsAll || hiddenCount <= 0
      ? items
      : items.slice(0, PROFILE_SECTION_VISIBLE_ITEM_COUNT);

  const toggle = () => {
    setIsExpandedState(!showsAll);
    onExpandedChange?.(!showsAll);
  };

  return (
    <div className="flex flex-col items-start gap-4">
      <ul id={listId} className="flex w-full flex-col gap-4">
        {visibleItems.map(({ id, content }) => (
          <li key={id}>{content}</li>
        ))}
      </ul>
      {hiddenCount > 0 && (
        <Button
          variant="link"
          size="sm"
          className="px-0"
          aria-expanded={showsAll}
          aria-controls={listId}
          onClick={toggle}
        >
          {showsAll ? "Show less" : `+${hiddenCount} more`}
        </Button>
      )}
    </div>
  );
}
