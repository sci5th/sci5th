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
      {/* Top tagline row — its own strip above the animation, so it never
          covers the tree on any screen size. A fixed height (57 px on
          phones, 75 px on desktop) with the text centred vertically in it.
          The matching bottom row below the animation completes the cycle. */}
      <div className="flex h-[57px] items-center justify-center bg-ink-800 px-4 md:h-[75px] md:px-8">
        <p
          className="whitespace-nowrap text-sm leading-none text-text-300 md:text-base md:leading-none"
          aria-label="knowledge to projects"
        >
          knowledge -{">"} projects
        </p>
      </div>

      {/* Animated science tree — fills the space between the two tagline
          rows. The hero picks its desktop or phone layout from this box's
          shape and contain-scales it, so nothing is cropped or stretched;
          its background matches the page, so edges don't show. */}
      <div className="relative min-h-[20rem] flex-1 overflow-hidden bg-ink-700">
        <ScienceTreeHero />
      </div>

      {/* Bottom tagline row — same size and style as the top row, between
          the animation and the footer. Both rows use the navigation bar's
          background (ink-800). */}
      <div className="flex h-[57px] items-center justify-center bg-ink-800 px-4 md:h-[75px] md:px-8">
        <p
          className="whitespace-nowrap text-sm leading-none text-text-300 md:text-base md:leading-none"
          aria-label="projects to new knowledge"
        >
          projects -{">"} new knowledge
        </p>
      </div>
    </div>
  );
}
