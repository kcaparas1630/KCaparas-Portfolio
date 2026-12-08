import { EvaluationPanel, type RestyleEvaluation } from "@/entities/restyle";
import { Heading, TextLink, WorkbookPage } from "@/shared/ui";
import styles from "./restyle-section.module.css";
import { SiteRestyle } from "./site-restyle";

const restyleCode =
  "https://github.com/kcaparas1630/KCaparas-Portfolio/tree/main/src/server/restyle";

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
      <Heading id="ai-title">Restyle this site</Heading>
      <p className={styles.intro}>
        Describe a look and Claude picks this site&apos;s colours, body
        typeface, control corners and motion. The server checks every value for
        readable contrast before the page changes, and the words and code stay
        as they are.
      </p>
      <p className={styles.source}>
        Claude Haiku 5.5 answers through one tool built from bottega-ui&apos;s
        theme schema.{" "}
        <TextLink href={restyleCode} external>
          Read the server code
        </TextLink>
        .
      </p>
      <SiteRestyle />
      <EvaluationPanel evaluation={evaluation} />
    </WorkbookPage>
  );
}
