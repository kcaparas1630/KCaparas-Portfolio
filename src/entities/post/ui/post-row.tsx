import { SiteLink } from "@/shared/ui";
import { postHref, postTransitionName } from "../lib/format";
import type { Post } from "../model/schema";
import { PostMeta } from "./post-meta";
import styles from "./post-row.module.css";

export function PostRow({ post }: { post: Post }) {
  const { title, excerpt } = post.data;

  return (
    <SiteLink href={postHref(post)} className={styles.row} data-reveal>
      <PostMeta post={post} />
      <div className={styles.titleLine}>
        <h3
          className={styles.title}
          style={{ viewTransitionName: postTransitionName(post) }}
        >
          {title}
        </h3>
        <span className={styles.arrow} aria-hidden="true">
          →
        </span>
      </div>
      <p className={styles.excerpt}>{excerpt}</p>
    </SiteLink>
  );
}
