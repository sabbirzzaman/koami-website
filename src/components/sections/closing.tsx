import { copy } from "@/content/copy";
import { CheeringKimo } from "./cheering-kimo";
import { StoreLinks } from "./store-links";

/** The end of the page: Kimo cheering behind a panel with the store buttons. */
export function Closing() {
  const { closing } = copy;

  return (
    <section
      id="get"
      aria-labelledby="get-title"
      className="mx-auto max-w-6xl scroll-mt-10 px-4 sm:px-6"
    >
      <CheeringKimo className="mx-auto -mb-6 w-36 origin-bottom select-none sm:-mb-7 sm:w-44" />
      <div className="relative rounded-2xl bg-primary px-5 py-10 text-center text-white sm:px-10 sm:py-14">
        <h2
          id="get-title"
          className="text-[clamp(2.25rem,6vw,4rem)] leading-none font-black tracking-[-0.03em]"
        >
          {closing.titleStart}{" "}
          <span className="inline-block -rotate-2 font-hand text-[1.2em] leading-[0.9] font-normal tracking-normal text-[#ffd66b]">
            {closing.titleEnd}
          </span>
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-lg leading-snug font-semibold text-pretty sm:text-xl">
          {closing.lead}
        </p>
        <StoreLinks variant="sunny" className="mt-7 justify-center pb-1" />
      </div>
    </section>
  );
}
