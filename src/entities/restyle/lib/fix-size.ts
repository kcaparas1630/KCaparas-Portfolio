import type { ThemeFix } from "bottega-ui/tokens";
import { contrastRatio } from "./contrast-ratio";

const smallestContrastAPersonSees = 1.1;

export function splitFixesBySize(fixes: ThemeFix[]): {
  noticeable: ThemeFix[];
  slight: ThemeFix[];
} {
  const isSlight = ({ from, to }: ThemeFix) =>
    (contrastRatio(from, to) ?? Infinity) < smallestContrastAPersonSees;

  return {
    noticeable: fixes.filter((fix) => !isSlight(fix)),
    slight: fixes.filter((fix) => isSlight(fix)),
  };
}
