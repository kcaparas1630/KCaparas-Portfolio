import Link from "next/link";
import { featuredProjects, ProjectList } from "@/entities/project";
import { getProjects } from "@/server/content/projects";
import { getCurrentResume } from "@/server/resume";
import { EMAIL_HREF } from "@/shared/lib/contact";
import { List, ListRow } from "@/shared/ui";
import { RESUME_HREF, RESUME_PDF_HREF } from "@/shared/lib/resume";
import styles from "./home.module.css";
import { MarginArrow, MarginNote } from "./margin-note";
import { WorkbookMotion } from "./workbook-motion";

const HEADLINE =
  "Frontend-leaning full-stack engineer looking for my next role as an AI engineer or full-stack engineer.";

const SPEC = [
  { label: "Name", value: "Kent Caparas" },
  { label: "Seeking", value: "AI eng · full-stack" },
  { label: "Leans", value: "Frontend" },
  { label: "Loves", value: "Breaking and building things" },
];

function Tab({ children }: { children: string }) {
  return (
    <span className={styles.tab} aria-hidden="true">
      {children}
    </span>
  );
}

function SplitName({ words }: { words: string[] }) {
  let index = 0;

  return (
    <span aria-hidden="true">
      {words.map((word, wordIndex) => (
        <span key={word}>
          {wordIndex > 0 && <br />}
          {Array.from(
            new Intl.Segmenter().segment(word),
            ({ segment }) => segment,
          ).map((char) => {
            const style = {
              animationDelay: `calc(${String(index++)} * var(--duration-stagger))`,
            };

            return (
              <span
                key={`${word}-${String(index)}`}
                className={styles.char}
                style={style}
              >
                {char}
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}

export async function HomeView() {
  const projects = featuredProjects(await getProjects());
  const resume = await getCurrentResume();

  return (
    <main className={styles.ground}>
      <div className={styles.workbook}>
        <WorkbookMotion />
        <section
          className={styles.page}
          id="who"
          aria-labelledby="who-title"
          data-motion="page"
        >
          <Tab>p.1 · who</Tab>
          <div className={styles.hero}>
            <div className={styles.heroText}>
              <p className={styles.kicker}>
                Kent&apos;s workbook · design → build
              </p>
              <h1 className={styles.name} id="who-title">
                <span className="sr-only">Kent Caparas</span>
                <SplitName words={["Kent", "Caparas"]} />
              </h1>
              <p className={styles.lede}>{HEADLINE}</p>
              <div className={styles.actions}>
                <a className={styles.cta} href={EMAIL_HREF}>
                  If you&apos;re hiring, let&apos;s talk →
                </a>
                <a className={styles.ghost} href="#ai">
                  Re-ink this page with AI
                </a>
              </div>
              <MarginNote
                className={styles.noteName}
                tilt={-4}
                writeAfter={1150}
              >
                150 / 900 / caps
                <br />← one name, set huge
              </MarginNote>
              <MarginNote
                className={styles.noteAction}
                tilt={3}
                writeAfter={1450}
              >
                the one action ↙
                <br />
                always yellow on ink
              </MarginNote>
              <MarginArrow className={styles.arrow} />
            </div>
            <div className={styles.spec}>
              <p className={styles.kicker}>Spec sheet</p>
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
        </section>

        <section
          className={styles.page}
          id="work"
          aria-labelledby="work-title"
          data-motion="page"
        >
          <Tab>p.2 · work</Tab>
          <p className={styles.kicker}>In priority order</p>
          <h2 className={styles.heading} id="work-title">
            The work
          </h2>
          <ProjectList
            projects={projects}
            label="Featured projects, in priority order"
            detail="full"
          />
          {resume && (
            <p className={styles.resume}>
              Résumé, rendered by Diplex · <a href={RESUME_HREF}>View ↗</a> ·{" "}
              <a href={RESUME_PDF_HREF}>PDF ↓</a>
            </p>
          )}
        </section>

        <section
          className={styles.page}
          id="why"
          aria-labelledby="why-title"
          data-motion="page"
        >
          <Tab>p.3 · why</Tab>
          <h2 className="sr-only" id="why-title">
            Why
          </h2>
          <div className={styles.two}>
            <div>
              <p className={styles.kicker}>01</p>
              <h3 className={styles.subheading} data-motion="body">
                Sites that look right and load fast
              </h3>
              <p data-motion="body">
                I&apos;ve been in awe of good-looking, fast websites since high
                school, so I learned to build them. AI made building them feel
                like magic, but the sites it made all looked the same. So I made
                my own design system:{" "}
                <Link href="/projects/bottega-ui">bottega-ui</Link>.
              </p>
            </div>
            <div>
              <p className={styles.kicker}>02</p>
              <h3 className={styles.subheading} data-motion="body">
                Handing manual work to AI
              </h3>
              <p data-motion="body">
                Too many ideas, only one body. AI takes manual work off my hands
                so I can focus somewhere else. At Trelent, I built the step
                where lawyers check every value the AI pulled from a
                client&apos;s financial statements before it goes on a court
                form. Now I&apos;m automating our household bookkeeping and
                pantry inventory.
              </p>
            </div>
          </div>
        </section>

        <section
          className={styles.page}
          id="ai"
          aria-labelledby="ai-title"
          data-motion="page"
        >
          <Tab>p.4 · AI</Tab>
          <h2 className={styles.heading} id="ai-title">
            Re-ink this page
          </h2>
          <p>Restyle is on its way.</p>
        </section>

        <section
          className={styles.back}
          id="hire"
          aria-labelledby="hire-title"
          data-motion="page"
        >
          <p className={styles.kicker}>Back cover</p>
          <h2 className={styles.ask} id="hire-title" data-motion="ask">
            If you&apos;re hiring,
            <br />
            let&apos;s talk.
          </h2>
          <p className={styles.subline}>
            The résumé has the dates. This workbook has the work.
          </p>
          <a className={styles.cta} href={EMAIL_HREF} data-motion="pop">
            Email Kent →
          </a>
        </section>
      </div>
    </main>
  );
}
