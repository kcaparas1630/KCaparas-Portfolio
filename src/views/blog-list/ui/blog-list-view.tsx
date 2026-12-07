import { getPublishedPosts } from "@/server/content/posts";
import { PageIntro } from "@/shared/ui";
import { PostList } from "@/widgets/post-list";

export const BLOG_LEDE =
  "Notes from deploying AI with real teams, the things I build, and whatever I learned this week.";

export async function BlogListView() {
  return (
    <>
      <PageIntro title="Writing" lede={BLOG_LEDE} />
      <PostList posts={await getPublishedPosts()} />
    </>
  );
}
