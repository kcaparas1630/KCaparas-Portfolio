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
import { WorkbookMotion } from "./workbook-motion";

const HEADLINE =
  "Frontend-leaning full-stack engineer looking for my next role as an AI engineer or full-stack engineer.";

const SPEC = [
  { label: "Name", value: "Kent Caparas" },
  { label: "Seeking", value: "AI eng · full-stack" },
  { label: "Leans", value: "Frontend" },
];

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
    <div className={styles.workbook}>
      <WorkbookMotion />
      <section className={styles.page} id="who" aria-labelledby="who-title">
        <Tab>p.1 · who</Tab>
        <div className={styles.hero}>
          <div>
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
            </div>
          </div>
          <dl className={styles.spec} data-motion="rise">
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
      </section>

      <section className={styles.page} id="work" aria-labelledby="work-title">
        <Tab>p.2 · work</Tab>
        <p className={styles.kicker}>
          Drawn first, then built · in priority order
        </p>
        <h2 className={styles.heading} id="work-title">
          The work
        </h2>
        {projects.map((project, index) => (
          <ProjectEntry
            key={project.id}
            project={project}
            number={index + 1}
            facts={
              project.data.lastUpdated && (
                <ProjectFacts
                  lastUpdated={project.data.lastUpdated}
                  latestRelease={project.data.latestRelease}
                />
              )
            }
          />
        ))}
        {resume && (
          <p className={styles.resume}>
            Résumé, rendered by Diplex · <a href={RESUME_HREF}>View ↗</a> ·{" "}
            <a href={RESUME_PDF_HREF}>PDF ↓</a>
          </p>
        )}
      </section>

      <section className={styles.page} id="why" aria-labelledby="why-title">
        <Tab>p.3 · why</Tab>
        <h2 className={styles.heading} id="why-title" data-motion="ink">
          Why
        </h2>
        <div className={styles.two}>
          <div>
            <h3 className={styles.subheading} data-motion="ink">
              Sites that look right and load fast
            </h3>
            <p data-motion="body">Kent&apos;s words go here.</p>
          </div>
          <div>
            <h3 className={styles.subheading} data-motion="ink">
              Handing manual work to AI
            </h3>
            <p data-motion="body">Kent&apos;s words go here.</p>
          </div>
        </div>
      </section>

      <section className={styles.page} id="ai" aria-labelledby="ai-title">
        <Tab>p.4 · AI</Tab>
        <h2 className={styles.heading} id="ai-title">
          Re-ink this page
        </h2>
        <p>Restyle is on its way.</p>
      </section>

      <section className={styles.back} id="hire" aria-labelledby="hire-title">
        <p className={styles.kicker}>Back cover</p>
        <h2 className={styles.ask} id="hire-title" data-motion="ask">
          If you&apos;re hiring,
          <br />
          let&apos;s talk.
        </h2>
        <a className={styles.cta} href={EMAIL_HREF} data-motion="pop">
          Email Kent →
        </a>
      </section>
    </div>
  );
}
