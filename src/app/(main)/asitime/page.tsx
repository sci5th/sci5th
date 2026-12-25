import AsiChronologySlides from "@/components/AsiChronologySlides";
import AsiChronologyVideo from "@/components/AsiChronologyVideo";
import { ASI_CHRONOLOGY } from "@/config/asi-chronology";
import { formatDate } from "@/config/asi-time";

export const metadata = {
  title: "asitime",
  description:
    "asitime — AI news in plain words, on the way from AI to AGI to Artificial Superintelligence (ASI).",
};

export default function AsiTimePage() {
  return (
    <div className="flex flex-1 justify-center px-4 py-8 md:px-8 md:py-12">
      <article className="flex w-full max-w-3xl flex-col items-center">
        <header className="mb-4 text-center">
          <h1 className="text-3xl font-medium tracking-tight text-accent-sand-dim md:text-4xl">
            asitime
            {/* Wordmark dot: always this one color on the site (owner's rule).
                The negative margin keeps the word itself centered. */}
            <span
              aria-hidden="true"
              className="-mr-[0.32em] ml-[0.08em] inline-block size-[0.24em] rounded-full bg-accent-rose align-[0.535em]"
            />
          </h1>
          <p
            className="mt-3 text-sm text-text-300 md:text-base"
            aria-label="AI to AGI to ASI"
          >
            {"AI -> AGI -> ASI..."}
          </p>
        </header>

        <section aria-label="News" className="w-full">
          <ol className="mt-8 flex flex-col gap-12">
            {ASI_CHRONOLOGY.map((entry) => (
              <li key={entry.date}>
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
                  </div>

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
                </article>
              </li>
            ))}
          </ol>
        </section>
      </article>
    </div>
  );
}
