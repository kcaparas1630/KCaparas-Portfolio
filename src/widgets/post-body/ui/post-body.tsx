import type { ReactNode } from "react";
import { PostMeta, postTransitionName, type Post } from "@/entities/post";
import { TextLink } from "@/shared/ui";
import styles from "./post-body.module.css";

interface Properties {
  post: Post;
  children: ReactNode;
}

export function PostBody({ post, children }: Properties) {
  return (
    <article>
      <div className={styles.head}>
        <PostMeta post={post} />
        <h1
          className={styles.title}
          style={{ viewTransitionName: postTransitionName(post) }}
        >
          {post.data.title}
        </h1>
      </div>

      <div className={styles.prose}>{children}</div>

      <p className={styles.back}>
        <TextLink href="/blog">← All writing</TextLink>
      </p>
    </article>
  );
}
