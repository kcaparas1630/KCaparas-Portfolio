import { Kicker, TextLink, WorkbookPage } from "@/shared/ui";
import styles from "./why.module.css";

export function Why() {
  return (
    <WorkbookPage
      id="why"
      tab="p.3 · why"
      aria-labelledby="why-title"
      data-motion="page"
    >
      <h2 className="sr-only" id="why-title">
        Why
      </h2>
      <div className={styles.rows}>
        <div className={styles.row}>
          <Kicker className={styles.number}>01</Kicker>
          <h3 className={styles.subheading} data-motion="body">
            Sites that look right and load fast
          </h3>
          <p className={styles.body} data-motion="body">
            I&apos;ve been in awe of good-looking, fast websites since high
            school, so I learned to build them. AI made building them feel like
            magic, but the sites it made all looked the same. So I made my own
            design system:{" "}
            <TextLink className={styles.link} href="/projects/bottega-ui">
              bottega-ui
            </TextLink>
            .
          </p>
        </div>
        <div className={styles.row}>
          <Kicker className={styles.number}>02</Kicker>
          <h3 className={styles.subheading} data-motion="body">
            Handing manual work to AI
          </h3>
          <p className={styles.body} data-motion="body">
            Too many ideas, only one body. AI takes manual work off my hands so
            I can focus somewhere else. At Trelent, I built the step where
            lawyers check every value the AI pulled from a client&apos;s
            financial statements before it goes on a court form. Now I&apos;m
            automating our household bookkeeping and pantry inventory.
          </p>
        </div>
      </div>
    </WorkbookPage>
  );
}
