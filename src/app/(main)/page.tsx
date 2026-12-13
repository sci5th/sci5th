import type { Metadata } from "next";
import ScienceTreeHero from "@/components/ScienceTreeHero";
import { BRAND } from "@/config/brand";

// The home page intentionally renders just the brand name as the tab
// title (no " | sci5th" suffix). `title.absolute` opts out of the root
// layout's title template.
export const metadata: Metadata = {
  title: { absolute: BRAND.name },
  description: BRAND.description,
};

export default function HomePage() {
  return (
    <div className="relative flex flex-1 flex-col">
      {/* Tagline — its own compact strip above the animation, so it never
          covers the tree on any screen size. Kept short (24 px on phones,
          31 px on desktop) so the tree gets as much height as possible. */}
      <div className="flex justify-center px-4 pb-1 pt-1.5 md:px-8 md:pt-[11px]">
        <p
          className="whitespace-nowrap text-sm leading-none text-text-300 md:text-base md:leading-none"
          aria-label="knowledge to projects to new knowledge"
        >
          knowledge -{">"} projects -{">"} new knowledge
        </p>
      </div>

      {/* Animated science tree — fills the rest of the main area (tagline
          to footer). The hero picks its desktop or phone layout from this
          box's shape and contain-scales it, so nothing is cropped or
          stretched; its background matches the page, so edges don't show. */}
      <div className="relative min-h-[20rem] flex-1 overflow-hidden bg-ink-700">
        <ScienceTreeHero />
      </div>
    </div>
  );
}
