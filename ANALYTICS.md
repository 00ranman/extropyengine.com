# Self-hosted analytics — do not untrack these files

The site's privacy-preserving analytics run on three files in `public/`:

- `public/a.js` — the page-view beacon, loaded by `src/routes/__root.tsx`
- `public/a-collect.php` — the collector (writes one anonymous row per view)
- `public/a-dash.php` — the Basic-Auth dashboard at `/a-dash.php`

These files MUST stay tracked in git. On Dec 11, 2026 they were found
untracked (present on disk locally, never committed), so every CI build
published a site without them and all three URLs returned 404 — and the
server-side data directory (`_adata/`, created at runtime by the
collector, never in git) was lost along the way. Keeping the three files
committed is what makes the analytics survive deploys.

Full design notes live outside the repo in
`~/workspace/site-analytics/README.md` on Randall's VM.
