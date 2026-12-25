import type { CSSProperties } from "react";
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
 * Counts down once, from all the money to what's left for today. The hero says
 * the same in words for screen readers, because the scene is hidden from them.
 */
export function Sign() {
  const { sign } = copy.hero;

  return (
    <div className={styles.sign} style={amounts}>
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
