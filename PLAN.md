# Koami website: the plan

**Written:** 2026-12-25. **Changed the same day:** this is now the website of a **published app**, not a
page that announces one.

**Status:** everything in section 8, part A is built, on the `app-website` branch. Next: part B.

**The rule for everything below:** write and design as if Koami is already in the App Store and on Google
Play. No "coming soon", no waitlist, no "iPhone first".

**Source:** the app's code, README and `audit/plan.md` in `../finance-management`, its rendered test
screens, and the current build opened in a simulator (splash and welcome screen only; the other
screens were reviewed from the test pictures, not tapped through).

---

## 1. What Koami is

A friendly money app: **track** what you spend, **lend** without awkward asks, **save** a little each
time money comes in. Kimo, a round yellow character with a sprout on his head, does the talking.

- **The app is Koami, the character is Kimo.** Never swap them. "Sprout" and "Moniko" are old names.
- **Tagline, already in the app:** "Money, made friendly".
- **For:** anyone with money coming in: students, salaried people, freelancers, people running a home.
- **Where to get it:** App Store and Google Play. Until the real links exist, both buttons go to `#`.
- **Domain:** `koami.app`, managed in Cloudflare.

### Why someone would pick it

| Others                            | Koami                                                                   |
| --------------------------------- | ----------------------------------------------------------------------- |
| Need a linked bank, often US only | Works with cash, wallets and cards in any country, without a bank login |
| Show charts about the past        | Tells you what you can spend today                                      |
| Ignore money between friends      | Tracks loans and writes the reminder for you                            |
| Scold, or push cash advances      | Never shames, never sells you a loan                                    |

**Lending is the sharpest difference.** The app's own competitor research found nobody doing it well.
It gets its own card, and its own character in the hero.

---

## 2. What the page may say

The site goes public together with the app, so it may only promise what is in **the version people download**.
Some app screens still run on stand-ins; those stay out until they are real.

| Works today: say it                                                    | Not real yet: leave it out                               |
| ---------------------------------------------------------------------- | -------------------------------------------------------- |
| Add an entry with the number pad, or a simple sentence ("coffee 4.50") | Kimo answering questions, AI chat, "Can I buy this?"     |
| Daily limit that keeps bills, loans and pockets aside                  | Voice, receipt photos, several entries in one sentence   |
| Loans given and taken, part repayments, reminders in 3 tones           | Reminders sent _for_ you: the user always sends them     |
| Pockets, money-in plan, "keep what's left of each day"                 | Backup, sync, "your data is safe if you lose your phone" |
| Bills, regular income, Your month, search, own categories              | Leagues, friends, invites                                |
| Weekly check-in, streaks, daily quests                                 | Koami Pro and its prices                                 |
| Every country and currency, English and Bangla                         | Bank connection, reading SMS, PDF export                 |
| Works offline and without an account; app lock                         | Dark mode, widgets, Siri                                 |
| Download your data as Excel or CSV, or delete it all                   | Prices, until decision 3 is made                         |

Three wordings to be careful with:

- **Privacy:** say "works without an account" and "no bank login". Don't say "your data never leaves
  your phone": that stops being true when backup arrives.
- **Pockets:** they only mark money as saved. Say "your money stays where it is", so nobody thinks
  Koami holds it.
- **No made-up proof:** no ratings, user counts, press logos or testimonials until they're real.

---

## 3. What the site is for

**One goal: getting the app.** Every marketing post, ad and profile links here, and every part of the page
ends at the same two buttons.

- **Two buttons, always together:** "Get Koami for iPhone" and "Get Koami for Android". On a phone they sit
  side by side.
- **One file holds the links,** `src/content/launch.ts`. Both are `#` for now. Paste the real ones there and
  every button on the site changes.
- **When the App Store link is real,** iPhones also show Safari's own "Open in App Store" bar.
- **`#` never goes public.** While a button goes nowhere, the work stays on the `app-website` branch.
  It goes to `main`, and so to koami.app, when at least one link is real. If only one store is ready by
  then, only that button shows.

---

## 4. The reference

