import { EMAIL, EMAIL_HREF } from "@/shared/lib/contact";
import { TextLink } from "@/shared/ui";
import styles from "./footer.module.css";

const GITHUB = "https://github.com/kcaparas1630";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span className={styles.links}>
          <TextLink href={EMAIL_HREF}>{EMAIL}</TextLink>
          <TextLink href={GITHUB} external>
            github
          </TextLink>
          <TextLink href="/rss.xml" native>
            rss
          </TextLink>
        </span>
        <span>© {year} kent caparas</span>
      </div>
    </footer>
  );
}
