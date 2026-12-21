# Design notes

**Idea:** water that flows, and one amber stone. Private worries said out loud.

- Colours: `--d` deep, `--l` light, `--m` water, `--s` stone. Six palettes (two soft, four rich) in `src/index.css`; components never use other colours.
- Type: Gloock for headlines, Hanken Grotesk for everything else. No italics or tiny capital labels.
- Shape: pebbles (uneven rounded corners) and wavy edges. No glass, glow or cards inside cards.
- Portrait: she holds up the stone. Hero 1 headline ends in a word that drains and refills (`Drain`), in a loop, with a Pause button; off for reduced motion.
- Movement: one wave passes through a headline (`Bob`), the tide in hero 1, buttons that fill with water. Nothing important waits for movement.
- Voice: dry, witty, specific ("She calls it Tuesday"). Jokes are about the awkwardness, never the illness; anything urgent is plain. Avoid "she listens", "take your time" and other gentle clinic phrases.
- Joins: every section draws only its own top wave (`Edge`), always the same curve.
- Inner pages: each has its own top in `src/new/Tops.tsx`.
- Her own parts: private guide with a "hide this" button, stone-size slider, first visit as a stream.
- Opening: a smiling drop lands (about 2.6 s, any tap skips it, off for reduced motion).
- `src/new/Compare.tsx` is the review bar (heroes 1 and 2, four palettes) for the doctor to choose from. Remove it, and the unused hero, after choosing.

## Logo, drawings, faces
- Logo: a K whose right side is a kidney, stone in the notch (`Logo` in `Shell.tsx`, `public/favicon.svg`).
- Six treatment drawings and nine drop faces live in `src/new/art.ts`. No emoji characters anywhere: the drop's faces do that job.
- Text movement: wave (`Bob`) for section headings, drain and refill in the hero, `Fill` for the house rules and the footer name.
- Full sentences in headings take a full stop; phrases don't.
