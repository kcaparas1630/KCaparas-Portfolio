import type { ReactNode } from "react";
import { projectHref, projectTransitionName } from "../lib/format";
import type { Project } from "../model/schema";
import styles from "./project-entry.module.css";

interface Properties {
  project: Project;
  number: number;
  facts?: ReactNode;
  picture?: ReactNode;
}

export function ProjectEntry({ project, number, facts, picture }: Properties) {
  const { name, projectType, cardLine, description } = project.data;

  return (
    <article className={styles.entry} data-flip={number % 2 === 0 || undefined}>
      <span className={styles.number} aria-hidden="true">
        {String(number).padStart(2, "0")}
      </span>
      <div className={styles.text}>
        {projectType && <p className={styles.type}>{projectType}</p>}
        <h3
          className={styles.name}
          style={{ viewTransitionName: projectTransitionName(project) }}
        >
          <span className={styles.highlight} data-motion="highlight">
            {name}
          </span>
        </h3>
        <p className={styles.line}>{cardLine ?? description}</p>
        {facts}
        <a className={styles.link} href={projectHref(project)}>
          See the build<span className="sr-only"> of {name}</span> →
        </a>
      </div>
      {picture && <div className={styles.picture}>{picture}</div>}
    </article>
  );
}
