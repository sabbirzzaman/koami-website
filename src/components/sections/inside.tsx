import { LendCard } from "@/components/cards/lend-card";
import { MonthCard } from "@/components/cards/month-card";
import { SaveCard } from "@/components/cards/save-card";
import { TellCard } from "@/components/cards/tell-card";
import { copy } from "@/content/copy";

export function Inside() {
  return (
    <section
      id="inside"
      aria-labelledby="inside-title"
      className="mx-auto max-w-6xl scroll-mt-4 px-4 pt-16 pb-20 sm:px-6 sm:pt-20"
    >
      <h2
        id="inside-title"
        className="text-[clamp(2rem,5vw,3rem)] leading-tight font-black tracking-tight"
      >
        {copy.inside.title}
      </h2>
      <p className="mt-1 text-lg font-semibold text-soft-foreground sm:text-xl">
        {copy.inside.lead}
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <TellCard />
        <LendCard />
        <SaveCard />
        <MonthCard />
      </div>
    </section>
  );
}
