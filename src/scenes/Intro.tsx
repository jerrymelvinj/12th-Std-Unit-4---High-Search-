import React from 'react';
import {AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Kuthuvilakku} from '../components/Kuthuvilakku';
import {useBeat} from '../beat';
import {TAMIL, SANS} from '../fonts';
import {C, clamp, ease} from '../theme';

const LEAF_W = 1240;
const LEAF_H = 470;

/** Palm-leaf manuscript (ஓலைச்சுவடி) leaf, drawn in SVG. */
const Leaf: React.FC<{w: number; h: number; tone?: string}> = ({w, h, tone = C.leaf}) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
    <defs>
      <linearGradient id={`leaf-${tone}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#F6E2AE" />
        <stop offset="0.5" stopColor={tone} />
        <stop offset="1" stopColor="#C99B55" />
      </linearGradient>
    </defs>
    <rect x={0} y={0} width={w} height={h} rx={h / 2.2} fill={`url(#leaf-${tone})`} stroke="#8A6024" strokeWidth={3} />
    {Array.from({length: 22}).map((_, i) => (
      <line
        key={i}
        x1={40}
        x2={w - 40}
        y1={20 + i * ((h - 40) / 21)}
        y2={20 + i * ((h - 40) / 21) + (random(`l${i}`) - 0.5) * 4}
        stroke="#A97A3A"
        strokeOpacity={0.18}
        strokeWidth={1.5}
      />
    ))}
    {/* binding holes + cord */}
    {[w * 0.12, w * 0.88].map((x, i) => (
      <g key={i}>
        <circle cx={x} cy={h / 2} r={13} fill="#5B3A14" />
        <circle cx={x} cy={h / 2} r={7} fill="#2A1606" />
      </g>
    ))}
  </svg>
);

const Quill: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => (
  <svg
    width={260}
    height={260}
    viewBox="0 0 260 260"
    style={{position: 'absolute', left: x - 18, top: y - 236, opacity: o, overflow: 'visible'}}
  >
    <defs>
      <linearGradient id="quill" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stopColor="#FFF4D6" />
        <stop offset="1" stopColor="#E7C980" />
      </linearGradient>
    </defs>
    <path d="M18 236 C 60 170 120 90 240 10 C 200 90 150 160 40 226 Z" fill="url(#quill)" stroke="#8A6024" strokeWidth={2} />
    <path d="M18 236 L 230 18" stroke="#8A6024" strokeWidth={2.5} />
    <path d="M18 236 L 30 214 L 40 226 Z" fill="#2A1606" />
  </svg>
);

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const beat = useBeat();
  const t = frame / fps;

  const fadeIn = interpolate(frame, [0, 20], [0, 1], {extrapolateRight: 'clamp'});
  const fadeOut = interpolate(frame, [durationInFrames - 18, durationInFrames], [1, 0], {extrapolateLeft: 'clamp'});
  const lampRise = spring({frame: frame - 6, fps, config: {damping: 18, mass: 1.2}});
  const lit = ease((t - 1.1) / 0.8);
  const leafIn = spring({frame: frame - 30, fps, config: {damping: 15}});
  const write = ease((t - 2.4) / 2.2); // title written by the quill
  const sub = (d: number) => spring({frame: frame - fps * d, fps, config: {damping: 14}});
  const zoom = 1 + t * 0.006;

  const titleLeft = (1920 - LEAF_W) / 2;
  const titleTop = 230;

  return (
    <AbsoluteFill style={{opacity: fadeIn * fadeOut, background: C.maroonDeep, overflow: 'hidden'}}>
      {/* stage backdrop: velvet + temple-arch glow */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 70% 60% at 50% 45%, #7A1D2E 0%, ${C.maroon} 45%, ${C.maroonDeep} 100%)`,
          transform: `scale(${zoom})`,
        }}
      />
      {/* drifting embers */}
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {Array.from({length: 46}).map((_, i) => {
          const x = random(`ex${i}`) * 1920;
          const sp = 20 + random(`es${i}`) * 50;
          const y = 1080 - ((t * sp + random(`ey${i}`) * 1080) % 1180);
          const r = 1.5 + random(`er${i}`) * 3;
          return <circle key={i} cx={x + Math.sin(t + i) * 14} cy={y} r={r} fill={C.gold} opacity={0.25 + 0.4 * random(`eo${i}`)} />;
        })}
        {/* kolam-style dotted border */}
        {Array.from({length: 64}).map((_, i) => (
          <React.Fragment key={i}>
            <circle cx={30 + i * 30} cy={34} r={3} fill={C.gold} opacity={0.35} />
            <circle cx={30 + i * 30} cy={1046} r={3} fill={C.gold} opacity={0.35} />
          </React.Fragment>
        ))}
        <rect x={18} y={18} width={1884} height={1044} rx={26} fill="none" stroke={C.gold} strokeOpacity={0.45} strokeWidth={2} />
        <rect x={50} y={50} width={1820} height={980} rx={20} fill="none" stroke={C.gold} strokeOpacity={0.2} strokeWidth={1.5} strokeDasharray="10 8" />
        {/* lamps */}
        <Kuthuvilakku id="lampL" x={225} y={1000 + (1 - lampRise) * 500} scale={0.95} t={t} lit={lit} glow={beat.bass} />
        <Kuthuvilakku id="lampR" x={1695} y={1000 + (1 - lampRise) * 500} scale={0.95} t={t + 2} lit={lit} glow={beat.bass} />
      </svg>

      {/* manuscript stack */}
      <div
        style={{
          position: 'absolute',
          left: titleLeft,
          top: titleTop,
          width: LEAF_W,
          height: LEAF_H,
          transform: `translateY(${(1 - leafIn) * 80}px) scale(${0.9 + leafIn * 0.1})`,
          opacity: leafIn,
        }}
      >
        <div style={{position: 'absolute', inset: 0, transform: `rotate(${-3.2 * leafIn}deg) translateY(-18px)`, filter: 'brightness(0.75)'}}>
          <Leaf w={LEAF_W} h={LEAF_H} tone="#D9B577" />
        </div>
        <div style={{position: 'absolute', inset: 0, transform: `rotate(${2.4 * leafIn}deg) translateY(10px)`, filter: 'brightness(0.85)'}}>
          <Leaf w={LEAF_W} h={LEAF_H} tone="#E0BF80" />
        </div>
        <div style={{position: 'absolute', inset: 0, boxShadow: '0 30px 80px rgba(0,0,0,0.5)', borderRadius: LEAF_H / 2.2}}>
          <Leaf w={LEAF_W} h={LEAF_H} />
        </div>

        {/* title text */}
        <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
          <div
            style={{
              fontFamily: SANS,
              fontWeight: 800,
              fontSize: 20,
              letterSpacing: 6,
              color: '#7A4A12',
              opacity: sub(2.0),
              marginBottom: 2,
            }}
          >
            SAMACHEER KALVI · UNIT 4 · <span style={{fontFamily: TAMIL, letterSpacing: 0, fontSize: 22}}>மனப்பாடப் பகுதி</span>
          </div>
          <div style={{position: 'relative'}}>
            <div
              style={{
                fontFamily: TAMIL,
                fontWeight: 900,
                fontSize: 96,
                lineHeight: 1.35,
                whiteSpace: 'nowrap',
                color: '#5A1A0E',
                clipPath: `inset(-10% ${(1 - write) * 100}% -10% 0)`,
                textShadow: '0 2px 0 rgba(255,240,200,0.6)',
              }}
            >
              இதில் வெற்றிபெற
            </div>
          </div>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, color: '#7A4A12', opacity: sub(4.6), letterSpacing: 1}}>
            (Idhil Vetri Pera)
          </div>
          <div
            style={{
              width: 520 * sub(5.0),
              height: 3,
              margin: '16px 0 14px',
              background: 'linear-gradient(90deg, transparent, #8A5A10, transparent)',
            }}
          />
          <div
            style={{
              fontFamily: TAMIL,
              fontWeight: 800,
              fontSize: 50,
              whiteSpace: 'nowrap',
              color: '#4A0E1C',
              opacity: sub(5.4),
              transform: `translateY(${(1 - sub(5.4)) * 20}px)`,
            }}
          >
            — உவமைக் கவிஞர் சுரதா
          </div>
        </div>
        <Quill
          x={130 + write * (LEAF_W - 260)}
          y={LEAF_H / 2 + 30 + Math.sin(t * 22) * 6}
          o={interpolate(t, [2.2, 2.5, 4.6, 5.0], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
        />
      </div>

      {/* chips */}
      <div
        style={{
          position: 'absolute',
          top: titleTop + LEAF_H + 54,
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          gap: 22,
        }}
      >
        {[
          {txt: '12th Std Tamil Memory Poem', d: 6.2, solid: true},
          {txt: 'Poetic Contrasts & The Eye of Wisdom', d: 6.7, solid: false},
        ].map((c, i) => {
          const s = sub(c.d);
          return (
            <div
              key={i}
              style={{
                fontFamily: SANS,
                fontWeight: 800,
                fontSize: 28,
                padding: '12px 30px',
                borderRadius: 999,
                color: c.solid ? C.maroonDeep : C.gold,
                background: c.solid ? C.gold : 'rgba(0,0,0,0.3)',
                border: `2px solid ${C.gold}`,
                opacity: s,
                transform: `translateY(${(1 - s) * 30}px)`,
                boxShadow: c.solid ? `0 0 ${20 + beat.bass * 30}px rgba(255,209,102,0.6)` : undefined,
              }}
            >
              {c.txt}
            </div>
          );
        })}
      </div>
      <div
        style={{
          position: 'absolute',
          top: titleTop + LEAF_H + 140,
          width: '100%',
          textAlign: 'center',
          fontFamily: TAMIL,
          fontWeight: 700,
          fontSize: 34,
          color: C.cream,
          opacity: sub(7.4) * (0.75 + 0.25 * clamp(beat.bass * 2)),
        }}
      >
        கல்விக்கண் சிறப்பு · எட்டு வரிகள் · எளிதில் மனப்பாடம்
      </div>
    </AbsoluteFill>
  );
};