[designsystemsrepo.ai](https://designsystemsrepo.ai/), the page only. Its ruler, side menu, dot grid and
Human/Machine switch are left out.

**Why it works:** one illustrated world, very little text, and small characters that make it playful. The
whole page is three parts: hero, "What's inside" cards, closing panel.

| What it does                                                     | Our version                                                   |
| ---------------------------------------------------------------- | ------------------------------------------------------------- |
| A scene fills the screen and stays still while content scrolls   | Same: a quiet morning field                                   |
| A pale sun rises behind a city, with mountains and clouds        | **Kimo is the sun,** rising big and round behind green hills  |
| The ground is a grid running to the horizon                      | Rows of a planted field running to the horizon, with sprouts  |
| Big centered title, second line in a playful typeface and tilted | Same, second line hand-drawn in green                         |
| One handwritten word with a wavy underline                       | Same, on "friendly"                                           |
| Two buttons side by side                                         | The two store buttons, in the app's chunky green              |
| Four pixel characters standing on number pills                   | Four small Kimos, each busy with something, standing on facts |
| 2×2 white cards: icon, title, one line, small tags               | Same, but each card does something when touched               |
| Pale closing panel with one button                               | Kimo cheering, the two store buttons                          |

**We take the structure and the mood, not the look.** Its purple-to-blue gradients, pixel letters and
glowing borders belong to that site. Ours come from the app: green, off-white, Kimo yellow, Nunito.

---

## 5. The site

Still a short page. Two parts are new, **the app on a phone** and **a few questions**, because people who can
download it now want to see it and check the basics first.

| Order | Home page part             | State                            |
| ----- | -------------------------- | -------------------------------- |
| 0     | Top bar                    | Built                            |
| 1     | Hero                       | Built                            |
| 2     | See it on a phone          | Built                            |
| 3     | What's inside, four cards  | Built                            |
| 4     | The old way, or Kimo's way | Built                            |
| 5     | A few questions            | Built; the rest is on `/support` |
| 6     | Closing panel              | Built                            |
| 7     | Footer                     | Built                            |

### Part 0. Top bar

Koami on the left. On the right: What's inside · Questions · **[ Get Koami ]**. The button goes to the closing
panel. On a phone only the logo and the button show, and over the hero just the logo. It scrolls away with the page, so the
scene stays calm.

### Part 1. Hero (one screen)

> # Know what you can
>
> # _spend today_
>
> Koami counts your bills and savings first, then shows _what’s left for today_.
>
> **[ Get Koami for iPhone ]** **[ Get Koami for Android ]**

Behind it Kimo rises over the hills, blinks and looks at the pointer. In front, four small Kimos stand on
four pills. **Facts, not user numbers:**

| Kimo is…           | Pill                             |
| ------------------ | -------------------------------- |
| tapping a coin     | **2 taps** to add anything       |
| waving at a friend | **3 ways** to ask for money back |
| holding a sprout   | **0** bank logins                |
| wearing a backpack | **152** currencies               |

### Part 2. See it on a phone

> ## This is what you open
>
> One number for today. Everything else is one tap away.

Three real screens in simple phone frames, standing in the field, with a small Kimo peeking from behind one:

| Screen     | Line under it                              |
| ---------- | ------------------------------------------ |
| Home       | What you can spend today                   |
| Loans      | Who owes you, and when it's due            |
| Your month | What came in, what went out, what you kept |

- **Real screenshots only,** from the release version, in English and dollars, with the example numbers the
  rest of the page uses. No debug ribbon, no real person's data.
- Until those exist, this part is built with empty frames and **stays hidden on the site**.
- On a phone the three stand in a row you can swipe.

### Part 3. "What's inside" (2×2 cards)

| Card                                     | One line                                         | What you can do in it                                                       |
| ---------------------------------------- | ------------------------------------------------ | --------------------------------------------------------------------------- |
| **Track:** Just tell Kimo                | Write it like you'd say it.                      | Tap "coffee 4.50", "got 200 from mum" or "lent Sam 20"; Kimo reads it back  |
| **Lend:** Get paid back, kindly          | Kimo writes the reminder. You decide to send it. | Switch Friendly / Neutral / Firm; the message changes (the app's own texts) |
| **Save:** Save a little before you spend | Your money stays where it is.                    | $2,000 came in: pick 5, 10, 15 or 20% and see what's left per day           |
| **See:** Where did it all go?            | Your month on one page, in plain words.          | Came in, spent and kept as three bars that fill when they come into view    |

Tags at the bottom of each card, like the reference: _Works offline_, _Loans both ways_, _Locked pockets_,
_Bills and paydays_. No links to other pages, so no arrows.

### Part 4. The old way, or Kimo's way

A small table like the one on [moneko.io](https://moneko.io/), but against the old ways instead of other
apps: pick a notebook, a spreadsheet or your head, and see five everyday jobs next to Koami. **Rules:** no
product names, only what Koami does today, and say that you still enter your spending yourself.

### Part 5. A few questions

Four that decide whether someone downloads it, opening in place, with a link to all of them on `/support`:

1. Do I need an account?
2. Does it connect to my bank?
3. What does it cost?
4. Where is my data?

### Part 6. Closing panel

> **Money, made friendly.**
> Start with today's coffee. Kimo does the adding up.
>
> **[ Get Koami for iPhone ]** **[ Get Koami for Android ]**

Footer under it: © Koami · Questions · Privacy · Terms.

**Left out on purpose:** Kimo's three manners, a "Yours, anywhere" part, a blog, and ratings or reviews until
there are real ones.

### On a phone

One column. The title stays on two lines, the store buttons share one row, pills go 2×2 and cards stack. The scene
stays, with a smaller Kimo so text never sits on his face.

### Other pages

| Page              | What it's for                                                                                                                                  | State                                 |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| `/support`        | All questions, and our address. The App Store asks for it                                                                                      | Built                                 |
| `/privacy`        | The app and the website. Both stores ask for it                                                                                                | Draft, needs your OK                  |
| `/terms`          | What Koami is and isn't                                                                                                                        | Draft, needs your OK                  |
| `/get`            | **New.** One short link for marketing: sends an iPhone to the App Store and an Android phone to Google Play; a computer gets the closing panel | Needs both links                      |
| `/delete-account` | Google Play asks for it once the app has accounts                                                                                              | Only if decision 1 is "with accounts" |

---

## 6. Look and feel

|                           |                                                                       |
| ------------------------- | --------------------------------------------------------------------- |
| Page, cards, border       | `#FAFAF7`, `#FFFFFF`, `#E8EAE5` (2px)                                 |
| Ink, muted text           | `#111613`, `#5E6660`                                                  |
| Green, button ledge, tint | `#15803D`, `#0E5A2B`, `#EAF6EE`                                       |
| Kimo yellow, belly        | `#FFD66B`, `#FFE7A1`                                                  |
| Pill tints, from the app  | green `#EAF6EE`, amber `#FFF4DC`, violet `#ECEAFB`, blue `#E6EEFD`    |
| Scene                     | pale versions of the greens and yellow above, so text stays readable  |
| Font                      | Nunito 500–900; one handwritten font for "spend today" and "friendly" |
| Corners                   | buttons 18, cards 20, pills fully round                               |
| Main button               | 56 high, solid green, 4px ledge that sinks when pressed               |

- **The scene is flat shapes in SVG,** drawn by us. No glow, no gradient text, no emoji.
- **Text comes first.** The scene is pale enough that every line on it keeps 4.5:1 contrast.
- **Motion:** Kimo rises once on load; clouds drift; his sign counts down once, then bigger moves only answer the visitor; he blinks. With
  Reduce Motion on, nothing moves; Kimo only fades while you scroll.
- **Light only,** like the app.

---

## 7. How it's built

- Next.js 16 App Router, fully static. Only the cards, the comparison and Kimo's reactions run in
  the browser. Motion is CSS; no animation package needed.
- The app's colors replace shadcn's defaults in `globals.css`; Nunito replaces Geist.
- shadcn for the button, restyled to match the app. The choices in the cards are real radio buttons,
  so arrow keys and screen readers work by themselves.
- All copy in one file, so Bangla can come later without touching the layout.
- Kimo is one SVG component, redrawn from the app's `sprout_avatar_painter.dart` (a 120×120 grid). The
  sun, the four small ones and the cheering one are the same component with another face and prop.

```
src/
  app/            layout, page, opengraph-image, sitemap, support, privacy, terms, get
  content/        copy.ts, launch.ts (the store links), support.ts, privacy.ts, terms.ts
  components/
    kimo/         kimo.tsx, faces.ts
    scene/        sky, clouds, hills, field
    sections/     top bar, hero, phones, inside, compare, questions, closing
    cards/        track, lend, save, see
    ui/           shadcn
```

---

## 8. Steps

### Done

- [x] **1 to 6.** Base, Kimo, the scene, hero, four cards, closing panel and footer. The scene was approved on
      2026-12-25.
- [x] **7. The old way, or Kimo's way.** Live.
- [x] **8. Domain and hosting.** Vercel project `koami-website`; every push to `main` goes live. DNS is in
      Cloudflare, "DNS only". `www` redirects to `koami.app`.
- [x] **9. Questions, Privacy and Terms,** as drafts on the `app-website` branch.
- **Dropped:** the email list. A finished form is on the `email-list` branch.

### A. Can start now

- [x] **10. The published version.** Take out every "coming soon" and "iPhone first": hero, closing panel,
      Questions. Both store buttons everywhere, with `#`.
      _Done when:_ nothing on the site says or hints that the app isn't out.
- [x] **11. Top bar** with the small "Get Koami" button.
- [x] **12. A few questions** on the home page. The price answer says "Koami is free" (decision 3).
- [x] **13. See it on a phone:** frames, lines and the swipe row. Pictures are in `src/content/screens`.
- [ ] **14. Check.** Done on 2026-12-25: keyboard, 200% text, Reduce Motion, phones from 320 wide, Chrome and
      Firefox, Lighthouse 100 in every category, claims against section 2. **Left:** Safari and a screen
      reader, on a real iPhone.

### B. Needs something from you first

- [x] **15. Real screenshots** in step 13's frames, taken on the simulator with an example month. Take them again if
      Home, Loans or Your month change before the release.
- [ ] **16. Finish Privacy and Terms:** decisions 1 and 2, then your OK on the texts.
- [ ] **17. `hello@koami.app` has to receive mail.** Cloudflare forwards it to Gmail since 2026-12-26. Tick this
      when a test mail has arrived. Answers still go out from Gmail's own address.

### C. Launch day

- [ ] **18. Paste the store links** in `launch.ts`. Turn on Safari's App Store bar and `/get`.
- [ ] **19. New share picture,** so a shared link shows the hero as it is then.
- [ ] **20. Merge into `main`,** then try every button on koami.app with a real iPhone and a real Android phone.
- [ ] **21. Start marketing,** with `koami.app` or `koami.app/get` as the link.

---

## 9. Decisions

If you just say "yes", I use the suggestion.

|       | Question                                         | Suggestion                                                                              | Blocks |
| ----- | ------------------------------------------------ | --------------------------------------------------------------------------------------- | ------ |
| **1** | Does the first version of the app have accounts? | No. Everything stays on the phone, and Privacy is written that way now                  | 16     |
| **2** | Who runs Koami?                                  | Decided 2026-12-26: "Koami". There is no registered company, so no page may call it one | 16     |
| **3** | What does it cost?                               | Free, as long as Pro isn't sold. Then we can say so in the hero too                     | 12     |
| **4** | What if one store is ready before the other?     | Launch with that one button and add the other the day it's ready                        | 18     |
| **5** | Count visitors, to see which marketing works?    | Yes, Vercel's own counter without cookies. Privacy has to say so first                  | 21     |
| **6** | What stays on koami.app until launch?            | What's there now. Nobody has the link yet, and the new version replaces it at once      | none   |

**Decided:** Vercel for hosting, dollars in the examples, `hello@koami.app` as the address, no waitlist, a
Bangla version of the site later.

## 10. Needed from the app side

- **The published version decides what the site says.** If accounts, backup, Ask Kimo, Pro or Leagues are in it,
  section 2 and Privacy change first, then the pages.
- **Both stores:** Google wants a new personal account to test with 12 people for 14 days, so Android may come
  later than iPhone (decision 4).
- **Clean screenshots** of Home, Loans and Your month. The stores need them too.
- **The name.** Koami isn't checked in the stores or as a trademark yet (app plan 8.4). Do that before
  spending money on marketing.
