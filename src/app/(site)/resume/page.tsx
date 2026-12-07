import { pageMetadata } from "@/shared/lib/page-metadata";
import { ResumeView } from "@/views/resume";

export const revalidate = 3600;

export const metadata = pageMetadata({
  path: "/resume",
  title: "résumé · kent caparas",
});

export default function Page() {
  return <ResumeView />;
}
