import { EvaluationPanel, type RestyleEvaluation } from "@/entities/restyle";
import { Heading, WorkbookPage } from "@/shared/ui";
import styles from "./restyle-section.module.css";
import { SiteRestyle } from "./site-restyle";

export function RestyleSection({
  evaluation,
}: {
  evaluation: RestyleEvaluation | undefined;
}) {
  return (
    <WorkbookPage
      id="ai"
      tab="p.4 · AI"
      aria-labelledby="ai-title"
      data-motion="page"
    >
      <Heading id="ai-title">Re-ink this page</Heading>
      <p className={styles.intro}>
        Describe a look and Claude answers with a theme for this site: colours,
        a typeface, corners and motion, as bottega-ui token values. The server
        checks every value against bottega-ui&apos;s theme schema and for WCAG
        AA contrast before the site uses it: a colour a little short is moved,
        and anything further off is refused. Words and code stay as they are.
      </p>
      <SiteRestyle />
      <EvaluationPanel evaluation={evaluation} />
    </WorkbookPage>
  );
}
