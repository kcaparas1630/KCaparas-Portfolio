import Image from "next/image";
import type { ReactNode } from "react";
import { projectHref, projectTransitionName } from "../lib/format";
import type { Project } from "../model/schema";
import styles from "./project-entry.module.css";

interface Properties {
  project: Project;
  number: number;
  facts?: ReactNode;
}

export function ProjectEntry({ project, number, facts }: Properties) {
  const { name, cardLine, description, image } = project.data;

  return (
    <article className={styles.entry} data-flip={number % 2 === 0 || undefined}>
      <span className={styles.number} aria-hidden="true">
        {String(number).padStart(2, "0")}
      </span>
      <div className={styles.text}>
        <h3
          className={styles.name}
          style={{ viewTransitionName: projectTransitionName(project) }}
        >
          <span className={styles.highlight}>{name}</span>
        </h3>
        <p className={styles.line}>{cardLine ?? description}</p>
        {facts}
        <a className={styles.link} href={projectHref(project)}>
          See the build<span className="sr-only"> of {name}</span> →
        </a>
      </div>
      {image && (
        <figure className={styles.shot}>
          <Image
            src={image}
            alt={`${name}, as built`}
            width={1200}
            height={750}
            sizes="(max-width: 800px) 100vw, 400px"
          />
        </figure>
      )}
    </article>
  );
}
