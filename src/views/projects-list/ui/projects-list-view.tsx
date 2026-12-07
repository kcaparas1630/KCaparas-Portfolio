import { getProjects } from "@/server/content/projects";
import { PageIntro } from "@/shared/ui";
import { ProjectList } from "@/widgets/project-list";

export const WORK_LEDE = "Things I've built and what I decided along the way.";

export async function ProjectsListView() {
  return (
    <>
      <PageIntro title="Work" lede={WORK_LEDE} />
      <ProjectList projects={await getProjects()} />
    </>
  );
}
