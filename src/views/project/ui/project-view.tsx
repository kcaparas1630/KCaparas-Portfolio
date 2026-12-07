import type { Project } from "@/entities/project";
import { renderProject } from "@/server/content/projects";
import { ProjectWriteUp } from "@/widgets/project-write-up";

export async function ProjectView({ project }: { project: Project }) {
  return (
    <ProjectWriteUp project={project}>
      {await renderProject(project)}
    </ProjectWriteUp>
  );
}
