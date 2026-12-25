import type { CSSProperties } from "react";
import { cn } from "cn";
import { copy } from "@/content/copy";
import { example, perDay, savedFrom } from "@/content/example";
import styles from "./sign.module.css";

const afterBills = example.cameIn - example.bills;
const amounts = {
  "--start": perDay(example.cameIn),
  "--after-bills": perDay(afterBills),
  "--left": perDay(afterBills - savedFrom(example.suggestedPercent)),
} as CSSProperties;

/**
 * Counts down once, from all the money to what's left for today, or shows that
 * right away when it's `still`. Whoever uses it says the same in words for
 * screen readers.
 */
export function Sign({ still = false }: { still?: boolean }) {
  const { sign } = copy.hero;

  return (
    <div className={cn(styles.sign, still && styles.still)} style={amounts}>
      <div className={styles.board}>
        <span className={styles.amount} />
        <span className={styles.labels}>
          <span className={styles.first}>{sign.start}</span>
          <span className={styles.second}>{sign.afterBills}</span>
          <span className={styles.third}>{sign.afterSavings}</span>
          <span className={styles.last}>{sign.today}</span>
        </span>
      </div>
    </div>
  );
}
