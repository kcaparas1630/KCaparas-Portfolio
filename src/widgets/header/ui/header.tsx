"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/shared/ui";
import styles from "./header.module.css";

interface NavLink {
  label: string;
  href: string;
}

const LINKS: NavLink[] = [
  { label: "work", href: "/projects" },
  { label: "writing", href: "/blog" },
];

export function Header() {
  const pathname = usePathname();
  const isCurrent = (href: string) =>
    !href.includes("#") && pathname.startsWith(href);

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <Link
          className={styles.brand}
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
        >
          kent caparas<span className={styles.dot}>.</span>
        </Link>
        <nav className={styles.nav} aria-label="Main">
          {LINKS.map((link) => (
            <Button
              key={link.href}
              className={styles.link}
              render={<Link href={link.href} />}
              aria-current={isCurrent(link.href) ? "page" : undefined}
            >
              {link.label}
            </Button>
          ))}
        </nav>
      </div>
    </header>
  );
}
