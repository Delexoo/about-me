<div align="center">

# delexo

**Just a simple portfolio.**

[**Live site → delexo.store**](https://delexo.store)

![Website](https://img.shields.io/badge/website-delexo.store-111111?style=flat-square&logo=googlechrome&logoColor=white)
![Hosting](https://img.shields.io/badge/hosted%20on-GitHub%20Pages-111111?style=flat-square&logo=githubpages&logoColor=white)
![Stack](https://img.shields.io/badge/HTML%20%C2%B7%20CSS%20%C2%B7%20JavaScript-vanilla-111111?style=flat-square)
![Dependencies](https://img.shields.io/badge/dependencies-none-111111?style=flat-square)
![Languages](https://img.shields.io/badge/EN%20%2F%20ES-bilingual-111111?style=flat-square)

</div>

![delexo, expanded project view](.github/preview-desktop.png)

---

## Overview

A single-page personal site built with plain HTML, CSS and JavaScript — no framework, no build step, no dependencies.

The home screen is an infinite deck of projects. Opening one expands it into a case view with the write-up, short tags, and live / repo links. Profile and Links live on the same stage: the deck slides aside, and every transition is CSS or Web Animations.

Profile content (skills, certificates, stack, and an app-style project list) sits in expandable dropdowns under the bio. The whole site is bilingual (English / Spanish), remembers your language choice, works from phones to wide desktops, and respects `prefers-reduced-motion`.

## Projects

| | Project | What it is |
|---|---|---|
| 01 | **OrbINT** | An open-source reconnaissance casebook that keeps identifiers in one local case file. |
| 02 | **Free University Tools** | An interactive graph of 18K+ free and free-tier tools for students. |
| 03 | **MusicWidget** | A 4 MB always-on-top music player for Windows with plain-folder playlists. |
| 04 | **Moonrise** | A private website agency that builds one-click AI sites for local businesses. |
| 05 | **Capes++** | A Minecraft Java Edition cape customizer with 75+ capes and full source. |
| 06 | **Vibe Code Checklist** | A ship-readiness checklist for vibe-coded web apps (manual or agent). |

## Features

- **Infinite project deck:** wheel, trackpad, arrow keys or the dots step through projects; the deck wraps cleanly.
- **Expanded project view:** title, expandable summary, tags, live site and repository, with a smooth scale morph in and out.
- **Profile view:** bio plus expandable Certificates, Stack, and Projects branches, live "Last updated" timestamp, and live unique Profile Views with a "Views by location" chart.
- **Links view:** contact and social icons in one place, including a one-tap **Save contact** vCard (`delexo.vcf`) with embedded contact photo.
- **Installable web app:** Web App Manifest (`manifest.webmanifest`) and service worker (`sw.js`) for Add to Home Screen on iOS and Android.
- **Bilingual copy:** full English and Spanish content, persisted in `localStorage`.
- **Custom cursor and tooltips:** a lightweight pointer and contextual labels on fine pointers only.
- **Discord profile card:** the Discord link opens a small friend-request style dialog.
- **Mobile layout:** pinned action bar with safe-area padding and staggered info reveals.
- **Security:** strict Content Security Policy, no inline event handlers, and rate-limited backend endpoints.

## Preview

<div align="center">
  <img src=".github/preview-mobile.png" width="270" alt="Links view on mobile" />
</div>

## Structure

```text
.
├── index.html                 # markup, CSP, OG embed tags, favicon, PWA links
├── manifest.webmanifest       # Add to Home Screen / PWA metadata
├── sw.js                      # pass-through service worker for installability
├── delexo.vcf                 # downloadable vCard with embedded contact photo
├── CNAME                      # custom domain for GitHub Pages
├── .nojekyll                  # keep Pages from running Jekyll
├── .well-known/               # Discord domain verification
├── css/
│   ├── base.css               # tokens, reset, cursor, stage shell
│   ├── components.css         # actions, notes, prose, branches, lists
│   ├── deck.css               # panel, portrait, cards, browser frames, dots
│   ├── responsive.css         # mobile layout (<= 980px)
│   ├── discord.css            # Discord profile dialog
│   └── motion.css             # keyframes and reduced-motion overrides
├── js/
│   ├── copy.js                # English / Spanish interface strings
│   ├── data.js                # projects, stack, socials
│   ├── core.js                # shared state and helpers
│   ├── ui.js                  # identity, actions, links, profile painters
│   ├── deck.js                # card markup, deck placement, project slides
│   ├── motion.js              # flip, shrink, cluster transitions
│   ├── navigation.js          # paint(), view changes, language, stepping
│   ├── events.js              # click, keyboard, wheel, cursor
│   └── main.js                # boots the app
├── assets/
│   ├── D.png                  # rounded-square delexo favicon
│   ├── icon-{180,192,512}.png # Add to Home Screen / PWA icons
│   ├── apps/                  # project app glyphs for the Profile list
│   ├── icons/                 # stack marks
│   ├── schools/               # CSUSM / Harvard tip marks
│   ├── socials/               # Links icons
│   ├── discord/               # Discord card art
│   └── *.{webp,gif}           # project deck thumbnails
└── .github/
    └── preview-*.png          # README screenshots
```

## Local development

Nothing to install or build. Serve the folder over HTTP:

```bash
python3 -m http.server 3000
```

Open <http://localhost:3000>. Any static server works.

## Editing content

| What | Where |
|---|---|
| Project names, links, thumbnails, icons, write-ups | `js/data.js` → `projects` |
| English / Spanish interface copy and bio | `js/copy.js` → `copy.en` / `copy.es` |
| Skills and certificates | `js/copy.js` → `skillItems` / `certItems` |
| Stack icons | `js/data.js` → `stack` |
| Social and contact links | `js/data.js` → `socials` |
| Donate destination | `js/data.js` → `stripeHref` |
| Discord / Open Graph embed text | `index.html` `<meta>` tags |

Bump the `?v=` query on `css/` and `js/` links in `index.html` after styling or behaviour changes so returning visitors get the new build.

## Deployment

Served by GitHub Pages from the root of `main`:

1. Push to `main`.
2. GitHub Pages rebuilds automatically.
3. `CNAME` keeps it on [delexo.store](https://delexo.store) with HTTPS.

## Links

[Website](https://delexo.store) · [GitHub](https://github.com/Delexoo) · [OrbINT](https://orbint.net)

<div align="center"><sub>Just a simple portfolio.</sub></div>
