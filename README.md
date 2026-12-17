# nirmal-ghimire.us

Source for Nirmal Ghimire's academic website. Plain HTML, CSS, and a little JavaScript, served by GitHub Pages. There is no build step: what is in this repository is what is published.

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | Homepage |
| `resources/legal-foundations/` | Course resource: U.S. statutes and court cases on English learner education |
| `resources/sla-theories/` | Course resource: phases of second language acquisition theory |
| `resources/program-models/` | Course resource: program models for multilingual learners in North Carolina |
| `css/home.css` | Colors, fonts, homepage layout (every page loads it) |
| `css/resources.css` | Layout for the course resource pages |
| `js/home.js` | Homepage filter buttons and newest-blog-posts loader |
| `js/resources.js` | Explorers on the resource pages |
| `images/` | Images |
| `404.html` | Shown for addresses that do not exist |
| `.nojekyll` | Tells GitHub Pages to publish the files as they are |

## Status

Being moved here from another host. Not yet in this repository: Research, Publications, Teaching, Blog, and Newspaper pages. The homepage links to them, so those links do not work at the temporary GitHub address until the pages are added.

The custom domain is not connected yet. Do not add a `CNAME` file until the DNS records are ready to change.

## Updating

- **Homepage "Recent work":** each entry is one `<li class="work__item">` block in `index.html`. `data-kind` is `research`, `blog`, or `columns`. Keep research first.
- **Resource pages:** each box, step, or phase is a link (`href="#name"`) paired with a section that has the same `id`.
- **Colors and fonts:** the first block of `css/home.css`.

## Content to recheck

The legal foundations and program models pages each show a "Last checked" date. Recheck the status of federal guidance and offices, North Carolina identification and exit scores, dual language program counts, and state rule 16 NCAC 06D .0106.

## Outside requests the pages make

Google Fonts on every page, and the Blogger feed on the homepage. No analytics, tracking, or cookies.
