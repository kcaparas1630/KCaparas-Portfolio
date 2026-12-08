import { lowestContrast } from "../lib/lowest-contrast";
import type { LiveTokens } from "../model/use-live-tokens";
import styles from "./lowest-contrast-card.module.css";

export function LowestContrastCard({ tokens }: { tokens: LiveTokens }) {
  const lowest = lowestContrast(tokens);

  return (
    <p className={styles.card}>
      <span className={styles.ratio}>
        {lowest === undefined ? "–" : `${lowest.ratio.toFixed(2)}:1`}
      </span>
      <span>
        {lowest === undefined
          ? "The lowest contrast on the page shows here once its colours load."
          : `The lowest contrast here now: ${lowest.pair}. Words need 4.5:1, and the server refuses or fixes a theme with any pair below that.`}
      </span>
    </p>
  );
}
