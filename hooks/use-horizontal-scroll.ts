"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function useHorizontalScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const updateScrollState = useCallback(() => {
    const element = ref.current;
    if (!element) return;

    setCanScrollPrev(element.scrollLeft > 0);
    setCanScrollNext(
      Math.ceil(element.scrollLeft + element.clientWidth) < element.scrollWidth,
    );
  }, []);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    updateScrollState();
    const resizeObserver = new ResizeObserver(updateScrollState);
    resizeObserver.observe(element);
    element.addEventListener("scroll", updateScrollState, { passive: true });

    return () => {
      resizeObserver.disconnect();
      element.removeEventListener("scroll", updateScrollState);
    };
  }, [updateScrollState]);

  const scrollByPage = (direction: 1 | -1) => {
    const element = ref.current;
    element?.scrollBy({
      left: direction * element.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  return { ref, canScrollPrev, canScrollNext, scrollByPage };
}
