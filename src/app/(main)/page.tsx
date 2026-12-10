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
      {/* Animated background (science tree) — fills the whole main area (edge-to-edge,
          logo-strip to footer). The hero's PAGE_BG paints the full surface,
          and the 1920×1080 scene auto-scales (contain semantics) so nothing
          is ever cropped or stretched on smaller / taller viewports. */}
      <div className="absolute inset-0 overflow-hidden bg-ink-700">
        <ScienceTreeHero />
      </div>

      {/* Foreground tagline — sits on top of the animation. Click-through
          (pointer-events-none) so the tree's subject links stay clickable. */}
      <div className="pointer-events-none relative flex flex-1 flex-col items-center gap-6 px-4 pb-16 pt-6 md:gap-8 md:px-8 md:pb-24 md:pt-10">
        <p
          className="whitespace-nowrap text-sm text-text-300 md:text-base"
          aria-label="knowledge to projects to new knowledge"
        >
          knowledge -{">"} projects -{">"} new knowledge
        </p>
      </div>
    </div>
  );
}
