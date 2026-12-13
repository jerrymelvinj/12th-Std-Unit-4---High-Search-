export const W = 1920;
export const H = 1080;

export const C = {
  gold: '#FFD166',
  goldDeep: '#E0A526',
  brass: '#C9952B',
  maroon: '#4A0E1C',
  maroonDeep: '#22060D',
  ink: '#0B0A18',
  cream: '#FFF4D6',
  leaf: '#E9C98B',
  crimson: '#E0352B',
  white: '#FFFFFF',
};

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ease = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
export const easeInOut = (x: number) => {
  const t = clamp(x);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};
/** Smooth deterministic pseudo-noise in [-1, 1]. */
export const wobble = (t: number, seed = 0) =>
  (Math.sin(t * 1.7 + seed * 12.9) * 0.5 +
    Math.sin(t * 3.1 + seed * 4.3) * 0.3 +
    Math.sin(t * 7.3 + seed * 7.7) * 0.2);
