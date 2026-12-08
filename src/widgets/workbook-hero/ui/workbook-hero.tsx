import { EmailKentButton } from "@/features/contact-kent";
import { ButtonLink, Kicker, List, ListRow, WorkbookPage } from "@/shared/ui";
import { MarginArrow, MarginNote } from "./margin-note";
import { SplitName } from "./split-name";
import styles from "./workbook-hero.module.css";

const HEADLINE =
  "Frontend-leaning full-stack engineer looking for my next role as an AI engineer or full-stack engineer.";

const SPEC = [
  { label: "Name", value: "Kent Caparas" },
  { label: "Seeking", value: "AI eng · full-stack" },
  { label: "Leans", value: "Frontend" },
  { label: "Loves", value: "Breaking and building things" },
];

export function WorkbookHero() {
  return (
    <WorkbookPage
      id="who"
      tab="p.1 · who"
      aria-labelledby="who-title"
      data-motion="page"
    >
      <div className={styles.hero}>
        <div className={styles.text}>
          <Kicker>Kent&apos;s workbook · design → build</Kicker>
          <h1 className={styles.name} id="who-title">
            <span className="sr-only">Kent Caparas</span>
            <SplitName words={["Kent", "Caparas"]} />
          </h1>
          <p className={styles.lede}>{HEADLINE}</p>
          <div className={styles.actions}>
            <EmailKentButton>
              If you&apos;re hiring, let&apos;s talk →
            </EmailKentButton>
            <ButtonLink className={styles.ghost} href="/restyle" quiet>
              Restyle this site with AI
            </ButtonLink>
          </div>
          <MarginNote className={styles.noteName} tilt={-4} writeAfter={1150}>
            150 / 900 / caps
            <br />← one name, set huge
          </MarginNote>
          <MarginNote className={styles.noteAction} tilt={3} writeAfter={1450}>
            the one action ↙
            <br />
            always yellow on ink
          </MarginNote>
          <MarginArrow className={styles.arrow} />
        </div>
        <div className={styles.spec}>
          <Kicker>Spec sheet</Kicker>
          <List label="Spec sheet" empty="" className={styles.specList}>
            {SPEC.map(({ label, value }) => (
              <ListRow
                key={label}
                className={styles.specRow}
                title={<span className={styles.specLabel}>{label}</span>}
                value={value}
              />
            ))}
          </List>
        </div>
      </div>
    </WorkbookPage>
  );
}
