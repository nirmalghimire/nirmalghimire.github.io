# nirmal-ghimire.us

Source for Nirmal Ghimire's academic website. Plain HTML, CSS, and a little JavaScript, served by GitHub Pages. There is no build step: what is in this repository is what is published.

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | Homepage |
| `research/` | Research statement, funded projects, presentations |
| `publications/` | Journal articles, book chapters, preprints, conference paper, dissertation |
| `teaching/` | Teaching statement, course resources, courses, teaching experience |
| `blog/` | Blog post list (refreshes from the Blogger feed) |
| `newspaper/` | Newspaper columns |
| `gallery/` | Photo slideshow |
| `about/` | Short introduction, background, recognition, contact links |
| `resources/legal-foundations/` | Course resource: U.S. statutes and court cases on English learner education |
| `resources/sla-theories/` | Course resource: phases of second language acquisition theory |
| `resources/program-models/` | Course resource: program models for multilingual learners in North Carolina |
| `css/home.css` | Colors, fonts, homepage layout (every page loads it) |
| `css/resources.css` | Layout for every page other than the homepage |
| `js/home.js` | Homepage: newest blog post from the Blogger feed |
| `js/gallery.js` | Gallery slideshow |
| `js/blog.js` | Blog page: newest posts from the Blogger feed |
| `js/resources.js` | Explorers on the course resource pages |
| `images/` | Images. `images/gallery/` holds the gallery photos, `images/gallery/thumbs/` their thumbnails |
| `404.html` | Shown for addresses that do not exist |
| `.nojekyll` | Tells GitHub Pages to publish the files as they are |
| `CNAME` | The site's custom domain |
| `robots.txt`, `sitemap.xml` | Tell search engines they may read the site and list its pages |

## Status

Moved here from ChatGPT Sites in December 2026. The `CNAME` file tells GitHub Pages to serve the site at nirmal-ghimire.us; the domain's DNS records are managed in Cloudflare.

## Updating

- **New publication:** add an `<li class="entry">` block to `publications/index.html`. The homepage "Recent work" list in `index.html` is a short selection of five items; swap one out only when the new work should be featured.
- **New grant or talk:** edit the lists in `research/index.html`.
- **Courses:** `teaching/index.html`.
- **Background and recognition:** `about/index.html`.
- **Gallery photo:** save the photo (longest side about 1600 pixels, location data removed) in `images/gallery/` and a small copy in `images/gallery/thumbs/`, then add one `<li class="slide">` and one matching `<button class="thumb">` to `gallery/index.html`, in the same position in both lists.
- **Blog posts:** nothing to do. The homepage and blog page read the Blogger feed. The lists written in the pages are the fallback.
- **Newspaper columns:** `newspaper/index.html`.
- **Resource pages:** each box, step, or phase is a link (`href="#name"`) paired with a section that has the same `id`.
- **Colors and fonts:** the first block of `css/home.css`.
- **Homepage photos:** the photos in the Gallery section of `index.html` change in a loop. Each is a 720 by 480 picture in `images/home/`, listed in the `<ul hidden data-rotate-list>` block.
- **Homepage legal timeline** (side column, wide screens only): the `<aside class="rail">` block near the end of `index.html`. Its wording comes from `resources/legal-foundations/`; change both together.

## Conventions

- Links to other websites open in a new tab: `target="_blank" rel="noopener noreferrer"`, followed by a hidden "(opens in a new tab)" note for screen readers. Links between this site's own pages open in the same tab.
- When a page is added, add its address to `sitemap.xml`.
- Style and script addresses end in a version tag, for example `css/home.css?v=20261217b`. After changing a CSS or JS file, change the tag on every page (search for `?v=`), so returning visitors get the new file instead of a saved copy.
- Photos are public. Before adding one, remove location data and cover anything scannable or private (badge codes, screens, documents).

## Content to recheck

- `research/` shows "current as of" a month. Update it when statuses change.
- The legal foundations and program models pages each show a "Last checked" date. Recheck the status of federal guidance and offices, North Carolina identification and exit scores, dual language program counts, and state rule 16 NCAC 06D .0106.

## Outside requests the pages make

Google Fonts on every page, and the Blogger feed on the homepage and blog page. No analytics, tracking, or cookies.
