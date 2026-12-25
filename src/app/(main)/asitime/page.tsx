import AsiChronologySlides from "@/components/AsiChronologySlides";
import AsiChronologyVideo from "@/components/AsiChronologyVideo";
import AsiTimeFace from "@/components/AsiTimeFace";
import { ASI_CHRONOLOGY } from "@/config/asi-chronology";
import {
  DIAL_MINUTES,
  ASI_TIME,
  formatClockDate,
  formatRemaining,
  parseClockTime,
} from "@/config/asi-time";

export const metadata = {
  title: "asitime",
  description:
    "asitime — a symbolic clock of the way from AI to AGI to Artificial Superintelligence.",
};

export default function AsiTimePage() {
  const { currentTime, milestones, updatedDate } = ASI_TIME;
  const remaining = formatRemaining(DIAL_MINUTES - parseClockTime(currentTime));

  return (
    <div className="flex flex-1 justify-center px-4 py-8 md:px-8 md:py-12">
      <article className="flex w-full max-w-3xl flex-col items-center">
        <header className="mb-4 text-center">
          <h1 className="text-3xl font-medium tracking-tight text-text-100 md:text-4xl">
            asitime
            {/* Wordmark dot: always this one color on the site (owner's rule).
                The negative margin keeps the word itself centered. */}
            <span
              aria-hidden="true"
              className="-mr-[0.32em] ml-[0.08em] inline-block size-[0.24em] rounded-full bg-accent-rose align-[0.535em]"
            />
          </h1>
          <p className="mt-3 text-xs leading-snug text-text-300 md:text-sm">
            The current position of Artificial Superintelligence (ASI) on its
            way to the final point. The clock starts at 0:00; at 12:00 ASI is
            created.
          </p>
        </header>

        <AsiTimeFace
          currentTime={currentTime}
          milestones={milestones}
          label={`Clock at ${currentTime}. ${milestones.map((m) => `${m.label} at ${m.time}`).join(", ")}. ${remaining} remain until ASI.`}
        />

        <p className="mt-2 text-center text-4xl font-medium tabular-nums text-accent-sand md:text-5xl">
          {currentTime}
        </p>
        <p className="mt-1 text-sm text-text-300 md:text-base">
          {remaining} to ASI
        </p>

        <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-text-300 md:text-sm">
          {milestones.map((m) => (
            <li key={m.label}>
              <span className="font-medium text-text-100">{m.label}</span>{" "}
              {m.name} &middot; {m.time}
            </li>
          ))}
        </ul>

        <dl className="mt-8 w-full max-w-xs text-center">
          <div className="rounded-lg border border-line-700 bg-ink-900 p-4">
            <dt className="text-xs tracking-wide text-text-300 md:text-sm">
              Last Update:
            </dt>
            <dd className="mt-1 text-sm text-text-100 md:text-base">
              <time dateTime={updatedDate}>{formatClockDate(updatedDate)}</time>
            </dd>
          </div>
        </dl>

        <p className="mt-8 max-w-xl text-center text-xs leading-snug text-text-300 md:text-sm">
          The clock&rsquo;s position is a symbolic setting chosen by sci5th. It
          is not a forecast or a measurement.
        </p>

        <section
          aria-labelledby="asitime-chronology"
          className="mt-12 w-full border-t border-line-700 pt-10"
        >
          <h2
            id="asitime-chronology"
            className="text-center text-2xl font-medium tracking-tight text-text-100 md:text-3xl"
          >
            asitime chronology
          </h2>
          <p className="mt-2 text-center text-xs text-text-300 md:text-sm">
            The news that moves the clock, in plain words.
          </p>

          <ol className="mt-8 flex flex-col gap-12">
            {ASI_CHRONOLOGY.map((entry) => (
              <li key={entry.date}>
                <article className="flex flex-col gap-4">
                  <header>
                    <time
                      dateTime={entry.date}
                      className="text-xs font-medium uppercase tracking-wider text-accent-sand md:text-sm"
                    >
                      {formatClockDate(entry.date)}
                    </time>
                    <h3 className="mt-1 text-xl font-medium text-text-100 md:text-2xl">
                      {entry.title}
                    </h3>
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
