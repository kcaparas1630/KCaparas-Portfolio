import { RESUME_PDF_HREF } from "@/entities/resume";
import { ButtonLink } from "@/shared/ui";
import styles from "./download-pdf.module.css";

export function DownloadPdf() {
  return (
    <ButtonLink className={styles.download} href={RESUME_PDF_HREF} native>
      Download the PDF ↓
    </ButtonLink>
  );
}
