import type { StaticImageData } from "next/image";
import home from "./screens/home.png";
import loans from "./screens/loans.png";
import month from "./screens/month.png";

type Screen = {
  name: string;
  line: string;
  alt: string;
  image: StaticImageData;
};

/**
 * Real screens of the app with an example month in dollars. Take them again
 * when the app looks different: no debug ribbon, nobody's own money.
 */
export const screens: Screen[] = [
  {
    name: "Home",
    line: "What you can spend today",
    alt: "Home in Koami: $4.50 of $40 spent today, and Sam owes $20, due tomorrow.",
    image: home,
  },
  {
    name: "Loans",
    line: "Who owes you, and when it’s due",
    alt: "Loans in Koami: $125 is coming back to you, you owe $50, and there’s a button to remind Sam.",
    image: loans,
  },
  {
    name: "Your month",
    line: "What came in, what went out, what you kept",
    alt: "Your month in Koami: $2,400 came in, $1,162.05 was spent, $1,237.95 was kept.",
    image: month,
  },
];
