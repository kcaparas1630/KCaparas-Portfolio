import type { Post } from "@/entities/post";
import { renderPost } from "@/server/content/posts";
import { PostBody } from "@/widgets/post-body";

export async function BlogPostView({ post }: { post: Post }) {
  return <PostBody post={post}>{await renderPost(post)}</PostBody>;
}
