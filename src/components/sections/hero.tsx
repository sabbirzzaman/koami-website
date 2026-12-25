import { copy } from "@/content/copy";
import { dollars, example, perDay, savedFrom } from "@/content/example";
import { Facts } from "./facts";
import { TapKimo } from "./hero-actions";
import { StoreLinks } from "./store-links";

const saved = savedFrom(example.suggestedPercent);
const left = perDay(example.cameIn - example.bills - saved);

export function Hero() {
  const { hero } = copy;

  return (
    <section className="relative flex min-h-svh flex-col text-center">
      {/* Down to the crest of the hill; Kimo rises in what the text leaves free. */}
      <div className="flex min-h-[77svh] flex-col items-center px-5 pt-[clamp(4rem,8svh,7rem)]">
        <h1 className="text-[clamp(1.75rem,min(9.6vw,10svh),6.75rem)] leading-[0.98] font-black tracking-[-0.03em] text-balance">
          <span className="block">{hero.titleStart}</span>{" "}
          <span className="mt-[0.04em] block -rotate-2 font-hand text-[1.24em] leading-[0.9] font-normal tracking-normal text-primary">
            {hero.titleEnd}
          </span>
        </h1>

        <p className="mt-[clamp(1rem,2.6svh,1.75rem)] max-w-[34rem] text-[clamp(1.0625rem,2.4svh,1.375rem)] leading-[1.45] font-semibold text-pretty text-soft-foreground">
          {hero.leadBefore}{" "}
          <span className="font-hand text-[1.25em] leading-none font-normal whitespace-nowrap text-foreground underline decoration-ring decoration-wavy decoration-2 underline-offset-[0.2em] [text-decoration-skip-ink:none]">
            {hero.leadAccent}
          </span>
          .
          <span className="sr-only">
            {" "}
            {hero.signInWords(
              dollars(example.cameIn),
              dollars(example.bills),
              dollars(saved),
              dollars(left),
            )}
          </span>
        </p>

        <StoreLinks className="relative z-10 mt-[clamp(1.25rem,3svh,2rem)] w-full max-w-sm sm:w-auto sm:max-w-none" />
      </div>
      <TapKimo label={hero.sayHi} />
      <Facts />
    </section>
  );
}
