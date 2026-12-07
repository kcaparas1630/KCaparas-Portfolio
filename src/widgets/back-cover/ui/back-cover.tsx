import { EmailKentButton } from "@/features/contact-kent";
import { Kicker } from "@/shared/ui";
import styles from "./back-cover.module.css";

export function BackCover() {
  return (
    <section
      className={styles.back}
      id="hire"
      aria-labelledby="hire-title"
      data-motion="page"
    >
      <Kicker>Back cover</Kicker>
      <h2 className={styles.ask} id="hire-title" data-motion="ask">
        If you&apos;re hiring,
        <br />
        let&apos;s talk.
      </h2>
      <p className={styles.subline}>
        The résumé has the dates. This workbook has the work.
      </p>
      <EmailKentButton data-motion="pop">Email Kent →</EmailKentButton>
    </section>
  );
}
