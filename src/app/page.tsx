import { Scene } from "@/components/scene/scene";
import { Closing } from "@/components/sections/closing";
import { Compare } from "@/components/sections/compare";
import { Hero } from "@/components/sections/hero";
import { Inside } from "@/components/sections/inside";
import { Phones } from "@/components/sections/phones";
import { Questions } from "@/components/sections/questions";
import { SiteFooter } from "@/components/site-footer";
import { TopBar } from "@/components/top-bar";

export default function Home() {
  return (
    <>
      <Scene />
      <TopBar overHero />
      <main>
        <Hero />
        <Phones />
        <Inside />
        <Compare />
        <Questions />
        <Closing />
      </main>
      <SiteFooter />
    </>
  );
}
