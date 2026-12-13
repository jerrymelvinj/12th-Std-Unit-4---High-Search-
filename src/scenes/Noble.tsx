import React from 'react';
import {random} from 'remotion';
import {SplitScene, CY} from '../components/SplitScene';
import {TAMIL, SANS} from '../fonts';
import {C, clamp, ease} from '../theme';

type P = {fast?: boolean};

/* ───────────── Line 5: ordinary wound vs. warrior's battle scar ───────────── */
export const WoundScene: React.FC<P> = ({fast}) => (
  <SplitScene
    fast={fast}
    panels={[
      {
        label: 'புண்',
        en: 'An ordinary wound',
        accent: '#B0B4BE',
        bg: 'linear-gradient(180deg, #3A3D45 0%, #24262C 100%)',
        render: ({w, t}) => {
          const cx = w / 2;
          return (
            <g opacity={0.92}>
              {/* forearm */}
              <path d={`M ${cx - 330} ${CY + 120} Q ${cx - 40} ${CY + 70} ${cx + 330} ${CY - 40} L ${cx + 340} ${CY + 70} Q ${cx - 20} ${CY + 180} ${cx - 330} ${CY + 230} Z`} fill="#B98F74" />
              <path d={`M ${cx - 330} ${CY + 120} Q ${cx - 40} ${CY + 70} ${cx + 330} ${CY - 40}`} stroke="#8E6A55" strokeWidth={3} fill="none" />
              {/* plain scratch */}
              <path d={`M ${cx - 70} ${CY + 110} l 40 -18 l 30 6 l 34 -14`} stroke="#8B2C2C" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.8} />
              {/* sticking plaster */}
              <g transform={`translate(${cx - 20} ${CY + 100}) rotate(-16) scale(${ease(t / 0.8)})`}>
                <rect x={-80} y={-26} width={160} height={52} rx={22} fill="#E2C8A6" stroke="#B89B78" strokeWidth={2} />
                <rect x={-30} y={-20} width={60} height={40} rx={8} fill="#F4E6D2" />
                {[-60, -45, 45, 60].map((x) => (
                  <circle key={x} cx={x} cy={0} r={3} fill="#B89B78" />
                ))}
              </g>
              <text x={cx} y={735} textAnchor="middle" fill="#B0B4BE" fontSize={28} style={{fontFamily: SANS, fontWeight: 600}}>
                heals, fades, forgotten
              </text>
            </g>
          );
        },
      },
      {
        label: 'விழுப்புண்',
        en: "A warrior's noble scar",
        accent: C.gold,
        bg: 'radial-gradient(ellipse at 50% 42%, #8E1B1B 0%, #4A0A0F 55%, #1C0306 100%)',
        noble: true,
        render: ({w, t, enter, beat}) => {
          const cx = w / 2;
          const cy = CY + 20;
          const glow = 0.6 + beat.bass * 0.6;
          return (
            <g>
              <defs>
                <linearGradient id="shield" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#F7D57A" />
                  <stop offset="0.5" stopColor="#B07A1E" />
                  <stop offset="1" stopColor="#6A4208" />
                </linearGradient>
                <linearGradient id="blade" x1="0" x2="1">
                  <stop offset="0" stopColor="#8C96A8" />
                  <stop offset="0.5" stopColor="#F4F7FF" />
                  <stop offset="1" stopColor="#8C96A8" />
                </linearGradient>
              </defs>
              {/* honour rays */}
              <g transform={`translate(${cx} ${cy}) rotate(${t * 10})`} opacity={0.35 * enter}>
                {Array.from({length: 18}).map((_, i) => (
                  <path key={i} d="M -18 0 L 0 -520 L 18 0 Z" fill={C.gold} transform={`rotate(${i * 20})`} />
                ))}
              </g>
              {/* crossed swords */}
              {[-1, 1].map((d) => (
                <g key={d} transform={`translate(${cx} ${cy}) rotate(${d * 38 * ease(t / 0.9)})`}>
                  <rect x={-9} y={-230} width={18} height={260} rx={4} fill="url(#blade)" />
                  <path d="M -9 -230 L 0 -258 L 9 -230 Z" fill="#E8ECF5" />
                  <rect x={-48} y={30} width={96} height={16} rx={6} fill={C.goldDeep} />
                  <rect x={-8} y={46} width={16} height={60} rx={4} fill="#5A2A0A" />
                  <circle cx={0} cy={114} r={12} fill={C.goldDeep} />
                </g>
              ))}
              {/* shield */}
              <g transform={`translate(${cx} ${cy}) scale(${0.6 + 0.4 * enter})`}>
                <path d="M 0 -170 C 90 -150 140 -140 150 -130 C 150 10 110 110 0 180 C -110 110 -150 10 -150 -130 C -140 -140 -90 -150 0 -170 Z" fill="url(#shield)" stroke="#FFE9A8" strokeWidth={6} />
                <path d="M 0 -130 C 70 -114 104 -108 112 -100 C 112 6 80 84 0 136 C -80 84 -112 6 -112 -100 C -104 -108 -70 -114 0 -130 Z" fill="#7A1414" />
                {/* the honoured scar: glowing gold seam */}
                <path
                  d="M -60 -60 L -20 -20 L -36 6 L 20 50 L 6 74 L 56 104"
                  stroke="#FFE38A"
                  strokeWidth={9}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  strokeDasharray={320}
                  strokeDashoffset={320 * (1 - ease((t - 0.4) / 0.9))}
                  style={{filter: `drop-shadow(0 0 ${10 * glow}px #FFD166)`}}
                />
              </g>
              {/* laurel */}
              {[-1, 1].map((d) => (
                <g key={`l${d}`} transform={`translate(${cx} ${cy + 230}) scale(${d} 1)`}>
                  {Array.from({length: 7}).map((_, i) => {
                    const a = (-10 - i * 17) * (Math.PI / 180);
                    const x = Math.cos(a) * 190;
                    const y = Math.sin(a) * 190;
                    const show = clamp((t - 0.6 - i * 0.08) * 4);
                    return <ellipse key={i} cx={x} cy={y} rx={30 * show} ry={12 * show} fill="#7CB342" transform={`rotate(${(a * 180) / Math.PI + 60} ${x} ${y})`} />;
                  })}
                </g>
              ))}
              <text x={cx} y={735} textAnchor="middle" fill={C.gold} fontSize={28} style={{fontFamily: SANS, fontWeight: 700}}>
                earned on the battlefield, worn with honour
              </text>
            </g>
          );
        },
      },
    ]}
  />
);

