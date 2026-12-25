import Image from "next/image";
import { Kimo } from "@/components/kimo/kimo";
import { copy } from "@/content/copy";
import { screens } from "@/content/screens";

/** Three screens of the app. On a phone they're a row to swipe. */
export function Phones() {
  const { phones } = copy;

  return (
    <section aria-labelledby="phones-title" className="pt-16 sm:pt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 md:text-center">
        <h2
          id="phones-title"
          className="text-[clamp(2rem,5vw,3rem)] leading-tight font-black tracking-tight text-balance"
        >
          {phones.title}
        </h2>
        <p className="mt-1 text-lg font-semibold text-soft-foreground sm:text-xl">
          {phones.lead}
        </p>
      </div>
      <div className="mt-2 flex snap-x snap-mandatory scroll-px-4 gap-6 overflow-x-auto px-4 pt-24 pb-4 md:justify-center md:gap-12">
        {screens.map(({ name, line, alt, image }, index) => (
          <figure
            key={name}
            className="relative w-60 shrink-0 snap-start text-center"
          >
            {index === 1 && (
              <Kimo
                face="cheerful"
                className="absolute -top-[5.25rem] left-1/2 w-28 -translate-x-1/2"
              />
            )}
            <div className="relative aspect-[390/844] overflow-hidden rounded-[2.25rem] border-[0.5rem] border-foreground bg-muted">
              <Image
                src={image}
                alt={alt}
                fill
                sizes="15rem"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-4 text-pretty">
              <span className="block text-xl font-black tracking-tight">
                {name}
              </span>
              <span className="font-semibold text-soft-foreground">{line}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
