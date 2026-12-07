import type { Project } from "@/entities/project";
import { ResumeLinks } from "@/features/open-resume";
import { Heading, Kicker, WorkbookPage } from "@/shared/ui";
import { Timeline } from "./timeline";

interface Properties {
  projects: Project[];
  hasResume: boolean;
}

export function ProjectTimeline({ projects, hasResume }: Properties) {
  return (
    <WorkbookPage
      id="work"
      tab="p.2 · work"
      aria-labelledby="work-title"
      data-motion="page"
    >
      <Kicker>In priority order</Kicker>
      <Heading id="work-title">The work</Heading>
      <Timeline projects={projects} />
      {hasResume && <ResumeLinks />}
    </WorkbookPage>
  );
}
