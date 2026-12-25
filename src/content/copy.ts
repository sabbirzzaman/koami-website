/**
 * Every word on the page, in one place, so another language can be added later.
 * What Kimo says in the cards is the app's own wording (`app_en.arb`).
 */
export const copy = {
  brand: "Koami",
  meta: {
    title: "Koami: money, made friendly",
    description:
      "Know what you can spend today. Koami keeps your bills and savings aside, remembers who owes you, and never asks for your bank login.",
  },
  hero: {
    titleStart: "Know what you can",
    titleEnd: "spend today",
    leadBefore: "Koami counts your bills and savings first, then shows",
    leadAccent: "what’s left for today",
    sayHi: "Say hi to Kimo",
    sign: {
      start: "a day",
      afterBills: "after bills",
      afterSavings: "after savings",
      today: "for today",
    },
    /** The sign in words, for screen readers. */
    signInWords: (cameIn: string, bills: string, saved: string, left: string) =>
      `For example, with ${cameIn} in, ${bills} of bills and ${saved} for savings, you have ${left} for today.`,
    primary: "Tell me when it’s ready",
    secondary: "See what’s inside",
    facts: {
      taps: { number: "2 taps", label: "to add anything" },
      tones: { number: "3 ways", label: "to ask for money back" },
      logins: { number: "0", label: "bank logins" },
      currencies: { number: "152", label: "currencies" },
    },
  },
  inside: {
    title: "What’s inside",
    lead: "Four things Kimo helps you with. Go on, try them.",
  },
  tell: {
    title: "Just tell Kimo",
    lead: "Write it like you’d say it. He puts it in the right place.",
    question: "What happened?",
    options: [
      {
        say: "coffee 4.50",
        title: "Spent $4.50",
        details: "Coffee · Food · Today · From: Cash",
      },
      {
        say: "got 200 from mum",
        title: "Got $200",
        details: "From mum · From family · Today · To: Cash",
      },
      {
        say: "lent Sam 20",
        title: "Lent $20",
        details: "Sam · Today · From: Cash",
      },
    ],
    tags: ["Works offline", "Your own categories"],
  },
  lend: {
    title: "Get paid back, kindly",
    lead: "Kimo writes the reminder. You decide whether to send it.",
    question: "Tone of the reminder",
    options: [
      {
        tone: "Friendly",
        text: "Hey Sam! Hope you’re doing well. Small reminder about the $20, due tomorrow (1 Jun). Whenever it suits you is perfect.",
      },
      {
        tone: "Neutral",
        text: "Hi Sam, a reminder that the $20 from 20 May is due tomorrow (1 Jun). You can send it to my Venmo. Thanks!",
      },
      {
        tone: "Firm",
        text: "Sam, the $20 from 20 May is due tomorrow (1 Jun). Please send it by then, or tell me a date that works.",
      },
    ],
    tags: ["Loans both ways", "Paid back in parts"],
  },
  save: {
    title: "Save before you spend",
    lead: "When money comes in, put a little in a pocket. It stays in your own account.",
    cameIn: "came in",
    question: "How much to save",
    bills: "Bills",
    pockets: "Into your pockets",
    left: "Yours to spend",
    perDay: "a day",
    less: "A small start still counts.",
    suggested: "Kimo suggests 10%. Your bills are covered too.",
    more: "Ambitious! Future you is cheering.",
    tags: ["Locked pockets", "Keep what’s left of each day"],
  },
  month: {
    title: "See where it all went",
    lead: "Your month on one page, in plain words.",
    name: "May",
    cameIn: "Came in",
    spent: "Spent",
    kept: "Kept",
    note: "You spent $165 less than in April.",
    tags: ["By category", "Search anything", "Weekly check-in"],
  },
  compare: {
    title: "Ask a chat, or just look",
    lead: "Pick a question and see both answers.",
    pick: "Question to compare",
    chat: "An AI chat",
    example: "Example",
    there: "Already there",
    questions: [
      {
        ask: "What can I spend today?",
        reply:
          "Happy to help! What came in this month, what are your bills, and how much do you want to save?",
      },
      {
        ask: "Who still owes me money?",
        reply:
          "I can help you keep track. Who did you lend to, how much, and when is it due?",
      },
      {
        ask: "Where did my money go in May?",
        reply:
          "Paste what you spent in May and I’ll sort it into categories for you.",
      },
    ],
    /** Kimo's sign in words, for screen readers. */
    today: "$40 for today.",
    /** The app's own words. */
    back: {
      title: "Coming back to you",
      owes: "owes",
      paid: "paid",
      due: "Due tomorrow",
    },
    went: "Where it went",
    fair: "AI chats are great for advice. Koami keeps track, so the answer is already there.",
  },
  closing: {
    titleStart: "Money, made",
    titleEnd: "friendly",
    lead: "Koami is coming to iPhone first, then Android. Leave your email and Kimo will tell you when it’s ready.",
    form: {
      label: "Your email",
      placeholder: "you@example.com",
      submit: "Tell me",
      /** What the line under the field says. */
      notes: {
        idle: "Sign-up opens soon.",
        missing: "Type your email first.",
        wrong: "That email doesn’t look right. Check it once more?",
        closed:
          "Sign-up isn’t open yet, so your email wasn’t saved. Please come back soon.",
      },
    },
  },
  footer: "© 2026 Koami",
} as const;
