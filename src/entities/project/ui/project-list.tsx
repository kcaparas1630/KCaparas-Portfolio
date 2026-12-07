import Link from "next/link";
import { List, ListRow } from "@/shared/ui";
import { projectHref, projectTransitionName, statusLabel } from "../lib/format";
import type { Project } from "../model/schema";
import { ProjectFacts } from "./project-facts";
import styles from "./project-list.module.css";

interface Properties {
  projects: Project[];
  label: string;
  detail: "full" | "brief";
}

export function ProjectList({ projects, label, detail }: Properties) {
  const full = detail === "full";

  return (
    <List
      label={label}
      empty="No projects yet."
      className={full ? styles.timeline : styles.list}
    >
      {projects.map((project, index) => {
        const {
          name,
          projectType,
          cardLine,
          description,
          role,
          status,
          lastUpdated,
          latestRelease,
        } = project.data;

        return (
          <ListRow
            key={project.id}
            className={full ? styles.stop : styles.row}
            title={
              <>
                {full && (
                  <span
                    className={styles.marker}
                    data-motion="marker"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                )}
                {full && projectType && (
                  <span className={styles.type}>{projectType}</span>
                )}
                <Link
                  className={styles.name}
                  href={projectHref(project)}
                  style={{ viewTransitionName: projectTransitionName(project) }}
                >
                  <span className={full ? styles.highlight : undefined}>
                    {name}
                  </span>
                </Link>
              </>
            }
            detail={
              <>
                <span className={styles.line}>{cardLine ?? description}</span>
                {full && role && role.length > 0 && (
                  <ul
                    className={styles.role}
                    aria-label={`What Kent did on ${name}`}
                  >
                    {role.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
                {full && lastUpdated && (
                  <ProjectFacts
                    lastUpdated={lastUpdated}
                    latestRelease={latestRelease}
                  />
                )}
                {full && (
                  <Link className={styles.build} href={projectHref(project)}>
                    See the build<span className="sr-only"> of {name}</span> →
                  </Link>
                )}
              </>
            }
            value={
              full ? undefined : (
                <span className={styles.value}>{statusLabel(status)}</span>
              )
            }
          />
        );
      })}
    </List>
  );
}
