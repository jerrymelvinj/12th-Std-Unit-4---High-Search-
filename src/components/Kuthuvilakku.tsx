import React from 'react';
import {wobble} from '../theme';

/** Brass Tamil oil lamp (குத்துவிளக்கு). Origin = bottom centre of the base. */
export const Kuthuvilakku: React.FC<{
  id: string;
  x: number;
  y: number;
  scale?: number;
  t: number;
  lit: number; // 0..1
  glow?: number; // beat
}> = ({id, x, y, scale = 1, t, lit, glow = 0}) => {
  const flame = (fx: number, fy: number, s: number, seed: number) => {
    const f = 1 + wobble(t * 3, seed) * 0.12 + glow * 0.18;
    const lean = wobble(t * 2.2, seed + 3) * 6;
    return (
      <g transform={`translate(${fx} ${fy}) scale(${s * lit * f} ${s * lit * (f + 0.05)}) skewX(${lean})`}>
        <path d="M0 0 C -16 -10 -12 -44 0 -70 C 12 -44 16 -10 0 0 Z" fill={`url(#${id}-flame)`} />
        <path d="M0 -4 C -7 -10 -5 -28 0 -40 C 5 -28 7 -10 0 -4 Z" fill="#FFF8D8" />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <defs>
        <linearGradient id={`${id}-brass`} x1="0" x2="1">
          <stop offset="0" stopColor="#6B4410" />
          <stop offset="0.35" stopColor="#F4CF6A" />
          <stop offset="0.55" stopColor="#FFF0B0" />
          <stop offset="0.8" stopColor="#B98320" />
          <stop offset="1" stopColor="#5A3708" />
        </linearGradient>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor="#FFD166" stopOpacity="0.75" />
          <stop offset="0.4" stopColor="#FF9F1C" stopOpacity="0.25" />
          <stop offset="1" stopColor="#FF6B00" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-flame`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#FF5A00" />
          <stop offset="0.5" stopColor="#FFB000" />
          <stop offset="1" stopColor="#FFF3B0" />
        </linearGradient>
      </defs>
      {/* glow */}
      <circle cx={0} cy={-440} r={(230 + glow * 90) * lit} fill={`url(#${id}-glow)`} />
      {/* base */}
      <ellipse cx={0} cy={0} rx={130} ry={20} fill="#3A2406" />
      <path d="M-130 0 Q-118 -44 -62 -66 L62 -66 Q118 -44 130 0 Z" fill={`url(#${id}-brass)`} />
      <ellipse cx={0} cy={-66} rx={62} ry={10} fill="#E6B84E" />
      {/* stem */}
      <rect x={-11} y={-380} width={22} height={316} fill={`url(#${id}-brass)`} />
      {[-110, -200, -290, -360].map((ky, i) => (
        <ellipse key={i} cx={0} cy={ky} rx={i === 1 ? 34 : 26} ry={i === 1 ? 16 : 11} fill={`url(#${id}-brass)`} />
      ))}
      {/* oil bowl */}
      <path d="M-160 -400 Q-130 -340 0 -336 Q130 -340 160 -400 Z" fill={`url(#${id}-brass)`} />
      <ellipse cx={0} cy={-400} rx={160} ry={18} fill="#D9A93E" />
      <ellipse cx={0} cy={-400} rx={140} ry={12} fill="#5A3708" />
      {/* finial: annam (swan) silhouette on a spire */}
      <rect x={-6} y={-520} width={12} height={120} fill={`url(#${id}-brass)`} />
      <path
        d="M-36 -520 Q-30 -548 0 -548 Q10 -580 26 -584 Q40 -586 38 -572 Q24 -574 22 -556 Q44 -546 36 -520 Z"
        fill={`url(#${id}-brass)`}
      />
      {/* flames on the five wicks */}
      {flame(-150, -402, 1.25, 1)}
      {flame(-75, -408, 1.0, 2)}
      {flame(0, -410, 1.45, 3)}
      {flame(75, -408, 1.0, 4)}
      {flame(150, -402, 1.25, 5)}
    </g>
  );
};
