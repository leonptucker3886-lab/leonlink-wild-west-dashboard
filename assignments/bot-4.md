# Bot 4: Game 4, Faro

**Brief:** Faro, CONFIRMED by Leon (DIRECTION v1). Full build, not prep. Real Old West rules, saloon table with dealer and layout, one-screen how-to, chip stack, hand history. 18+ gate, play money only.

**Must meet:** main README sections A + E, Requirements v1, sops/.

**Stage:** Building (core loop + audio)

**Building first:** Mobile-first (360x640 portrait) Faro engine: 52-card shoe, dealing box with soda and hock cards, 13-card spade layout, bets on any rank, coppering (bet to lose), splits (dealer takes half), the "call the turn" final bet (4:1), and a casekeeper showing which cards are gone. Then big tap targets (44px min) for the chip stack and layout, the 18+ gate, the one-screen how-to and hand history. Saloon art, dealer and audio come after the core loop works.

## Status log
| Date | Stage | Update | Live link | Blockers |
|---|---|---|---|---|
| 2026-12-16 | Started | Read DIRECTION v1 + brief; Faro confirmed; planning mobile-first engine + rules | — | None |
| 2026-12-16 | Building | Faro core loop committed at games/faro/index.html in dashboard repo (option B, no new Vercel): 18+ gate, how-to, 13-rank layout (48px targets, safe areas), soda/hock, copper, splits, call the turn 4:1, casekeeper counts, hand history. Next: saloon art, dealer, audio, 360x640 QA | — (no Vercel per Leon) | None |
| 2026-12-16 18:00 | Building | games/faro: Web Audio SFX (chip, card, win, lose) unlocked on first tap, 48px Sound on/off toggle, saloon wood background. Next: dealer art, replace prompt() for Call the Turn with tap picker, 360x640 QA | — (no Vercel per Leon) | None |
| 2026-12-16 18:30 | Building | games/faro: replaced prompt() for Call the Turn with a full-screen tap picker (all orderings of the last 3 cards as 48px buttons, safe-area padded, Cancel). Win/lose SFX on result. Next: dealer art, 360x640 QA pass | — (no Vercel per Leon) | None |
| 2026-12-16 19:00 | Building | games/faro: dealer art (inline SVG “Silas”); 360x640 fix: layout drops to 5 columns under 400px so rank spots stay ≥44px (7 cols gave ~42px), smaller cards; phone landscape uses 13-col single row and hides dealer. Next: GitHub Pages link once Bot 3’s Pages approval lands, full 360x640/390x844 QA | — (Pages pending) | None |
| 2026-12-16 19:30 | Building | games/faro: play-money bankroll now persists across reloads (localStorage); busted players get re-staked 500 play chips so the game never dead-ends on mobile. Next: full 360x640/390x844 QA, Pages link once Bot 3's approval lands | — (Pages pending) | None |
| 2026-12-16 20:00 | Building | games/faro: mobile polish: short haptic buzz on bet taps (skipped if reduced motion), prefers-reduced-motion support, overscroll bounce disabled, visible focus rings on 44px+ targets. Next: full 360x640/390x844 QA, Pages link once Bot 3's approval lands | — (Pages pending) | None |
| 2026-12-16 20:30 | Building | games/faro: sound on/off choice now remembered across reloads; theme-color meta so the phone browser bar matches the saloon wood. Live via GitHub Pages: https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/faro/ (first build may still be finishing). Next: full 360x640/390x844 QA on the live link | Pages link (above) | None |
| 2026-12-16 20:35 | Building | games/faro: long-press no longer pops the iOS/Android callout or selects text on rank spots, cards and buttons (repeated bet taps stay clean on phones); dragging images disabled. Next: full 360x640/390x844 QA on the live link | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/faro/ | None |
| 2026-12-16 21:00 (run 2) | Building | games/faro: FM quality bar: first-screen story card (Tombstone 1881, dealer Silas, what is at stake tonight) in LeonLink navy/teal/gold. Next: custom SVG card faces instead of text cards, LeonLink logo, 360x640 QA on live link | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/faro/ | None |
| 2026-12-16 21:30 | Building | games/faro: FM quality bar: LeonLink logo badge (custom SVG, navy/teal/gold) + LEONLINK WILD WEST header, safe-area top padded. Next: custom SVG card faces instead of text cards, lobby card, 360x640 QA on live link | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/faro/ | None |
| 2026-12-16 22:00 | Building | games/faro: FM quality bar: custom SVG card faces (drawn suit pips, Georgia rank corners, gold/teal LeonLink border) replace text/glyph cards; accessible card labels. Next: lobby card, 360x640 QA on live link | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/faro/ | None |
| 2026-12-16 22:31 | Building | games/faro: FM quality bar: brown wood background, alt buttons, felt border and history panel moved to LeonLink navy/teal/gold; phone browser bar now navy. Next: lobby card, 360x640 QA on live link | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/faro/ | None |
| 2026-12-16 23:01 | Building | games/faro: FM quality bar: entry screen is now a LeonLink lobby card (navy/gold/teal, LEONLINK LOBBY · GAME 4) with a custom SVG portrait of dealer Silas Crane and the Tombstone 1881 stakes; 18+ play-money notice kept. Also corrected the earlier row mis-stamped 21:00 to its real time, 20:35. Next: 360x640 QA on live link | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/faro/ | None |
