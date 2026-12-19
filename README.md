# PEPY Learning Center website

A React website that presents the PEPY Learning Center Program for 2026–2027:
the program, the three courses (English Proficiency, ICT, Youth Empowerment),
the year calendar, the assessment plan, and the team.

- Khmer and English (Khmer is the default). The choice is saved in the browser.
- Light, dark, and auto theme.
- Look: a white page on a four-column grid with thin green lines, mono text, a giant moving title,
  and PEPY green for titles, buttons, and markers.
- Fonts are bundled, so it works without Google Fonts: Tektur (titles), Roboto Mono (labels),
  Kantumruy Pro (paragraphs and Khmer).

## Run it

You need Node.js 18 or newer (Vite 6).

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build and deploy

```bash
npm run build      # makes the dist/ folder
npm run preview    # check the build at http://localhost:4173
npx wrangler deploy   # Cloudflare Workers, uses wrangler.jsonc
```

`wrangler.jsonc` sends every unknown path to `index.html`, so links such as
`/courses/ict` work after a refresh.

### Automatic deploy (GitHub to Cloudflare)

`.github/workflows/deploy.yml` builds the site on every push and pull request.
A push to `main` also deploys it to Cloudflare Workers.

It needs two secrets in the GitHub repository
(Settings > Secrets and variables > Actions > New repository secret):

| Secret | Where to get it |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | Cloudflare dashboard > Account API tokens > Create token > "Edit Cloudflare Workers" template |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare dashboard > Workers & Pages > Account ID |

Watch each run in the repository's Actions tab. "Run workflow" there starts a deploy by hand.

For a host that cannot do that (for example GitHub Pages), build with hash
links (`/#/courses/ict`) instead:

```bash
VITE_ROUTER=hash npm run build
```

## Pages

| Path | Page |
| --- | --- |
| `/` | Home: goal, the three courses, photo gallery, the four curriculum goals, job readiness |
| `/program` | Overview, structure, recruitment, teaching principles, beneficiaries, impact |
| `/courses/english` | English Proficiency (Beginner and Elementary outlines) |
| `/courses/ict` | ICT |
| `/courses/ye` | Youth Empowerment |
| `/calendar` | Year at a glance, assessment plan, score weights |
| `/team` | Staff, volunteers, contact |

## Where to change things

All content lives in `src/data/`. Every text has two versions: `b('English', 'ខ្មែរ')`.

| File | Content |
| --- | --- |
| `src/data/program.js` | Goal, outcome, goals, structure, recruitment, beneficiaries, impact, contact |
| `src/data/courses/english.js` | English course and both unit outlines |
| `src/data/courses/ict.js` | ICT course and unit outline |
| `src/data/courses/ye.js` | YE course, lessons, supporting activities |
| `src/data/calendar.js` | Year at a glance, quarters, score weights, assessment plan |
| `src/data/team.js` | Staff and volunteers |
| `src/data/photos.js` | Reads the photo folders and names the gallery filters |
| `src/i18n/ui.js` | Menu names, month names, test names, other short labels |

Other folders:

- `src/pages/` one file for each page. All three courses use `Course.jsx`.
- `src/components/` shared parts (header, moving title, section, number tile, gallery, outline list).
- `src/styles/tokens.css` colors and fonts. PEPY green is `--pepy: #128a44`.
- `src/styles/fonts.css` and `src/assets/fonts/` the title and text fonts.

To mark something as not final, add `confirm: true` to a unit or lesson. It shows
a yellow "To confirm" tag.

## Logo and photos

- **Logo:** the PEPY logo is `src/assets/logo.png` (header) and `public/favicon.png`
  (browser tab icon). Replace these two files to change it.
- **Photos:** all photos are in `src/assets/photos/` and come from the LC-SLIDE deck.
  They are WebP files, which are much smaller than JPG.

| Folder | Used for |
| --- | --- |
| `gallery/program`, `gallery/english`, `gallery/ict`, `gallery/ye` | Full photos (about 1200 px wide): the photo viewer and large tiles. `gallery/program/02.webp` is also the large photo at the top of the home page |
| `thumbs/` (same folders and file names) | Small copies (about 600 px wide) for the gallery grid |
| `courses/` | One photo beside each course description |
| `team/` | Team portraits (the file name matches `photo` in `src/data/team.js`) |

To add a photo, put the full photo in `gallery/<folder>/` and a small copy with the same
name in `thumbs/<folder>/`. The small copy is optional: without it the grid uses the full photo.
JPG and PNG also work. Photos show in file-name order.

Photos always show in their real colors. A click on a gallery photo opens it large;
the arrow keys move to the next photo and Esc closes it.

Only use photos PEPY has permission to publish. Do not use photos where a youth
under 18 can be identified, or where a name, CV, or certificate can be read.

## Sharing the link

`index.html` holds the title, text, and picture (`public/share.jpg`) that Facebook,
Telegram, and other apps show when someone shares the site. They need the full web
address. It is set to `https://pepy-learning-center.laothomorn.workers.dev/`:
change the two lines there if the site has a different address.

## Sources

- PEPY Learning Center Curriculum 2026–2027 (PDF)
- Learning Center program slides (LC-SLIDE)
