import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, COPY} from './theme';
import {Dots, ease, LINE, PopText, usePop} from './lib';
import {Owl} from './Owl';

export const Effect = () => {
  const f = useCurrentFrame();
  const pop = usePop();
  const FULL = 520;
  const before = ease(f, 6, 20) * FULL;
  const drop = pop(46, 13, 110);
  const after = f < 30 ? 0 : ease(f, 30, 40) * FULL * (1 - drop * 0.875);
  const hours = Math.max(1, Math.round(8 - 7 * Math.min(1, drop)));
  const jump = f > 56 ? Math.abs(Math.sin((f - 56) / 6.5)) * 60 : 0;
  const owl = pop(14, 13, 140);
  const Bar = ({x, h, color, label, n, show}: {x: number; h: number; color: string; label: string; n: number; show: boolean}) => (
    <>
      <div style={{position: 'absolute', left: x, bottom: 190, width: 210, height: h, background: color, border: `11px solid ${C.ink}`, borderBottom: 0, borderRadius: '30px 30px 0 0', boxSizing: 'border-box', opacity: h > 4 ? 1 : 0}} />
      {show && <div style={{position: 'absolute', left: x - 60, width: 330, bottom: 200 + h, textAlign: 'center', color: '#fff', lineHeight: 1, whiteSpace: 'nowrap'}}><span style={{fontSize: 116}}>{n}</span><span style={{fontSize: 50}}>{COPY.hour}</span></div>}
      <div style={{position: 'absolute', left: x - 60, width: 330, bottom: 112, textAlign: 'center', fontSize: 50, color: '#fff'}}>{label}</div>
    </>
  );
  return (
    <AbsoluteFill style={{background: C.hill}}>
      <Dots color="#ffffff22" />
      <Bar x={190} h={before} color={C.gray} label={COPY.before} n={8} show={f > 12} />
      <Bar x={530} h={after} color={C.accent} label={COPY.after} n={hours} show={f > 46} />
      <div style={{position: 'absolute', left: 130, bottom: 179, width: 680, height: 11, background: C.ink, borderRadius: 6}} />
      {f > 44 && <svg style={{position: 'absolute', left: 0, top: 0}} width={900} height={1080}>
        <path d="M455 330 C560 330 635 400 635 610" fill="none" {...LINE} stroke={C.accent} strokeWidth={18} pathLength={1} strokeDasharray="1 2" strokeDashoffset={ease(f, 44, 58, 1, 0)} />
        {f > 57 && <path d="M600 578 L635 622 L670 578" fill="none" {...LINE} stroke={C.accent} strokeWidth={18} />}</svg>}
      <div style={{position: 'absolute', left: 900, top: 95, color: '#fff'}}>
        <div><PopText text={COPY.effectTitle} start={10} size={92} /></div>
        <div style={{color: C.accent}}><PopText text={COPY.effectBig} start={48} size={150} /></div>
      </div>
      <div style={{position: 'absolute', left: 1130, top: 985, width: 440, height: 44, borderRadius: '50%', background: C.hillDark, transform: `scale(${owl * (1 - jump / 160)})`}} />
      <div style={{position: 'absolute', left: 1100, top: 450 + (1 - owl) * 760 - jump}}>
        <Owl width={500} mood={f > 48 ? 'smile' : 'happy'} left={f > 48 ? 100 + Math.sin(f / 2.5) * 18 : 0} right={f > 48 ? -100 - Math.sin(f / 2.5) * 18 : -18} ear={jump / 6} />
      </div>
      <div style={{position: 'absolute', right: 50, bottom: 36, fontSize: 28, color: '#fff'}}>{COPY.note}</div>
    </AbsoluteFill>
  );
};
