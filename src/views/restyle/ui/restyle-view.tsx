import { EvaluationPanel } from "@/entities/restyle";
import { EmailKentButton } from "@/features/contact-kent";
import { getRestyleEvaluation } from "@/server/restyle";
import {
  Accordion,
  AccordionItem,
  ButtonLink,
  PageIntro,
  TextLink,
} from "@/shared/ui";
import { SiteRestyle } from "@/widgets/site-restyle";
import styles from "./restyle-view.module.css";

export const RESTYLE_LEDE =
  "Describe a look and Claude picks this site's colours, body typeface, control corners and motion. The server checks every value for readable contrast before the page changes.";

const restyleCode =
  "https://github.com/kcaparas1630/KCaparas-Portfolio/tree/main/src/server/restyle";

export async function RestyleView() {
  const evaluation = await getRestyleEvaluation();

  return (
    <>
      <PageIntro title="Restyle this site" lede={RESTYLE_LEDE} />
      <SiteRestyle />
      <Accordion className={styles.bounds} headingLevel={2}>
        <AccordionItem value="bounds" title="How Claude is kept in bounds">
          <p className={styles.source}>
            Claude Haiku 5.5 can only answer through two tools: a theme built
            from bottega-ui&apos;s theme schema, or a note that the prompt
            described no look. The server checks the theme, moves any colour
            that can&apos;t be read, and never lets the prompt change a word, a
            link or a line of code.{" "}
            <TextLink href={restyleCode} external>
              Read the server code
            </TextLink>
            .
          </p>
        </AccordionItem>
      </Accordion>
      <EvaluationPanel evaluation={evaluation} />
      <div className={styles.next}>
        <ButtonLink href="/projects/bottega-ui" quiet>
          How bottega-ui was built
        </ButtonLink>
        <EmailKentButton>Email Kent</EmailKentButton>
      </div>
    </>
  );
}
