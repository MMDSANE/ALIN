# Verification report

## Local production preview

Astro generated 13 HTML pages covering the entrance, eleven case studies and a custom 404. The build also supplies robots.txt, sitemap and original portfolio. scripts/validate.mjs checks local file references and base prefixes. The default root and a test path of /test-repo/ passed. No remote was configured or published.

Playwright ran Chrome at 1440 × 900 and WebKit at 390 × 844 with touch enabled. Both completed the eleven project visits with no reported page exceptions, failing HTTP responses, undecodable images or horizontal overflow in the tested layouts. The run exercised both slide buttons, menu open and Escape, archive and exhibition links, all seven menu destinations, reduced motion, step selection, light input events, image viewer opening, keyboard zoom, advancing and dismissal. Screenshots of the entrance, lamp transition, collection, archive and research case were taken during review.

## Lighthouse

Local mobile emulation on the home page only. The first run scored 84 for performance and 95 for accessibility. After adjusting mobile image selection, CSS delivery, header semantics and desktop motion loading, the final run scored 99 performance, 100 accessibility, 100 best practices and 100 SEO. LCP was 2.03 seconds and CLS was 0. Lighthouse still identified potential image transfer savings. These lab measurements do not measure field INP or guarantee deployed results.

## Reproduction

Start npm run preview after a default production build. With Chrome installed, run the following in a second terminal.

```sh
npx playwright install webkit
npm test
npx lighthouse http://localhost:4321/ --chrome-flags="--headless" --output=json --output-path=/tmp/exhibition.json
```

QA_URL may override the test origin and must end with a slash. Screenshots go to /tmp.

## Limits

WebKit emulation does not cover physical iOS Safari. Pinch gestures, OS fullscreen, assistive technology and external social account ownership remain unverified. The reference URL was inaccessible during discovery. Lighting effects are visual interpretations. Chart images preserve the source analysis without extrapolating data. Zoom cannot recover missing source detail. The supplied profile lists a current role and expected degree as of the portfolio. Confirm these and consent to publication of the original PDF before deploying.

## Scroll exhibition

Run `node scripts/scroll.mjs` against the root preview to capture selected scroll positions in desktop Chrome and mobile-width WebKit. The additional pass sampled 10 positions per browser, including the arch, the frame-to-ring study, the drawings, handle and light shutters. Observed document widths matched the 1280 and 390 pixel viewports. The general navigation and project suite also ran in both engines after the gallery changes.

The mobile homepage Lighthouse run with the new scenes scored 99 / 100 / 100 / 100 in Performance, Accessibility, Best Practices and SEO respectively, with 2.03 s LCP and zero CLS. The shutter timing was subsequently adjusted for the centred window. Lighthouse does not establish animation frame rates on physical devices.

## ALIN pointer and navigation

The competitor homepage was accessible in a later Chrome session. Three viewport captures informed the review of how scrolling changes scale. ALIN uses its own source render and traced paths.

The pointer test passed at 1366 × 850 in Chrome and 390 × 844 in WebKit. It checks desktop inspection mode, toggling the drawing, slide navigation, menu, archive entry and the viewer. Captures are in [previews](previews/). Horizontal touch swipes still need a physical device check. The full project test passed again in both browsers. Static validation passed at the root and a test repository path.

Local mobile Lighthouse with the pointer and drawing changes measured 99 performance, 100 accessibility, 100 best practices and 100 SEO. LCP was 2.03 seconds and CLS was zero. This single-page run does not compare the two sites.
