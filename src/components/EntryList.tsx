import AsiChronologySlides from "@/components/AsiChronologySlides";
import AsiChronologyVideo from "@/components/AsiChronologyVideo";
import type { AsiChronologyEntry } from "@/config/asi-chronology";
import type { AsiEduLabEntry } from "@/config/asi-edu-lab";
import { formatDate } from "@/config/asi-time";

type Entry = Omit<AsiChronologyEntry, "sources"> &
  Partial<Pick<AsiChronologyEntry, "sources">> &
  Partial<Pick<AsiEduLabEntry, "steps" | "closing">>;

// Dated entries with pictures, reel and text: asitime news, asiedulab topics.
export default function EntryList({ entries }: { entries: readonly Entry[] }) {
  return (
    <ol className="mt-8 flex flex-col gap-12">
      {entries.map((entry) => (
        <li key={`${entry.date} ${entry.title}`}>
          <article className="flex flex-col gap-4">
            <header>
              <time
                dateTime={entry.date}
                className="text-xs font-medium uppercase tracking-wider text-accent-sand md:text-sm"
              >
                {formatDate(entry.date)}
              </time>
              <h2 className="mt-1 text-xl font-medium text-text-100 md:text-2xl">
                {entry.title}
              </h2>
            </header>

            {entry.video ? (
              <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-[1fr_0.703fr]">
                <AsiChronologySlides
                  slides={entry.slides}
                  label={`${entry.title}: pictures`}
                />
                <AsiChronologyVideo video={entry.video} />
              </div>
            ) : (
              <AsiChronologySlides
                slides={entry.slides}
                label={`${entry.title}: pictures`}
              />
            )}

            <div className="flex flex-col gap-3 text-sm leading-relaxed text-text-300 md:text-base">
              {entry.summary.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {entry.steps && (
                <ol className="flex list-decimal flex-col gap-1 pl-5 marker:text-text-500">
                  {entry.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              )}
              {entry.closing && <p>{entry.closing}</p>}
            </div>

            {entry.sources && (
              <p className="text-xs text-text-500">
                {entry.sources.length === 1 ? "Source:" : "Sources:"}{" "}
                {entry.sources.map((source, i) => (
                  <span key={source.label}>
                    {i > 0 && " · "}
                    {source.url ? (
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-text-300 underline underline-offset-2 hover:text-text-100"
                      >
                        {source.label}
                      </a>
                    ) : (
                      <span className="text-text-300">{source.label}</span>
                    )}
                  </span>
                ))}
              </p>
            )}
          </article>
        </li>
      ))}
    </ol>
  );
}
