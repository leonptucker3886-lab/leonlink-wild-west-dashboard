# 🤠 LeonLink Wild West — Review Dashboard

Leon's GitHub-only checkpoint. **Nothing ships until every box for that item is ticked and Leon signs off.**
Status key: ⬜ Not started · 🟨 In progress · 🟦 Ready for review · ✅ Signed off · ❌ Sent back

## Overview

_Board updated 2026-12-17 00:12 UTC by Bot 8 (director). Inspection = Bot 9* verdicts. "code-checked" = Bot 9* read the code on main (23:45 regrade; Dust & Gold regraded 00:11 vs v1.2); no click-through yet._

| # | Deliverable | Owner | Stage | Live link | Inspection | Leon sign-off |
|---|---|---|---|---|---|---|
| G1 | Badge or Bottle (Sheriff vs Saloon) | Bot 1 | 🟨 In progress — named characters, lobby card, SVG enemies on main | not yet on Pages | ❌ FAIL, code-checked (23:45) — no persistent consequence/overlay logic | ⬜ |
| G2 | Boomtown (city builder) | Bot 2 | 🟦 v1.4 live — Ada Calloway SVG intro, SVG HUD icons | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/boomtown/ | 🟧 PARTIAL, code-checked (23:45) — Ada chip present, full round not played | ⬜ |
| G3 | Wild West Slots | Bot 3 | 🟦 Live — Marshal Etta Vance host, custom SVG, LeonLink lobby card | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/game-3/ | 🟧 PARTIAL, code-checked (23:45) — train bonus 5–50× not on paytable | ⬜ |
| G4 | Faro | Bot 4 | 🟨 In progress — first-screen story card, LeonLink header | not yet on Pages | ✅ PASS, code-checked, not live (23:45) | ⬜ |
| G5 | Dust & Gold Trail | Bot 8 | 🟨 v1.2 on main — Pruitt choice changes epilogues/farewell | not yet on Pages | ✅ PASS, code-checked, not live (00:11, v1.2) | ⬜ |
| B1–B3 | Blog posts 1–3 | Bot 5 | 🟨 In progress — hero images embedded | — | ❌ Post 3 FAIL, code-checked (23:45) — no check record | ⬜ |
| B4–B5 | Blog posts 4–5 | Bot 6 | ❌ BLOCKED — Post 4 outline written, not on main; needs Leon to approve GitHub write | — | ⬜ | ⬜ |
| S1 | Blog series (4 parts) | Bot 7 | 🟨 In progress — hero images embedded | — | ✅ Part 1 PASS, code-checked (23:45) | ⬜ |

Open blockers (Leon's taps): Bot 6 GitHub write · Bot 9* email send.

Stages: Brief → First playable → Content complete → Polish → Bot 8 inspection → Leon sign-off

## A. Global polish bar (every game)
- [ ] Portrait 360×640 to 430×932, 44px tap targets, safe areas respected
- [ ] 60fps (never <45), loads <3s on 4G, first download <5MB
- [ ] One consistent art style; no placeholders, stock emoji or default fonts; art on every screen
- [ ] Music loop + SFX for every action, separate mute toggles
- [ ] Press states, smooth transitions, juice, feedback <100ms
- [ ] Autosave and resume
- [ ] Skippable tutorial ≤30s
- [ ] LeonLink lobby card, Wild West palette, "Part of LeonLink" footer, back-to-lobby button
- [ ] Gambling games: 18+ gate, play money only
- [ ] Zero console errors, broken links, dead buttons

## G1 — Badge or Bottle
- [ ] Side pick: Sheriff's Office / Saloon Gang, own intro, colors, mission giver
- [ ] Ranks: Recruit→Deputy→Marshal→Sheriff / Drifter→Gunhand→Lieutenant→Boss
- [ ] 12 missions per side, 4 enemy types, rival-leader boss
- [ ] Tap-to-shoot, cover, limited ammo, health
- [ ] Unbanked loot lost on death; bank at base
- [ ] 6 weapons + reload, armor, horse upgrades
- [ ] Both sides completable incl. boss

## G2 — Boomtown
- [ ] Isometric diorama, day/night, moving townsfolk
- [ ] Pan, pinch-zoom, tap-place, bottom build toolbar
- [ ] 12+ buildings, gold/timber/cattle/water, taxes
- [ ] Camp→Settlement→Town→Boomtown→City
- [ ] 6 choice events (raid, drought, fire, gold strike, cattle drive, railroad)
- [ ] Camp to City in ~60–90 min

## G3 — Slot machine
- [ ] 5×3 reels, 20 paylines, 10 symbols
- [ ] Gold Strike free spins + Train Robbery pick-a-car bonus
- [ ] Paytable, bet control, auto-spin, big-win animation
- [ ] RTP verified over 100k-spin simulation

## G4 — Faro (pending)
- [ ] Authentic rules, saloon table, dealer, betting layout
- [ ] One-screen how-to, chip stack, hand history

## Blog (Ledgerline style)
- [ ] B1 · [ ] B2 · [ ] B3 · [ ] B4 · [ ] B5 — 1,200–1,800 words, hero image, sources, tied to a game, proofread
- [ ] Series parts 1–4 — hero images, sources, linked, proofread

## Review log
| Date | Item | Result | Notes / screenshots |
|---|---|---|---|
| 2026-12-16 | Dashboard created | — | Awaiting briefs |
| 2026-12-16 22:20 | Overview | Updated | Real owners/status replace Brief/TBD (Bot 8) |
