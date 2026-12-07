import { RESUME_HREF, RESUME_PDF_HREF } from "@/entities/resume";
import { TextLink } from "@/shared/ui";
import styles from "./resume-links.module.css";

export function ResumeLinks() {
  return (
    <p className={styles.links}>
      Résumé, rendered by Diplex ·{" "}
      <TextLink href={RESUME_HREF}>View ↗</TextLink> ·{" "}
      <TextLink href={RESUME_PDF_HREF} native>
        PDF ↓
      </TextLink>
    </p>
  );
}
