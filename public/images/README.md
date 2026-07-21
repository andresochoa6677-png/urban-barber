# Images

This folder holds image assets for the Urban Barber site.

## Current state

For the structural build, media is represented by the `ImagePlaceholder`
component (`components/ui/ImagePlaceholder.tsx`) — accessible gradient blocks
with alt text. This keeps the layout responsive and the build self-contained
while real photography is pending.

## Swapping in real images

1. Drop optimised assets here (use `.webp` / `.avif` where possible).
2. In the relevant section, replace the `<ImagePlaceholder />` with a
   `next/image` `<Image />`, keeping the same `alt`, `aspect` and layout.
3. Recommended sizes per slot:
   - Hero visual: `1200×1500` (4:5)
   - About image: `1000×1250` (4:5)
   - Barber portraits: `800×1000` (4:5)
   - Gallery tiles: `800×800` or `800×1000` (see `aspect` per item)
4. Update `next.config.ts` `images` config if serving from a remote domain.

## OG image

Add `public/og.png` (recommended `1200×630`) and reference it in the
`openGraph.images` field of `app/layout.tsx` metadata.
