# Portfolio

Kent Caparas's personal site: blog posts, projects, and a public wall where visitors leave notes.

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

### The wall

**Wall**:
The public board of notes visitors have left.
_Avoid_: Guestbook

**Note**:
A short message a visitor leaves on the wall: a name, a topic and a body of at most 280 characters.
_Avoid_: Comment, wall post

**Submission**:
What a visitor sends to create a note, before it is moderated.
_Avoid_: Note request

**Topic**:
What a note is about: feedback, idea, collab or hello.
_Avoid_: Note category, note tag

**Moderation**:
Deciding whether a note may appear on the wall. Claude reads each submission first and either approves or flags it; Kent decides the flagged ones.
_Avoid_: Note review

**Verdict**:
Claude's answer for one submission: approve or flag, with a confidence and a reason.
_Avoid_: Moderation decision, moderation score

**Note status**:
Where a note is in moderation: pending, approved, rejected or deleted.
_Avoid_: Note state

**Admin**:
Kent, signed in to moderate the wall.
_Avoid_: Owner, superuser
