import { assetUrl } from "@/config/asset-manifest";
import type { AsiChronologyVideo as Video } from "@/config/asi-chronology";

// Shows the poster frame; plays once, only when the visitor presses play.
export default function AsiChronologyVideo({ video }: { video: Video }) {
  return (
    <div className="overflow-hidden rounded-lg border border-line-700 bg-ink-900">
      <video
        src={assetUrl(video.src)}
        poster={assetUrl(video.poster)}
        width={video.width}
        height={video.height}
        style={{ aspectRatio: `${video.width} / ${video.height}` }}
        className="block h-auto w-full"
        aria-label={video.label}
        playsInline
        controls
        preload="metadata"
      />
    </div>
  );
}
