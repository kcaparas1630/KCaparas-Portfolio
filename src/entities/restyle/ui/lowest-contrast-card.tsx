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

  if (lowest === undefined) {
    return (
      <p className={styles.card}>
        <span className={styles.ratio}>–</span>
        <span>The lowest contrast shows here once the colours load.</span>
      </p>
    );
  }

  const passes = lowest.ratio >= contrastWordsNeed;

  return (
    <p className={styles.card}>
      <span className={styles.ratio}>{lowest.ratio.toFixed(2)}:1</span>
      <span className={styles.verdict} data-passes={passes ? "" : undefined}>
        {passes ? "Readable: words need 4.5:1" : "Below the 4.5:1 words need"}
      </span>
      <span>
        The lowest contrast here now, {lowest.pair}. The server refuses or fixes
        a theme with any pair below 4.5:1.
      </span>
    </p>
  );
}
