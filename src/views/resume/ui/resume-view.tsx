import { notFound } from "next/navigation";
import { getCurrentResume } from "@/server/resume";
import { ResumePages } from "@/widgets/resume-pages";

export async function ResumeView() {
  const resume = await getCurrentResume();
  if (!resume) notFound();

  return <ResumePages pages={resume.pages} />;
}
