import React from 'react';
import {random} from 'remotion';
import {SplitScene, CY, PanelCtx} from '../components/SplitScene';
import {ease, wobble} from '../theme';
import {TAMIL} from '../fonts';

type P = {fast?: boolean};

/* ───────────── helpers ───────────── */
const Stars: React.FC<{w: number; t: number; n: number; seed: string; maxY?: number}> = ({w, t, n, seed, maxY = 1080}) => (
  <>
    {Array.from({length: n}).map((_, i) => {
      const tw = 0.55 + 0.35 * Math.sin(t * (0.6 + random(`${seed}tw${i}`) * 1.2) + i * 1.7);
      return (
        <circle
          key={i}
          cx={random(`${seed}x${i}`) * w}
          cy={random(`${seed}y${i}`) * maxY}
          r={0.8 + random(`${seed}r${i}`) * 2.4}
          fill="#fff"
          opacity={tw}
        />
      );
    })}
  </>
);

const Cloud: React.FC<{x: number; y: number; s: number; o?: number; fill?: string}> = ({x, y, s, o = 1, fill = '#fff'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={0} rx={110} ry={42} fill={fill} />
    <circle cx={-48} cy={-22} r={44} fill={fill} />
    <circle cx={14} cy={-44} r={58} fill={fill} />
    <circle cx={70} cy={-14} r={40} fill={fill} />
  </g>
);

const Moon: React.FC<{x: number; y: number; r: number; glow?: number}> = ({x, y, r, glow = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r * (2.3 + glow * 0.4)} fill="url(#moonGlow)" />
    <circle r={r} fill="url(#moonBody)" />
    <circle cx={-r * 0.3} cy={-r * 0.2} r={r * 0.16} fill="#C9CEDA" opacity={0.7} />
    <circle cx={r * 0.25} cy={r * 0.3} r={r * 0.22} fill="#C9CEDA" opacity={0.55} />
    <circle cx={r * 0.35} cy={-r * 0.35} r={r * 0.1} fill="#C9CEDA" opacity={0.6} />
  </g>
);

const Sun: React.FC<{x: number; y: number; r: number; t: number; glow?: number}> = ({x, y, r, t, glow = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r * (2.6 + glow * 0.5)} fill="url(#sunGlow)" />
    <g transform={`rotate(${t * 18})`}>
      {Array.from({length: 16}).map((_, i) => (
        <path
          key={i}
          d={`M ${-r * 0.12} ${-r * 1.12} L 0 ${-r * (1.55 + (i % 2) * 0.25 + glow * 0.2)} L ${r * 0.12} ${-r * 1.12} Z`}
          fill={i % 2 ? '#FF8A3D' : '#FFB347'}
          transform={`rotate(${i * 22.5})`}
        />
      ))}
    </g>
    <circle r={r} fill="url(#sunBody)" />
  </g>
);

const SkyDefs = () => (
  <defs>
    <radialGradient id="moonGlow">
      <stop offset="0" stopColor="#E8F0FF" stopOpacity="0.55" />
      <stop offset="1" stopColor="#E8F0FF" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="moonBody" cx="0.4" cy="0.35">
      <stop offset="0" stopColor="#FFFFFF" />
      <stop offset="1" stopColor="#D8DEEA" />
    </radialGradient>
    <radialGradient id="sunGlow">
      <stop offset="0" stopColor="#FF5E3A" stopOpacity="0.65" />
      <stop offset="1" stopColor="#FF2E00" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="sunBody" cx="0.4" cy="0.35">
      <stop offset="0" stopColor="#FFD27A" />
      <stop offset="0.55" stopColor="#FF5A2C" />
      <stop offset="1" stopColor="#C4161C" />
    </radialGradient>
  </defs>
);

/* ───────────── Line 1: விண் vs. moving bodies ───────────── */
export const SkyScene: React.FC<P> = ({fast}) => (
  <SplitScene
    fast={fast}
    panels={[
      {
        label: 'விண்',
        en: 'The vast sky',
        accent: '#9CC3FF',
        bg: 'radial-gradient(ellipse at 50% 35%, #1E2A6B 0%, #0A0F33 55%, #03040F 100%)',
        render: ({w, t, beat}: PanelCtx) => (
          <g>
            {/* milky way band */}
            <ellipse cx={w / 2} cy={CY} rx={w * 0.75} ry={90} fill="#8FA8FF" opacity={0.08} transform={`rotate(-24 ${w / 2} ${CY})`} />
            <ellipse cx={w / 2} cy={CY} rx={w * 0.6} ry={40} fill="#C8D4FF" opacity={0.08} transform={`rotate(-24 ${w / 2} ${CY})`} />
            <g transform={`rotate(${t * 2} ${w / 2} ${CY})`}>
              <Stars w={w * 1.4} t={t} n={150} seed="sky" />
            </g>
            {/* shooting star */}
            {(() => {
              const k = (t * 0.45) % 1;
              const x = w * (0.1 + k * 0.9);
              const y = 220 + k * 260;
              return <line x1={x} y1={y} x2={x - 140} y2={y - 70} stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={Math.sin(k * Math.PI) * 0.7} />;
            })()}
            {/* infinity ring = vastness */}
            <circle cx={w / 2} cy={CY} r={170 + beat.bass * 18} fill="none" stroke="#9CC3FF" strokeOpacity={0.35} strokeWidth={2} strokeDasharray="4 10" />
            <circle cx={w / 2} cy={CY} r={260} fill="none" stroke="#9CC3FF" strokeOpacity={0.18} strokeWidth={1.5} strokeDasharray="2 14" />
          </g>
        ),
      },
      {
        label: 'இயங்குகின்றவை',
        en: 'Bodies moving within it',
        accent: '#FFB347',
        bg: 'radial-gradient(ellipse at 50% 40%, #2B1B55 0%, #120A2C 60%, #05030F 100%)',
        render: ({w, t, beat}: PanelCtx) => {
          const cx = w / 2;
          const orbit = (rx: number, ry: number, sp: number, ph: number) => ({
            x: cx + Math.cos(t * sp + ph) * rx,
            y: CY + Math.sin(t * sp + ph) * ry,
          });
          const m = orbit(330, 120, 0.9, 0);
          const s = orbit(250, 85, 0.9, Math.PI);
          const c = orbit(380, 160, 0.6, Math.PI / 2);
          return (
            <g>
              <SkyDefs />
              <Stars w={w} t={t} n={70} seed="sky2" />
              {[
                [330, 120],
                [250, 85],
                [380, 160],
              ].map(([rx, ry], i) => (
                <ellipse key={i} cx={cx} cy={CY} rx={rx} ry={ry} fill="none" stroke="#FFD166" strokeOpacity={0.25} strokeDasharray="6 9" strokeWidth={2} />
              ))}
              <circle cx={cx} cy={CY} r={10 + beat.bass * 6} fill="#FFD166" opacity={0.7} />
              <Sun x={s.x} y={s.y} r={46} t={t} glow={beat.bass} />
              <Moon x={m.x} y={m.y} r={40} glow={beat.mid} />
              <Cloud x={c.x} y={c.y} s={0.55} o={0.9} />
            </g>
          );
        },
      },
    ]}
  />
);

/* ───────────── Line 2: moon | sun | clouds ───────────── */
export const CelestialScene: React.FC<P> = ({fast}) => (
  <SplitScene
    fast={fast}
    panels={[
      {
        label: 'வெண்மதி',
        en: 'White moon',
        accent: '#E6EEFF',
        bg: 'radial-gradient(ellipse at 50% 40%, #27406E 0%, #0D1834 60%, #040814 100%)',
        render: ({w, t, enter, beat}) => (
          <g>
            <SkyDefs />
            <Stars w={w} t={t} n={60} seed="moon" />
            <Moon x={w / 2} y={CY - 10 + (1 - enter) * 20 + Math.sin(t) * 8} r={110} glow={beat.mid} />
            {/* moonlight on water */}
            {Array.from({length: 7}).map((_, i) => (
              <rect key={i} x={w / 2 - 90 + i * 8 + Math.sin(t * 2 + i) * 18} y={650 + i * 16} width={180 - i * 18} height={4} rx={2} fill="#E6EEFF" opacity={0.5 - i * 0.05} />
            ))}
          </g>
        ),
      },
      {
        label: 'செங்கதிர்',
        en: 'Crimson sun',
        accent: '#FF6B4A',
        bg: 'linear-gradient(180deg, #4A0A12 0%, #A3231A 45%, #F26B21 80%, #FFB347 100%)',
        noble: true,
        render: ({w, t, enter, beat}) => (
          <g>
            <SkyDefs />
            <Sun x={w / 2} y={CY + (1 - enter) * 30} r={115} t={t} glow={beat.bass} />
            {/* heat shimmer lines */}
            {Array.from({length: 5}).map((_, i) => (
              <path
                key={i}
                d={`M ${40} ${680 + i * 22} Q ${w / 4} ${670 + i * 22 + Math.sin(t * 3 + i) * 10} ${w / 2} ${680 + i * 22} T ${w - 40} ${680 + i * 22}`}
                stroke="#FFD166"
                strokeOpacity={0.25}
                strokeWidth={3}
                fill="none"
              />
            ))}
          </g>
        ),
      },
      {
        label: 'முகில்',
        en: 'Drifting clouds',
        accent: '#BFE6FF',
        bg: 'linear-gradient(180deg, #2E6FB7 0%, #6CB2E8 60%, #CDEBFF 100%)',
        render: ({w, t}) => (
          <g>
            {Array.from({length: 7}).map((_, i) => {
              const sp = 30 + random(`cs${i}`) * 50;
              const x = ((random(`cx${i}`) * (w + 400) + t * sp) % (w + 400)) - 200;
              const y = 230 + random(`cy${i}`) * 420;
              const s = 0.6 + random(`cz${i}`) * 0.9;
              return <Cloud key={i} x={x} y={y} s={s} o={0.75 + random(`co${i}`) * 0.25} />;
            })}
            {/* birds */}
            {Array.from({length: 4}).map((_, i) => {
              const x = ((t * 60 + i * 90) % (w + 200)) - 100;
              const y = 300 + i * 26 + Math.sin(t * 2 + i) * 10;
              const f = Math.sin(t * 10 + i) * 8;
              return <path key={i} d={`M ${x - 16} ${y - f} Q ${x - 8} ${y - 6} ${x} ${y} Q ${x + 8} ${y - 6} ${x + 16} ${y - f}`} stroke="#1F3F66" strokeWidth={3} fill="none" />;
            })}
          </g>
        ),
      },
    ]}
  />
);

/* ───────────── Line 3: fertile soil vs. mixed within ───────────── */
const Sprout: React.FC<{x: number; y: number; g: number; sway: number}> = ({x, y, g, sway}) => {
  const h = 150 * g;
  return (
    <g transform={`translate(${x} ${y}) rotate(${sway})`}>
      <path d={`M0 0 Q 6 ${-h / 2} 0 ${-h}`} stroke="#4CAF50" strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d={`M0 ${-h * 0.7} Q -48 ${-h * 0.95} -62 ${-h * 0.62} Q -28 ${-h * 0.55} 0 ${-h * 0.7}`} fill="#66BB6A" transform={`scale(${g})`} style={{transformOrigin: `0px ${-h * 0.7}px`}} />
      <path d={`M0 ${-h * 0.85} Q 50 ${-h * 1.1} 66 ${-h * 0.78} Q 30 ${-h * 0.7} 0 ${-h * 0.85}`} fill="#81C784" transform={`scale(${g})`} style={{transformOrigin: `0px ${-h * 0.85}px`}} />
    </g>
  );
};

export const SoilScene: React.FC<P> = ({fast}) => (
  <SplitScene
    fast={fast}
    panels={[
      {
        label: 'மண்',
        en: 'Fertile soil',
        accent: '#C98B4E',
        bg: 'linear-gradient(180deg, #F7C873 0%, #E8A657 40%, #5A3416 40.8%, #3B210D 100%)',
        noble: true,
        render: ({w, t, beat}) => {
          const ground = 440;
          return (
            <g>
              {/* sun glow */}
              <circle cx={w * 0.85} cy={300} r={50} fill="#FFF1B8" opacity={0.85} />
              {/* soil strata */}
              {[0, 1, 2, 3].map((i) => (
                <path
                  key={i}
                  d={`M0 ${ground + 120 + i * 120} Q ${w / 3} ${ground + 100 + i * 120 + wobble(i, i) * 20} ${w / 2} ${ground + 120 + i * 120} T ${w} ${ground + 115 + i * 120} V 1080 H 0 Z`}
                  fill={['#4A2B12', '#3E220C', '#33190A', '#2A1407'][i]}
                />
              ))}
              {/* pebbles + organic flecks */}
              {Array.from({length: 60}).map((_, i) => (
                <ellipse key={i} cx={random(`sp${i}`) * w} cy={ground + 30 + random(`sq${i}`) * 650} rx={3 + random(`sr${i}`) * 7} ry={2 + random(`ss${i}`) * 4} fill="#6B4320" opacity={0.7} />
              ))}
              {/* roots */}
              {Array.from({length: 5}).map((_, i) => {
                const x = w * (0.18 + i * 0.16);
                const g = ease((t - 0.3 - i * 0.2) / 1.6);
                return (
                  <path
                    key={i}
                    d={`M ${x} ${ground} q -20 60 6 120 q 20 50 -10 110`}
                    stroke="#D7B98A"
                    strokeWidth={3}
                    fill="none"
                    strokeDasharray={300}
                    strokeDashoffset={300 * (1 - g)}
                    opacity={0.8}
                  />
                );
              })}
              {/* earthworm */}
              <path
                d={`M ${((t * 40) % (w + 200)) - 100} 720 q 20 ${-14 + Math.sin(t * 6) * 6} 40 0 t 40 0 t 40 0`}
                stroke="#D77A7A"
                strokeWidth={10}
                strokeLinecap="round"
                fill="none"
              />
              {/* sprouts grow up */}
              {Array.from({length: 5}).map((_, i) => (
                <Sprout key={i} x={w * (0.18 + i * 0.16)} y={ground} g={ease((t - 0.2 - i * 0.2) / 1.6) * (1 + beat.bass * 0.06)} sway={Math.sin(t * 2 + i) * 4} />
              ))}
            </g>
          );
        },
      },
      {
        label: 'மண்ணோடு கலந்தது',
        en: 'Mixed within the soil',
        accent: '#F2D49B',
        bg: 'linear-gradient(180deg, #2C1A0C 0%, #3D2612 100%)',
        render: ({w, t, enter}) => {
          const lx = w / 2 + Math.sin(t * 0.9) * 120;
          const ly = CY + 40 + Math.cos(t * 0.7) * 50;
          return (
            <g>
              <defs>
                <clipPath id="lens">
                  <circle cx={lx} cy={ly} r={170} />
                </clipPath>
              </defs>
              {/* soil with sand grains mixed in */}
              {Array.from({length: 260}).map((_, i) => {
                const sand = i % 3 === 0;
                return (
                  <circle
                    key={i}
                    cx={random(`m${i}`) * w}
                    cy={200 + random(`n${i}`) * 700}
                    r={sand ? 2.2 : 3.5}
                    fill={sand ? '#F2D49B' : '#6B4320'}
                    opacity={sand ? 0.9 : 0.6}
                  />
                );
              })}
              {/* magnifier reveals distinct grains */}
              <g clipPath="url(#lens)">
                <rect x={0} y={0} width={w} height={1080} fill="#2A1708" />
                {Array.from({length: 70}).map((_, i) => {
                  const sand = i % 2 === 0;
                  const x = random(`m${i}`) * w;
                  const y = 200 + random(`n${i}`) * 700;
                  return sand ? (
                    <polygon key={i} points={`${x},${y - 12} ${x + 11},${y - 2} ${x + 6},${y + 11} ${x - 7},${y + 9} ${x - 11},${y - 3}`} fill="#F7DFA8" stroke="#FFF4D6" strokeWidth={1.5} />
                  ) : (
                    <circle key={i} cx={x} cy={y} r={11} fill="#5A3416" stroke="#7A4A22" strokeWidth={2} />
                  );
                })}
              </g>
              <circle cx={lx} cy={ly} r={170} fill="none" stroke="#FFD166" strokeWidth={10} opacity={enter} />
              <circle cx={lx} cy={ly} r={170} fill="#fff" opacity={0.06} />
              <line x1={lx + 120} y1={ly + 120} x2={lx + 230} y2={ly + 230} stroke="#8A5A10" strokeWidth={26} strokeLinecap="round" />
              <text x={lx} y={ly - 190} textAnchor="middle" fill="#FFD166" fontSize={26} fontWeight={700} style={{fontFamily: TAMIL}}>
                மணல் ≠ மண்
              </text>
            </g>
          );
        },
      },
    ]}
  />
);

/* ───────────── Line 4: sand | dewdrop | rain ───────────── */
export const SandDewRainScene: React.FC<P> = ({fast}) => (
  <SplitScene
    fast={fast}
    panels={[
      {
        label: 'மணல்',
        en: 'River sand',
        accent: '#F4C96B',
        bg: 'linear-gradient(180deg, #8EC9E8 0%, #CFE8F2 35%, #F1D08A 36%, #D9A75A 100%)',
        render: ({w, t}) => (
          <g>
            {/* river */}
            <path d={`M0 380 Q ${w / 2} 340 ${w} 400 V 520 Q ${w / 2} 470 0 540 Z`} fill="#3D8BC2" />
            {Array.from({length: 6}).map((_, i) => (
              <path
                key={i}
                d={`M ${((t * 80 + i * 70) % (w + 100)) - 100} ${420 + (i % 3) * 30} q 20 -8 40 0 t 40 0`}
                stroke="#BFE6FF"
                strokeWidth={3}
                fill="none"
                opacity={0.8}
              />
            ))}
            {/* sand ripples */}
            {Array.from({length: 9}).map((_, i) => (
              <path
                key={i}
                d={`M 0 ${580 + i * 50} Q ${w / 4} ${560 + i * 50 + Math.sin(t + i) * 6} ${w / 2} ${580 + i * 50} T ${w} ${580 + i * 50}`}
                stroke="#B98536"
                strokeWidth={3}
                fill="none"
                opacity={0.5}
              />
            ))}
            {/* sparkling grains */}
            {Array.from({length: 40}).map((_, i) => (
              <circle key={i} cx={random(`g${i}`) * w} cy={560 + random(`h${i}`) * 480} r={2} fill="#FFF8E0" opacity={Math.abs(Math.sin(t * 3 + i))} />
            ))}
          </g>
        ),
      },
      {
        label: 'பனித்துளி',
        en: 'Morning dewdrop',
        accent: '#A8F0D8',
        bg: 'linear-gradient(180deg, #FFD6C2 0%, #F9B9B0 35%, #6FAF8E 100%)',
        noble: true,
        render: ({w, t, beat}) => {
          const slide = (t * 0.25) % 1;
          const dx = w / 2 - 120 + slide * 200;
          const dy = CY + 40 + slide * 60;
          return (
            <g>
              <defs>
                <radialGradient id="dew" cx="0.35" cy="0.3">
                  <stop offset="0" stopColor="#FFFFFF" />
                  <stop offset="0.35" stopColor="#D8FFF4" stopOpacity="0.9" />
                  <stop offset="1" stopColor="#5BC0A0" stopOpacity="0.6" />
                </radialGradient>
              </defs>
              <circle cx={w * 0.8} cy={170} r={70} fill="#FFF1D6" opacity={0.8} />
              {/* big leaf */}
              <path d={`M 40 ${CY + 260} Q ${w / 2} ${CY - 120} ${w - 40} ${CY + 40} Q ${w / 2} ${CY + 220} 40 ${CY + 260} Z`} fill="#2E8B57" />
              <path d={`M 40 ${CY + 260} Q ${w / 2} ${CY + 60} ${w - 40} ${CY + 40}`} stroke="#A5D6A7" strokeWidth={4} fill="none" />
              {Array.from({length: 6}).map((_, i) => (
                <path key={i} d={`M ${120 + i * 80} ${CY + 200 - i * 30} q 30 -50 60 -70`} stroke="#A5D6A7" strokeWidth={2} fill="none" opacity={0.6} />
              ))}
              {/* dewdrop */}
              <g transform={`translate(${dx} ${dy}) scale(${1 + beat.mid * 0.08})`}>
                <ellipse cx={0} cy={6} rx={46} ry={10} fill="#000" opacity={0.15} />
                <path d="M0 -60 C 30 -24 46 -4 46 14 C 46 40 26 54 0 54 C -26 54 -46 40 -46 14 C -46 -4 -30 -24 0 -60 Z" fill="url(#dew)" stroke="#E8FFF8" strokeWidth={2} />
                <ellipse cx={-16} cy={-2} rx={9} ry={16} fill="#fff" opacity={0.85} />
              </g>
              {/* sparkle */}
              {[0, 1, 2].map((i) => {
                const s = Math.max(0, Math.sin(t * 4 + i * 2));
                return <path key={i} d="M0 -14 L3 -3 L14 0 L3 3 L0 14 L-3 3 L-14 0 L-3 -3 Z" fill="#fff" transform={`translate(${dx + 30 - i * 40} ${dy - 70 + i * 10}) scale(${s})`} />;
              })}
            </g>
          );
        },
      },
      {
        label: 'மழை',
        en: 'Pouring monsoon rain',
        accent: '#7FB8FF',
        bg: 'linear-gradient(180deg, #1B2333 0%, #2F3E55 55%, #44556E 100%)',
        render: ({w, t}) => {
          const flash = Math.pow(Math.max(0, Math.sin(t * 0.9 - 1)), 12) * 0.8; // rare, soft lightning
          return (
            <g>
              <rect x={0} y={0} width={w} height={1080} fill="#E6F0FF" opacity={flash * 0.12} />
              <Cloud x={w * 0.25} y={250} s={1.6} fill="#3A475C" />
              <Cloud x={w * 0.7} y={280} s={1.8} fill="#2E3A4E" />
              <Cloud x={w * 0.5} y={210} s={1.3} fill="#4A5870" />
              {/* lightning */}
              <path d={`M ${w * 0.62} 300 l -40 120 l 34 0 l -30 130 l 80 -160 l -36 0 l 30 -90 Z`} fill="#FFF7C2" opacity={flash} />
              {Array.from({length: 120}).map((_, i) => {
                const x = random(`rx${i}`) * (w + 100);
                const sp = 900 + random(`rs${i}`) * 500;
                const y = ((t * sp + random(`ry${i}`) * 900) % 900) + 260;
                return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 34} stroke="#A9CCFF" strokeWidth={2.2} opacity={0.7} />;
              })}
              {/* splashes */}
              {Array.from({length: 14}).map((_, i) => {
                const k = (t * 2 + random(`sx${i}`)) % 1;
                return <ellipse key={i} cx={random(`sx${i}`) * w} cy={1000} rx={6 + k * 24} ry={2 + k * 6} fill="none" stroke="#A9CCFF" strokeWidth={2} opacity={1 - k} />;
              })}
            </g>
          );
        },
      },
    ]}
  />
);

