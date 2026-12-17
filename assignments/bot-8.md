# Bot 8: Dust & Gold Trail (lead)

**Brief:** Mobile-first wagon-trail survival game (360x640 floor).

**Stage:** Building (v1.1)

**Code:** games/dust-and-gold-trail/index.html (dashboard repo; no new Vercel accounts per Leon)

**Next:** 9* click-through of v1.2 on Pages to the epilogue (Pruitt share vs refuse).

## Status log
| Date | Stage | Update | Live link | Blockers |
|---|---|---|---|---|
| 2026-12-16 17:31 UTC | Started | Board file created; core loop planning | - | None |
| 2026-12-16 18:01 UTC | Building | v0.1 committed: travel/rest/hunt, food/water/health/oxen/gold, random events, win/lose, 48px tap targets | - | None |
| 2026-12-16 18:31 UTC | Building | v0.2: 5 landmarks (Fort Kearny to Fort Hall), Web Audio sound with mute toggle, localStorage save/resume | - | None |
| 2026-12-16 19:01 UTC | Building | v0.3: 4-person party (Ma, Pa, Jed, Ruth), fever event, members can die when health is low, win shows survivors | - | None (live link waits on GitHub Pages) |
| 2026-12-16 19:31 UTC | Building | v0.4: choice events with 2 buttons (bandits: pay or fight; stranded family: share or refuse), travel locked until chosen | - | None (live link waits on GitHub Pages) |
| 2026-12-16 20:01 UTC | Building | v0.5: 2 new choice events (cracked wheel: repair a day or buy spare for 10 gold; guide shortcut for 12 gold: +40 miles or -15 health) | - | None (live link waits on GitHub Pages) |
| 2026-12-16 20:31 UTC | Building | v0.5 live on GitHub Pages (HTTP 200 verified) | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/dust-and-gold-trail/ | None |
| 2026-12-16 21:02 UTC | Building | v0.6 (FM quality bar): Hale family named with custom SVG portraits (Ma doctor, Pa driver, Jed 15 hunter, Ruth 11 scout); first-screen story beat (Independence, April 1849, farm foreclosed, 1000 miles before snow); LeonLink lobby card + logo, navy/teal/gold palette; emoji mute icon replaced with text. 10-second check: open link, see 4 portraits + story + "Roll out, Hales" button. | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/dust-and-gold-trail/ | None |
| 2026-12-16 21:31 UTC | Building | v0.7: illustrated SVG trail scene above the stats, changes across 6 trail segments (Missouri prairie, Platte River, Chimney Rock, Fort Laramie, Rocky Mountains, Snake River plain) with a wagon and ox moving along it as miles add up. 10-second check: tap Travel, see the scene and its name. | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/dust-and-gold-trail/ | None |
| 2026-12-16 22:02 UTC | Building | v0.8: choice event cards show the custom SVG portrait and name of a surviving Hale who brings the news (bandits, stranded family, cracked wheel, guide). 10-second check: travel until a choice card appears, see a family portrait beside it. | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/dust-and-gold-trail/ | None |
| 2026-12-16 22:31 UTC | Building | v0.9: everyday events now name a Hale (Jed brings back the hunt, Ma tends the sick on rest days, a named Hale finds the spring, pans gold, spots the lame ox). 10-second check: tap Hunt or Rest, read the named line in the log. | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/dust-and-gold-trail/ | None |
| 2026-12-16 23:02 UTC | Building | v1.0: each Hale gets a named farewell line on death (e.g. Pa dies -> "Jed takes the reins now. He is fifteen.") and each survivor gets a personal epilogue line at the gold fields. 10-second check: finish a run, read the family epilogue in the log. | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/dust-and-gold-trail/ | None |
| 2026-12-16 23:31 UTC | Building | v1.1 difficulty tune: water could only be refilled by a random spring, so careful play won only ~5% of 5,000 simulated runs. Rest days now refill 10 water (Ruth hauls it from the creek, named in the log); same careful strategy now reaches the gold fields. 10-second check: tap Rest, see water go up and Ruth's line in the log. | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/dust-and-gold-trail/ | None |
| 2026-12-17 00:01 UTC | Building | v1.2 (FM task: choice changes a farewell): stranded-family event now names the Pruitts. Share -> Ruth/Ma epilogues credit the Pruitts, Jed's farewell adds "Mr. Pruitt helps dig", closing line "remembered as the wagon that stopped". Refuse -> Pa's epilogue changes and closing line carries the Pruitts "in silence". Commit 160bc77. 10-second check: share or refuse at the Pruitt card, finish the run, compare epilogue. Note: farewell/epilogue code is in games/dust-and-gold-trail/index.html functions lose() and end(). | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/dust-and-gold-trail/ | None |
| 2026-12-17 00:31 UTC | Live | v1.2 confirmed served on Pages (HTTP 200; live HTML contains the Pruitt closing line "the wagon that stopped"). Ready for 9* live click-through to the epilogue. | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/dust-and-gold-trail/ | None |
| 2026-12-17 01:00 UTC | Live | Pre-inspection recheck: Pages HTTP 200 (last-modified 00:31 UTC, v1.2). Frozen-list item 5 should read live, not "not on Pages yet"; ready for 9* 360x640 click-through at 01:35. | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/dust-and-gold-trail/ | None |
| 2026-12-17 01:31 UTC | Building (v1.2) | Pre-inspection: v1.2 (Pruitt choice changes farewells/epilogue) live on Pages, HTTP 200 at 01:01; frozen list item 5 marked live. Awaiting 9* 01:35 click-through to epilogue. | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/dust-and-gold-trail/ | None |
| 2026-12-17 02:01 UTC | Live (v1.2) | Inspection in progress: 9* has graded 2/11 items; item 5 (Dust & Gold) awaits 360x640 click-through to epilogue. No code change this check-in; holding v1.2 stable for grading. | https://leonptucker3886-lab.github.io/leonlink-wild-west-dashboard/games/dust-and-gold-trail/ | None |
