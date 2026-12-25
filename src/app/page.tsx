import { Scene } from "@/components/scene/scene";
import { Closing } from "@/components/sections/closing";
import { Compare } from "@/components/sections/compare";
import { Hero } from "@/components/sections/hero";
import { Inside } from "@/components/sections/inside";
import { SiteFooter } from "@/components/site-footer";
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
      <SiteFooter />
    </>
  );
}
