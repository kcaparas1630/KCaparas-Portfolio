import type { ReactNode } from "react";
import { Workbook, WorkbookPage } from "@/shared/ui";
import { Footer } from "@/widgets/footer";
import { SiteNav } from "@/widgets/site-nav";
import styles from "./site.module.css";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <Workbook className={styles.workbook}>
      <SiteNav />
      <WorkbookPage as="main" className={styles.page}>
        {children}
      </WorkbookPage>
      <Footer />
    </Workbook>
  );
}
