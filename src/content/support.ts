/** Mostly the app's own Help (`help…` in `app_en.arb`), so both say the same. */
export const support = {
  title: "Questions",
  description: "Quick answers about Koami, and where to write to us.",
  lead: "Kimo answers the ones people ask most.",
  /** Also on the home page. */
  first: [
    {
      ask: "Do I need an account?",
      answer:
        "No. You can use Koami without one, and it works without internet too.",
    },
    {
      ask: "Does it connect to my bank?",
      answer:
        "No, and it never asks for your bank login. So it can’t see what you spend, and you add it yourself. That’s quick: type the amount, pick what it was for, done.",
    },
    {
      ask: "What does it cost?",
      answer: "Koami is free.",
    },
    {
      ask: "Where is my data?",
      answer:
        "On your phone. You can download a copy or delete everything yourself, on the You tab.",
    },
  ],
  more: [
    {
      ask: "Which phones does it work on?",
      answer:
        "iPhone and Android. You’ll find Koami in the App Store and on Google Play.",
    },
    {
      ask: "Where does today’s limit come from?",
      answer:
        "I take what’s in your accounts, leave out your pockets, and the bills and loans you have to pay before money comes in next. The rest I spread over the days until then. If I don’t know when that is, I use 30 days.",
    },
    {
      ask: "Does a pocket move my real money?",
      answer:
        "No. The money stays in your bank or wallet. A pocket only marks it as saved, so it doesn’t count as money to spend.",
    },
    {
      ask: "Do you message people who owe me?",
      answer:
        "Never without you. I write a kind reminder and tell you when it’s time, and you decide whether to send it.",
    },
    {
      ask: "I added something wrong",
      answer:
        "Open the account it’s in and tap it. You can change it or delete it, and the balance follows. Is it part of a loan? Then change it on the loan.",
    },
    {
      ask: "My balance doesn’t match",
      answer:
        "Open the account and tap Fix balance. Type what’s really in it, and I’ll write down the difference.",
    },
    {
      ask: "What if I lose my phone?",
      answer:
        "Then what’s in Koami is lost too, because it’s only on that phone. The same happens if you delete the app. You can download a copy under “Download or delete my data” on the You tab, to look things up later.",
    },
    {
      ask: "How do I delete my data?",
      answer:
        "Open the You tab and tap “Download or delete my data”. You don’t have to ask us first.",
    },
    {
      ask: "Which currencies and languages are there?",
      answer:
        "152 currencies, in English and Bangla. If you move, change it under “Country and currency” on the You tab. Nothing is converted.",
    },
  ],
} as const;
