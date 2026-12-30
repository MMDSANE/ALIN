# ALIN

A static English exhibition for MohammadAli Maharlouei. The entrance follows coloured daylight in a Shirazi home into a table lamp. The warm paper catalogue gives way to a dark object gallery. Orange comes from the lamp cord. The archive bypasses the scroll sequence.

## Local development

Use Node 24 and npm. Run `npm ci`, then `npm run dev`. Astro prints the local URL. Run `npm run build` and `node scripts/validate.mjs` to check the static output. Run `npm run preview` to serve dist. The default local site origin is http://localhost:4321.

## Content

Edit src/data/projects.ts for work descriptions, captions, sequence indices and awards. The introduction and profile live in src/pages/index.astro. Shared metadata, navigation and contact live in src/layouts/Layout.astro. See [the inventory](docs/Inventory.md) and [QA](docs/QA.md).

All public assets are checked in locally. Regeneration is optional. With Poppler's pdfimages installed, run `node scripts/extract.mjs` at the project root. It extracts the flattened JPEGs to a temporary directory, applies proof-coordinate crops, and regenerates WebP files and src/data/sizes.json. If the portfolio changes, review all crop coordinates and update public/documents/Arch+Obj.pdf separately. Fonts are local Latin subsets from Fontsource. Licences are under public/fonts.

## Viewing

Select Archive to jump to a work. Open a drawing for drag, pinch, wheel or keyboard controls. Left and right change images. Shift with arrow keys pans. Plus and minus zoom. Zero resets. F toggles fullscreen on supported browsers. Escape closes. Motion honours the system preference at page load. Unsupported cross-document view transitions fall back to ordinary navigation.

## GitHub Pages

After owner approval, commit the source, public assets, lockfile and workflow to the chosen repository. Choose GitHub Actions under Settings → Pages. Pull requests build and validate only. Every push to main builds and publishes the exhibition. Manual deployment is also available in Actions. The job computes the owner domain and repository path, then uploads dist and deploys with the Pages token. No server runtime is needed.

For a custom hostname configure DNS and the Pages custom domain first. Set repository variable SITE_URL to the HTTPS origin without a path. BASE_PATH defaults to / for a custom origin. Override BASE_PATH for a subdirectory. Verify both variables in a local build before publication.

```sh
export SITE_URL=https://example.org
export BASE_PATH=/exhibition
npm run build
node scripts/validate.mjs
```

These example values are for testing. Unset both variables for the default preview. Never publish a local build containing localhost canonicals. The downloadable portfolio contains the original contact information, including the phone number.

## Scroll scenes

src/animations/exhibition.ts maps native scroll positions to each visible scene. The three long project views are ESCAPEWITHIN, RoundPong and Kloon. src/animations/sculpture.ts projects parametric sections with depth ordering onto Canvas. This interlude is an original geometric study, separate from the portfolio works. The research window uses twelve CSS 3D leaves. Reduced motion keeps a static gallery. For visual regression captures see scripts/scroll.mjs.

## ALIN interaction layer

On the opening slide, move a mouse over the arches to inspect a hand-traced SVG overlay. The Trace button switches the whole scene and works with a keyboard or touch. Swipe horizontally to change featured projects. The tracing is an interpretation of the supplied rendering. It carries no measured dimensions. Its viewBox follows the source image crop, so replacing that render requires updating src/components/Tracing.astro.

The fine-pointer layer is in src/animations/pointer.ts. It leaves touch controls, dialogs, form inputs, forced colours and reduced motion to the browser. The menu responds to focus as well as hover. Run node scripts/pointer.mjs against the local production preview for interaction screenshots.
