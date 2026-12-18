"use client";

import { useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { assetUrl } from "@/config/asset-manifest";
import type { AsiChronologySlide } from "@/config/asi-chronology";

export default function AsiChronologySlides({
  slides,
  label,
}: {
  slides: readonly AsiChronologySlide[];
  label: string;
}) {
  const [index, setIndex] = useState(0);
  const count = slides.length;
  const slide = slides[index];
  if (!slide) return null;

  const go = (delta: number) => setIndex((i) => (i + delta + count) % count);

  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      className="w-full"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
    >
      <div className="relative overflow-hidden rounded-lg border border-line-700 bg-ink-900">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized WebP */}
        <img
          src={assetUrl(slide.src)}
          alt={slide.alt}
          width={slide.width}
          height={slide.height}
          style={{ aspectRatio: `${slide.width} / ${slide.height}` }}
          className="block h-auto w-full"
        />
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous slide"
              className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-ink-950/70 text-text-100 transition-colors hover:bg-ink-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              <ChevronLeftIcon className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next slide"
              className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-ink-950/70 text-text-100 transition-colors hover:bg-ink-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              <ChevronRightIcon className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="mt-3 flex items-center justify-center gap-2">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Slide ${i + 1} of ${count}`}
              aria-current={i === index ? "true" : undefined}
              className={`h-2.5 w-2.5 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue ${
                i === index ? "bg-text-100" : "bg-ink-500 hover:bg-text-300"
              }`}
            />
          ))}
          <span className="sr-only" aria-live="polite">
            Slide {index + 1} of {count}
          </span>
        </div>
      )}
    </section>
  );
}
