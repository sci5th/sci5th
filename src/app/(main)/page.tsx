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
          covers the tree on any screen size. A fixed, short height (19 px on
          phones, 25 px on desktop) with the text centred vertically, so the
          tree gets as much height as possible. */}
      <div className="flex h-[19px] items-center justify-center px-4 md:h-[25px] md:px-8">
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
