# Koami landing page: the plan

**Written:** 2026-12-25, updated the same day for the chosen reference. **Status:** steps 1 to 6 are
built.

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
- **Release order:** iPhone first, then Android. Not in a store yet.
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

The app is pre-release and some screens run on stand-ins, so the page has to stay behind the app.

| Works today: say it                                                    | Not real yet: leave it out                               |
| ---------------------------------------------------------------------- | -------------------------------------------------------- |
| Add an entry with the number pad, or a simple sentence ("coffee 4.50") | Kimo answering questions, AI chat, "Can I buy this?"     |
| Daily limit that keeps bills, loans and pockets aside                  | Voice, receipt photos, several entries in one sentence   |
| Loans given and taken, part repayments, reminders in 3 tones           | Reminders sent _for_ you: the user always sends them     |
| Pockets, money-in plan, "keep what's left of each day"                 | Backup, sync, "your data is safe if you lose your phone" |
| Bills, regular income, Your month, search, own categories              | Leagues, friends, invites                                |
| Weekly check-in, streaks, daily quests                                 | Koami Pro and its prices                                 |
| Every country and currency, English and Bangla                         | Bank connection, reading SMS, CSV or PDF export          |
| Works offline and without an account; app lock                         | Dark mode, widgets, Siri                                 |

Three wordings to be careful with:

- **Privacy:** say "works without an account" and "no bank login". Don't say "your data never leaves
  your phone": that stops being true when backup arrives.
- **Pockets:** they only mark money as saved. Say "your money stays where it is", so nobody thinks
  Koami holds it.
- **No made-up proof:** no ratings, user counts, press logos or testimonials until they're real.

---

## 3. What the page is for

**One goal: the main button.** No waitlist (decided on 2026-12-25): the app should follow soon, and the site
and the app are marketed together. One file switches the whole site, `src/content/launch.ts`:

| Filled in      | What the page shows                                            |
| -------------- | -------------------------------------------------------------- |
| nothing        | "Coming soon to iPhone"; the main button goes to what's inside |
| `appStoreId`   | "Get Koami for iPhone", and Safari's own App Store bar         |
| `playStoreUrl` | "Get Koami for Android" next to it                             |

---------- | --------------------------------------- |
| `waitlist` | Email field |
| `ios` | App Store badge, plus email for Android |
| `both` | Both store badges |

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
| Two buttons side by side                                         | Same, with the app's chunky green button                      |
| Four pixel characters standing on number pills                   | Four small Kimos, each busy with something, standing on facts |
| 2×2 white cards: icon, title, one line, small tags               | Same, but each card does something when touched               |
| Pale closing panel with one button                               | Kimo cheering, email field                                    |

**We take the structure and the mood, not the look.** Its purple-to-blue gradients, pixel letters and
glowing borders belong to that site. Ours come from the app: green, off-white, Kimo yellow, Nunito.

---

## 5. The page: three parts

First-draft copy, in the app's voice.

### Part 1. Hero (one screen)

Small Koami logo at the top left, nothing else up there.

> # Know what you can
>
> # _spend today_
>
> Koami counts your bills and savings first, then shows _what’s left for today_.
>
> **[ Tell me when it's ready ]** [ See what's inside ]

Behind it Kimo rises over the hills, blinks and looks at the pointer. In front, four small Kimos stand on
four pills. **Facts, not user numbers:**

| Kimo is…           | Pill                             |
| ------------------ | -------------------------------- |
| tapping a coin     | **2 taps** to add anything       |
| waving at a friend | **3 ways** to ask for money back |
| holding a sprout   | **0** bank logins                |
| wearing a backpack | **152** currencies               |

### Part 2. "What's inside" (2×2 cards)

