import Link from "next/link";
import type { ReactNode } from "react";
import {
  formatStamp,
  formatTag,
  postTransitionName,
  type Post,
} from "@/entities/post";
import styles from "./post-layout.module.css";

interface Properties {
  post: Post;
  children: ReactNode;
}

export function PostLayout({ post, children }: Properties) {
  const { title, date, tag, readingTime } = post.data;

  return (
    <article>
      <div className={styles.head}>
        <div className={styles.meta}>
          <time dateTime={date.toISOString()}>{formatStamp(date)}</time>
          <span>{formatTag(tag)}</span>
          {readingTime && <span>{readingTime} min</span>}
        </div>
        <h1
          className={styles.title}
          style={{ viewTransitionName: postTransitionName(post) }}
        >
          {title}
        </h1>
      </div>

      <div className={styles.prose}>{children}</div>

      <p className={styles.back}>
        <Link href="/blog">← All writing</Link>
      </p>
    </article>
  );
}
