import { Heading, WorkbookPage } from "@/shared/ui";

export function RestyleTeaser() {
  return (
    <WorkbookPage
      id="ai"
      tab="p.4 · AI"
      aria-labelledby="ai-title"
      data-motion="page"
    >
      <Heading id="ai-title">Re-ink this page</Heading>
      <p>Restyle is on its way.</p>
    </WorkbookPage>
  );
}
