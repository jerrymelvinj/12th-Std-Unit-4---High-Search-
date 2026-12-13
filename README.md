# இதில் வெற்றிபெற (Idhil Vetri Pera) — Lyric Video

A 1080p / 30 fps **Remotion (React + TypeScript)** educational lyric video for the
12th Standard Samacheer Kalvi Tamil memory poem by **உவமைக் கவிஞர் சுரதா**,
synced to `public/12th Std (Unit 4 - High Search).mp3`.

Theme: **Poetic Contrasts & The Eye of Wisdom (கல்விக்கண் சிறப்பு).** Every line becomes
a split-screen of things that look alike but are different, with a gold **≠ வேறு** seal on each divider.

## Quick start

```bash
npm install
npm run dev        # Remotion Studio: preview, scrub, tune timings
npm run render     # → out/idhil-vetri-pera.mp4 (1920×1080, 30 fps)
```

> If Remotion can't download its headless browser (offline or firewalled machine), point it
> at a local Chrome or Chromium: `npx remotion render IdhilVetriPera out/idhil-vetri-pera.mp4 --browser-executable=/path/to/chrome`

## Adjusting lyric timing

All timings live in **`src/lyrics.ts`**:

- `POEM_LINES`: the 8 textbook lines, each with an English meaning and its scene.
- `CUES`: every sung phrase with a `start`/`end` in **seconds**, including the hook's re-ordered
  phrases and the outro repeats. Edit these while `npm run dev` is open; Studio reloads as you save.
- `TIMELINE`: when the intro ends, when the golden recap card takes over, and the recall-drill window.

The first timings came from a speech-recognition pass with word-level timestamps, so they should
already be within a few frames.

## Structure

| Time | Section | Visual |
|---|---|---|
| 0:00–0:13 | Intro | Velvet stage, two brass குத்துவிளக்கு lamps lighting up, ஓலைச்சுவடி palm-leaf manuscript, a quill writing the title |
| 0:13–0:30 | Verse (lines 1–4) | விண் vs. orbiting bodies · moon / sun / clouds · fertile soil vs. grains under a magnifier · river sand / dewdrop / monsoon rain |
| 0:30–0:46 | Chorus (lines 5–8) | Plain wound vs. a warrior's glowing scar on a shield · stone-carved புகழ் with an eternal flame vs. fading coins, crown and hourglass · the seeing eye vs. the radiant கல்விக்கண் over an open book · rhyming poetry on a wave vs. flat prose |
| 0:46–1:03 | Fast Recall hook | Same scenes at double speed, a "FAST RECALL ×2" banner, an orange glow that pulses with the beat |
| 1:03–1:20 | Recap + outro | Golden manuscript card with all 8 lines and a **Loop & Memorize** badge: a recall drill steps through each line, then highlights line 8 as it is sung |

The lyric card is a dark glass panel in the lower-centre safe zone. It shows the section and line
number, the active line with a gold (`#FFD166`) karaoke fill, its one-line English meaning, and the
next line dimmed. Fonts are **Noto Serif Tamil** and **Plus Jakarta Sans**, loaded through
`@remotion/google-fonts`. Glows, flames and the hook vignette react to the song's bass through
`@remotion/media-utils`.

```
src/
  lyrics.ts              ← edit timings here
  Video.tsx              main composition: intro → scenes per cue → recap
  beat.tsx               audio-reactive bass/mid/high values
  components/            SplitScene, KaraokeCard, Kuthuvilakku lamp, Hud
  scenes/                Intro, Nature (lines 1–4), Noble (lines 5–8), Recap
```
