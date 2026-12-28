import '@fontsource/zen-maru-gothic/900.css';
import {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, cancelRender, continueRender, delayRender, Sequence, staticFile} from 'remotion';
import tl from './timeline.json';
import {ALL_TEXT, C, FONT} from './theme';
import {Wipe} from './lib';
import {Opening} from './Opening';
import {Problem} from './Problem';
import {Solution} from './Solution';
import {Effect} from './Effect';
import {Ending} from './Ending';

export const Promo: React.FC<{narration: boolean}> = ({narration}) => {
  const [handle] = useState(() => delayRender('font'));
  useEffect(() => {
    document.fonts.load(`900 100px ${FONT}`, ALL_TEXT).then(() => continueRender(handle)).catch(cancelRender);
  }, [handle]);
  const s = tl.scenes;
  return (
    <AbsoluteFill style={{fontFamily: FONT, fontWeight: 900, color: C.ink, overflow: 'hidden', background: C.bg}}>
      <Sequence durationInFrames={s.problem}><Opening /></Sequence>
      <Sequence from={s.problem} durationInFrames={s.solution - s.problem}><Problem /></Sequence>
      <Sequence from={s.solution} durationInFrames={s.effect - s.solution}><Solution /></Sequence>
      <Sequence from={s.effect} durationInFrames={s.ending - s.effect}><Effect /></Sequence>
      <Sequence from={s.ending}><Ending narration={narration} /></Sequence>
      <Wipe at={s.solution} colors={[C.accent, C.hill]} />
      <Wipe at={s.ending} colors={[C.accent, C.body]} />
      <Audio src={staticFile(narration ? 'music_ducked.wav' : 'music.wav')} />
      {narration && Object.entries(tl.voice).map(([id, from]) => (
        <Sequence key={id} from={from}><Audio src={staticFile(`voice/${id}.wav`)} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
