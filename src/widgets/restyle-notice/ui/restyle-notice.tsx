"use client";

import { useThemeInUrl } from "@/entities/restyle";
import { ResetThemeButton } from "@/features/reset-theme";
import styles from "./restyle-notice.module.css";

function focusMain() {
  const main = document.querySelector("main");

  if (main === null) return;

  main.tabIndex = -1;
  main.focus({ preventScroll: true });
}

export function RestyleNotice() {
  const theme = useThemeInUrl();

  if (theme === undefined) return null;

  return (
    <aside className={styles.notice} aria-label="Restyle">
      <p className={styles.text}>
        You&apos;re seeing a visitor&apos;s restyle of this site.
      </p>
      <ResetThemeButton className={styles.reset} onReset={focusMain} />
    </aside>
  );
}
