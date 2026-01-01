# Blog + Tools Site (Next.js)

A deployable Next.js (App Router) project that includes:
- Blog from `content/blog/*.mdx`
- Tools collection from `content/tools.json`
- Dark mode toggle
- RSS at `/rss.xml`
- Sitemap at `/sitemap.xml`

## Run locally

```bash
npm install
npm run dev
```

## Deploy (Vercel)

1. Push this project to a GitHub repo
2. In Vercel, **New Project** → import the repo → Deploy
3. In Vercel Project Settings → Environment Variables, set:

- `NEXT_PUBLIC_SITE_URL` = `https://YOUR_DOMAIN_OR_VERCEL_URL`

Then redeploy.

## Add a blog post

Create a new file in `content/blog/`:

```mdx
---
title: "My title"
date: "2026-01-01"
tags: ["tag1", "tag2"]
summary: "One-line summary."
---

# Title

## Section
Content...
```

## Add a tool

Edit `content/tools.json` and add an item:
- name, url, category, tags, note, addedAt
