import type { ReactNode } from "react";
import { EMAIL_HREF } from "@/shared/lib/contact";
import styles from "./email-kent-button.module.css";

export function EmailKentButton({
  children,
  ...rest
}: {
  children: ReactNode;
  "data-motion"?: string;
}) {
  return (
    <a className={styles.button} href={EMAIL_HREF} {...rest}>
      {children}
    </a>
  );
}