| Card                                     | One line                                         | What you can do in it                                                       |
| ---------------------------------------- | ------------------------------------------------ | --------------------------------------------------------------------------- |
| **Track:** Just tell Kimo                | Write it like you'd say it.                      | Tap "coffee 4.50", "got 200 from mum" or "lent Sam 20"; Kimo reads it back  |
| **Lend:** Get paid back, kindly          | Kimo writes the reminder. You decide to send it. | Switch Friendly / Neutral / Firm; the message changes (the app's own texts) |
| **Save:** Save a little before you spend | Your money stays where it is.                    | $2,000 came in: pick 5, 10, 15 or 20% and see what's left per day           |
| **See:** Where did it all go?            | Your month on one page, in plain words.          | Came in, spent and kept as three bars that fill when they come into view    |

Tags at the bottom of each card, like the reference: _Works offline_, _Loans both ways_, _Locked pockets_,
_Bills and paydays_. No links to other pages, so no arrows.

### Part 3. The old way, or Kimo's way

A small table like the one on [moneko.io](https://moneko.io/), but against the old ways instead of other
apps: pick a notebook, a spreadsheet or your head, and see five everyday jobs next to Koami. **Rules:** no
product names, only what Koami does today, and say that you still enter your spending yourself.

### Part 4. Closing panel

> **Money, made friendly.**
> Koami is coming to iPhone first, then Android. Leave your email and Kimo will tell you.
>
> [ email ] **[ Tell me ]**

Footer line under it: © Koami · Privacy · Terms · Support.

**Dropped from the first plan:** Kimo's three manners, the "Yours, anywhere" section, the questions and the
phone mockups. The questions move to `/support`.

### On a phone

One column. The title stays on two lines, buttons are full width, pills go 2×2 and cards stack. The scene
stays, with a smaller Kimo so text never sits on his face.

### Other pages

| Page                 | Why                                                       | When                                                   |
| -------------------- | --------------------------------------------------------- | ------------------------------------------------------ |
| `/privacy`, `/terms` | App stores and the app itself link to them (app plan 3.4) | Before release. Privacy also before the waitlist opens |
| `/support`           | App Store requires a support link. Has the questions      | Before release                                         |
| `/delete-account`    | Google Play requires a web page (app plan 3.6)            | Before accounts go live                                |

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

- Next.js 16 App Router, fully static. Only the cards, the scene's pointer effect and the email form run in
  the browser. Motion is CSS; no animation package needed.
- The app's colors replace shadcn's defaults in `globals.css`; Nunito replaces Geist.
- shadcn for button and input, restyled to match the app. The choices in the cards are real radio buttons,
  so arrow keys and screen readers work by themselves.
- All copy in one file, so Bangla can come later without touching the layout.
- Kimo is one SVG component, redrawn from the app's `sprout_avatar_painter.dart` (a 120×120 grid). The
  sun, the four small ones and the cheering one are the same component with another face and prop.

```
src/
  app/            layout, page, opengraph-image, privacy, terms, support, delete-account
  content/        copy.ts, launch.ts (the stage switch)
  components/
    kimo/         kimo.tsx, faces.ts
    scene/        sky, clouds, hills, field
    sections/     hero, inside, closing
    cards/        track, lend, save, see
    ui/           shadcn
```

---

## 8. Steps

**Start here.** Steps 1 to 6 need nothing from anyone.

- [x] **1. Base.** Colors, Nunito and the handwritten font, chunky button, page title and description,
      `copy.ts`. Remove the starter page.
      _Done when:_ a title and a button on an empty page already look like Koami.
- [x] **2. Kimo.** The SVG component: hello, cheerful, talking and cheering faces; blink, wave, hop.
      _Done when:_ he looks the same as in the app, side by side.
- [x] **3. The scene.** Sky, clouds, hills, field, and Kimo as the rising sun. Fixed behind the page.
      _Done when:_ it holds up from 360 to 1920 wide, and scrolling stays smooth.
      **Look at it together before going on:** done, approved on 2026-12-25.
      Kimo sets behind the hill while you scroll, so text never crosses his face. On phones the second
      button is hidden to give him room.
- [x] **4. Hero.** Title, line, buttons, four small Kimos on their pills, each with a move of his own.
      Kimo holds a sign that counts down once from $66 to $40 for today (the Save card's example, shared in
      `src/content/example.ts`). Tap him and he hops, laughs and plants sprouts; he cheers for the main button.
- [x] **5. The four cards.** Track, Lend, Save, See.
      _Done when:_ texts and sums match what the app shows for the same input.
- [x] **6. Closing panel and footer,** and the picture shown when the link is shared (a capture of the real
      scene, `src/app/opengraph-image.png`: take it again when the hero changes). Until step 7 the form sends
      and keeps nothing, and says so. The footer gets its links in step 8, when the pages exist.
- [x] **7. Email list:** dropped, see section 3. A finished version is on the `email-list` branch.
- [ ] **8. Privacy, Terms, Support.** Built, in `src/content/`. The texts are drafts until you approve them,
      still have to say who runs Koami, and are for an app **without** accounts, backup or AI.
- [ ] **9. Check:** keyboard, screen reader, contrast, 200% text, Reduce Motion, 360px phones, Lighthouse
      95+, and every claim against section 2.
- [x] **10. Go live** on `koami.app`: done early, on 2026-12-25. Vercel project `koami-website`; every push to
      `main` goes live. DNS is in Cloudflare: two CNAME records, "DNS only". `www` redirects to `koami.app`.

---

## 9. Decisions

If you just say "yes", I use the suggestion.

|       | Question                        | Suggestion                                    | Blocks |
| ----- | ------------------------------- | --------------------------------------------- | ------ |
| **1** | Collect emails before release?  | No, decided on 2026-12-25                     | none   |
| **2** | Where is it hosted?             | Vercel, with the domain staying in Cloudflare | 10     |
| **3** | Which currency in the examples? | US dollars; the audience is worldwide         | none   |
| **4** | Contact address?                | `hello@koami.app`                             | 8      |
| **5** | A Bangla page at launch?        | Later. The app keeps Bangladesh for last      | none   |

## 10. Needed from the app side

- **The name.** Koami isn't checked in the stores or as a trademark yet (app plan 8.4). Do that before
  putting money or publicity behind this page.
- **Changes.** When backup, Ask Kimo, Pro or Leagues become real, section 2 changes first, then the page.
- **Screenshots are no longer needed** for the page. The app stores will still want clean ones: today's
  have the debug ribbon and taka-sized amounts with a dollar sign.
