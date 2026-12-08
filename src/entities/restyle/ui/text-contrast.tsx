import { contrastRatio } from "../lib/contrast-ratio";
import type { LiveTokens } from "../model/use-live-tokens";
import styles from "./text-contrast.module.css";

export function TextContrast({ tokens }: { tokens: LiveTokens }) {
  const ratio = contrastRatio(
    tokens["--color-sign-ink"] ?? "",
    tokens["--color-stone-ground"] ?? "",
  );

  return (
    <p className={styles.contrast}>
      <span className={styles.ratio}>
        {ratio === undefined ? "–" : `${ratio.toFixed(2)} : 1`}
      </span>
      <span>
        Contrast of text.colour on background.page. WCAG AA asks for at least
        4.5:1. bottega-ui checks this pair and every other pair of words and
        background in a restyle, and fixes or refuses one that falls short.
      </span>
    </p>
  );
}
