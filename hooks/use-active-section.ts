"use client";

import { useEffect, useState } from "react";

const ACTIVE_SECTION_ROOT_MARGIN = "0px 0px -70% 0px";

/** The id of the section nearest the top of the viewport, for scroll-spy navigation. */
export function useActiveSection(sectionIds: string[]): string | undefined {
  const [activeId, setActiveId] = useState<string>();

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section) => section !== null);

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const topEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              first.boundingClientRect.top - second.boundingClientRect.top,
          )
          .at(0);

        if (topEntry !== undefined) {
          setActiveId(topEntry.target.id);
        }
      },
      { rootMargin: ACTIVE_SECTION_ROOT_MARGIN },
    );

    const lastSectionId = sections[sections.length - 1].id;
    const handleScroll = () => {
      const isAtPageEnd =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 1;

      if (isAtPageEnd) {
        setActiveId(lastSectionId);
      }
    };

    sections.forEach((section) => observer.observe(section));
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [sectionIds]);

  return activeId !== undefined && sectionIds.includes(activeId)
    ? activeId
    : sectionIds[0];
}
