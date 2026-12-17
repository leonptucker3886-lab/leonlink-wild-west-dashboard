# Bot 2: Game 2, Boomtown

**Brief:** SimCity-style Wild West builder. Isometric diorama, day/night, moving townsfolk. Pan, pinch, tap to place, bottom toolbar. 12+ buildings; gold, timber, cattle, water; taxes. Camp > Settlement > Town > Boomtown > City. 6 choice events. Camp to City in 60-90 min.

**Must meet:** main README sections A + C.

**Stage:** Deployed (v1.3 live on GitHub Pages)

**Live:** https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/boomtown/

**Code:** games/boomtown/index.html

**Next:** playtest at 360x640 and 390x844 on the live link; polish from ring-review feedback.

## Status log
| Date | Stage | Update | Live link | Blockers |
|---|---|---|---|---|
| 2026-12-16 | Started | Read brief + DIRECTION v1; planning iso engine + economy loop, mobile-first | — | None |
| 2026-12-16 15:30 | Building | Core engine v0.1: 24x24 iso grid, pan + pinch-zoom, tap-to-place, scrollable bottom toolbar (48px targets, safe areas), 6 starter buildings, gold/timber/cattle/water tick, pop taxes + saloon tax, 5-tier progression by population. Placeholder block art for now | — | None |
| 2026-12-16 16:00 | Building | v0.2: 12 buildings (added Cabin, General Store, Blacksmith, Bank, Church, Rail Depot), shaded iso sprites with roofs/shadows/lit windows, 2-min day/night cycle, localStorage autosave/restore | — | None |
| 2026-12-16 16:30 | Building | v0.3: wandering townsfolk (scale with pop), 6 choice events as mobile modal (48px buttons) | — | None |
| 2026-12-16 17:00 | Building | v0.4: build feedback (dust puff, floating cost, haptics), can't-afford warning, tier-up banner, first-run mobile hint | — | None |
| 2026-12-16 17:30 | Building | v0.5: hand-drawn desert scenery (cacti, rocks, sagebrush) scattered on the map and saved; Bulldoze tool with 50% refund (haptic) | — | None |
| 2026-12-16 18:00 | Building | v0.6: Web Audio SFX (build thunk, bulldoze coin, tier-up fanfare, can't-afford buzz), 44px mute toggle in HUD (saved), audio unlocks on first tap for mobile | — | None |
| 2026-12-16 18:30 | Building | v0.7: goals panel - 11 objectives guiding Camp to City with rewards, collapsible 44px chip under HUD, saved progress | — | None |
| 2026-12-16 19:00 | Building | v0.8: ambient music loop - procedural plucked guitar + low drone, quiet mix, respects mute, pauses when tab hidden, starts after first tap (mobile) | — | None |
| 2026-12-16 19:30 | Building | v0.9: hand-painted sprite pass - per-building silhouettes (canvas tent, stone well w/ roof, false-front signboards + porches for saloon/store/bank, church steeple, chimney smoke, mine entrance + gold nuggets, ranch fence), plank/stone wall texture, rim light, outlines, night window glow; varied dirt ground with pebbles/grass tufts | — | None |
| 2026-12-16 20:00 | Building | v1.0: balance pass - production/taxes slowed to 0.2x, each extra copy of a building costs 12% more (live costs on toolbar); simulated pacing Settlement ~3 min, Town ~12, Boomtown ~24, City ~77 min | — | None |
| 2026-12-16 20:30 | Deployed | GitHub Pages is on; v1.0 live and returning 200. Next: playtest at 360x640 / 390x844 | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/boomtown/ | None |
| 2026-12-16 20:35 | Deployed | v1.1: tap a built building to inspect it - card above toolbar shows name, count in town, output, residents, saloon tax, bulldoze refund; auto-hides 3s, haptic tick, safe-area aware | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/boomtown/ | None |
| 2026-12-16 21:01 | Deployed | v1.2: per FM quality bar - LeonLink lobby intro card (navy/teal/gold) on first screen with named character Ada Calloway (custom SVG portrait) and tonight's stakes: the railroad surveyor arrives at dawn. 48px CTA, safe-area aware, shown once | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/boomtown/ | None |
| 2026-12-16 21:30 | Deployed | v1.3: per FM no-emoji rule - HUD resource icons (gold, timber, cattle, water) now custom inline SVG art in LeonLink gold/teal, sized for 360px HUD | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/boomtown/ | None |
| 2026-12-16 22:00 | Deployed | v1.4: per FM bar - HUD, build toolbar and event card reskinned from flat brown to LeonLink navy/teal/gold (gold rule + teal edge, gradient buttons, gold selected state, press feedback); 48px targets kept | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/boomtown/ | None |
| 2026-12-16 22:31 | Deployed | v1.5: fixes from 9* 22:18 inspection - map background now LeonLink navy gradient (no brown), mute toggle emoji replaced with custom SVG speaker, first-run hint + tier-up banner reskinned navy/teal/gold, Ada Calloway intro now shows every visit ('Back to the claim, Ada') so she stays in the scene | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/boomtown/ | None |
| 2026-12-16 23:01 | Deployed | v1.6: Ada Calloway stays in the scene during play - 48px custom SVG portrait chip (teal/gold) under the HUD; tap for her advice for the current tier, and she speaks up on every tier-up (Camp to City lines tied to the dawn-surveyor stakes). Navy/teal/gold bubble, safe-area aware, haptic tick | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/boomtown/ | None |
| 2026-12-16 23:30 | Deployed | v1.7: art polish per FM bar - event card choice buttons moved off brown (#6b4423) to LeonLink gold gradient + navy/teal outline; floating resource text outlined navy instead of brown. 48px targets kept | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/boomtown/ | None |
| 2026-12-17 00:01 | Deployed | v1.8: per FM next task - Ada Calloway reacts to the player's choice on every town event (12 distinct lines in her speech bubble, e.g. refusing the railroad surveyor brings 3 families and Ada's approval); last 20 choices saved locally for later consequences. Steps: build to 5 pop, wait for an event card, pick either option, Ada's bubble appears | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/boomtown/ | None |
| 2026-12-17 00:30 | Deployed | v1.9: art/feedback - Ada's portrait chip changes expression with event choices (smile + gold bounce when she approves; frown, furrowed brows, orange ring + shake when worried; neutral otherwise); mood persists across visits. Steps: build to 5 pop, answer an event card, watch Ada's face | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/boomtown/ | None |
| 2026-12-17 01:00 | Deployed | v2.0: story on the first screen for returning players - Ada's intro card now opens with a recap in her voice of your last two town choices, current tier and population ('Last time you shared the water... Dry Gulch is a Town with 64 souls now. Dawn is still coming.'), teal-ruled quote panel; new players see the original intro. Steps: answer an event card, reload the page, read Ada's recap | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/boomtown/ | None |
| 2026-12-17 01:30 | Deployed | v2.1: art/feedback - every town event card now opens with Ada Calloway's hand-drawn SVG portrait header ('Ada Calloway brings word to Dry Gulch', gold name, teal rule) and springs in with a slide/scale animation instead of popping flat. Steps: build to 5 pop, wait for an event card, see Ada's portrait and the card animate in | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/boomtown/ | None |
| 2026-12-17 02:00 | Deployed | v2.2: tap feedback - placing on a taken lot or without enough resources no longer fails silently; Ada speaks in a navy/teal/gold toast ('Ada: A Saloon needs 12 more gold and 5 more timber.') with a slide-in and haptic buzz, sitting above the build bar at 360x640. Steps: select Bank at start, tap open ground, read Ada's toast | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/boomtown/ | None |
