import { ProjectEntry, ProjectFacts, type Project } from "@/entities/project";
import styles from "./project-timeline.module.css";

export function ProjectTimeline({ projects }: { projects: Project[] }) {
  return (
    <ol className={styles.timeline} data-motion="timeline">
      {projects.map((project, index) => {
        const { lastUpdated, latestRelease } = project.data;

        return (
          <li key={project.id} className={styles.stop} data-motion="stop">
            <span
              className={styles.marker}
              data-motion="marker"
              aria-hidden="true"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <ProjectEntry
              project={project}
              facts={
                lastUpdated && (
                  <ProjectFacts
                    lastUpdated={lastUpdated}
                    latestRelease={latestRelease}
                  />
                )
              }
            />
          </li>
        );
      })}
    </ol>
  );
}
