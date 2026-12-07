import type { ReactNode } from "react";
import { EMAIL_HREF } from "@/shared/lib/contact";
import { ButtonLink } from "@/shared/ui";
import styles from "./email-kent-button.module.css";

export function EmailKentButton({
  children,
  ...rest
}: {
  children: ReactNode;
  "data-motion"?: string;
}) {
  return (
    <ButtonLink className={styles.button} href={EMAIL_HREF} {...rest}>
      {children}
    </ButtonLink>
  );
}
