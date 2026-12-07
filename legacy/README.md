# iliyaan.github.io

Plain static site served by GitHub Pages. No build step.

## Editing the home page

The text under the tagline comes from `about.md`. Edit it like any markdown file:
blank lines separate paragraphs, `# Heading` adds a section, `- item` makes a list,
and `[text](url)` makes a link.

## Adding a blog post

1. Write `posts/<slug>.md` with `title:` and `date:` frontmatter.
2. Copy an existing `posts/*.html` to `posts/<slug>.html` and change `POST_SLUG` and the meta tags.
3. Add an entry to `posts.json`.

## Previewing locally

Pages load their markdown with `fetch`, which browsers block for `file://` URLs. Run a local server instead:

    python3 -m http.server

then open http://localhost:8000.
