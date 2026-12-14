import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {AUDIO_FILE, CUES, DURATION_SECONDS, FPS, SceneId, TIMELINE, cueScene} from './lyrics';
import {BeatProvider, useBeat} from './beat';
import {Intro} from './scenes/Intro';
import {SkyScene, CelestialScene, SoilScene, SandDewRainScene} from './scenes/Nature';
import {WoundScene, FameScene, EyeScene, PoetryScene} from './scenes/Noble';
import {Recap} from './scenes/Recap';
import {KaraokeCard} from './components/KaraokeCard';
import {Hud} from './components/Hud';
import {SANS} from './fonts';

const SCENES: Record<SceneId, React.FC<{fast?: boolean}>> = {
  sky: SkyScene,
  celestial: CelestialScene,
  soil: SoilScene,
  sandDewRain: SandDewRainScene,
  wound: WoundScene,
  fame: FameScene,
  eye: EyeScene,
  poetry: PoetryScene,
};

const XFADE = 0.3; // seconds of cross-fade between scenes

/** Wraps a scene so it fades in/out at the edges of its Sequence. */
const Fader: React.FC<{children: React.ReactNode}> = ({children}) => {
  const frame = useCurrentFrame();
  const {durationInFrames, fps} = useVideoConfig();
  const f = XFADE * fps;
  const o = interpolate(frame, [0, f, durationInFrames - f, durationInFrames], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
};

/** Hook section banner + beat flash. */
const HookFlash: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const beat = useBeat();
  const t = frame / fps;
  const hook = CUES.filter((c) => c.section === 'hook');
  const start = hook[0].start;
  const end = hook[hook.length - 1].end;
  if (t < start - 0.2 || t > end + 0.3) return null;
  const banner = interpolate(t, [start - 0.2, start + 0.2, start + 1.6, start + 2.0], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <AbsoluteFill style={{boxShadow: `inset 0 0 ${110 + beat.bass * 40}px rgba(255,120,30,${0.4 + beat.bass * 0.12})`}} />
      <div
        style={{
          position: 'absolute',
          top: 230,
          width: '100%',
          textAlign: 'center',
          opacity: banner,
          transform: `scale(${0.7 + banner * 0.3}) rotate(-3deg)`,
        }}
      >
        <span
          style={{
            display: 'inline-block',
            padding: '18px 54px',
            borderRadius: 20,
            fontFamily: SANS,
            fontWeight: 800,
            fontSize: 76,
            letterSpacing: 8,
            color: '#2A0A04',
            background: 'linear-gradient(90deg, #FF7A18, #FFD166)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
          }}
        >
          FAST RECALL ×2
        </span>
      </div>
    </AbsoluteFill>
  );
};

export const IdhilVetriPera: React.FC = () => {
  const {fps} = useVideoConfig();
  const s = (sec: number) => Math.round(sec * fps);

  // Scene blocks: each cue's scene runs until the next cue starts (or the recap begins).
  const sceneCues = CUES.filter((c) => c.start < TIMELINE.recapStart);
  const blocks = sceneCues.map((c, i) => {
    const from = i === 0 ? TIMELINE.introEnd - XFADE : c.start - XFADE;
    const next = sceneCues[i + 1];
    const to = (next ? next.start : TIMELINE.recapStart) + XFADE;
    return {c, from, to};
  });

  return (
    <BeatProvider>
      <AbsoluteFill style={{background: '#000'}}>
        <Audio src={staticFile(AUDIO_FILE)} />

        <Sequence durationInFrames={s(TIMELINE.introEnd + XFADE)} name="Intro">
          <Intro />
        </Sequence>

        {blocks.map(({c, from, to}, i) => {
          const Scene = SCENES[cueScene(c)];
          return (
            <Sequence key={i} from={s(from)} durationInFrames={s(to - from)} name={`L${c.line + 1} ${cueScene(c)}${c.section === 'hook' ? ' (hook)' : ''}`}>
              <Fader>
                <Scene fast={c.section === 'hook'} />
              </Fader>
            </Sequence>
          );
        })}

        <HookFlash />

        <Sequence from={s(TIMELINE.recapStart - XFADE)} name="Recap">
          <Fader>
            <Recap />
          </Fader>
        </Sequence>

        <KaraokeCard visibleFrom={TIMELINE.introEnd - 0.6} visibleTo={TIMELINE.recapStart} />
        <Hud />
      </AbsoluteFill>
    </BeatProvider>
  );
};

export const TOTAL_FRAMES = Math.ceil(DURATION_SECONDS * FPS);