/* ───────────── Line 6: true fame vs. mere influence ───────────── */
export const FameScene: React.FC<P> = ({fast}) => (
  <SplitScene
    fast={fast}
    panels={[
      {
        label: 'புகழ்',
        en: 'True, lasting fame',
        accent: C.gold,
        bg: 'radial-gradient(ellipse at 50% 30%, #4B2A0A 0%, #22130A 60%, #0C0703 100%)',
        noble: true,
        render: ({w, t, enter, beat}) => {
          const cx = w / 2;
          const top = CY - 70;
          const f = 1 + Math.sin(t * 9) * 0.06 + beat.bass * 0.15;
          return (
            <g>
              <defs>
                <radialGradient id="eternal">
                  <stop offset="0" stopColor="#FFE38A" stopOpacity="0.8" />
                  <stop offset="1" stopColor="#FF8A00" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="stone" x1="0" x2="1">
                  <stop offset="0" stopColor="#6E6253" />
                  <stop offset="0.5" stopColor="#A89880" />
                  <stop offset="1" stopColor="#5E5244" />
                </linearGradient>
              </defs>
              <circle cx={cx} cy={top - 70} r={190 * f} fill="url(#eternal)" />
              {/* stone inscription pillar (கல்வெட்டு) */}
              <g transform={`translate(0 ${(1 - enter) * 300})`}>
                <rect x={cx - 110} y={top} width={220} height={300} rx={10} fill="url(#stone)" stroke="#3A3026" strokeWidth={3} />
                <rect x={cx - 140} y={top + 292} width={280} height={34} rx={6} fill="#4E4436" />
                <rect x={cx - 140} y={top - 20} width={280} height={28} rx={6} fill="#4E4436" />
                {/* bowl + eternal flame */}
                <path d={`M ${cx - 70} ${top - 20} Q ${cx} ${top + 20} ${cx + 70} ${top - 20} Z`} fill={C.goldDeep} />
                <g transform={`translate(${cx} ${top - 26}) scale(${f * 0.72})`}>
                  <path d="M0 0 C -40 -20 -30 -100 0 -160 C 30 -100 40 -20 0 0 Z" fill="#FF8A00" />
                  <path d="M0 -6 C -20 -20 -14 -70 0 -100 C 14 -70 20 -20 0 -6 Z" fill="#FFE38A" />
                </g>
                {/* carved letters */}
                {['பு', 'க', 'ழ்'].map((ch, i) => (
                  <text key={i} x={cx} y={top + 86 + i * 90} textAnchor="middle" fontSize={70} fill="#2E261D" style={{fontFamily: TAMIL, fontWeight: 900}} opacity={0.85}>
                    {ch}
                  </text>
                ))}
              </g>
              <text x={cx} y={740} textAnchor="middle" fill={C.gold} fontSize={28} style={{fontFamily: SANS, fontWeight: 700}}>
                carved in stone · shines forever
              </text>
            </g>
          );
        },
      },
      {
        label: 'செல்வாக்கு',
        en: 'Mere, passing influence',
        accent: '#C7A6FF',
        bg: 'linear-gradient(180deg, #2A2040 0%, #15102A 100%)',
        render: ({w, t}) => {
          const cx = w / 2;
          return (
            <g>
              {/* coins & crown float up and fade */}
              {Array.from({length: 16}).map((_, i) => {
                const k = (t * 0.35 + random(`k${i}`)) % 1;
                const x = 60 + random(`cx${i}`) * (w - 120);
                const y = 820 - k * 620;
                const o = Math.sin(k * Math.PI) * 0.9;
                return (
                  <g key={i} transform={`translate(${x} ${y}) scale(${Math.cos(t * 3 + i)} 1)`} opacity={o}>
                    <circle r={22} fill="#E8C35A" stroke="#9B7A22" strokeWidth={3} />
                    <text y={8} textAnchor="middle" fontSize={22} fill="#7A5A12" style={{fontFamily: SANS, fontWeight: 800}}>
                      ₹
                    </text>
                  </g>
                );
              })}
              {/* crown that keeps fading in and out */}
              <g transform={`translate(${cx} ${CY - 40})`} opacity={0.35 + 0.45 * Math.abs(Math.sin(t * 1.3))}>
                <path d="M -110 40 L -120 -60 L -60 -10 L 0 -80 L 60 -10 L 120 -60 L 110 40 Z" fill="#B794F6" stroke="#E9D8FD" strokeWidth={4} />
                <rect x={-110} y={40} width={220} height={30} rx={6} fill="#9F7AEA" />
              </g>
              {/* hourglass draining */}
              {(() => {
                const k = (t * 0.25) % 1;
                const hx = cx;
                const hy = CY + 150;
                return (
                  <g transform={`translate(${hx} ${hy})`}>
                    <path d="M -60 -90 L 60 -90 L 8 0 L 60 90 L -60 90 L -8 0 Z" fill="none" stroke="#E9D8FD" strokeWidth={5} />
                    <path d={`M ${-50 * (1 - k)} ${-80 + k * 70} L ${50 * (1 - k)} ${-80 + k * 70} L 6 -4 L -6 -4 Z`} fill="#F6D365" />
                    <path d={`M -50 80 L 50 80 L ${50 - 40 * k} ${80 - 60 * k} L ${-50 + 40 * k} ${80 - 60 * k} Z`} fill="#F6D365" />
                    <line x1={0} y1={0} x2={0} y2={80} stroke="#F6D365" strokeWidth={3} strokeDasharray="4 6" strokeDashoffset={-t * 60} />
                  </g>
                );
              })()}
              <text x={cx} y={740} textAnchor="middle" fill="#C7A6FF" fontSize={28} style={{fontFamily: SANS, fontWeight: 600}}>
                rises with wealth · fades with time
              </text>
            </g>
          );
        },
      },
    ]}
  />
);

