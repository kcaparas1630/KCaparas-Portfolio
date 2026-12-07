import Image from "next/image";
import { resumePageHref, type CurrentResume } from "@/entities/resume";
import { DownloadPdf } from "@/features/open-resume";
import styles from "./resume-pages.module.css";

export function ResumePages({ pages }: Pick<CurrentResume, "pages">) {
  return (
    <div className={styles.resume}>
      <h1 className="sr-only">Kent Caparas, résumé</h1>
      <DownloadPdf />
      {pages.map((page, index) => (
        <Image
          key={page.image}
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
    </div>
  );
}
