# China Electric Sourcing Guide

Independent buyer-side electrical sourcing, supplier verification, and on-site quality control support in Yueqing, Wenzhou, Zhejiang, China.

## Structure

- `index.html` — Main landing page
- `styles.css` — Production editorial stylesheet (zero external CSS runtime)
- `script.js` — Mobile navigation, scroll reveal, category pre-fill, and AJAX inquiry handling
- `404.html` — Custom GitHub Pages 404 page
- `robots.txt` — Search engine crawling policy
- `.nojekyll` — Disables Jekyll processing on GitHub Pages for fast static deploys

## Versioning Rule

- Every live update increments the version number sequentially (`v1.1` -> `v1.2` -> `v1.3` ...).
- Each release updates `CHANGELOG.md`, updates the version comment at the top of `index.html`, creates an annotated Git tag (`vX.Y`), and pushes both `main` and tags to GitHub.
- Previous AstroWind template backup is preserved on the `backup-astrowind` branch.
