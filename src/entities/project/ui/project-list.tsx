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
  return (
    <List label={label} empty="No projects yet." className={styles.list}>
      {projects.map((project) => {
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
            className={styles.row}
            title={
              <Link
                className={styles.name}
                href={projectHref(project)}
                style={{ viewTransitionName: projectTransitionName(project) }}
              >
                {name}
              </Link>
            }
            detail={
              <>
                <span className={styles.line}>{cardLine ?? description}</span>
                {detail === "full" && role && role.length > 0 && (
                  <ul
                    className={styles.role}
                    aria-label={`What Kent did on ${name}`}
                  >
                    {role.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
                {detail === "full" && lastUpdated && (
                  <ProjectFacts
                    lastUpdated={lastUpdated}
                    latestRelease={latestRelease}
                  />
                )}
                {detail === "full" && (
                  <Link className={styles.build} href={projectHref(project)}>
                    See the build<span className="sr-only"> of {name}</span> →
                  </Link>
                )}
              </>
            }
            value={
              <span className={styles.value}>
                {detail === "full"
                  ? (projectType ?? statusLabel(status))
                  : statusLabel(status)}
              </span>
            }
          />
        );
      })}
    </List>
  );
}
