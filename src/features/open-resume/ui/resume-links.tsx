import { RESUME_HREF, RESUME_PDF_HREF } from "@/entities/resume";
import styles from "./resume-links.module.css";

export function ResumeLinks() {
  return (
    <p className={styles.links}>
      Résumé, rendered by Diplex · <a href={RESUME_HREF}>View ↗</a> ·{" "}
      <a href={RESUME_PDF_HREF}>PDF ↓</a>
    </p>
  );
}
