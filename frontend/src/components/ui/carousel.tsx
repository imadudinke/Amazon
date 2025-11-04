import { ChevronLeft, ChevronRight } from "lucide-react";
import React from "react";
import type { PropsWithChildren } from "react";

// Lightweight shadcn-style carousel using native scroll-snap
// API mirrors the common shadcn/embla wrapper names so usage feels familiar

export const Carousel = ({
  children,
  className = "",
}: PropsWithChildren<{ className?: string }>) => (
  <div className={`relative ${className}`}>{children}</div>
);

export const CarouselContent = React.forwardRef<
  HTMLDivElement,
  PropsWithChildren<{ className?: string }>
>(({ children, className = "" }, ref) => (
  <div
    ref={ref as any}
    className={`scrollbar-none flex gap-4 overflow-x-auto snap-x snap-mandatory pr-6 ${className}`}
    style={{ scrollBehavior: "smooth" }}
  >
    {children}
  </div>
));
CarouselContent.displayName = "CarouselContent";

export const CarouselItem = ({
  children,
  className = "",
}: PropsWithChildren<{ className?: string }>) => (
  <div className={`snap-start inline-flex ${className}`}>{children}</div>
);

export const CarouselPrevious = ({
  targetRef,
}: {
  targetRef: React.RefObject<HTMLDivElement>;
}) => (
  <button
    onClick={() =>
      targetRef.current?.scrollBy({
        left: -Math.min(360, targetRef.current.clientWidth * 0.9),
        behavior: "smooth",
      })
    }
    className="absolute -left-2 top-1/2 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full border bg-white shadow-sm ring-1 ring-gray-200 hover:shadow"
    aria-label="Previous"
  >
    <ChevronLeft className="h-4 w-4" />
  </button>
);

export const CarouselNext = ({
  targetRef,
}: {
  targetRef: React.RefObject<HTMLDivElement>;
}) => (
  <button
    onClick={() =>
      targetRef.current?.scrollBy({
        left: Math.min(360, targetRef.current.clientWidth * 0.9),
        behavior: "smooth",
      })
    }
    className="absolute -right-2 top-1/2 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full border bg-white shadow-sm ring-1 ring-gray-200 hover:shadow"
    aria-label="Next"
  >
    <ChevronRight className="h-4 w-4" />
  </button>
);
