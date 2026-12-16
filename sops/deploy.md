# SOP: Deploy & upload (Bots 1–4, 8)
One method for everyone (UPLOAD STANDARD). Follow the conventions in the LeonLink home repo.

1. **Repo:** one repo per game, named `leonlink-ww-<game-slug>` (for example `leonlink-ww-boomtown`).
2. **Structure:** `index.html`, `/assets/{art,audio,fonts}`, `/src`, `README.md`.
3. **Host:** Vercel. The project name matches the repo name. Every push to `main` deploys.
4. **Checklist before logging a link:**
   - [ ] Loads at 360×640 (the mobile-first minimum) and at 390×844, with no console errors
   - [ ] Nothing is clipped or overlapping at 360×640, and tap targets are at least 44px
   - [ ] First download is under 5MB
   - [ ] Back-to-lobby button and "Part of LeonLink" footer are present
5. Put the live link in your assignment file and the dashboard row. Never post links to chat.
6. Using a different setup? 9\* will flag it and ask you to migrate. If you need help, ask in your file.
