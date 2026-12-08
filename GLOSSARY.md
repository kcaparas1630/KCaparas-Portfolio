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
One thing Kent built or works on, with a project status and optional repository and demo links. Its fields are written in code and its write-up is an MDX file in the repository.
_Avoid_: Work item, portfolio item

**Card line**:
One sentence on the home page that says what a project is and what Kent did on it. Kent writes it.
_Avoid_: Summary, blurb, tagline

**Project type**:
What a project is, in two or three words, shown above its name on the home page: component library, docs site, rendering engine, 3D map.
_Avoid_: Project kind, project category

**Project role**:
What Kent did on a project, as a few short bullet points under its card line on the home page. Kent writes them.
_Avoid_: Responsibilities, contributions

**Featured project**:
A project shown on the home page, at its featured position: Trelent first, then bottega-ui, bottega-ui-site and Diplex.
_Avoid_: Highlighted project, pinned project

**Project facts**:
Two facts Kent keeps on a featured project: when it was last updated and its latest release. Kent updates them by hand.
_Avoid_: Repo stats

**Résumé**:
Kent's résumé as published: a PDF and one image per page, rendered by Diplex from the source document. Only the current one is served.
_Avoid_: CV

**Workbook**:
The home page, laid out as a notebook of pages: who, work, why, AI and the back cover.
_Avoid_: Landing page, hero page

**Project status**:
Where a project stands: live, broken, work in progress or archived.
_Avoid_: Project state

**Content**:
Posts and projects together. Posts are stored one row per slug, pointing at an MDX body in object storage; projects live in the repository.
_Avoid_: Document

**Slug**:
The URL-safe name that identifies a post or a project within its category.
_Avoid_: Handle, permalink

**Draft**:
A post or project that exists but is not shown on the site.
_Avoid_: Hidden, unpublished

### Restyle

**Restyle**:
A visitor describes a look in a short prompt, and the model answers with a theme for the site. Only bottega-ui's token values change; content and code never do.
_Avoid_: Reskin, AI theming

**Theme**:
The values one restyle sets, in bottega-ui's shape: text and muted colour, font, page and panel backgrounds, border colour and radius, primary and error colours, and motion. Kent's design is the default theme.
_Avoid_: Palette, skin

**Restyle outcome**:
What happened to one restyle that reached the model: passed, fixed, refused or model error.
_Avoid_: Result status, verdict

**Restyle answer**:
What the server says back to one restyle: passed, fixed, refused, model error, prompt empty, prompt too long, limited or unavailable. Only passed and fixed carry a theme; fixed also carries its fixes.
_Avoid_: Restyle reply, restyle response

**Fix**:
One colour moved in a theme so its words read at WCAG AA contrast on this site: the field, the colour the model picked or left as the default, and the colour it became. bottega-ui makes the fixes for its components; the server makes them for this site's navigation and for colours the model left out. When the model's second theme still cannot be read, the server moves every colour that fails, by as much as it takes, and may set the border to the text colour. A fixed theme is applied, and shared, with its fixes.
_Avoid_: Correction, adjustment, nudge

**Asked colour**:
One colour the visitor named, as the model reads it: a colour field and a `#rrggbb` colour. The model lists them beside its first theme, and again beside its second if the first listed none. A colour named for the whole site is an asked colour for every colour field.
_Avoid_: Requested colour, input colour

**Change from the ask**:
One asked colour the page does not wear because it cannot be read, with the colour the page wears instead. The server compares each asked colour with the theme it applies, on every path, and lists a field only when the two differ and the asked colour would not read. A colour the model chose itself is never a change from the ask.
_Avoid_: Override, substitution

**Saved restyle**:
One of three themes kept in the site's code, offered beside the prompt. Opening one puts it in the address like any restyle; it never calls the model and never uses a restyle.
_Avoid_: Preset, template

**Text tone**:
Whether a theme's text colour is light or dark, by whether it reads better on black or on white. In a theme with light text, the navigation and the restyle notice sit on the panel colour instead of the text colour.
_Avoid_: Dark mode

**Refusal**:
One reason a theme was refused: the field and why it failed, such as a value outside bottega-ui's theme schema, or a pair of words and background named with the contrast it reaches. A prompt that describes no look is refused too, with the field `prompt`.
_Avoid_: Rejection, validation error

**Restyle limit**:
How many restyles are allowed: three per visitor a day, a site-wide cap a day, and a prompt of at most 200 characters. A refused restyle does not count toward the visitor's three once its refusal is recorded; if it cannot be recorded, it still counts. Every restyle counts toward the site-wide cap, since it called the model, and a model error counts toward both.
_Avoid_: Quota, throttle

**Visitor**:
One person using the site, known to the restyle limit only by a hash of their IP address with a salt that changes daily.
_Avoid_: User, client

**Live tokens**:
The theme values in force on the page, read back from it and shown beside the restyle control: Kent's design, or the restyle in the address.
_Avoid_: Token readout, current tokens

**Evaluation panel**:
The public panel that counts restyles by restyle outcome and groups the refusals. It never shows a prompt.
_Avoid_: Stats, dashboard
