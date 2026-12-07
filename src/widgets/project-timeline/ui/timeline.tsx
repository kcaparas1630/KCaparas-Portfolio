import Link from "next/link";
import {
  ProjectFacts,
  projectHref,
  projectTransitionName,
  type Project,
} from "@/entities/project";
import { List, ListRow, TextLink } from "@/shared/ui";
import styles from "./timeline.module.css";

export function Timeline({ projects }: { projects: Project[] }) {
  return (
    <List
      label="Featured projects, in priority order"
      empty="No projects yet."
      className={styles.timeline}
    >
      {projects.map((project, index) => {
        const {
          name,
          projectType,
          cardLine,
          description,
          role,
          lastUpdated,
          latestRelease,
        } = project.data;

        return (
          <ListRow
            key={project.id}
            className={styles.stop}
            title={
              <>
                <span
                  className={styles.marker}
                  data-motion="marker"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                {projectType && (
                  <span className={styles.type}>{projectType}</span>
                )}
                <Link
                  className={styles.name}
                  href={projectHref(project)}
                  style={{ viewTransitionName: projectTransitionName(project) }}
                >
                  <span className={styles.highlight}>{name}</span>
                </Link>
              </>
            }
            detail={
              <>
                <span className={styles.line}>{cardLine ?? description}</span>
                {role && role.length > 0 && (
                  <ul
                    className={styles.role}
                    aria-label={`What Kent did on ${name}`}
                  >
                    {role.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
                {lastUpdated && (
                  <ProjectFacts
                    lastUpdated={lastUpdated}
                    latestRelease={latestRelease}
                  />
                )}
                <TextLink className={styles.build} href={projectHref(project)}>
                  See the build<span className="sr-only"> of {name}</span> →
                </TextLink>
              </>
            }
          />
        );
      })}
    </List>
  );
}
