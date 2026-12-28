import {Composition} from 'remotion';
import {Opening} from './Opening';

export const Root = () => (
  <Composition id="Opening" component={Opening} durationInFrames={120} fps={30} width={1920} height={1080} />
);
