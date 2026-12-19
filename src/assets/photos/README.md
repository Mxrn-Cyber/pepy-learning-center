# Photos

All photos come from the Learning Center slide deck (LC-SLIDE). They are WebP files.

| Folder | Used for |
| --- | --- |
| `gallery/program`, `gallery/english`, `gallery/ict`, `gallery/ye` | Full photos (about 1200 px wide): the photo viewer and large tiles. `gallery/program/02.webp` is also the large photo at the top of the home page |
| `thumbs/` (same folders and file names) | Small copies (about 600 px wide) for the gallery grid |
| `courses/` | One photo beside each course description (`english.webp`, `ict.webp`, `ye.webp`) |
| `team/` | Team portraits. The file name matches `photo` in `src/data/team.js` |

To add a photo, put the full photo in `gallery/<folder>/` and a small copy with the same
name in `thumbs/<folder>/`. The small copy is optional. JPG and PNG also work.
The site picks the files up by itself and shows them in file-name order.

Only use photos PEPY has permission to publish. Do not use photos where a youth
under 18 can be identified, or where a name, CV, or certificate can be read.
