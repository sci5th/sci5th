export const metadata = {
  title: "About",
  description:
    "About sci5th — how content is produced, what is AI-generated, and how to report errors.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-1 justify-center px-4 py-8 md:px-8 md:py-12">
      <article className="w-full max-w-3xl">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-medium tracking-tight text-accent-sand-dim md:text-4xl">
            About
          </h1>
          <p className="mt-3 text-xs leading-snug text-text-300 md:text-sm">
            sci5th explores the structure of human knowledge, with a focus on
            science and technology.
          </p>
        </header>

        <section className="mb-8 rounded-lg border border-line-700 bg-ink-900 p-5">
          <h2 className="text-lg font-medium text-text-100">
            How content is produced
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-text-300 md:text-base">
            The topic tree on the Knowledge page is hand-curated with AI
            assistance, and its short explanations are written with AI. The
            texts on the Algorithms page are drafted with AI assistance, then
            lightly edited. We aim to describe each topic correctly and in plain
            words, but subject-matter experts have not reviewed this site. Treat
            it as a starting point for your own reading, not as a source to
            cite. If you spot an error, please report it.
          </p>
        </section>

        <section className="mb-8 rounded-lg border border-line-700 bg-ink-900 p-5">
          <h2 className="text-lg font-medium text-text-100">
            Animation, music, and demos
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-text-300 md:text-base">
            The home page animation and its music are original work made for
            this site with AI assistance. The music is played with free,
            public-domain (CC0) instrument recordings from Versilian Studios and
            Karoryfer, together with our own computer-made sounds. The sci5th
            logo and the site design are original, too. The two demos on the
            Algorithms page are different: they were built in Unity, a program
            for making games, by following online courses. Each course is
            credited next to its demo.
          </p>
        </section>

        <section className="mb-8 rounded-lg border border-line-700 bg-ink-900 p-5">
          <h2 className="text-lg font-medium text-text-100">
            What this site is not
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-text-300 md:text-base">
            sci5th is not a peer-reviewed reference (experts have not checked
            it), not a textbook, and not a source of medical, legal, or
            financial advice. It is a working prototype that we plan to grow
            into something larger, and this page will be updated as the project
            grows.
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
