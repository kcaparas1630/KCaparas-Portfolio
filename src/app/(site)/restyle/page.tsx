import { pageMetadata } from "@/shared/lib/page-metadata";
import { RESTYLE_LEDE, RestyleView } from "@/views/restyle";

export const revalidate = 3600;

export const metadata = pageMetadata({
  path: "/restyle",
  title: "Restyle this site, Kent Caparas",
  description: RESTYLE_LEDE,
});

export default function Page() {
  return <RestyleView />;
}
