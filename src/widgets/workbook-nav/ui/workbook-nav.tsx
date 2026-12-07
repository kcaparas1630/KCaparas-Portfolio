"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import styles from "./workbook-nav.module.css";

const PAGES = [
  { id: "who", number: "p.1", label: "Who" },
  { id: "work", number: "p.2", label: "Work" },
  { id: "why", number: "p.3", label: "Why" },
  { id: "ai", number: "p.4", label: "AI" },
  { id: "hire", number: "", label: "Email →" },
];

interface Pill {
  left: number;
  width: number;
}

export function WorkbookNav() {
  const [current, setCurrent] = useState("who");
  const [pill, setPill] = useState<Pill>();
  const links = useRef(new Map<string, HTMLAnchorElement>());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const { id } of PAGES) {
      const page = document.getElementById(id);
      if (page) observer.observe(page);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  useLayoutEffect(() => {
    const measure = () => {
      const link = links.current.get(current);
      if (link) setPill({ left: link.offsetLeft, width: link.offsetWidth });
    };

    measure();
    addEventListener("resize", measure);

    return () => {
      removeEventListener("resize", measure);
    };
  }, [current]);

  const go = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const page = document.getElementById(id);
    if (!page) return;
    event.preventDefault();

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    page.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    history.replaceState(null, "", `#${id}`);
    setCurrent(id);
  };

  return (
    <nav className={styles.nav} aria-label="Workbook pages">
      {pill && (
        <span
          className={styles.pill}
          style={{
            width: pill.width,
            transform: `translateX(${String(pill.left)}px)`,
          }}
          aria-hidden="true"
        />
      )}
      {PAGES.map(({ id, number, label }) => (
        <a
          key={id}
          ref={(link) => {
            if (link) links.current.set(id, link);
          }}
          className={styles.link}
          href={`#${id}`}
          aria-current={current === id ? "location" : undefined}
          onClick={(event) => {
            go(event, id);
          }}
        >
          {number && <span className={styles.number}>{number} </span>}
          {label}
        </a>
      ))}
    </nav>
  );
}