/* ───────────── Line 7: the eye that sees vs. கல்விக்கண் ───────────── */
export const EyeScene: React.FC<P> = ({fast}) => (
  <SplitScene
    fast={fast}
    panels={[
      {
        label: 'காணும் கண்',
        en: 'The eye that sees',
        accent: '#9FD4E8',
        bg: 'linear-gradient(180deg, #23384A 0%, #142230 100%)',
        render: ({w, t}) => {
          const cx = w / 2;
          const cy = CY;
          const blink = Math.max(0, 1 - Math.abs(((t * 0.7) % 2.2) - 1.1) * 8) ; // short blink
          const open = 1 - clamp(blink);
          const look = Math.sin(t * 1.4) * 50;
          return (
            <g>
              <defs>
                <clipPath id="eyeClip">
                  <path d={`M ${cx - 250} ${cy} Q ${cx} ${cy - 190 * open} ${cx + 250} ${cy} Q ${cx} ${cy + 190 * open} ${cx - 250} ${cy} Z`} />
                </clipPath>
                <radialGradient id="iris">
                  <stop offset="0" stopColor="#1B2A36" />
                  <stop offset="0.45" stopColor="#3C7A9A" />
                  <stop offset="1" stopColor="#1C4459" />
                </radialGradient>
              </defs>
              <path d={`M ${cx - 250} ${cy} Q ${cx} ${cy - 190 * open} ${cx + 250} ${cy} Q ${cx} ${cy + 190 * open} ${cx - 250} ${cy} Z`} fill="#F4F1EA" />
              <g clipPath="url(#eyeClip)">
                <circle cx={cx + look} cy={cy} r={92} fill="url(#iris)" />
                <circle cx={cx + look} cy={cy} r={40} fill="#0A0F14" />
                <circle cx={cx + look - 26} cy={cy - 28} r={14} fill="#fff" opacity={0.9} />
              </g>
              <path d={`M ${cx - 250} ${cy} Q ${cx} ${cy - 190 * open} ${cx + 250} ${cy}`} stroke="#0D1A24" strokeWidth={8} fill="none" />
              {Array.from({length: 7}).map((_, i) => {
                const x = cx - 150 + i * 50;
                return <line key={i} x1={x} y1={cy - 125 * open} x2={x + (i - 3) * 8} y2={cy - 125 * open - 36} stroke="#0D1A24" strokeWidth={5} strokeLinecap="round" />;
              })}
              <text x={cx} y={CY + 300} textAnchor="middle" fill="#9FD4E8" fontSize={28} style={{fontFamily: SANS, fontWeight: 600}}>
                sees only what is before it
              </text>
            </g>
          );
        },
      },
      {
        label: 'கல்விக்கண்',
        en: 'The inner eye of education',
        accent: C.gold,
        bg: 'radial-gradient(ellipse at 50% 38%, #5A3A08 0%, #2A1606 55%, #0E0703 100%)',
        noble: true,
        render: ({w, t, enter, beat}) => {
          const cx = w / 2;
          const cy = CY - 40;
          const open = ease((t - 0.3) / 0.9);
          const pulse = 1 + beat.bass * 0.12;
          return (
            <g>
              <defs>
                <radialGradient id="wisdom">
                  <stop offset="0" stopColor="#FFF4C2" stopOpacity="0.95" />
                  <stop offset="0.35" stopColor="#FFD166" stopOpacity="0.45" />
                  <stop offset="1" stopColor="#FF9F1C" stopOpacity="0" />
                </radialGradient>
              </defs>
              {/* radiant rays */}
              <g transform={`translate(${cx} ${cy}) rotate(${-t * 12})`} opacity={enter}>
                {Array.from({length: 24}).map((_, i) => (
                  <path key={i} d={`M -10 0 L 0 ${-(360 + (i % 2) * 90) * pulse} L 10 0 Z`} fill="#FFD166" opacity={0.28} transform={`rotate(${i * 15})`} />
                ))}
              </g>
              <circle cx={cx} cy={cy} r={260 * pulse} fill="url(#wisdom)" />
              {/* radiant eye */}
              <path d={`M ${cx - 170} ${cy} Q ${cx} ${cy - 130 * open} ${cx + 170} ${cy} Q ${cx} ${cy + 130 * open} ${cx - 170} ${cy} Z`} fill="#FFF8E1" stroke="#FFD166" strokeWidth={6} />
              <circle cx={cx} cy={cy} r={62 * open} fill="#E0A526" />
              <circle cx={cx} cy={cy} r={30 * open} fill="#5A1A0E" />
              <path d="M0 -14 L4 -4 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -4 Z" fill="#fff" transform={`translate(${cx - 18} ${cy - 18}) scale(${open})`} />
              {/* open book below */}
              <g transform={`translate(${cx} ${cy + 250}) scale(${0.7 + 0.3 * enter})`}>
                <path d="M 0 -10 Q -110 -50 -230 -20 L -230 90 Q -110 60 0 100 Z" fill="#FFF4D6" stroke="#8A5A10" strokeWidth={4} />
                <path d="M 0 -10 Q 110 -50 230 -20 L 230 90 Q 110 60 0 100 Z" fill="#FFF4D6" stroke="#8A5A10" strokeWidth={4} />
                {Array.from({length: 4}).map((_, i) => (
                  <React.Fragment key={i}>
                    <path d={`M -200 ${-2 + i * 22} Q -110 ${-28 + i * 22} -24 ${6 + i * 22}`} stroke="#B07A1E" strokeWidth={3} fill="none" opacity={0.6} />
                    <path d={`M 200 ${-2 + i * 22} Q 110 ${-28 + i * 22} 24 ${6 + i * 22}`} stroke="#B07A1E" strokeWidth={3} fill="none" opacity={0.6} />
                  </React.Fragment>
                ))}
              </g>
              {/* light motes rising from the book */}
              {Array.from({length: 24}).map((_, i) => {
                const k = (t * 0.5 + random(`w${i}`)) % 1;
                return <circle key={i} cx={cx + (random(`wx${i}`) - 0.5) * 380 + Math.sin(t * 2 + i) * 12} cy={cy + 240 - k * 420} r={3 + random(`wr${i}`) * 3} fill="#FFE38A" opacity={Math.sin(k * Math.PI)} />;
              })}
            </g>
          );
        },
      },
    ]}
  />
);

