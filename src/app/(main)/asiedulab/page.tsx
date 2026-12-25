import EntryList from "@/components/EntryList";
import { ASI_EDU_LAB } from "@/config/asi-edu-lab";

export const metadata = {
  title: "asiedulab",
  description:
    "asiedulab — short study guides and lesson ideas for students and teachers, in plain words.",
};

export default function AsiEduLabPage() {
  return (
    <div className="flex flex-1 justify-center px-4 py-8 md:px-8 md:py-12">
      <article className="flex w-full max-w-3xl flex-col items-center">
        <header className="mb-4 text-center">
          <h1 className="text-3xl font-medium tracking-tight text-accent-lilac md:text-4xl">
            asiedulab
            {/* Wordmark square: always this one color on the site, like the
                asitime dot. The negative margin keeps the word centered. */}
            <span
              aria-hidden="true"
              className="-mr-[0.3em] ml-[0.1em] inline-block size-[0.2em] bg-accent-rose align-[0.58em]"
            />
          </h1>
        </header>

        <section aria-label="Topics" className="w-full">
          <EntryList entries={ASI_EDU_LAB} />
        </section>
      </article>
    </div>
  );
}
