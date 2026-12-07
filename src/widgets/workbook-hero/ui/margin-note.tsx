import type { ReactNode } from "react";
import styles from "./margin-note.module.css";

interface Properties {
  children: ReactNode;
  className?: string | undefined;
  tilt?: number;
  writeAfter?: number | undefined;
}

export function MarginNote({
  children,
  className,
  tilt = 0,
  writeAfter,
}: Properties) {
  return (
    <span
      className={[
        styles.note,
        writeAfter === undefined ? "" : styles.onLoad,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        rotate: `${String(tilt)}deg`,
        animationDelay:
          writeAfter === undefined ? undefined : `${String(writeAfter)}ms`,
      }}
      data-motion={writeAfter === undefined ? "write" : undefined}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}

export function MarginArrow({ className }: { className?: string | undefined }) {
  return (
    <svg
      className={[styles.arrow, className].filter(Boolean).join(" ")}
      width="120"
      height="60"
      viewBox="0 0 120 60"
      aria-hidden="true"
    >
      <path pathLength={1} d="M110 8 C70 10,40 30,14 52" />
      <path pathLength={1} d="M14 52 l14 -2 M14 52 l3 -13" />
    </svg>
  );
}
