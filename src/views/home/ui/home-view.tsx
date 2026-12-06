import Image from "next/image";
import {
  featuredProjects,
  ProjectEntry,
  ProjectFacts,
} from "@/entities/project";
import { getProjects } from "@/server/content/projects";
import { getCurrentResume } from "@/server/resume";
import { EMAIL_HREF } from "@/shared/lib/contact";
import { RESUME_HREF, RESUME_PDF_HREF } from "@/shared/lib/resume";
import styles from "./home.module.css";
import { InkStage } from "./ink-stage";
import { MarginArrow, MarginNote } from "./margin-note";
import { TapedFrame } from "./taped-frame";
import { WorkbookMotion } from "./workbook-motion";

const HEADLINE =
  "Frontend-leaning full-stack engineer looking for my next role as an AI engineer or full-stack engineer.";

const SPEC = [
  { label: "Name", value: "Kent Caparas" },
  { label: "Seeking", value: "AI eng · full-stack" },
  { label: "Leans", value: "Frontend" },
];

const PROJECT_NOTES: Partial<Record<number, string>> = {
  1: "one line carries every sequence ↑",
  2: "same tokens as the library?",
};

function Tab({ children }: { children: string }) {
  return (
    <span className={styles.tab} aria-hidden="true">
      {children}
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
              <h1 className={styles.name} id="who-title" data-motion="name">
                Kent
                <br />
                Caparas
              </h1>
              <p className={styles.lede} data-motion="lede">
                {HEADLINE}
              </p>
              <div className={styles.actions} data-motion="rise">
                <a className={styles.cta} href={EMAIL_HREF}>
                  If you&apos;re hiring, let&apos;s talk →
                </a>
                <a className={styles.ghost} href="#ai">
                  Re-ink this page with AI
                </a>
              </div>
              <MarginNote className={styles.noteName} tilt={-4}>
                150 / 900 / caps
                <br />← one name, set huge
              </MarginNote>
              <MarginNote className={styles.noteAction} tilt={3}>
                the one action ↙
                <br />
                always yellow on ink
              </MarginNote>
              <MarginArrow className={styles.arrow} />
            </div>
            <div className={styles.spec} data-motion="rise">
              <p className={styles.kicker}>Spec sheet</p>
              <dl>
                {SPEC.map(({ label, value }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
                <div>
                  <dt>Contact</dt>
                  <dd>
                    <a href={EMAIL_HREF}>Email me →</a>
                  </dd>
                </div>
              </dl>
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
          <p className={styles.kicker}>
            Drawn first, then built · in priority order
          </p>
          <h2 className={styles.heading} id="work-title">
            The work
          </h2>
          {projects.map((project, index) => {
            const position = index + 1;
            const flip = position % 2 === 0;
            const note = PROJECT_NOTES[position];
            const { image, name, lastUpdated, latestRelease } = project.data;

            return (
              <InkStage key={project.id} flip={flip}>
                <ProjectEntry
                  project={project}
                  number={position}
                  facts={
                    lastUpdated && (
                      <ProjectFacts
                        lastUpdated={lastUpdated}
                        latestRelease={latestRelease}
                      />
                    )
                  }
                  picture={
                    <TapedFrame
                      position={position}
                      flip={flip}
                      note={
                        note && (
                          <MarginNote
                            className={styles.projectNote}
                            tilt={flip ? 2 : -3}
                          >
                            {note}
                          </MarginNote>
                        )
                      }
                    >
                      {image && (
                        <Image
                          src={image}
                          alt={`${name}, as built`}
                          width={1200}
                          height={750}
                          sizes="(max-width: 800px) 100vw, 400px"
                        />
                      )}
                    </TapedFrame>
                  }
                />
              </InkStage>
            );
          })}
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
              <h3 className={styles.subheading} data-motion="ink">
                Sites that look right and load fast
              </h3>
              <p data-motion="body">Kent&apos;s words go here.</p>
            </div>
            <div>
              <p className={styles.kicker}>02</p>
              <h3 className={styles.subheading} data-motion="ink">
                Handing manual work to AI
              </h3>
              <p data-motion="body">Kent&apos;s words go here.</p>
            </div>
          </div>
          <MarginNote className={styles.noteWhy} tilt={-3}>
            your words, not mine ✎
          </MarginNote>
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
