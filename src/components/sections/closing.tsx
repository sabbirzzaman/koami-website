import Link from "next/link";
import { copy } from "@/content/copy";
import { CheeringKimo } from "./cheering-kimo";
import { isLaunched, StoreLinks } from "./store-links";

const onGreen =
  "focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary";

/** The end of the page: Kimo cheering behind a panel with the way to the store. */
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
          {isLaunched ? closing.ready : closing.soon}
        </p>
        <div className="mt-7 flex flex-col justify-center gap-4 pb-1 sm:flex-row">
          {isLaunched ? (
            <StoreLinks variant="sunny" className={onGreen} />
          ) : (
            <p className="self-center rounded-full border-2 border-white/60 px-6 py-3 text-lg font-extrabold">
              {closing.badge}
            </p>
          )}
        </div>
        <p className="mt-5 font-bold">
          <Link
            href="/support"
            className={`inline-block rounded-sm py-2.5 underline underline-offset-4 outline-none focus-visible:ring-4 ${onGreen}`}
          >
            {closing.questions}
          </Link>
        </p>
      </div>
    </section>
  );
}
