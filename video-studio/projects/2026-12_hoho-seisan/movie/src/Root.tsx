import {Composition} from 'remotion';
import {Promo} from './Promo';
import tl from './timeline.json';

const base = {component: Promo, durationInFrames: tl.total, fps: tl.fps, width: 1920, height: 1080};
export const Root = () => (
  <>
    <Composition id="Promo" {...base} defaultProps={{narration: true}} />
    <Composition id="PromoNoVoice" {...base} defaultProps={{narration: false}} />
  </>
);
