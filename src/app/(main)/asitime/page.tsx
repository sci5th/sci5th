import EntryList from "@/components/EntryList";
import { ASI_CHRONOLOGY } from "@/config/asi-chronology";

export const metadata = {
  title: "asitime",
  description: "asitime — AI news in plain words.",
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
        </header>

        <section aria-label="News" className="w-full">
          <EntryList entries={ASI_CHRONOLOGY} />
        </section>
      </article>
    </div>
  );
}
