import type { ReactNode } from "react";
import {
  projectTransitionName,
  statusLabel,
  type Project,
} from "@/entities/project";
import { TextLink } from "@/shared/ui";
import styles from "./project-write-up.module.css";

interface Properties {
  project: Project;
  children: ReactNode;
  restyleDemo?: ReactNode;
}

export function ProjectWriteUp({ project, children, restyleDemo }: Properties) {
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
            <TextLink href={demo} external>
              visit →
            </TextLink>
          )}
          {repo && (
            <TextLink href={repo} external>
              source →
            </TextLink>
          )}
          {restyleDemo !== undefined && (
            <TextLink href="#restyle-demo" native>
              restyle the components ↓
            </TextLink>
          )}
        </div>
      </div>

      <div className={styles.prose}>{children}</div>

      {restyleDemo}

      <p className={styles.back}>
        <TextLink href="/projects">← All work</TextLink>
      </p>
    </article>
  );
}
