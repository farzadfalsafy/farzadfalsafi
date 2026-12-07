# Farzad's site

A Jekyll site that GitHub Pages builds automatically. No build step is needed on your side.

## Write this week's blog post

1. Add a file to `_posts/` named `YYYY-MM-DD-short-title.md`, for example `_posts/2026-12-14-my-post.md`.
2. Start it with:

   ```
   ---
   title: "Your post title"
   tag: Data engineering
   dek: "One or two sentences that appear on the cards."
   ---
   ```

3. Write the post in Markdown below that. Commit and push (or use "Add file" on github.com). The newest post becomes the featured one on the home page.

## Add a journal entry

Add `_journal/YYYY-MM-DD-anything.md`:

```
---
date: 2026-12-14
mood: Learned something
---

A few sentences about the week.
```

The home page shows the four newest entries; `/journal/` shows all of them.

## Your details

Edit `_config.yml`: `title`, `tagline`, `description`, `email`, `linkedin`, `github`. The About text is in `index.html`.

## Preview locally (optional)

```
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000.
