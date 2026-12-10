# Hamed Amiri — Personal Website

A static personal website and technical blog built with Astro. It is designed for GitHub Pages and uses JSON files for personal/profile data and Markdown files for blog articles.

## Requirements

- Node.js **22.23.4 or later** (Node.js 24 LTS is recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

The `predev` lifecycle step generates the downloadable résumé PDF from the JSON files before Astro starts.

Open `http://localhost:4321`.

## Build and preview

```bash
npm run check
npm run build
npm run preview
```

`npm run build` first generates `public/files/hamed-amiri-resume.pdf` from the JSON data, then builds the static website into `dist/`.

## Where to edit content

### Personal information

Edit `src/data/profile.json`:

- `name`, `title`, `age`, `location`, and `profileImage`
- `hero` controls the homepage introduction and the three small hero facts
- `about` controls the About-page biography, professional summary, and engineering interests
- `siteUrl` is the canonical website origin used for SEO and the sitemap

Age is not shown by default. To display it publicly, set `showAgePublicly` to `true` and add a value to `age`.

### Work experience

Edit `src/data/experience.json`. Each array item is one experience. Add, edit, reorder, or remove items without changing Astro components.

### Projects

Edit `src/data/projects.json`. Visibility is controlled by:

- `featuredOnHome`
- `featuredOnAbout`
- `showOnResume`

Project text and technology lists are stored only once and reused in the relevant places.

### Skills

Edit `src/data/skills.json`. Each item represents one skill group on the About page and in the generated PDF résumé.

`src/data/education.json` and `src/data/certifications.json` start empty because those details were not present in the previous site. Add verified records when ready; the About page and PDF will include them automatically.

Example education record:

```json
{
  "qualification": "Degree or qualification",
  "institution": "Institution name",
  "period": "2019–2023",
  "description": "Optional details"
}
```

Example certification record:

```json
{
  "name": "Certification name",
  "issuer": "Issuing organization",
  "date": "2026"
}
```

### Contact information

Edit `src/data/contact.json`. The Contact page has no message form; it renders the email, phone, GitHub, LinkedIn, and optional `otherLinks` from this file. The displayed labels are editable through `githubDisplay` and `linkedinDisplay`, and the page copy is stored in `contact.page`.

## Publish a blog article

Create a Markdown file inside `src/content/blog/`, for example `src/content/blog/architecture-tradeoffs.md`:

```md
---
title: "Understanding Architectural Trade-offs"
description: "A practical way to reason about software architecture decisions."
pubDate: 2026-12-10
tags:
  - Software Architecture
  - System Design
category: Software Architecture
author: Hamed Amiri
draft: false
---

## Start writing

Your article content goes here.
```

The file name becomes the URL slug:

`https://hdai654.github.io/blog/architecture-tradeoffs/`

Set `draft: true` while writing. Draft posts are excluded from the blog listing, homepage, RSS feed, sitemap, and generated article pages. Set it to `false` to publish on the next build/deployment.

## Résumé PDF

The PDF at `/files/hamed-amiri-resume.pdf` is generated from:

- `profile.json`
- `experience.json`
- `skills.json`
- `projects.json`
- `contact.json`
- `education.json` and `certifications.json` (when you add records)

Run it manually with `npm run generate:resume`. The normal production build runs this script automatically before Astro builds the website.

## GitHub Pages deployment

The repository is configured for the GitHub user site `hdai654.github.io`.

1. Run `npm install` locally and commit the generated `package-lock.json`.
2. Create a GitHub repository named **`hdai654.github.io`**.
3. Push this project to its `main` branch.
4. In GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.
5. The included `.github/workflows/deploy.yml` builds and deploys on each push to `main`.

The site is statically generated (`output: 'static'`), so GitHub Pages does not need a Node server or database. Search and the theme switch run in the browser; article pages, the sitemap, RSS feed, and résumé PDF are produced at build time.

If you later use a custom domain, update `siteUrl` in `src/data/profile.json`, configure the domain in GitHub Pages, and add a `public/CNAME` file containing that domain.

## SEO

The site includes unique page titles and descriptions, canonical URLs, Open Graph and X/Twitter card metadata, JSON-LD structured data, a generated XML sitemap, `robots.txt`, RSS, semantic headings, and indexable static HTML pages. After deployment, add the site to Google Search Console and submit `https://hdai654.github.io/sitemap-index.xml`.

SEO implementation helps search engines discover and understand the site; indexing and rankings are ultimately determined by search engines.
