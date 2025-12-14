# Portfolio Website — Netlify Deployment Guide

## Overview

This project is a Next.js App Router site built with Tailwind CSS v4. It’s configured for deployment on Netlify using the official Next.js runtime plugin.

## Netlify Configuration

- Base directory: `anush-main`
- Build command: `npm run build`
- Publish directory: leave empty (handled by the Next.js plugin)
- Node version: `20.9.0`

### Files in repo

- `netlify.toml`
  ```toml
  [build]
    command = "npm run build"

  [[plugins]]
    package = "@netlify/plugin-nextjs"

  [build.environment]
    NODE_VERSION = "20.9.0"
    PNPM_FLAGS = "--shamefully-hoist"
  ```

- `.nvmrc`
  ```
  20.9.0
  ```

- `package.json` engines
  ```json
  {
    "engines": { "node": ">=20.9.0" }
  }
  ```

## Deploy Steps

1. Push the repository to GitHub.
2. In Netlify, create a new site from Git and select the repo.
3. Set Base directory to `anush-main`.
4. Confirm the build command is `npm run build` and the Next.js plugin is active.
5. Deploy. Verify the build logs show Node `>= 20.9.0` at the start.

## Local Development

```bash
cd anush-main
npm install
npm run dev
```

## Notes

- Images are set `unoptimized` in `next.config.mjs` for platform-friendly deploys.
- Background visuals (stars, rocket, globe) run as subtle, behind‑content layers.
