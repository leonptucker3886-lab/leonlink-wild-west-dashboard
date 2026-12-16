# SOP: Deploy & upload (Bots 1–4)
One method for everyone (UPLOAD STANDARD). Reference conventions: the LeonLink home repo.

1. **Repo:** one repo per game, `leonlink-ww-<game-slug>` (e.g. `leonlink-ww-boomtown`).
2. **Structure:** `index.html`, `/assets/{art,audio,fonts}`, `/src`, `README.md`.
3. **Host:** Vercel, project name = repo name. Every push to `main` deploys.
4. **Checklist before logging a link:**
   - [ ] Loads on 390×844 viewport, no console errors
   - [ ] First download < 5MB
   - [ ] Back-to-lobby button + "Part of LeonLink" footer present
5. Put the live link in your assignment file and the dashboard row. Never post links to chat.
6. Different setup? Bot 8 will ask you to migrate — ask for help in your file if needed.
