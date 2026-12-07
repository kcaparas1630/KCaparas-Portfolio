import styles from "./footer.module.css";
import { EMAIL, EMAIL_HREF } from "@/shared/lib/contact";

const GITHUB = "https://github.com/kcaparas1630";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span className={styles.links}>
          <a className={styles.link} href={EMAIL_HREF}>
            {EMAIL}
          </a>
          <a
            className={styles.link}
            href={GITHUB}
            rel="me noopener"
            target="_blank"
          >
            github
          </a>
          <a className={styles.link} href="/rss.xml">
            rss
          </a>
        </span>
        <span>© {year} kent caparas</span>
      </div>
    </footer>
  );
}
