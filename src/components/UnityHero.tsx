import { PlayIcon } from "@heroicons/react/24/solid";
import { assetUrl } from "@/config/asset-manifest";
import UnityPlayer from "./UnityPlayer";

interface UnityHeroProps {
  thumbnail: string;
  unity: { path: string; name: string; cameraControls?: boolean };
  playing: boolean;
  onPlay: () => void;
  onStop: () => void;
}

export default function UnityHero({
  thumbnail,
  unity,
  playing,
  onPlay,
  onStop,
}: UnityHeroProps) {
  if (playing) {
    return (
      <UnityPlayer
        gamePath={unity.path}
        gameName={unity.name}
        cameraControls={unity.cameraControls}
        onStop={onStop}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={onPlay}
      aria-label={`Play ${unity.name}`}
      className="group relative block aspect-video w-full overflow-hidden rounded-lg border border-line-700 bg-ink-800 bg-cover bg-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
      style={{ backgroundImage: `url(${assetUrl(thumbnail)})` }}
    >
      <span
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        aria-hidden="true"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-black/45 backdrop-blur-sm transition-colors group-hover:border-brand-pink group-hover:bg-black/60 md:h-20 md:w-20">
          <PlayIcon className="h-7 w-7 translate-x-[2px] text-white/90 transition-colors group-hover:text-brand-pink md:h-9 md:w-9" />
        </span>
      </span>
    </button>
  );
}
