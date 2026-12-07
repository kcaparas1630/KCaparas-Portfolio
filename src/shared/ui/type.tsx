import type { ReactNode } from "react";
import styles from "./type.module.css";

interface Properties {
  children: ReactNode;
  className?: string | undefined;
}

export function Kicker({ children, className }: Properties) {
  return (
    <p className={[styles.kicker, className].filter(Boolean).join(" ")}>
      {children}
    </p>
  );
}

export function Heading({ children, id }: { children: ReactNode; id: string }) {
  return (
    <h2 className={styles.heading} id={id}>
      {children}
    </h2>
  );
}
