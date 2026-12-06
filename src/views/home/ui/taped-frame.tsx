import type { ReactNode } from "react";
import styles from "./taped-frame.module.css";

const PLACEHOLDERS = [
  "linear-gradient(135deg, #13261f 0 40%, #f5c400 40% 62%, #cfe0d8 62%)",
  "linear-gradient(135deg, #cfe0d8 0 50%, #13261f 50%)",
  "linear-gradient(160deg, #fdfdfb 0 30%, #13261f 30% 34%, #fdfdfb 34% 64%, #13261f 64% 68%, #f5c400 68%)",
  "radial-gradient(circle at 30% 60%, #b5341f 0 12%, transparent 13%), linear-gradient(135deg, #13261f 0 55%, #cfe0d8 55%)",
];

interface Properties {
  position: number;
  flip: boolean;
  children?: ReactNode;
  note?: ReactNode;
}

export function TapedFrame({ position, flip, children, note }: Properties) {
  return (
    <div className={styles.wrap} data-flip={flip || undefined}>
      <span className={styles.tape} data-motion="tape" data-side="left" />
      <span className={styles.tape} data-motion="tape" data-side="right" />
      <figure
        className={styles.frame}
        data-motion="drift"
        style={
          children
            ? undefined
            : { background: PLACEHOLDERS[(position - 1) % PLACEHOLDERS.length] }
        }
      >
        {children}
      </figure>
      {note}
    </div>
  );
}
