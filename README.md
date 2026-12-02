# tbesnier.github.io

Personal academic website of Thomas Besnier, live at <https://tbesnier.github.io>.
Built with [Jekyll](https://jekyllrb.com/) and a trimmed-down version of the [al-folio](https://github.com/alshedivat/al-folio) theme.

## Where things are

- **Home page** text, photo and address: `_pages/about.md` (photo: `assets/img/photo.jpeg`)
- **News** (home page and `/news/`): one file per item in `_news/`
- **Ongoing projects** (home page): `_data/ongoing_projects.yml`
- **Publications**: `_bibliography/papers.bib`. Add `preview={file.png}` for a thumbnail
  (stored in `assets/img/publication_preview/`) and `selected={true}` to show it on the home page.
- **CV page**: `_data/cv.yml`, with the PDF in `assets/pdf/Academic_CV.pdf`
- **Teaching page**: one file per course in `_projects/`, sorted by `importance`
- **Name, email, social links, ☕ link**: `_config.yml`
- **Styles**: `_sass/_base.scss` (layout and components), `_sass/_themes.scss` (colors)

The blog (`_pages/notes.md`, notes in `_notes/`) is hidden for now. To publish it
again, delete the `published: false` line in `_pages/notes.md` and in each note.

## Deployment

Every push to `master` runs [.github/workflows/deploy.yml](.github/workflows/deploy.yml):
it builds the site, creates responsive `.webp` copies of the images in `assets/img/`,
strips unused CSS and publishes the result to the `gh-pages` branch, which GitHub Pages
serves. It takes about two minutes; progress is in the repository's **Actions** tab.
Pull requests are built but not deployed.

## Building locally (optional)

Requires Ruby 3.2 and ImageMagick.

```sh
bundle install
bundle exec jekyll serve   # http://localhost:4000, rebuilds on save
```
