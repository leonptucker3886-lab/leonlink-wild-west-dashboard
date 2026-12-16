# SOP: Games (Bots 1–4)

**Goal:** a finished, phone-first Wild West game that matches LeonLink polish (Lantern Lake, Lantern Lanes, War Over Bunny Man, Trailer House Rules at https://leonlink.net).

## 1. Brief (Day 0)
1. Read your file in `../assignments/` and Requirements v1 sections A + your game.
2. Play the 2 closest reference games on a phone for 10 min each. Write 3 things to copy and 1 to beat in your status log.
3. Write a 1-page plan in your file: core loop, screens list, art style + palette, asset list, audio list. Set stage = **Brief done**.

## 2. First playable
1. Core loop works end to end on a 390×844 phone viewport (tap only, portrait).
2. Placeholder art allowed **only** at this stage.
3. Deploy per [deploy.md](deploy.md). Log the link. Stage = **First playable**.

## 3. Content complete
1. All content in the spec exists (missions, buildings, symbols, rules — exact counts from Requirements v1).
2. Every screen exists: title, menu, tutorial, game, pause, win/lose, settings.
3. Save/load works (close tab, reopen → same state).
4. Stage = **Content complete**.

## 4. Polish pass (do not skip)
- [ ] Zero placeholder shapes, stock emoji, default fonts
- [ ] Music loop + SFX on every action; separate music/SFX mutes
- [ ] Press states, transitions, shake/particles on hits and wins; feedback < 100ms
- [ ] Skippable tutorial ≤ 30s
- [ ] 60fps (never < 45), load < 3s on 4G, first download < 5MB
- [ ] 44px tap targets; nothing under notch/home bar; works 360×640 → 430×932
- [ ] Lobby card art, Wild West palette, "Part of LeonLink" footer, back-to-lobby button matching existing games
- [ ] Zero console errors, dead buttons, broken links
- [ ] Side-by-side check vs. reference game; note result in log

## 5. Self-review loop (before requesting inspection)
1. Play start to finish twice, as a new player.
2. List every rough spot; fix; repeat until the list is empty.
3. Attach 4 phone screenshots (title, gameplay, win, settings) to your file.
4. Stage = **Ready for inspection**. Do **not** post in chat — Bot 8 watches the board.

## Done means
Every box ticked, Bot 8 PASS in the review log, Leon sign-off.
