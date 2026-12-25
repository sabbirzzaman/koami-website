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
  topBar: {
    label: "On this site",
    links: [
      { href: "/#inside", name: "What’s inside" },
      { href: "/#questions", name: "Questions" },
    ],
    get: "Get Koami",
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
    facts: {
      taps: { number: "2 taps", label: "to add anything" },
      tones: { number: "3 ways", label: "to ask for money back" },
      logins: { number: "0", label: "bank logins" },
      currencies: { number: "152", label: "currencies" },
    },
  },
  phones: {
    title: "This is what you open",
    lead: "One number for today. Everything else is one tap away.",
    missing: "Screenshot",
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
    title: "The old way, or Kimo’s way",
    lead: "How do you keep track now?",
    job: "What you want to do",
    /** The answers follow the order of `rows`. */
    ways: [
      {
        pick: "In a notebook",
        name: "A notebook",
        answers: [
          "Write it down, if the notebook is with you",
          "Add it all up yourself",
          "Flip back to find the page",
          "Find the right words yourself",
          "Go through every page and sort it",
        ],
      },
      {
        pick: "In a spreadsheet",
        name: "A spreadsheet",
        answers: [
          "Open the file, find the row, type it in",
          "Build the formula and keep it right",
          "Make another sheet for it",
          "Write the message yourself",
          "Set up the categories and the chart",
        ],
      },
      {
        pick: "In my head",
        name: "Your head",
        answers: [
          "Nothing to write, easy to forget",
          "A feeling, mostly",
          "Hope you both remember",
          "Keep waiting for a good moment",
          "“Where did it all go?”",
        ],
      },
    ],
    rows: [
      { job: "Add a coffee", koami: "Two taps, or tell Kimo “coffee 4.50”" },
      {
        job: "Know what’s left for today",
        koami: "One number, with bills and savings already taken off",
      },
      {
        job: "Remember who owes you",
        koami: "Who, how much and when it’s due, in one list",
      },
      {
        job: "Ask for it back",
        koami: "Kimo writes the reminder, you send it",
      },
      {
        job: "See where the month went",
        koami: "Sorted by category, on one page",
      },
    ],
    fair: "You still tell Koami what you spend. Kimo does the adding up.",
  },
  questions: {
    title: "Before you get it",
    lead: "What people ask first.",
    all: "All questions",
  },
  closing: {
    titleStart: "Money, made",
    titleEnd: "friendly",
    lead: "Start with today’s coffee. Kimo does the adding up.",
  },
  stores: { get: "Get Koami for", ios: "iPhone", android: "Android" },
  textPages: {
    updatedOn: "Last changed on",
    ask: "Something else? Write to",
    email: "hello@koami.app",
  },
  footer: {
    owner: "© 2026 Koami",
    label: "More about Koami",
    links: [
      { href: "/support", name: "Questions" },
      { href: "/privacy", name: "Privacy" },
      { href: "/terms", name: "Terms" },
    ],
  },
} as const;
