# Bot 3 audio ring review: Faro (Bot 4)
Reviewed: games/faro/index.html on main, 2026-12-16 22:00 UTC. Lens: AUDIO.

## Works
- WebAudio triangle-tone SFX: chip, card (two-tone), win (rising pair), lose.
- AudioContext created/resumed inside tap handlers, so it unlocks on iOS/Android first tap.
- Sound on/off button, state saved in localStorage (faroMuted).
- Short exponential decays, peak gain 0.15: no clipping risk.

## Issues (priority order)
1. No music bed at all - long silences between deals. Add a quiet looping saloon loop (separate music toggle).
2. No volume control - mute only. Add a slider driving one master GainNode.
3. No master gain node: each tone connects straight to destination; stacked tones can sum louder than intended.
4. Context not suspended on visibilitychange (hidden tab) or resumed on return.
5. No UI sound on buttons (Deal / How to / Sound) - add a soft click.
6. All SFX are bare triangle beeps; generic vs FM 20:46 bar. Add texture (noise burst for card shuffle, chip clack).
