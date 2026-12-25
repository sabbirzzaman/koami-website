import { copy } from "@/content/copy";
import { CompareTable } from "./compare-table";

/** How people keep track now, next to how Koami does it. */
export function Compare() {
  const { compare } = copy;

  return (
    <section
      id="compare"
      aria-labelledby="compare-title"
      className="mx-auto max-w-6xl scroll-mt-4 px-4 pb-20 sm:px-6"
    >
      <h2
        id="compare-title"
        className="text-[clamp(2rem,5vw,3rem)] leading-tight font-black tracking-tight text-balance"
      >
        {compare.title}
      </h2>
      <p className="mt-1 text-lg font-semibold text-soft-foreground sm:text-xl">
        {compare.lead}
      </p>
      <CompareTable />
      <p className="mt-5 text-center text-lg font-bold text-pretty text-soft-foreground">
        {compare.fair}
      </p>
    </section>
  );
}
