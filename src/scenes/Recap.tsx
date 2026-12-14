import React from 'react';
import {AbsoluteFill, interpolate, interpolateColors, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CUES, POEM_LINES, TIMELINE, DURATION_SECONDS} from '../lyrics';
import {activeCueIndex} from '../components/KaraokeCard';
import {useBeat} from '../beat';
import {TAMIL, SANS} from '../fonts';
import {C, clamp} from '../theme';

/** Circular "loop" arrows icon. */
const LoopIcon: React.FC<{size: number; spin: number}> = ({size, spin}) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100" style={{transform: `rotate(${spin}deg)`}}>
    <path d="M -30 -8 A 32 32 0 0 1 26 -18" stroke={C.maroonDeep} strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d="M 18 -34 L 30 -16 L 10 -12 Z" fill={C.maroonDeep} />
    <path d="M 30 8 A 32 32 0 0 1 -26 18" stroke={C.maroonDeep} strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d="M -18 34 L -30 16 L -10 12 Z" fill={C.maroonDeep} />
  </svg>
);

/** Warm golden manuscript card with all 8 lines — the revision recap. */
export const Recap: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const beat = useBeat();
  const local = frame / fps;
  const t = TIMELINE.recapStart + local; // absolute song time

  const cardIn = spring({frame, fps, config: {damping: 15, mass: 0.9}});
  const fadeOut = interpolate(t, [DURATION_SECONDS - 0.8, DURATION_SECONDS], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // Which line is highlighted: during the instrumental, drill through all 8; later follow the singer.
  let hi = -1;
  let hiProgress = 0;
  if (t >= TIMELINE.recapDrillStart && t < TIMELINE.recapDrillEnd) {
    const step = (TIMELINE.recapDrillEnd - TIMELINE.recapDrillStart) / POEM_LINES.length;
    hi = Math.floor((t - TIMELINE.recapDrillStart) / step);
    hiProgress = ((t - TIMELINE.recapDrillStart) % step) / step;
  } else {
    const idx = activeCueIndex(t);
    const cue = CUES[idx];
    if (cue && cue.section === 'outro' && t <= cue.end + 0.4) {
      hi = cue.line;
      hiProgress = clamp((t - cue.start) / (cue.end - cue.start));
    }
  }
  const drilling = t >= TIMELINE.recapDrillStart && t < TIMELINE.recapDrillEnd;
  const FADE = 0.22; // fraction of a step spent cross-fading between rows
  /** 0..1 highlight strength per row, so the highlight glides from line to line. */
  const strength = (i: number) => {
    if (i === hi) return drilling ? clamp(hiProgress / FADE) : clamp(hiProgress * 8);
    if (drilling && i === hi - 1) return clamp(1 - hiProgress / FADE);
    return 0;
  };

  return (
    <AbsoluteFill style={{opacity: fadeOut, overflow: 'hidden'}}>
      {/* backdrop */}
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 45%, #5C2A0A 0%, ${C.maroon} 50%, ${C.maroonDeep} 100%)`}} />
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {Array.from({length: 40}).map((_, i) => {
          const sp = 15 + random(`rs${i}`) * 40;
          const y = 1080 - ((local * sp + random(`ry${i}`) * 1080) % 1140);
          return <circle key={i} cx={random(`rx${i}`) * 1920} cy={y} r={2 + random(`rr${i}`) * 3} fill={C.gold} opacity={0.3} />;
        })}
      </svg>

      <div
        style={{
          position: 'absolute',
          left: 150,
          top: 74,
          width: 1620,
          height: 950,
          borderRadius: 40,
          background: 'linear-gradient(160deg, #FFF2CC 0%, #F6DB9A 45%, #E7BE6A 100%)',
          border: '6px solid #9A6A1C',
          boxShadow: `0 40px 100px rgba(0,0,0,0.6), inset 0 0 0 14px rgba(255,248,225,0.45), inset 0 0 0 16px #B9862E, 0 0 ${30 + beat.bass * 12}px rgba(255,209,102,0.3)`,
          transform: `translateY(${(1 - cardIn) * 120}px) scale(${0.92 + cardIn * 0.08})`,
          opacity: cardIn,
          padding: '36px 80px',
        }}
      >
        {/* header */}
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <div>
            <div style={{fontFamily: SANS, fontWeight: 800, fontSize: 20, letterSpacing: 5, color: '#8A5A10'}}>
              REVISION RECAP · <span style={{fontFamily: TAMIL, letterSpacing: 0, fontSize: 21}}>மனப்பாடப் பகுதி</span>
            </div>
            <div style={{fontFamily: TAMIL, fontWeight: 900, fontSize: 50, color: C.maroon, lineHeight: 1.35, whiteSpace: 'nowrap'}}>
              இதில் வெற்றிபெற <span style={{fontSize: 30, fontWeight: 700, color: '#7A4A12'}}>— உவமைக் கவிஞர் சுரதா</span>
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '12px 26px 12px 16px',
              borderRadius: 999,
              background: `linear-gradient(90deg, ${C.gold}, #FFB347)`,
              border: `3px solid ${C.maroon}`,
              transform: `scale(${1 + beat.bass * 0.02})`,
              boxShadow: '0 8px 20px rgba(90,26,14,0.35)',
            }}
          >
            <LoopIcon size={46} spin={local * 90} />
            <span style={{fontFamily: SANS, fontWeight: 800, fontSize: 26, color: C.maroonDeep, letterSpacing: 1, whiteSpace: 'nowrap'}}>Loop &amp; Memorize</span>
          </div>
        </div>
        <div style={{height: 3, margin: '10px 0 12px', background: 'linear-gradient(90deg, #8A5A10, rgba(138,90,16,0.1))'}} />

        {/* the 8 lines */}
        {POEM_LINES.map((l, i) => {
          const s = spring({frame: frame - 6 - i * 3, fps, config: {damping: 14}});
          const k = strength(i);
          const active = k > 0.5;
          return (
            <div
              key={i}
              style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                gap: 26,
                padding: '4px 22px 6px',
                margin: '0 -22px',
                borderRadius: 16,
                background: `rgba(90,26,14,${0.92 * k})`,
                boxShadow: `0 6px 22px rgba(90,26,14,${0.4 * k})`,
                opacity: s,
                transform: `translateX(${(1 - s) * -60}px) scale(${1 + 0.015 * k})`,
                transformOrigin: 'left center',
              }}
            >
              <div
                style={{
                  width: 46,
                  height: 46,
                  flex: 'none',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: SANS,
                  fontWeight: 800,
                  fontSize: 22,
                  color: interpolateColors(k, [0, 1], ['#FFF4D6', C.maroonDeep]),
                  background: interpolateColors(k, [0, 1], ['#9A6A1C', C.gold]),
                }}
              >
                {i + 1}
              </div>
              <div style={{flex: 1, position: 'relative', minWidth: 0}}>
                <div
                  style={{
                    fontFamily: TAMIL,
                    fontWeight: 800,
                    fontSize: 41,
                    lineHeight: 1.3,
                    color: interpolateColors(k, [0, 1], [C.maroonDeep, C.gold]),
                    whiteSpace: 'nowrap',
                    display: 'inline-block',
                    position: 'relative',
                  }}
                >
                  {l.ta}
                  {i === hi ? (
                    <div style={{position: 'absolute', left: 0, bottom: 0, height: 4, width: `${hiProgress * 100}%`, background: C.gold, borderRadius: 2, opacity: k}} />
                  ) : null}
                </div>
                <div
                  style={{
                    fontFamily: SANS,
                    fontWeight: 500,
                    fontSize: 18,
                    lineHeight: 1.25,
                    marginTop: -2,
                    color: interpolateColors(k, [0, 1], ['#6B4410', '#FFE9B8']),
                    fontStyle: 'italic',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {l.en}
                </div>
              </div>
            </div>
          );
        })}

        {/* footer */}
        <div
          style={{
            position: 'absolute',
            left: 80,
            right: 80,
            bottom: 30,
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: SANS,
            fontWeight: 700,
            fontSize: 19,
            color: '#7A4A12',
            letterSpacing: 1,
          }}
        >
          <span>12th Std Tamil · Samacheer Kalvi · Board Exam Prep</span>
          <span style={{color: drilling ? C.maroon : '#7A4A12'}}>
            {drilling ? `RECALL DRILL · LINE ${hi + 1} / 8` : 'Sing along · Replay · Write it from memory'}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
