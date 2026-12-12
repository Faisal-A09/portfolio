# Al-Ghamdi Engineering Portfolio: Hosting and Maintenance Guide

A static portfolio of five training projects, hosted on **GitHub Pages** from the `docs/` folder of this repository. It needs no server, no database and no JavaScript framework. Every page is plain HTML and CSS.

## Live URLs

**Home: https://faisal-a09.github.io/portfolio/** (repository `Faisal-A09/portfolio`, Pages source: `main` branch, `/docs` folder)

The URLs are listed in `qr/links.json`, which `tools/make_qr.py` generates from `site.config.json`:

| Page | Path |
|---|---|
| Portfolio home | `/` |
| CAM: Compressed Air Monitoring | `/cam/` |
| BDR: Breakdown Reporting Tool | `/bdr/` |
| AQUAT Unified Learning Factory | `/aquat/` |
| 5S Office Layout | `/office-5s/` |
| SAP Spare-Parts Policies | `/sap/` |

The URLs stay stable as long as the repository name, the GitHub username and the folder names above do not change.

## Why GitHub Pages

| Criterion | GitHub Pages | Cloudflare Pages | Netlify | Vercel |
|---|---|---|---|---|
| Cost for this site | Free | Free | Free | Free (hobby) |
| HTTPS | Automatic | Automatic | Automatic | Automatic |
| Account needed by visitors | None | None | None | None |
| Deploy method | `git push` | Git or upload | Git or upload | Git |
| Ownership | Your repo = your content and history | Separate dashboard | Separate dashboard | Separate dashboard |
| Fit for a static site | Native | Native | Native | Built for frameworks |

GitHub Pages was chosen for five reasons:
- It is free, with automatic HTTPS.
- The source code, the history and the hosting all sit in one account you own.
- Updating the site is one `git push`.
- No build service is needed.

## Folder layout

```
web/
  site.config.json     base URL and repository name
  build.mjs            builds docs/ from src/
  src/content.mjs      ALL page text: edit this to update the site
  src/styles.css       design
  src/assets/          approved images and the CAM video (sanitized)
  docs/                generated site, served by GitHub Pages (do not edit by hand)
  tools/make_qr.py     generates the QR codes from site.config.json
  qr/                  QR codes, PNG (slides and print) and SVG (vector), plus links.json
```

## Update the content

1. Edit `src/content.mjs`. Each project key (`cam`, `bdr`, `aquat`, `office-5s`, `sap`) holds its text, method, contribution, results, status and media.
2. Put any new image in `src/assets/`, sanitized first: no company operating data, no names, no network details.
3. Build and publish:

```bash
node build.mjs
git add -A
git commit -m "Update portfolio content"
git push
```

GitHub Pages republishes within about a minute. The URLs and the QR codes do not change.

## Add a project

1. Add a new key to `P` and to `ORDER` in `src/content.mjs`.
2. Add the same key to `pages` in `tools/make_qr.py`.
3. Run `node build.mjs` and `python tools/make_qr.py`, then commit and push. The new page is served at `/<key>/`.

## Requirements

- Node.js 18 or later, to build the site.
- Python 3 with `segno` (`pip install segno`), for the QR codes.
- Git and the GitHub CLI (`gh`), to publish.

## Content rules

- **Not published:** company operating data (plant downtime figures, BDR screens), internal databases, network details and source code.
- **CAM:** screens and video show synthetic demonstration data only.
- **Results:** every result is labelled **Verified**, **Estimate** or **Simulated test**.
- **Footer:** every page says it is a personal portfolio, not an official Aquat Food Industries site.
- **Approval:** the company-related items were approved by the owner for public publication on 12 Dec 2026. They are the office photos, the plant and department names, the AQUAT screenshots and counts, and the CAM screens and video.

## Backup

The repository itself is the backup: every version is in the git history. A zip copy of the source (`portfolio-source.zip`) is included in the delivery folder.
