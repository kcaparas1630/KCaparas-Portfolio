import Link from "next/link";
import {
  projectHref,
  projectTransitionName,
  statusLabel,
  type Project,
} from "@/entities/project";
import { List, ListRow } from "@/shared/ui";
import styles from "./project-list.module.css";

export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <List label="Projects" empty="No projects yet." className={styles.list}>
      {projects.map((project) => {
        const { name, cardLine, description, status } = project.data;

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
                <span className={styles.highlight}>{name}</span>
                <span className={styles.arrow} aria-hidden="true">
                  →
                </span>
              </Link>
            }
            detail={
              <span className={styles.line}>{cardLine ?? description}</span>
            }
            value={<span className={styles.value}>{statusLabel(status)}</span>}
          />
        );
      })}
    </List>
  );
}
