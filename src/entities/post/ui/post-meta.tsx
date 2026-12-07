import { formatStamp, formatTag } from "../lib/format";
import type { Post } from "../model/schema";
import styles from "./post-meta.module.css";

export function PostMeta({ post }: { post: Post }) {
  const { date, tag, readingTime } = post.data;

  return (
    <div className={styles.meta}>
      <time dateTime={date.toISOString()}>{formatStamp(date)}</time>
      <span>{formatTag(tag)}</span>
      {readingTime && <span>{readingTime} min</span>}
    </div>
  );
}
