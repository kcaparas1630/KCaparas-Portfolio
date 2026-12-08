"use client";

import { usePathname } from "next/navigation";
import { RESUME_HREF } from "@/entities/resume";
import { EMAIL_HREF } from "@/shared/lib/contact";
import { SiteLink } from "@/shared/ui";
import styles from "./site-nav.module.css";

const PAGES = [
  { href: "/", label: "Kent Caparas" },
  { href: "/projects", label: "Work" },
  { href: "/restyle", label: "Restyle" },
  { href: RESUME_HREF, label: "Résumé" },
];

const isAt = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href);

export function SiteNav() {
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Main">
        {PAGES.map(({ href, label }) => (
          <SiteLink
            key={href}
            className={
              href === "/" ? [styles.link, styles.brand].join(" ") : styles.link
            }
            href={href}
            aria-current={isAt(pathname, href) ? "page" : undefined}
          >
            {label}
            {href === "/" && <span className={styles.dot}>.</span>}
          </SiteLink>
        ))}
        <a className={[styles.link, styles.email].join(" ")} href={EMAIL_HREF}>
          Email →
        </a>
      </nav>
    </header>
  );
}
