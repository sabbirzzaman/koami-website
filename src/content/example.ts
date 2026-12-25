/** One month in whole dollars: the example behind the hero's sign and the Save card. */
export const example = {
  cameIn: 2000,
  bills: 600,
  days: 30,
  suggestedPercent: 10,
};

export const savedFrom = (percent: number) => (example.cameIn * percent) / 100;

/** Like the app: rounded down, so it never promises too much. */
export const perDay = (amount: number) => Math.floor(amount / example.days);

export const dollars = (amount: number) => `$${amount.toLocaleString("en-US")}`;
