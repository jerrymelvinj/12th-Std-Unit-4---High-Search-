import React from 'react';
import {Composition} from 'remotion';
import {IdhilVetriPera, TOTAL_FRAMES} from './Video';
import {FPS} from './lyrics';
import './fonts';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="IdhilVetriPera"
    component={IdhilVetriPera}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={1920}
    height={1080}
  />
);
