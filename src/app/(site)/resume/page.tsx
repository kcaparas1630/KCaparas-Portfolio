import { notFound } from "next/navigation";
import { getCurrentResume } from "@/server/resume";
import { pageMetadata } from "@/shared/lib/page-metadata";
import { ResumeView } from "@/views/resume";

export const revalidate = 3600;

export const metadata = pageMetadata({
  path: "/resume",
  title: "résumé · kent caparas",
});

export default async function Page() {
  const resume = await getCurrentResume();
  if (!resume) notFound();

  return <ResumeView pages={resume.pages} />;
}