/* ───────────── Line 8: poetic style vs. prose style ───────────── */
export const PoetryScene: React.FC<P> = ({fast}) => (
  <SplitScene
    fast={fast}
    panels={[
      {
        label: 'கவிநடை',
        en: 'Poetic style · rhythm & metre',
        accent: '#FF9ECF',
        bg: 'radial-gradient(ellipse at 50% 40%, #5B1B4E 0%, #2C0B2A 60%, #12040F 100%)',
        noble: true,
        render: ({w, t, beat}) => {
          const cx = w / 2;
          const words = ['விண்வேறு', 'மண்வேறு', 'புண்வேறு', 'கண்வேறு'];
          return (
            <g>
              {/* flowing waves */}
              {Array.from({length: 5}).map((_, i) => {
                const y = CY - 120 + i * 70;
                const amp = 24 + beat.bass * 26;
                let d = `M 0 ${y}`;
                for (let x = 0; x <= w; x += 24) d += ` L ${x} ${y + Math.sin(x / 70 + t * 3 + i) * amp}`;
                return <path key={i} d={d} stroke="#FF9ECF" strokeWidth={3} fill="none" opacity={0.18 + i * 0.06} />;
              })}
              {/* rhyming words riding the wave (எதுகை: -ண்) */}
              {words.map((wd, i) => {
                const x = w * (i % 2 ? 0.68 : 0.3);
                const y = CY - 110 + Math.floor(i / 2) * 120 + Math.sin(x / 70 + t * 3 + i) * (18 + beat.bass * 22);
                return (
                  <g key={i}>
                    <text x={x} y={y} textAnchor="middle" fontSize={46} fill="#FFE1F0" style={{fontFamily: TAMIL, fontWeight: 800}}>
                      {wd}
                    </text>
                    <circle cx={x} cy={y + 34} r={8 + beat.bass * 6} fill="#FF9ECF" />
                  </g>
                );
              })}
              {/* metre marks */}
              {Array.from({length: 8}).map((_, i) => (
                <g key={i} transform={`translate(${cx - 210 + i * 60} ${CY + 170})`}>
                  {i % 2 ? (
                    <path d="M -14 0 Q 0 22 14 0" stroke="#FFD166" strokeWidth={5} fill="none" />
                  ) : (
                    <line x1={-14} y1={10} x2={14} y2={10} stroke="#FFD166" strokeWidth={5} />
                  )}
                </g>
              ))}
              <text x={cx} y={CY + 250} textAnchor="middle" fill="#FFB8DC" fontSize={26} style={{fontFamily: SANS, fontWeight: 700}}>
                எதுகை · மோனை · rhythm sings
              </text>
            </g>
          );
        },
      },
      {
        label: 'உரைநடை',
        en: 'Prose style · plain & direct',
        accent: '#BFC8D6',
        bg: 'linear-gradient(180deg, #2A2F3A 0%, #1A1E26 100%)',
        render: ({w, t}) => {
          const cx = w / 2;
          const pageW = 560;
          const px = cx - pageW / 2;
          const lines = 9;
          const typed = (t * 3.2) % (lines + 3);
          return (
            <g>
              <rect x={px} y={CY - 170} width={pageW} height={440} rx={12} fill="#F3F0E8" />
              <rect x={px} y={CY - 170} width={pageW} height={46} rx={12} fill="#D8D3C6" />
              {Array.from({length: lines}).map((_, i) => {
                const full = i === lines - 1 ? 0.55 : 1;
                const prog = clamp(typed - i) * full;
                return <rect key={i} x={px + 40} y={CY - 95 + i * 38} width={(pageW - 80) * prog} height={14} rx={4} fill="#6B7280" opacity={0.75} />;
              })}
              <rect x={px + 40 + (pageW - 80) * clamp(typed - Math.floor(typed)) } y={CY - 99 + Math.min(lines - 1, Math.floor(typed)) * 38} width={4} height={22} fill="#1A1E26" opacity={Math.round(t * 3) % 2} />
              <text x={cx} y={745} textAnchor="middle" fill="#BFC8D6" fontSize={26} style={{fontFamily: SANS, fontWeight: 600}}>
                straight lines · no metre
              </text>
            </g>
          );
        },
      },
    ]}
  />
);
