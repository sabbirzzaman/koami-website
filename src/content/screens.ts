import type { StaticImageData } from "next/image";

type Screen = { name: string; line: string; image: StaticImageData | null };

/**
 * Real screenshots from the released app: English, dollars, no debug ribbon.
 * Import them here (`import home from "./screens/home.png"`). The part stays
 * off the site until all three are in; `pnpm dev` shows it with empty frames.
 */
export const screens: Screen[] = [
  { name: "Home", line: "What you can spend today", image: null },
  { name: "Loans", line: "Who owes you, and when it’s due", image: null },
  {
    name: "Your month",
    line: "What came in, what went out, what you kept",
    image: null,
  },
];
