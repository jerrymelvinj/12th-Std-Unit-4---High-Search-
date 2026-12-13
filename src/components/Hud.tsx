import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {CUES, DURATION_SECONDS, TIMELINE} from '../lyrics';
import {TAMIL, SANS} from '../fonts';
import {C} from '../theme';

/** Corner title watermark + song progress bar with section markers. */
export const Hud: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const show = interpolate(t, [TIMELINE.introEnd - 0.5, TIMELINE.introEnd + 0.5], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const p = t / DURATION_SECONDS;
  const markers = [TIMELINE.introEnd, CUES.find((c) => c.section === 'chorus')!.start, CUES.find((c) => c.section === 'hook')!.start, TIMELINE.recapStart];

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div
        style={{
          position: 'absolute',
          top: 26,
          left: 34,
          opacity: show,
          display: 'flex',
          alignItems: 'baseline',
          gap: 14,
          padding: '6px 18px 8px',
          borderRadius: 14,
          background: 'rgba(8,6,20,0.45)',
        }}
      >
        <span style={{fontFamily: TAMIL, fontWeight: 900, fontSize: 26, color: C.gold}}>இதில் வெற்றிபெற</span>
        <span style={{fontFamily: SANS, fontWeight: 600, fontSize: 16, color: 'rgba(255,255,255,0.75)'}}>
          உவமைக் கவிஞர் சுரதா
        </span>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 30,
          right: 34,
          opacity: show,
          padding: '8px 18px',
          borderRadius: 999,
          fontFamily: SANS,
          fontWeight: 800,
          fontSize: 16,
          letterSpacing: 2.5,
          color: C.maroonDeep,
          background: C.gold,
        }}
      >
        12TH STD · TAMIL · MEMORY POEM
      </div>
      {/* progress bar */}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 8, background: 'rgba(255,255,255,0.08)'}}>
        <div
          style={{
            width: `${p * 100}%`,
            height: '100%',
            background: `linear-gradient(90deg, ${C.goldDeep}, ${C.gold})`,
            boxShadow: `0 0 12px ${C.gold}`,
          }}
        />
        {markers.map((m, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${(m / DURATION_SECONDS) * 100}%`,
              top: -4,
              width: 3,
              height: 16,
              background: 'rgba(255,255,255,0.6)',
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};
