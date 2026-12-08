import { featuredProjects } from "@/entities/project";
import { getProjects } from "@/server/content/projects";
import { getRestyleEvaluation } from "@/server/restyle";
import { getCurrentResume } from "@/server/resume";
import { Workbook } from "@/shared/ui";
import { BackCover } from "@/widgets/back-cover";
import { ProjectTimeline } from "@/widgets/project-timeline";
import { RestyleSection } from "@/widgets/restyle-section";
import { SiteNav } from "@/widgets/site-nav";
import { WorkbookHero } from "@/widgets/workbook-hero";
import { Why } from "@/widgets/why";
import { WorkbookMotion } from "./workbook-motion";

export async function HomeView() {
  const [projects, resume, evaluation] = await Promise.all([
    getProjects(),
    getCurrentResume(),
    getRestyleEvaluation(),
  ]);

  return (
    <main>
      <Workbook>
        <WorkbookMotion />
        <SiteNav />
        <WorkbookHero />
        <ProjectTimeline
          projects={featuredProjects(projects)}
          hasResume={resume !== undefined}
        />
        <Why />
        <RestyleSection evaluation={evaluation} />
        <BackCover />
      </Workbook>
    </main>
  );
}
