import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {C, COPY} from './theme';
import {clamp, Dots, LINE, Marker, PopText, usePop} from './lib';
import {Owl} from './Owl';

const Logo = () => (
  <svg width={210} height={210} viewBox="0 0 210 210">
    <rect x="8" y="8" width="194" height="194" rx="56" fill={C.hill} {...LINE} />
    <circle cx="70" cy="92" r="35" fill="#fff" /><circle cx="140" cy="92" r="35" fill="#fff" />
    <circle cx="74" cy="94" r="16" fill={C.ink} /><circle cx="136" cy="94" r="16" fill={C.ink} />
    <path d="M105 108 L120 124 L105 146 L90 124 Z" fill={C.accent} />
    <path d="M52 162 L74 178 L158 150" fill="none" stroke={C.accent} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Ending = ({narration}: {narration: boolean}) => {
  const f = useCurrentFrame();
  const pop = usePop();
  const cta = pop(80, 12, 180);
  const press = interpolate(f, [112, 116, 122], [1, 0.92, 1], clamp);
  const owl = pop(30, 13, 130);
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Dots color={C.accent + '55'} />
      <div style={{position: 'absolute', left: 1330, top: 460 + (1 - owl) * 700, transform: `rotate(${4 + Math.sin(f / 9) * 1.5}deg)`, transformOrigin: '50% 100%'}}>
        <Owl width={520} mood={f > 82 ? 'smile' : 'happy'} left={4} right={-120 + Math.sin(f / 3.2) * 16} look={-16} />
      </div>
      <div style={{position: 'absolute', left: -200, top: 900, width: 2700, height: 900, borderRadius: '50%', background: C.hill, borderTop: `11px solid ${C.ink}`}} />
      <div style={{position: 'absolute', left: 150, top: 150, display: 'flex', alignItems: 'center', gap: 44}}>
        <div style={{transform: `scale(${pop(6, 11, 180)}) rotate(${(1 - pop(6, 11, 180)) * -90}deg)`}}><Logo /></div>
        <PopText text={COPY.service} start={12} size={168} />
      </div>
      <div style={{position: 'absolute', left: 160, top: 420, fontSize: 74, whiteSpace: 'nowrap'}}>
        <Marker start={48} /><span style={{position: 'relative'}}><PopText text={COPY.tagline} start={34} size={76} step={1} /></span>
      </div>
      <div style={{position: 'absolute', left: 150, top: 610, height: 178, padding: '0 64px', display: 'flex', alignItems: 'center', gap: 30, background: C.accent, border: `11px solid ${C.ink}`, borderRadius: 100, boxShadow: `14px 14px 0 ${C.hillDark}`, fontSize: 84, whiteSpace: 'nowrap',
        transform: `scale(${cta * press * (1 + (f > 124 ? Math.sin((f - 124) / 5) * 0.015 : 0))})`}}>
        {COPY.cta}<svg width={56} height={70} viewBox="0 0 56 70"><path d="M12 10 L42 35 L12 60" fill="none" {...LINE} strokeWidth={14} /></svg>
      </div>
      <div style={{position: 'absolute', left: 420, bottom: 30, fontSize: 28, lineHeight: 1.45, color: '#fff'}}>{COPY.credit}{narration && <><br />{COPY.creditVoice}</>}</div>
    </AbsoluteFill>
  );
};
