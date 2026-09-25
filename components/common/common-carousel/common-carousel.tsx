"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import type { CommonCarouselProps } from "@/lib/types";
import { cn } from "@/lib/utils";

const CONTROL_CLASS_NAME = "bg-card text-foreground shadow-md disabled:hidden";

export function CommonCarousel({
  items,
  carouselProps,
  itemClassName,
  showControls = true,
}: CommonCarouselProps) {
  return (
    <Carousel {...carouselProps}>
      <CarouselContent>
        {items.map((item, index) => (
          <CarouselItem key={index} className={itemClassName}>
            {item}
          </CarouselItem>
        ))}
      </CarouselContent>
      {showControls && (
        <>
          <CarouselPrevious
            variant="ghost"
            size="icon"
            className={cn("-left-2", CONTROL_CLASS_NAME)}
          />
          <CarouselNext
            variant="ghost"
            size="icon"
            className={cn("-right-2", CONTROL_CLASS_NAME)}
          />
        </>
      )}
    </Carousel>
  );
}
