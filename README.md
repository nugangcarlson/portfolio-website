# MN Portfolio

A static, single-page developer portfolio built with HTML, CSS, and vanilla JavaScript, with GSAP/ScrollTrigger loaded from a CDN for enhanced scroll animations. There are no build steps or framework dependencies.

## Run locally

Open `index.html` in a browser. The page works as a local file; Google Fonts, GSAP/ScrollTrigger, and the Unsplash project preview images need an internet connection. If GSAP is unavailable, the built-in Intersection Observer animations remain as a fallback. The system font and project-card gradients also remain as fallbacks.

The PWA manifest and offline app shell are enabled when the site is served from HTTPS or localhost; service workers do not run from `file://`. Update the cache name in `service-worker.js` when changing the offline app shell.

Before sharing the site, replace the sample initials and email address, and add project-specific `demoUrl` or `sourceUrl` values in `script.js` when those links are available. The CV download creates an editable HTML starter; use your browser's Print command to save it as PDF.

## Deploy to Vercel

1. Open [Vercel Drop](https://vercel.com/drop).
2. Drag the entire portfolio folder into the page. Keep `index.html`, `style.css`, `script.js`, `manifest.json`, `service-worker.js`, and the `images/` folder together.
3. If prompted, choose a team and project name, then select **Deploy**. No build step or package installation is needed.

Vercel Drop can publish a static site without an account; sign in afterward to claim it and manage future deployments.

## Contact form

The form validates its fields in the browser, then opens a confirmation dialog and prepares an email draft using `mailto:`. It does not send or store submissions. To collect messages directly, connect it to a form service or a backend endpoint.
