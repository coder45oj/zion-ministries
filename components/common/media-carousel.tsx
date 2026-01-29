"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CarouselItem {
  id: string;
  image: string;
  alt?: string;
}

interface MediaCarouselProps {
  items: CarouselItem[];
}

export default function MediaCarousel({ items }: MediaCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
  });

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  return (
    <div className="relative">
      {/* Embla viewport */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="relative h-65 min-w-55 overflow-hidden rounded-2xl bg-neutral-100 sm:min-w-65 lg:min-w-70"
            >
              <Image
                src={item.image}
                alt="sermon"
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="mt-6 flex justify-end gap-4">
        <button
          onClick={scrollPrev}
          className="rounded-full border p-2 transition hover:bg-neutral-100"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          onClick={scrollNext}
          className="rounded-full border p-2 transition hover:bg-neutral-100"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
