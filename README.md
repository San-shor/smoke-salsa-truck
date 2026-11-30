# smoke-salsa (WebNest Studio demo)

Next.js 16 website with all content managed in Sanity (headless CMS).
The brand and content are made up. Photos are CC0 (rawpixel via Openverse).

- Website: `/`
- Content editor (Sanity Studio): `/studio`
- Without a Sanity project ID the site shows the built-in sample content from `lib/fallback.ts`.

## What the client can edit in /studio
- See sanity/schemaTypes for what the client can edit

## Setup
1. `.env.local`:
   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID=<id>
   NEXT_PUBLIC_SANITY_DATASET=production
   ```
2. Load sample content: `node seed/make-seed.mjs` then `npx sanity dataset import seed/seed.ndjson production --replace`
3. Allow the site to open the Studio: `npx sanity cors add http://localhost:3000 --credentials` (and the Vercel URL)
4. `npm run dev`

Vercel: add the same two env vars in the project settings.
