/**
 * இதில் வெற்றிபெற (Idhil Vetri Pera) — உவமைக் கவிஞர் சுரதா
 * 12th Std Tamil (Samacheer Kalvi) memory poem.
 *
 * ─── HOW TO ADJUST TIMING ────────────────────────────────────────────────
 * Run `npm run dev`, scrub the timeline in Remotion Studio, and edit the
 * `start` / `end` values (in SECONDS) in `CUES` below. The studio hot-reloads.
 * Scenes follow the cues automatically: each cue's scene stays on screen until
 * the next cue starts. Initial timings were taken from a speech-recognition
 * pass over the audio (word-level timestamps), so they should already be close.
 * ─────────────────────────────────────────────────────────────────────────
 */

export const AUDIO_FILE = '12th Std (Unit 4 - High Search).mp3';
export const FPS = 30;
export const DURATION_SECONDS = 79.63;

export type SceneId =
  | 'sky'
  | 'celestial'
  | 'soil'
  | 'sandDewRain'
  | 'wound'
  | 'fame'
  | 'eye'
  | 'poetry';

export type Section = 'verse' | 'chorus' | 'hook' | 'outro';

export type PoemLine = {
  ta: string;
  en: string;
  scene: SceneId;
};

/** The 8 lines of the poem, exactly as in the textbook. */
export const POEM_LINES: PoemLine[] = [
  {
    ta: 'விண்வேறு; விண்வெளியில் இயங்கு கின்ற',
    en: 'The sky is distinct; and moving across that vast space,',
    scene: 'sky',
  },
  {
    ta: 'வெண்மதியும் செங்கதிரும் முகிலும் வேறு;',
    en: 'the white moon, crimson sun, and clouds are each distinct;',
    scene: 'celestial',
  },
  {
    ta: 'மண்வேறு; மண்ணோடு கலந்தி ருக்கும்',
    en: 'soil is distinct; and mixed within that soil,',
    scene: 'soil',
  },
  {
    ta: 'மணல்வேறு; பனித்துளியும் மழையும் வேறு;',
    en: 'sand is distinct; a dewdrop and pouring rain are distinct;',
    scene: 'sandDewRain',
  },
  {
    ta: 'புண்வேறு; வீரர்களின் விழுப்புண் வேறு;',
    en: "an ordinary wound is distinct; a warrior's noble battle scar is distinct;",
    scene: 'wound',
  },
  {
    ta: 'புகழ்வேறு; செல்வாக்கு வேறு; காணும்',
    en: 'true fame is distinct; mere influence is distinct; and the physical',
    scene: 'fame',
  },
  {
    ta: 'கண்வேறு; கல்விக்கண் வேறு; கற்றார்',
    en: "eye that sees is distinct from the inner eye of education; and the learned's",
    scene: 'eye',
  },
  {
    ta: 'கவிநடையும் உரைநடையும் வேறு வேறு.',
    en: 'poetic style and prose style are entirely distinct!',
    scene: 'poetry',
  },
];

export type Cue = {
  /** 0-based index into POEM_LINES (used for the recap highlight + line counter). */
  line: number;
  /** Seconds from the start of the song. */
  start: number;
  end: number;
  section: Section;
  /** Override the sung text (the hook re-arranges the words). Defaults to POEM_LINES[line].ta */
  text?: string;
  /** Override the English meaning. Defaults to POEM_LINES[line].en */
  meaning?: string;
  /** Override the scene. Defaults to POEM_LINES[line].scene */
  scene?: SceneId;
};

/** Every sung phrase, in order. Edit start/end here to re-sync. */
export const CUES: Cue[] = [
  // ── Verse ──────────────────────────────────────────────
  {line: 0, start: 13.45, end: 17.6, section: 'verse'},
  {line: 1, start: 17.7, end: 22.3, section: 'verse'},
  {line: 2, start: 22.55, end: 25.9, section: 'verse'},
  {line: 3, start: 26.0, end: 30.3, section: 'verse'},
  // ── Chorus ─────────────────────────────────────────────
  {line: 4, start: 30.7, end: 34.3, section: 'chorus'},
  {line: 5, start: 34.5, end: 38.6, section: 'chorus'},
  {line: 6, start: 38.85, end: 42.8, section: 'chorus'},
  {line: 7, start: 43.0, end: 46.3, section: 'chorus'},
  // ── Hook: fast double-time recall ──────────────────────
  {
    line: 6,
    start: 46.5,
    end: 50.3,
    section: 'hook',
    text: 'காணும் கண்வேறு; கல்விக்கண் வேறு;',
    meaning: 'The eye that sees is distinct; the eye of education is distinct;',
  },
  {
    line: 7,
    start: 50.45,
    end: 54.9,
    section: 'hook',
    text: 'கற்றார் கவிநடையும் உரைநடையும் வேறு வேறு!',
    meaning: "the learned's poetry and prose are entirely distinct!",
  },
  {line: 0, start: 55.15, end: 58.9, section: 'hook'},
  {line: 1, start: 59.0, end: 62.9, section: 'hook'},
  // ── Outro (sung over the revision recap card) ──────────
  {line: 7, start: 70.8, end: 74.9, section: 'outro', text: 'கவிநடையும் உரைநடையும் வேறு வேறு!'},
  {line: 7, start: 75.45, end: 79.0, section: 'outro', text: 'கவிநடையும் உரைநடையும் வேறு வேறு!'},
];

/** Big structural markers (seconds). */
export const TIMELINE = {
  /** Title card runs from 0 until the first scene fades in. */
  introEnd: 13.3,
  /** Golden "Loop & Memorize" recap card takes over from here to the end. */
  recapStart: 63.1,
  /** During the instrumental break the recap card drills each line in turn. */
  recapDrillStart: 63.6,
  recapDrillEnd: 70.5,
};

export const SECTION_LABEL: Record<Section, string> = {
  verse: 'VERSE',
  chorus: 'CHORUS',
  hook: 'FAST RECALL',
  outro: 'OUTRO',
};

export const cueText = (c: Cue) => c.text ?? POEM_LINES[c.line].ta;
export const cueMeaning = (c: Cue) => c.meaning ?? POEM_LINES[c.line].en;
export const cueScene = (c: Cue) => c.scene ?? POEM_LINES[c.line].scene;
