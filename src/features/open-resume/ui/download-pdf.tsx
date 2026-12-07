import { RESUME_PDF_HREF } from "@/entities/resume";
import styles from "./download-pdf.module.css";

export function DownloadPdf() {
  return (
    <a className={styles.download} href={RESUME_PDF_HREF}>
      Download the PDF ↓
    </a>
  );
}
