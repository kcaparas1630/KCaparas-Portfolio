"use client";

import { useEffect, useState } from "react";
import { useThemeInUrl } from "@/entities/restyle";
import { ResetThemeButton } from "@/features/reset-theme";
import styles from "./restyle-notice.module.css";

function focusMain() {
  const main = document.querySelector("main");

  if (main === null) return;

  main.tabIndex = -1;
  main.focus({ preventScroll: true });
}

function useRestyleSectionInView(): boolean {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const section = document.getElementById("ai");

    if (section === null) return;

    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry?.isIntersecting ?? false);
    });

    observer.observe(section);

    return () => {
      observer.disconnect();
    };
  }, []);

  return inView;
}

export function RestyleNotice() {
  const theme = useThemeInUrl();
  const sectionInView = useRestyleSectionInView();

  if (theme === undefined) return null;

  return (
    <aside
      className={styles.notice}
      aria-label="Restyle"
      data-hidden={sectionInView ? "" : undefined}
      inert={sectionInView}
    >
      <p className={styles.text}>
        This site is restyled
        <span className={styles.more}>. The theme lives in the address</span>.
      </p>
      <ResetThemeButton className={styles.reset} onReset={focusMain} />
    </aside>
  );
}
