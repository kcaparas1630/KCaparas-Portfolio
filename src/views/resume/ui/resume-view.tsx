import Image from "next/image";
import { RESUME_PDF_HREF, resumePageHref } from "@/shared/lib/resume";
import styles from "./resume-view.module.css";

interface Properties {
  pages: { width: number; height: number }[];
}

export function ResumeView({ pages }: Properties) {
  return (
    <main className={styles.resume}>
      <h1 className="sr-only">Kent Caparas, résumé</h1>
      <a className={styles.download} href={RESUME_PDF_HREF}>
        Download the PDF ↓
      </a>
      {pages.map((page, index) => (
        <Image
          key={index}
          className={styles.page}
          src={resumePageHref(index + 1)}
          alt={`Résumé, page ${String(index + 1)}`}
          width={Math.round(page.width * 2)}
          height={Math.round(page.height * 2)}
          sizes="(max-width: 900px) 100vw, 860px"
          unoptimized
          priority={index === 0}
        />
      ))}
    </main>
  );
}
