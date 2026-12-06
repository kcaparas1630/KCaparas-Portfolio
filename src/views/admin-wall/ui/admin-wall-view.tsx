import { ADMIN_PATH } from "@/shared/lib/admin-routes";
import { AdminNotes } from "@/widgets/admin-notes";
import styles from "./admin-wall.module.css";

export function AdminWallView() {
  return (
    <section className={styles.intro}>
      <p className={styles.back}>
        <a href={ADMIN_PATH}>← admin</a>
      </p>
      <h2 className={styles.title}>the wall · admin</h2>
      <AdminNotes />
    </section>
  );
}
