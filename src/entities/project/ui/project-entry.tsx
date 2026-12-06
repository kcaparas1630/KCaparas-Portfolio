import type { ReactNode } from "react";
import { projectHref, projectTransitionName } from "../lib/format";
import type { Project } from "../model/schema";
import styles from "./project-entry.module.css";

interface Properties {
  project: Project;
  facts?: ReactNode;
}

export function ProjectEntry({ project, facts }: Properties) {
  const { name, projectType, cardLine, description, role } = project.data;

  return (
    <article className={styles.entry}>
      {projectType && <p className={styles.type}>{projectType}</p>}
      <h3
        className={styles.name}
        style={{ viewTransitionName: projectTransitionName(project) }}
      >
        <span className={styles.highlight}>{name}</span>
      </h3>
      <p className={styles.line}>{cardLine ?? description}</p>
      {role && role.length > 0 && (
        <ul className={styles.role} aria-label={`What Kent did on ${name}`}>
          {role.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
      {facts}
      <a className={styles.link} href={projectHref(project)}>
        See the build<span className="sr-only"> of {name}</span> →
      </a>
    </article>
  );
}
