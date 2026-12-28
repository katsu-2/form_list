import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {C, COPY, T} from './theme';
import {Burst, clamp, Dots, ease, Marker, PopText, Receipt, usePop} from './lib';
import {Owl} from './Owl';

export const Opening = () => {
  const f = useCurrentFrame();
  const pop = usePop();
  const shift = pop(T.shift, 15, 130);
  const mix = (a: number, b: number) => a + (b - a) * shift;
  const rise = pop(T.owl, 13, 140);
  const t = f - T.owl;
  const damp = (d: number, w: number) => (t < 0 ? 0 : Math.exp(-t / d) * Math.cos(t / w));
  const squash = damp(8, 2.4) * 0.16 + Math.sin(f / 7) * 0.008;
  const wing = pop(T.receipt, 9, 170);
  const z = ease(f, T.zoom, T.zoom + 10, 0, 1, Easing.in(Easing.cubic));
  const wind = interpolate(f, [T.zoom - 6, T.zoom, T.zoom + 3], [0, 1, 0], clamp);
  const rs = wing * (1 - wind * 0.14) * (1 + z * 12);
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Dots color={C.accent + '55'} />
      <div style={{position: 'absolute', left: 1225, top: 310, transformOrigin: '50% 100%', transform: `translateY(${(1 - rise) * 860}px) scale(${1 + squash}, ${1 - squash})`}}>
        <Owl ear={damp(9, 2.2) * 26} left={wing * 128 + Math.sin(f / 5) * 2 * wing} right={-18 + (t > 22 ? Math.sin((t - 22) / 3.2) * 9 : 0)} />
      </div>
      <div style={{position: 'absolute', left: -200, top: 850 + (1 - pop(T.shift, 14, 120)) * 300, width: 2700, height: 900, borderRadius: '50%', background: C.hill, borderTop: `11px solid ${C.ink}`}} />
      <div style={{position: 'absolute', left: mix(960, 545), top: mix(500, 300), transform: `translate(-50%, -50%) scale(${mix(1.3, 0.95)})`, whiteSpace: 'nowrap', textAlign: 'center'}}>
        <div><PopText text={COPY.line1} start={T.line1} size={104} /></div>
        <div style={{position: 'relative', display: 'inline-block'}}>
          <Marker start={T.line2 + 12} />
          <span style={{position: 'relative'}}><PopText text={COPY.line2} start={T.line2} size={128} /></span>
        </div>
      </div>
      <div style={{position: 'absolute', left: 545, top: 655, transform: `translate(-50%, -50%) rotate(-3deg) scale(${pop(T.badge, 13, 190)})`,
        background: C.accent, border: `11px solid ${C.ink}`, borderRadius: 48, padding: '18px 52px 26px', boxShadow: `14px 14px 0 ${C.hillDark}`, whiteSpace: 'nowrap', textAlign: 'center'}}>
        <div style={{fontSize: 54, lineHeight: 1.2}}>{COPY.badgeSmall}</div>
        <PopText text={COPY.badgeBig} start={T.badge + 4} size={112} step={2} />
      </div>
      <Burst start={T.receipt + 3} x={1230} y={535} r={210} color={C.hill} />
      <div style={{position: 'absolute', left: 1110 - 270 * z, top: 370 + 5 * z, transform: `rotate(${(-12 + Math.sin(f / 5) * 2) * (1 - z)}deg) scale(${rs})`}}>
        <Receipt fade={interpolate(z, [0, 0.35], [1, 0], clamp)} />
      </div>
    </AbsoluteFill>
  );
};
