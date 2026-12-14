import React, {createContext, useContext, useMemo} from 'react';
import {staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {useAudioData, visualizeAudio} from '@remotion/media-utils';
import {AUDIO_FILE} from './lyrics';

export type Beat = {bass: number; mid: number; high: number};
const BeatContext = createContext<Beat>({bass: 0, mid: 0, high: 0});

const avg = (a: number[]) => a.reduce((s, x) => s + x, 0) / Math.max(1, a.length);

/** Reads the song's spectrum each frame so visuals pulse with the drums. */
export const BeatProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const audioData = useAudioData(staticFile(AUDIO_FILE));

  const value = useMemo<Beat>(() => {
    if (!audioData) return {bass: 0, mid: 0, high: 0};
    const norm = (x: number, k: number) => Math.min(1, Math.max(0, x * k));
    const raw = (f: number): Beat => {
      const v = visualizeAudio({fps, frame: Math.max(0, f), audioData, numberOfSamples: 64, smoothing: true});
      return {
        bass: norm(avg(v.slice(0, 3)), 2.2),
        mid: norm(avg(v.slice(6, 20)), 6),
        high: norm(avg(v.slice(24, 50)), 14),
      };
    };
    // Envelope over the last ~0.4s: each past frame decays, and we take a weighted
    // average so values glide instead of jumping between frames.
    const out = {bass: 0, mid: 0, high: 0};
    let wsum = 0;
    for (let k = 0; k < 12; k++) {
      const w = Math.pow(0.78, k);
      const r = raw(frame - k);
      out.bass += r.bass * w;
      out.mid += r.mid * w;
      out.high += r.high * w;
      wsum += w;
    }
    return {bass: out.bass / wsum, mid: out.mid / wsum, high: out.high / wsum};
  }, [audioData, fps, frame]);

  return <BeatContext.Provider value={value}>{children}</BeatContext.Provider>;
};

export const useBeat = () => useContext(BeatContext);
