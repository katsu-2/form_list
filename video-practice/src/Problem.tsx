import {AbsoluteFill, Easing, random, useCurrentFrame} from 'remotion';
import {C, COPY} from './theme';
import {ease, LINE, PopText, Receipt, usePop} from './lib';
import {Owl} from './Owl';

// 積もるレシート:下の段から順に落ちてくる
const PILE = Array.from({length: 34}, (_, i) => {
  const row = i < 13 ? 0 : i < 23 ? 1 : i < 30 ? 2 : 3;
  const [from, count] = [[0, 13], [13, 10], [23, 7], [30, 4]][row];
  return {
    x: 1400 + ((i - from) - (count - 1) / 2) * 68 + (random(`x${i}`) - 0.5) * 30,
    y: 915 - row * 60 + random(`y${i}`) * 24, r: (random(`r${i}`) - 0.5) * 70, at: 12 + i * 3.4,
  };
});

const Clock = () => {
  const f = useCurrentFrame();
  const a = 200 + ease(f, 118, 185, 0, 1080, Easing.inOut(Easing.quad)) + f * 0.6;
  return <svg width={230} height={230} viewBox="0 0 230 230">
    <circle cx="115" cy="115" r="104" fill={C.bg} {...LINE} />
    {[0, 90, 180, 270].map((d) => <path key={d} d="M115 28 V42" transform={`rotate(${d} 115 115)`} {...LINE} />)}
    <path d="M115 115 V46" transform={`rotate(${a} 115 115)`} {...LINE} />
    <path d="M115 115 V72" transform={`rotate(${a / 12 + 180} 115 115)`} {...LINE} stroke={C.red} strokeWidth={13} />
  </svg>;
};

const Icon: React.FC<{i: number}> = ({i}) => (
  <svg width={92} height={92} viewBox="0 0 92 92">
    <circle cx="46" cy="46" r="42" fill={i === 1 ? C.red : C.accent} {...LINE} strokeWidth={8} />
    {i === 0 && <path d="M30 24 H62 V68 L54 62 L46 68 L38 62 L30 68 Z M38 38 H54 M38 48 H54" fill="#fff" {...LINE} strokeWidth={6} />}
    {i === 1 && <path d="M32 32 L60 60 M60 32 L32 60" {...LINE} stroke="#fff" strokeWidth={11} />}
    {i === 2 && <path d="M46 24 V48 L60 58" fill="none" {...LINE} strokeWidth={9} />}
  </svg>
);

export const Problem = () => {
  const f = useCurrentFrame();
  const pop = usePop();
  const land = ease(f, 0, 13, 0, 1, Easing.inOut(Easing.cubic)); // 画面いっぱいのレシートが山の1枚になる
  const sag = ease(f, 20, 150, 0, 24);
  const shake = f > 56 && f < 72 ? Math.sin(f * 2.4) * 9 : 0;
  return (
    <AbsoluteFill style={{background: C.night}}>
      <svg style={{position: 'absolute', inset: 0}} width={1920} height={1080}>
        {Array.from({length: 26}, (_, i) => (
          <circle key={i} cx={random(`sx${i}`) * 1920} cy={random(`sy${i}`) * 560} r={3 + random(`sr${i}`) * 4} fill={C.accent} opacity={0.35 + 0.35 * Math.sin(f / 9 + i)} />))}
        <path d="M1010 120 a78 78 0 1 0 70 112 a64 64 0 1 1 -70 -112 Z" fill={C.accent} transform="translate(0 -20)" />
      </svg>
      <div style={{position: 'absolute', left: 1600, top: 70, transform: `rotate(${f > 118 ? Math.sin(f * 1.7) * 3 : 0}deg)`}}><Clock /></div>
      <div style={{position: 'absolute', left: 1125 + shake, top: 358 + sag, transformOrigin: '50% 100%', transform: `scale(1, ${1 + Math.sin(f / 10) * 0.012})`}}>
        <Owl mood="tired" width={560} left={4} right={-4} />
      </div>
      <div style={{position: 'absolute', left: 0, top: 985, width: 1920, height: 120, background: C.nightDark, borderTop: `11px solid ${C.ink}`}} />
      {PILE.map((p, i) => {
        const d = ease(f, p.at, p.at + 9, 0, 1, Easing.in(Easing.quad));
        return d > 0 && <div key={i} style={{position: 'absolute', left: p.x - 65, top: p.y - 90 - (1 - d) * 1100, transform: `rotate(${p.r + (1 - d) * 60}deg)`}}><Receipt width={130} /></div>;
      })}
      {COPY.pains.map((t, i) => {
        const at = [13, 54, 120][i];
        const p = pop(at, 13, 190);
        return <div key={t} style={{position: 'absolute', left: 120, top: 250 + i * 215, display: 'flex', alignItems: 'center', gap: 30, height: 158, padding: '0 48px 0 32px',
          background: C.bg, border: `11px solid ${C.ink}`, borderRadius: 44, boxShadow: `12px 12px 0 ${C.nightDark}`, transformOrigin: '0 50%',
          transform: `translateX(${(1 - p) * -260 + (i === 1 ? shake : 0)}px) scale(${p}) rotate(${[-1.5, 1, -1][i]}deg)`}}>
          <Icon i={i} /><PopText text={t} start={at + 2} size={74} step={1.5} />
        </div>;
      })}
      {land < 1 && <div style={{position: 'absolute', left: 840 + 530 * land, top: 375 + 420 * land, transform: `rotate(${land * 25}deg) scale(${13 - 12.46 * land})`}}><Receipt fade={ease(f, 5, 11)} /></div>}
      {land >= 1 && <div style={{position: 'absolute', left: 1370, top: 795, transform: 'rotate(25deg) scale(.54)'}}><Receipt /></div>}
    </AbsoluteFill>
  );
};
