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
    const v = visualizeAudio({fps, frame, audioData, numberOfSamples: 64, smoothing: true});
    const norm = (x: number, k: number) => Math.min(1, Math.max(0, x * k));
    return {
      bass: norm(avg(v.slice(0, 3)), 2.2),
      mid: norm(avg(v.slice(6, 20)), 6),
      high: norm(avg(v.slice(24, 50)), 14),
    };
  }, [audioData, fps, frame]);

  return <BeatContext.Provider value={value}>{children}</BeatContext.Provider>;
};

export const useBeat = () => useContext(BeatContext);
