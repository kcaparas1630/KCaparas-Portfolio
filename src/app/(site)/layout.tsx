import type { ReactNode } from "react";
import { Footer } from "@/widgets/footer";
import { Header } from "@/widgets/header";
import styles from "./site.module.css";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.workbook}>
      <Header />
      <main className={styles.page}>{children}</main>
      <Footer />
    </div>
  );
}
