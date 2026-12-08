import {
  lowestContrast,
  pairsInTheComponents,
  pairsOnTheSite,
} from "../lib/lowest-contrast";
import type { LiveTokens } from "../model/use-live-tokens";
import styles from "./lowest-contrast-card.module.css";

const contrastWordsNeed = 4.5;

interface Properties {
  tokens: LiveTokens;
  within?: "site" | "components";
}

export function LowestContrastCard({ tokens, within = "site" }: Properties) {
  const lowest = lowestContrast(
    tokens,
    within === "site" ? pairsOnTheSite : pairsInTheComponents,
  );
  const passes = lowest !== undefined && lowest.ratio >= contrastWordsNeed;

  return (
    <div className={styles.card}>
      <p className={styles.label}>
        Lowest contrast {within === "site" ? "on this site" : "in the demo"}
      </p>
      <p className={styles.reading}>
        <span className={styles.ratio}>
          {lowest === undefined ? "–" : `${lowest.ratio.toFixed(2)}:1`}
        </span>
        {lowest !== undefined && (
          <span className={styles.pair}>{lowest.pair}</span>
        )}
      </p>
      {lowest !== undefined && (
        <p className={styles.passMark} data-passes={passes ? "" : undefined}>
          {passes ? "Readable: words need 4.5:1" : "Below the 4.5:1 words need"}
        </p>
      )}
      <p className={styles.note}>
        The server refuses or fixes a theme with any pair below 4.5:1.
      </p>
    </div>
  );
}
