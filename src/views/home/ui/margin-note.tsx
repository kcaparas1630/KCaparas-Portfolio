import type { ReactNode } from "react";
import styles from "./margin-note.module.css";

interface Properties {
  children: ReactNode;
  className?: string | undefined;
  tilt?: number;
}

export function MarginNote({ children, className, tilt = 0 }: Properties) {
  return (
    <span
      className={[styles.note, className].filter(Boolean).join(" ")}
      style={{ rotate: `${String(tilt)}deg` }}
      data-motion="write"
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
      <path data-motion="draw" d="M110 8 C70 10,40 30,14 52" />
      <path data-motion="draw" d="M14 52 l14 -2 M14 52 l3 -13" />
    </svg>
  );
}
