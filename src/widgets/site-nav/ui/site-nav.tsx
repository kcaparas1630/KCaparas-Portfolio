"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";
import { RESUME_HREF } from "@/entities/resume";
import { EMAIL_HREF } from "@/shared/lib/contact";
import styles from "./site-nav.module.css";

const PAGES = [
  { href: "/projects", label: "Work" },
  { href: RESUME_HREF, label: "Résumé" },
];

interface Pill {
  left: number;
  width: number;
}

export function SiteNav() {
  const pathname = usePathname();
  const current = PAGES.find(({ href }) => pathname.startsWith(href))?.href;
  const [pill, setPill] = useState<Pill>();
  const links = useRef(new Map<string, HTMLAnchorElement>());

  useLayoutEffect(() => {
    const measure = () => {
      const link =
        current === undefined ? undefined : links.current.get(current);

      setPill(link && { left: link.offsetLeft, width: link.offsetWidth });
    };

    measure();
    addEventListener("resize", measure);

    return () => {
      removeEventListener("resize", measure);
    };
  }, [current]);

  return (
    <header className={styles.header}>
      <Link
        className={styles.brand}
        href="/"
        aria-current={pathname === "/" ? "page" : undefined}
      >
        Kent Caparas<span className={styles.dot}>.</span>
      </Link>
      <nav className={styles.nav} aria-label="Main">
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
        {PAGES.map(({ href, label }) => (
          <Link
            key={href}
            ref={(link) => {
              if (link) links.current.set(href, link);
            }}
            className={styles.link}
            href={href}
            aria-current={current === href ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
        <a className={[styles.link, styles.email].join(" ")} href={EMAIL_HREF}>
          Email →
        </a>
      </nav>
    </header>
  );
}
