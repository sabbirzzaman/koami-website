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

/** May, behind the month card and the comparison. The categories add up to `spent`. */
export const month = {
  cameIn: 2400,
  spent: 1035,
  categories: [
    { name: "Bills", amount: 600 },
    { name: "Groceries", amount: 215 },
    { name: "Food", amount: 130 },
    { name: "Transport", amount: 90 },
  ],
};

/** Money that's coming back. Sam's is the loan from the cards. */
export const loans = [
  { name: "Sam", owes: 20, paid: 0 },
  { name: "Mina", owes: 35, paid: 15 },
];
