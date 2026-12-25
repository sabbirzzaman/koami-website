import { Scene } from "@/components/scene/scene";
import { Closing } from "@/components/sections/closing";
import { Compare } from "@/components/sections/compare";
import { Hero } from "@/components/sections/hero";
import { Inside } from "@/components/sections/inside";
import { copy } from "@/content/copy";

export default function Home() {
  return (
    <>
      <Scene />
      <header className="absolute top-5 left-5 sm:left-8">
        <span className="text-2xl font-black tracking-tight text-primary">
          {copy.brand}
        </span>
      </header>
      <main>
        <Hero />
        <Inside />
        <Compare />
        <Closing />
      </main>
      <footer className="px-5 pt-8 pb-10 text-center font-bold text-soft-foreground">
        {copy.footer}
      </footer>
    </>
  );
}
