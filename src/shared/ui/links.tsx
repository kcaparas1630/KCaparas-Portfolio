import { SiteLink } from "./site-link";
import type { ReactNode } from "react";
import { Button } from "./bottega";
import styles from "./links.module.css";

interface Properties {
  href: string;
  children: ReactNode;
  className?: string | undefined;
  native?: boolean;
  external?: boolean;
  "data-motion"?: string;
}

function target({ href, native = false, external = false }: Properties) {
  if (external) return <a href={href} rel="noopener" target="_blank" />;
  if (native || !href.startsWith("/")) return <a href={href} />;

  return <SiteLink href={href} />;
}

const join = (...names: (string | undefined)[]) =>
  names.filter(Boolean).join(" ");

export function TextLink(properties: Properties) {
  const { children, className } = properties;

  return (
    <Button
      variant="link"
      render={target(properties)}
      className={join(styles.text, className)}
    >
      {children}
    </Button>
  );
}

export function ButtonLink(properties: Properties & { quiet?: boolean }) {
  const { children, className, quiet = false } = properties;

  return (
    <Button
      variant={quiet ? "quiet" : "primary"}
      render={target(properties)}
      className={join(
        styles.button,
        quiet ? styles.quiet : styles.ink,
        className,
      )}
      data-motion={properties["data-motion"]}
    >
      {children}
    </Button>
  );
}
