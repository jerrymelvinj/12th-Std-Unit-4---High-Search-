import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {TAMIL, SANS} from '../fonts';
import {C, H, W, clamp} from '../theme';
import {useBeat, Beat} from '../beat';

export type PanelCtx = {
  /** panel width in px (SVG viewBox is `0 0 w 1080`) */
  w: number;
  h: number;
  /** seconds since the scene started (scaled by tempo) */
  t: number;
  /** 0..1 entrance progress */
  enter: number;
  beat: Beat;
  /** true inside the fast-recall hook */
  fast: boolean;
};

export type Panel = {
  label: string;
  en: string;
  accent: string;
  /** CSS background for the panel */
  bg: string;
  render: (ctx: PanelCtx) => React.ReactNode;
  /** emphasise this panel as the "noble" side of the contrast */
  noble?: boolean;
};

/** Content area centre (between the labels at the top and the lyric card at the bottom). */
export const CY = 440;

export const SplitScene: React.FC<{panels: Panel[]; fast?: boolean}> = ({panels, fast = false}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const beat = useBeat();
  const n = panels.length;
  const pw = W / n;
  const t = (frame / fps) * (fast ? 1.6 : 1);

  return (
    <AbsoluteFill style={{background: C.ink}}>
      {panels.map((p, i) => {
        const enter = spring({frame: frame - i * 3, fps, config: {damping: 200}, durationInFrames: 14});
        const dir = i % 2 === 0 ? -1 : 1;
        const labelIn = spring({frame: frame - 4 - i * 3, fps, config: {damping: 200}, durationInFrames: 12});
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: i * pw,
              top: 0,
              width: pw,
              height: H,
              overflow: 'hidden',
              background: p.bg,
              transform: `translateY(${(1 - enter) * dir * 24}px)`,
            }}
          >
            <svg
              width={pw}
              height={H}
              viewBox={`0 0 ${pw} ${H}`}
              style={{position: 'absolute', inset: 0}}
            >
              {p.render({w: pw, h: H, t, enter, beat, fast})}
            </svg>
            {/* bottom shade so the lyric card stays readable */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 58%, rgba(0,0,0,0.7) 100%)',
              }}
            />
            {/* label */}
            <div
              style={{
                position: 'absolute',
                top: 96,
                width: '100%',
                textAlign: 'center',
                transform: `translateY(${(1 - labelIn) * -10}px)`,
                opacity: labelIn,
              }}
            >
              <div
                style={{
                  display: 'inline-block',
                  padding: '10px 34px 14px',
                  borderRadius: 999,
                  background: 'rgba(8,6,20,0.55)',
                  border: `2px solid ${p.accent}`,
                  boxShadow: p.noble
                    ? `0 0 ${26 + beat.bass * 12}px ${p.accent}`
                    : `0 0 18px rgba(0,0,0,0.4)`,
                }}
              >
                <div
                  style={{
                    fontFamily: TAMIL,
                    fontWeight: 900,
                    fontSize: n === 3 ? 50 : 58,
                    color: p.accent,
                    lineHeight: 1.25,
                  }}
                >
                  {p.label}
                </div>
                <div
                  style={{
                    fontFamily: SANS,
                    fontWeight: 700,
                    fontSize: 20,
                    letterSpacing: 3,
                    color: 'rgba(255,255,255,0.85)',
                    textTransform: 'uppercase',
                  }}
                >
                  {p.en}
                </div>
              </div>
            </div>
          </div>
        );
      })}
      {/* dividers with a "வேறு ≠" seal */}
      {panels.slice(1).map((_, i) => {
        const x = (i + 1) * pw;
        const pop = spring({frame: frame - 6 - i * 3, fps, config: {damping: 200}, durationInFrames: 12});
        const pulse = 1 + beat.bass * 0.04;
        return (
          <React.Fragment key={`d${i}`}>
            <div
              style={{
                position: 'absolute',
                left: x - 2,
                top: 0,
                width: 4,
                height: H,
                opacity: pop,
                background: `linear-gradient(180deg, transparent, ${C.gold}, transparent)`,
                boxShadow: `0 0 ${14 + beat.bass * 8}px ${C.gold}`,
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: x - 62,
                top: CY - 62,
                width: 124,
                height: 124,
                borderRadius: '50%',
                background: `radial-gradient(circle at 35% 30%, #FFE7A3, ${C.goldDeep} 70%, #8A5A10)`,
                border: '4px solid #FFF1C4',
                boxShadow: `0 0 ${30 + beat.bass * 16}px rgba(255,209,102,0.7)`,
                opacity: pop,
                transform: `scale(${(0.85 + pop * 0.15) * pulse})`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                color: C.maroonDeep,
              }}
            >
              <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 40, lineHeight: 1}}>≠</div>
              <div style={{fontFamily: TAMIL, fontWeight: 900, fontSize: 26, lineHeight: 1.3}}>
                வேறு
              </div>
            </div>
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};
