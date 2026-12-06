import { PostRow } from "@/entities/post";
import { ProjectRow } from "@/entities/project";
import { getRecentPosts } from "@/server/content/posts";
import { getRecentProjects } from "@/server/content/projects";
import { Hero } from "@/widgets/hero";

export async function HomeView() {
  const [projects, posts] = await Promise.all([
    getRecentProjects(3),
    getRecentPosts(3),
  ]);

  return (
    <>
      <Hero
        looseWords={[
          ...projects.map(({ id, data }) => ({
            id,
            word: data.name.toLowerCase(),
          })),
          ...posts.map(({ id, data }) => ({
            id,
            word: data.title.toLowerCase(),
          })),
        ]}
      />
      <section aria-label="Work">
        {projects.map((project) => (
          <ProjectRow key={project.id} project={project} />
        ))}
      </section>
      <section aria-label="Writing">
        {posts.map((post) => (
          <PostRow key={post.id} post={post} />
        ))}
      </section>
    </>
  );
}
