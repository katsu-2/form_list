import {useCurrentFrame} from 'remotion';
import {C} from './theme';
import {LINE as s} from './lib';

type Props = {ear?: number; left?: number; right?: number; mood?: 'happy' | 'tired' | 'smile'; look?: number; width?: number};

/** オリジナルキャラ。耳・左右の羽・目が別パーツ。left/right は羽の角度 */
export const Owl: React.FC<Props> = ({ear = 0, left = 0, right = -18, mood = 'happy', look = 0, width = 680}) => {
  const f = useCurrentFrame();
  const blink = f % 74 >= 70 ? 0.1 : 1;
  const tired = mood === 'tired';
  return (
    <svg viewBox="-40 0 680 760" width={width} height={(width * 760) / 680} style={{overflow: 'visible', display: 'block'}}>
      <g transform={`rotate(${left} 128 400)`}><path d="M128 370 C60 400 30 480 52 570 C110 560 160 500 165 420 Z" fill={C.bodyDark} {...s} /></g>
      <g transform={`rotate(${right} 472 400)`}><path d="M472 370 C540 400 570 480 548 570 C490 560 440 500 435 420 Z" fill={C.bodyDark} {...s} /></g>
      <g transform={`rotate(${ear - (tired ? 22 : 0)} 175 170)`}><path d="M128 215 L122 62 L262 138 Z" fill={C.bodyDark} {...s} /></g>
      <g transform={`rotate(${-ear + (tired ? 22 : 0)} 425 170)`}><path d="M472 215 L478 62 L338 138 Z" fill={C.bodyDark} {...s} /></g>
      <path d="M300 112 C440 112 502 210 502 350 C502 560 460 760 300 760 C140 760 98 560 98 350 C98 210 160 112 300 112 Z" fill={C.body} {...s} />
      <path d="M300 430 C400 430 425 500 415 600 C405 700 365 754 300 754 C235 754 195 700 185 600 C175 500 200 430 300 430 Z" fill={C.belly} />
      <circle cx="212" cy="285" r="84" fill={C.belly} {...s} />
      <circle cx="388" cy="285" r="84" fill={C.belly} {...s} />
      {mood === 'smile'
        ? [212, 388].map((x) => <path key={x} d={`M${x - 36} 298 Q${x} 246 ${x + 36} 298`} fill="none" {...s} strokeWidth={16} />)
        : [222, 378].map((x) => (
          <g key={x} transform={`translate(${x + look} ${tired ? 304 : 288}) scale(1 ${blink})`}>
            <ellipse rx="29" ry={tired ? 27 : 35} fill={C.ink} /><circle cx="-9" cy="-12" r="10" fill="#fff" />
          </g>))}
      {tired && [212, 388].map((x) => (
        <path key={x} d={`M${x - 84} 285 A84 84 0 0 1 ${x + 84} 285 Z`} fill={C.bodyDark} {...s} />))}
      <path d="M300 312 L329 342 Q300 392 271 342 Z" fill={C.accent} {...s} />
      {!tired && [146, 454].map((x) => <ellipse key={x} cx={x} cy="382" rx="25" ry="15" fill="#FF6F61" opacity=".55" />)}
      {tired && <path d="M478 176 q-30 44 0 62 q30 -18 0 -62 Z" fill="#8FD3EA" {...s} strokeWidth={8} />}
      <path d="M276 432 L324 432 L314 468 L286 468 Z" fill={C.hill} {...s} />
      <path d="M286 468 L314 468 L334 580 L300 614 L266 580 Z" fill={C.hill} {...s} />
    </svg>
  );
};
