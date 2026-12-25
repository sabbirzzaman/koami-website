/**
 * What the app and this website do with personal data. Change it before they
 * change, never after. This is for a first version WITHOUT accounts, backup or
 * AI: each of those needs new text here first.
 */
export const privacy = {
  title: "Privacy",
  description:
    "What the Koami app and website do with your data, in plain words.",
  updated: "26 December 2026",
  lead: "This is about the Koami app and the website koami.app. Both are run by Koami, an independent project, and “we” on this page means Koami.",
  sections: [
    {
      title: "In short",
      text: [
        "What you write down in Koami is kept on your phone. It isn’t sent to us, so we can’t see it.",
        "We don’t sell data, we don’t show ads, and we never ask for your bank login.",
      ],
    },
    {
      title: "In the app",
      text: [
        "Koami keeps what you type in: your accounts, income and spending, loans with the names and phone numbers you add, pockets, bills and settings. All of it is on your phone.",
        "If your phone makes backups, for example to iCloud, what’s in Koami may be part of them. Those are between you and the company that makes the backup.",
        "App lock uses your phone’s own Face ID, fingerprint or passcode. Koami only hears yes or no.",
        "Notifications are planned on your phone. They never show an amount.",
      ],
    },
    {
      title: "When something leaves your phone",
      text: [
        "Only when you send it: a reminder you share by WhatsApp or SMS, a picture of a win, or a copy of your data. From then on, the app or person you send it to has it.",
      ],
    },
    {
      title: "On this website",
      text: [
        "The website sets no cookies and has no visitor tracking.",
        "Vercel, a company in the United States, hosts it. Like any web host, it handles technical details of each visit, such as your IP address and browser, to show you the page and keep it safe.",
      ],
    },
    {
      title: "The app store and email",
      text: [
        "Apple and Google show us download numbers. If you chose to share crash reports with app developers, we can see those too, without your name.",
        "If you write to us, we have your address and your message, and we use them to answer you. Cloudflare passes that mail on to us and Google (Gmail) stores it.",
      ],
    },
    {
      title: "Your choices",
      text: [
        "You can download or delete everything in the app yourself, under “Download or delete my data” on the You tab.",
        "You can also ask us what we have about you, or ask us to correct or delete it. If you’re not happy with our answer, you can complain to the data protection authority where you live.",
      ],
    },
    {
      title: "If this changes",
      text: [
        "We change this page before the app or website does something new with your data.",
      ],
    },
  ],
} as const;
