import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {CUES, Cue, SECTION_LABEL, cueMeaning, cueText, POEM_LINES} from '../lyrics';
import {TAMIL, SANS} from '../fonts';
import {C, clamp} from '../theme';
import {useBeat} from '../beat';

const CARD_W = 1640;

/** Picks the cue to show as "active" at time t (holds the last one through short gaps). */
export const activeCueIndex = (t: number): number => {
  let idx = -1;
  for (let i = 0; i < CUES.length; i++) if (CUES[i].start <= t) idx = i;
  return idx;
};

const fontSizeFor = (text: string, max: number, maxWidth: number) =>
  // Tamil glyphs in Noto Serif Tamil Bold average ~0.78em wide (measured)
  Math.min(max, Math.floor(maxWidth / (text.length * 0.78)));

export const KaraokeCard: React.FC<{visibleFrom: number; visibleTo: number}> = ({visibleFrom, visibleTo}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const beat = useBeat();
  const t = frame / fps;

  const show = interpolate(t, [visibleFrom - 0.5, visibleFrom, visibleTo - 0.4, visibleTo], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  if (show <= 0) return null;

  const idx = activeCueIndex(t);
  const firstUpcoming = idx === -1;
  const cue: Cue = firstUpcoming ? CUES[0] : CUES[idx];
  const next: Cue | undefined = firstUpcoming ? CUES[1] : CUES[idx + 1];

  const text = cueText(cue);
  const progress = firstUpcoming ? 0 : clamp((t - cue.start) / Math.max(0.3, cue.end - cue.start - 0.15));
  const swap = firstUpcoming ? 1 : clamp((t - cue.start) * 3.5); // gentle ~0.3s fade per new line
  const isHook = cue.section === 'hook';
  const size = fontSizeFor(text, 62, CARD_W - 120);

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div
        style={{
          position: 'absolute',
          left: (1920 - CARD_W) / 2,
          bottom: 52,
          width: CARD_W,
          padding: '22px 60px 26px',
          borderRadius: 34,
          background: 'linear-gradient(180deg, rgba(14, 11, 32, 0.86), rgba(8, 6, 20, 0.9))',
          border: '1.5px solid rgba(255, 209, 102, 0.35)',
          boxShadow: `0 20px 60px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.12), 0 0 ${
            isHook ? 22 + beat.bass * 14 : 0
          }px rgba(255,140,40,0.55)`,
          opacity: show,
          transform: `translateY(${(1 - show) * 40}px)`,
          textAlign: 'center',
        }}
      >
        {/* section chip + line counter */}
        <div
          style={{
            position: 'absolute',
            top: -20,
            left: 48,
            display: 'flex',
            gap: 12,
            fontFamily: SANS,
            fontWeight: 800,
            fontSize: 18,
            letterSpacing: 2.5,
          }}
        >
          <span
            style={{
              padding: '8px 18px',
              borderRadius: 999,
              background: isHook ? 'linear-gradient(90deg,#FF7A18,#FFD166)' : C.gold,
              color: C.maroonDeep,
            }}
          >
            {firstUpcoming ? 'GET READY' : SECTION_LABEL[cue.section]}
          </span>
          <span
            style={{
              padding: '8px 18px',
              borderRadius: 999,
              background: 'rgba(255,255,255,0.12)',
              color: C.cream,
              border: '1px solid rgba(255,255,255,0.25)',
            }}
          >
            LINE {cue.line + 1} / {POEM_LINES.length}
          </span>
        </div>

        {/* active line: dim base + gold karaoke wipe */}
        <div
          style={{
            position: 'relative',
            fontFamily: TAMIL,
            fontWeight: 800,
            fontSize: size,
            lineHeight: 1.45,
            whiteSpace: 'nowrap',
            transform: `translateY(${(1 - swap) * 6}px)`,
            opacity: firstUpcoming ? 0.55 : 0.4 + swap * 0.6,
          }}
        >
          <div style={{color: 'rgba(255,244,214,0.38)'}}>{text}</div>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              color: C.gold,
              textShadow: `0 0 ${14 + beat.bass * 6}px rgba(255,209,102,0.5)`,
              clipPath: `inset(-20% ${(1 - progress) * 100}% -20% 0)`,
            }}
          >
            {text}
          </div>
        </div>

        {/* English meaning */}
        <div
          style={{
            fontFamily: SANS,
            fontWeight: 500,
            fontStyle: 'italic',
            fontSize: 27,
            color: 'rgba(255,255,255,0.88)',
            marginTop: 4,
            opacity: firstUpcoming ? 0.5 : swap,
          }}
        >
          {cueMeaning(cue)}
        </div>

        {/* next line, dim */}
        <div
          style={{
            marginTop: 12,
            paddingTop: 10,
            borderTop: '1px solid rgba(255,255,255,0.1)',
            fontFamily: TAMIL,
            fontWeight: 500,
            fontSize: 30,
            color: 'rgba(255,244,214,0.42)',
            whiteSpace: 'nowrap',
            minHeight: 44,
          }}
        >
          {next ? (
            <>
              <span style={{fontFamily: SANS, fontSize: 16, fontWeight: 800, letterSpacing: 3, marginRight: 16, color: 'rgba(255,209,102,0.55)'}}>
                NEXT
              </span>
              {cueText(next)}
            </>
          ) : null}
        </div>
      </div>
    </AbsoluteFill>
  );
};
