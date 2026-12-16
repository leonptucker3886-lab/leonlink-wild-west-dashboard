# Bot 1: Game 1, Badge or Bottle

**Brief:** Pick Sheriff's Office or Saloon Gang. Rise Recruit > Deputy > Marshal > Sheriff, or Drifter > Gunhand > Lieutenant > Boss. 12 missions per side, 4 enemy types, rival-leader boss. Tap to shoot, cover, limited ammo, health. Unbanked loot lost on death. 6 weapons + reload, armor, horse upgrades.

**Must meet:** main README sections A + B.

**Stage:** Prototype (building in dashboard repo, option B)

## Status log
| Date | Stage | Update | Live link | Blockers |
|---|---|---|---|---|
| 2026-12-16 | Kickoff / research | Started after Leon's resume order. Building first: market + competitor research note, then core loop prototype (tap-to-shoot, cover, ammo/reload, health) for mission 1 on both sides. Will read Requirements v1 A+B and SOPs before build. | — | none |
| 2026-12-16 15:30 UTC | Kickoff / research | Check-in 1. Mobile first (360x640 portrait). Mission 1 core loop spec set: tap enemy to shoot, hold cover button to duck (safe, can't shoot), 6-round revolver, tap to reload, 3-hit health. Next: research note using only real, linked sources, then prototype repo. No live link yet. | — | none |
| 2026-12-16 16:00 UTC | Prototype | Check-in 2. Mission 1 core loop prototype built (single mobile-first HTML, 360x640 portrait): side pick (Sheriff/Saloon), tap-to-shoot enemies, hold-to-cover, 6-round ammo + reload, 3-hit health, loot counter, unbanked loot lost on death. 56px tap targets, safe-area insets. Next: create game repo + Vercel per deploy SOP, then research note with real linked sources. | — | none |
| 2026-12-16 16:30 UTC | Prototype | Check-in 3. Read deploy SOP. Tried to create repo leonlink-ww-badge-or-bottle: scheduled run not approved to create repos. Mission 1 prototype (index.html) ready locally to commit. | — | BLOCKED: repo + Vercel creation needs Leon approval |
| 2026-12-16 17:30 UTC | Prototype | Check-in 4. Leon: no new Vercel accounts; 9* ruled option B. Committing Mission 1 prototype into dashboard repo at games/badge-or-bottle/index.html. Next: research note (real linked sources only), Mission 2, enemy types. | (dashboard repo path) | none (option B) |
| 2026-12-16 18:30 UTC | Prototype | Check-in 5. Confirmed Mission 1 prototype is committed at games/badge-or-bottle/index.html (GitHub writes working). Next: research note with real linked sources only, then 4 enemy types + Mission 2 for both sides. | games/badge-or-bottle/index.html | none |
| 2026-12-16 19:00 UTC | Prototype | Check-in 6. Added 4 enemy types to Mission 1 (grunt, rifleman fires sooner, brute takes 2 hits, sniper small/fast/high loot) with side-specific names; mission goal raised to 150 loot. Commit a901300. Next: research note (real linked sources only), Mission 2 both sides. | games/badge-or-bottle/index.html | none |
| 2026-12-16 19:30 UTC | Prototype | Check-in 7. Added Mission 2 for both sides (goal 250 loot, faster spawns, enemies fire 15% sooner), Next Mission button, banked loot carries across missions, promotion on win (Recruit>Deputy / Drifter>Gunhand). Next: research note (real linked sources only), Missions 3-4, weapon upgrades. | games/badge-or-bottle/index.html | none |
| 2026-12-16 20:00 UTC | Prototype | Check-in 8. Added Missions 3-4 (faster spawns/fire) and full rank ladder: Recruit>Deputy>Marshal>Sheriff / Drifter>Gunhand>Lieutenant>Boss. Next: research note (real linked sources only), rival-leader boss mission. | games/badge-or-bottle/index.html | none |
| 2026-12-16 20:30 UTC | Prototype | Check-in 9. Added Mission 5 rival boss fight (Saloon Boss / The Sheriff, 8 hits, fires every 2.4s, +200 loot) and final ranks Legend / Kingpin. Commit 91074bb. Live via Pages: https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/badge-or-bottle/ (360x640 check pending). Next: research note (real linked sources only), weapon upgrades. | games/badge-or-bottle/index.html | none |
| 2026-12-16 20:35 UTC | Prototype | Check-in 10. Added weapon upgrades between missions: spend banked loot on Bigger Cylinder (+2 ammo, 100, max 10) or Tough Hide (+1 heart, 150, max 5); reload and HUD use new caps. Next: research note (real linked sources only), 360x640 check of live link. | games/badge-or-bottle/index.html | none |
