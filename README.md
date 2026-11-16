# SmartFileTools

Image-focused online utility website built with Next.js 15, React, TypeScript and Tailwind CSS.

## Included tools
- Image converters: JPG to PNG, WebP to PNG/JPG, PNG to JPG, HEIC to JPG (browser support dependent), PNG to SVG container, GIF first-frame export
- Image compression with a target size in KB or MB (best-effort; exact byte targets cannot be guaranteed)
- Image resizing by pixels, centimetres, millimetres, inches or percentage, with optional aspect-ratio lock
- Crop, rotate and flip
- White/custom background and selected-colour removal
- Image to PDF (multiple image files, one PDF page per image)

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Notes
- Image operations run in the browser.
- Compression targets are approximate because encoding formats and image content affect final file size.
- Physical resize units are converted using 96 DPI.
- HEIC support depends on native browser/device decoding.
- PNG to SVG embeds the raster image inside an SVG; it does not vector-trace pixels.
- GIF conversion exports the first frame only.
- Background removal is color-tolerance based, not AI segmentation.
- Image to PDF uses pdf-lib in the browser.
