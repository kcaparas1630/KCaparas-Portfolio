import { featuredProjects } from "@/entities/project";
import { getProjects } from "@/server/content/projects";
import { getCurrentResume } from "@/server/resume";
import { Workbook } from "@/shared/ui";
import { BackCover } from "@/widgets/back-cover";
import { ProjectTimeline } from "@/widgets/project-timeline";
import { RestyleTeaser } from "@/widgets/restyle-teaser";
import { WorkbookHero } from "@/widgets/workbook-hero";
import { WorkbookNav } from "@/widgets/workbook-nav";
import { Why } from "@/widgets/why";
import { WorkbookMotion } from "./workbook-motion";

export async function HomeView() {
  const [projects, resume] = await Promise.all([
    getProjects(),
    getCurrentResume(),
  ]);

  return (
    <main>
      <Workbook>
        <WorkbookMotion />
        <WorkbookNav />
        <WorkbookHero />
        <ProjectTimeline
          projects={featuredProjects(projects)}
          hasResume={resume !== undefined}
        />
        <Why />
        <RestyleTeaser />
        <BackCover />
      </Workbook>
    </main>
  );
}
