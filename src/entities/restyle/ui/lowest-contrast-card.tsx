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
        {within === "site"
          ? "Lowest contrast of the pairs the server checks"
          : "Lowest contrast in the demo"}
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
          <span aria-hidden="true">{passes ? "✓" : "✕"}</span>{" "}
          {passes ? "Readable: words need 4.5:1" : "Below the 4.5:1 words need"}
        </p>
      )}
      <p className={styles.note}>
        The server moves any colour below 4.5:1 before the page changes.
      </p>
    </div>
  );
}
