import AlgorithmList from "@/components/AlgorithmList";
import { CS_ALGORITHMS } from "@/config/cs-algorithms";

export const metadata = {
  title: "Algorithms",
  description:
    "Algorithms you can watch and try in interactive demos, explained in plain words.",
};

export default function AlgorithmsPage() {
  return (
    <div className="flex flex-1 justify-center px-4 py-8 md:px-8 md:py-12">
      <article className="flex w-full max-w-3xl flex-col items-center">
        <header className="mb-4 text-center">
          <h1 className="text-3xl font-medium tracking-tight text-accent-sand-dim md:text-4xl">
            Algorithms
          </h1>
        </header>

        <div className="w-full">
          <AlgorithmList algorithms={CS_ALGORITHMS} />
        </div>
      </article>
    </div>
  );
}
