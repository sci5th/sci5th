import AlgorithmList from "@/components/AlgorithmList";
import { CS_ALGORITHMS } from "@/config/cs-algorithms";

export const metadata = {
  title: "cs",
  description:
    "cs (computer science) — algorithms you can watch and try in interactive demos.",
};

export default function CsPage() {
  return (
    <div className="flex flex-1 justify-center px-4 py-8 md:px-8 md:py-12">
      <article className="flex w-full max-w-3xl flex-col items-center">
        <header className="mb-4 text-center">
          <h1 className="text-3xl font-medium tracking-tight text-text-300 md:text-4xl">
            cs
          </h1>
          <p className="mt-1 text-sm text-text-300 md:text-base">
            computer science
          </p>
        </header>

        <section aria-labelledby="algorithms" className="mt-8 w-full">
          <h2
            id="algorithms"
            className="text-2xl font-medium text-accent-sand md:text-3xl"
          >
            Algorithms
          </h2>
          <AlgorithmList algorithms={CS_ALGORITHMS} />
        </section>
      </article>
    </div>
  );
}
