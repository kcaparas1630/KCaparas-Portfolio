import { ButtonLink, Heading, WorkbookPage } from "@/shared/ui";
import styles from "./restyle-section.module.css";

export function RestyleSection() {
  return (
    <WorkbookPage
      id="ai"
      tab="p.4 · AI"
      aria-labelledby="ai-title"
      data-motion="page"
    >
      <Heading id="ai-title">Restyle this site</Heading>
      <p className={styles.intro}>
        Describe a look and Claude picks this site&apos;s colours, body
        typeface, control corners and motion. The server checks every value for
        readable contrast before the page changes, and counts every try in
        public.
      </p>
      <ButtonLink className={styles.go} href="/restyle">
        Try a restyle →
      </ButtonLink>
    </WorkbookPage>
  );
}
