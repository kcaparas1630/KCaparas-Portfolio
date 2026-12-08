import type { Project } from "@/entities/project";
import { renderProject } from "@/server/content/projects";
import { ProjectWriteUp } from "@/widgets/project-write-up";
import { RestyleDemo } from "@/widgets/restyle-demo";

export async function ProjectView({ project }: { project: Project }) {
  return (
    <ProjectWriteUp
      project={project}
      restyleDemo={project.id === "bottega-ui" ? <RestyleDemo /> : undefined}
    >
      {await renderProject(project)}
    </ProjectWriteUp>
  );
}
