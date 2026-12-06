import type { ReactNode } from "react";
import styles from "./ink-stage.module.css";

function Sketch({ flip }: { flip: boolean }) {
  const frame = flip ? 110 : 760;
  const text = flip ? 560 : 180;
  const line = (from: number, to: number, y: number) =>
    `M${String(text + from)} ${String(y)} L${String(text + to)} ${String(y - 1)}`;

  return (
    <svg
      className={styles.sketch}
      viewBox="0 0 1100 340"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d={`M${String(frame)} 50 L${String(frame + 330)} 48 L${String(frame + 332)} 280 L${String(frame - 2)} 282 Z`}
      />
      <path
        d={`M${String(frame)} 50 L${String(frame + 332)} 280 M${String(frame + 330)} 48 L${String(frame - 2)} 282`}
      />
      <path d={line(0, 100, 40)} />
      <path className={styles.thick} d={line(0, 400, 110)} />
      <path d={line(0, 440, 160)} />
      <path d={line(0, 380, 186)} />
      <path d={`${line(0, 90, 232)} ${line(130, 220, 232)}`} />
      <path d={line(0, 150, 280)} />
    </svg>
  );
}

export function InkStage({
  flip,
  children,
}: {
  flip: boolean;
  children: ReactNode;
}) {
  return (
    <div className={styles.stage} data-motion="stage">
      <Sketch flip={flip} />
      <div className={styles.built}>{children}</div>
      <div className={styles.line} aria-hidden="true">
        <span>ink line</span>
      </div>
    </div>
  );
}
