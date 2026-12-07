import type { ComponentPropsWithoutRef, ReactNode } from "react";
import styles from "./workbook.module.css";

const join = (...names: (string | undefined)[]) =>
  names.filter(Boolean).join(" ");

export function Workbook({
  children,
  className,
}: {
  children: ReactNode;
  className?: string | undefined;
}) {
  return <div className={join(styles.workbook, className)}>{children}</div>;
}

type PageProperties = ComponentPropsWithoutRef<"section"> & {
  as?: "section" | "main";
  tab?: string;
};

export function WorkbookPage({
  as: Element = "section",
  tab,
  className,
  children,
  ...rest
}: PageProperties) {
  return (
    <Element className={join(styles.page, className)} {...rest}>
      {tab && (
        <span className={styles.tab} aria-hidden="true">
          {tab}
        </span>
      )}
      {children}
    </Element>
  );
}
