"use client";

import { useEffect, useState } from "react";

const READING_LINE_ROOT_MARGIN = "-20% 0px -79% 0px";

/** The id of the section crossing a line 20% down the viewport, for scroll-spy navigation. */
export function useActiveSection(sectionIds: string[]): string | undefined {
  const [activeId, setActiveId] = useState<string>();

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section) => section !== null);

    if (sections.length === 0) {
      return;
    }

    const intersectingSections = new Set<Element>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            intersectingSections.add(entry.target);
          } else {
            intersectingSections.delete(entry.target);
          }
        });

        const topSection = [...intersectingSections]
          .sort(
            (first, second) =>
              first.getBoundingClientRect().top -
              second.getBoundingClientRect().top,
          )
          .at(0);

        if (topSection !== undefined) {
          setActiveId(topSection.id);
        }
      },
      { rootMargin: READING_LINE_ROOT_MARGIN },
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
