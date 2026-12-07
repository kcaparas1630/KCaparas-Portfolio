import Link from "next/link";
import type { ReactNode } from "react";
import {
  projectTransitionName,
  statusLabel,
  type Project,
} from "@/entities/project";
import styles from "./project-write-up.module.css";

interface Properties {
  project: Project;
  children: ReactNode;
}

export function ProjectWriteUp({ project, children }: Properties) {
  const { name, status, description, repo, demo } = project.data;

  return (
    <article>
      <div className={styles.head}>
        <div className={styles.row}>
          <h1
            className={styles.name}
            style={{ viewTransitionName: projectTransitionName(project) }}
          >
            {name}
          </h1>
          <span
            className={[styles.status, styles[status]]
              .filter(Boolean)
              .join(" ")}
          >
            {statusLabel(status)}
          </span>
        </div>
        <p className={styles.desc}>{description}</p>
        <div className={styles.links}>
          {demo && (
            <a href={demo} rel="noopener" target="_blank">
              visit →
            </a>
          )}
          {repo && (
            <a href={repo} rel="noopener" target="_blank">
              source →
            </a>
          )}
        </div>
      </div>

      <div className={styles.prose}>{children}</div>

      <p className={styles.back}>
        <Link href="/projects">← All work</Link>
      </p>
    </article>
  );
}
