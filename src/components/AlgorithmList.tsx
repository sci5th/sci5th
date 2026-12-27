"use client";

import { Fragment, useState } from "react";
import UnityHero from "@/components/UnityHero";
import type { CsAlgorithm } from "@/config/cs-algorithms";

// Only one demo runs at a time: starting one stops the other. Two Unity
// builds at once would compete for memory and for the loader's globals.
export default function AlgorithmList({
  algorithms,
}: {
  algorithms: readonly CsAlgorithm[];
}) {
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <ul className="mt-6 flex flex-col gap-12">
      {algorithms.map(
        ({
          slug,
          title,
          summary,
          demo,
          controls,
          thumbnail,
          unity,
          credit,
        }) => (
          <li key={slug}>
            <article className="flex flex-col gap-4">
              <h3 className="text-xl font-medium text-text-100 md:text-2xl">
                {title}
              </h3>
              <UnityHero
                thumbnail={thumbnail}
                unity={unity}
                playing={playing === slug}
                onPlay={() => setPlaying(slug)}
                onStop={() => setPlaying(null)}
              />
              <div className="flex flex-col gap-3 text-sm leading-relaxed text-text-300 md:text-base">
                <p>{summary}</p>
                <p>{demo}</p>
              </div>
              {controls && (
                <section className="rounded-lg border border-line-700 bg-ink-900 p-4 text-sm leading-relaxed">
                  <h4 className="font-medium text-text-100">
                    How to control it
                  </h4>
                  <dl className="mt-2 grid gap-x-4 gap-y-1 sm:grid-cols-[auto_1fr]">
                    {controls.map(({ action, how }) => (
                      <Fragment key={action}>
                        <dt className="mt-1 text-accent-sand sm:mt-0">
                          {action}
                        </dt>
                        <dd className="text-text-300">{how}</dd>
                      </Fragment>
                    ))}
                  </dl>
                </section>
              )}
              <p className="text-xs text-text-300 md:text-sm">
                Unity demo, built by following the course{" "}
                <a
                  href={credit.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 transition-colors hover:text-text-100 focus-visible:text-text-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
                >
                  {credit.course}
                </a>{" "}
                by {credit.author}.
              </p>
            </article>
          </li>
        )
      )}
    </ul>
  );
}
