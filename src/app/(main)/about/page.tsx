export const metadata = {
  title: "About",
  description:
    "About sci5th — how content is produced, what is AI-generated, and how to flag errors.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-1 justify-center px-4 py-8 md:px-8 md:py-12">
      <article className="w-full max-w-3xl">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-medium tracking-tight text-text-100 md:text-4xl">
            About
          </h1>
          <p className="mt-3 text-xs leading-snug text-text-300 md:text-sm">
            sci5th is a prototype exploring the structure of human knowledge,
            with a focus on science and technology.
          </p>
        </header>

        <section className="mb-8 rounded-lg border border-line-700 bg-ink-900 p-5">
          <h2 className="text-lg font-medium text-text-100">
            How content is produced
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-text-300 md:text-base">
            The taxonomy on the Knowledge page is hand-curated. The news on the
            asitime page and the guides on the asiedulab page are drafted with
            AI assistance, then lightly edited &mdash; they aim to describe each
            topic correctly and in plain words, but they have not been reviewed
            by subject-matter experts. Treat them as a starting point for your
            own reading, not as a citation in their own right. If you spot an
            error, please report it.
          </p>
        </section>

        <section className="mb-8 rounded-lg border border-line-700 bg-ink-900 p-5">
          <h2 className="text-lg font-medium text-text-100">
            Images and other assets
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-text-300 md:text-base">
            The pictures, videos, and music on this site are original work made
            for it with AI assistance, with one exception: the music on the home
            page is by Johann Sebastian Bach (&ldquo;Ich ruf zu dir, Herr Jesu
            Christ,&rdquo; BWV 639), which is in the public domain. This version
            was made for the site by computer, with free pipe organ sounds from
            the Versilian Community Sample Library (CC0). The sci5th logo and
            the site design are original, too. If something that comes from
            somewhere else is ever used, it is credited next to where it
            appears.
          </p>
        </section>

        <section className="mb-8 rounded-lg border border-line-700 bg-ink-900 p-5">
          <h2 className="text-lg font-medium text-text-100">
            What this site is not
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-text-300 md:text-base">
            sci5th is not a peer-reviewed reference, not a textbook, and not a
            source of medical, legal, or financial advice. It is a working
            prototype intended to scale into something larger; the disclosures
            here will be revised as the project grows.
          </p>
        </section>

        <section className="rounded-lg border border-line-700 bg-ink-900 p-5">
          <h2 className="text-lg font-medium text-text-100">Report an error</h2>
          <p className="mt-2 text-sm leading-relaxed text-text-300 md:text-base">
            Found a factual mistake, a broken link, or an image that should not
            be on the site? Please reach out at{" "}
            <a
              href="mailto:s_object@yahoo.com"
              className="text-accent-sky-dim transition-colors hover:text-brand-blue focus-visible:text-brand-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              s_object@yahoo.com
            </a>{" "}
            so we can correct it.
          </p>
        </section>
      </article>
    </div>
  );
}
