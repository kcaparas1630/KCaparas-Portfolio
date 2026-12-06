# Portfolio

Kent Caparas's personal site: blog posts and projects.

## Language

### Writing

**Post**:
One piece of writing on the blog, identified by its slug, with a tag and an excerpt. Its body is MDX kept in object storage.
_Avoid_: Article, blog item

**Post tag**:
The kind of post: postmortem, teardown, patch notes or field notes.
_Avoid_: Post kind

**Project**:
One thing Kent built or works on, with a project status, tags and optional repository and demo links. Its body is MDX kept in object storage.
_Avoid_: Work item, portfolio item

**Project status**:
Where a project stands: live, broken, work in progress, archived or day job.
_Avoid_: Project state

**Content**:
Posts and projects together, as stored: one row per slug and category (blog or project), pointing at its MDX body.
_Avoid_: Document

**Slug**:
The URL-safe name that identifies a post or a project within its category.
_Avoid_: Handle, permalink

**Draft**:
A post or project that exists but is not shown on the site.
_Avoid_: Hidden, unpublished
