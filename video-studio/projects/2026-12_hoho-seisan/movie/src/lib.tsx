import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT} from './theme';

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const LINE = {stroke: C.ink, strokeWidth: 11, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
export const ease = (f: number, a: number, b: number, from = 0, to = 1, e = Easing.out(Easing.cubic)) =>
  interpolate(f, [a, b], [from, to], {...clamp, easing: e});

/** start から弾んで 0→1 になる値 */
export const usePop = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (start: number, damping = 12, stiffness = 180) => spring({frame: f - start, fps, config: {damping, stiffness}});
};

/** 1文字ずつ弾んで出る */
export const PopText: React.FC<{text: string; start: number; size: number; step?: number}> = ({text, start, size, step = 2}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <span style={{display: 'inline-flex', fontSize: size, lineHeight: 1.15, whiteSpace: 'nowrap'}}>
      {[...text].map((c, i) => {
        const p = spring({frame: f - start - i * step, fps, config: {damping: 13, stiffness: 210, mass: 0.7}});
        return <span key={i} style={{display: 'inline-block', transformOrigin: '50% 90%', opacity: p > 0.02 ? 1 : 0,
          transform: `translateY(${(1 - p) * 45}px) scale(${p}) rotate(${(1 - p) * -14}deg)`}}>{c}</span>;
      })}
    </span>
  );
};

export const Marker: React.FC<{start: number; color?: string}> = ({start, color = C.accent}) => (
  <div style={{position: 'absolute', left: -14, right: -14, bottom: 8, height: 46}}>
    <div style={{width: `${ease(useCurrentFrame(), start, start + 9, 0, 100)}%`, height: '100%', background: color, borderRadius: 23}} />
  </div>
);

export const Receipt: React.FC<{fade?: number; width?: number}> = ({fade = 1, width = 240}) => (
  <svg viewBox="0 0 240 330" width={width} height={width * 1.375} style={{overflow: 'visible', display: 'block'}}>
    <path d="M8 8 H232 V308 L204 288 L176 308 L148 288 L120 308 L92 288 L64 308 L36 288 L8 308 Z"
      fill={C.paper} stroke={C.ink} strokeWidth={10} strokeLinejoin="round" />
    <g opacity={fade}>
      <text x="120" y="98" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="76" fill={C.hill}>¥</text>
      {[136, 172, 208].map((y, i) => (
        <g key={y} stroke={i === 2 ? C.accent : C.ink} strokeWidth={11} strokeLinecap="round">
          <path d={`M44 ${y} H${i === 1 ? 118 : 136}`} /><path d={`M168 ${y} H196`} />
        </g>
      ))}
    </g>
  </svg>
);

export const Burst: React.FC<{start: number; x: number; y: number; r: number; color: string; n?: number}> = ({start, x, y, r, color, n = 12}) => {
  const f = useCurrentFrame() - start;
  if (f < 0 || f > 13) return null;
  const head = ease(f, 0, 10), tail = ease(f, 3, 13);
  return <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible'}} width={1} height={1}>
    {Array.from({length: n}, (_, i) => {
      const a = (i / n) * Math.PI * 2;
      const p = (k: number) => `${Math.cos(a) * r * (1 + k * 0.5)} ${Math.sin(a) * r * (1 + k * 0.5)}`;
      return <path key={i} d={`M${p(tail)} L${p(head)}`} stroke={color} strokeWidth={12} strokeLinecap="round" />;
    })}
  </svg>;
};

export const Check: React.FC<{size: number; start: number; bg?: string}> = ({size, start, bg = C.hill}) => {
  const off = ease(useCurrentFrame(), start, start + 8, 1, 0);
  return <svg width={size} height={size} viewBox="0 0 420 420" style={{display: 'block'}}>
    <circle cx="210" cy="210" r="196" fill={bg} stroke={C.ink} strokeWidth={14} />
    <path d="M118 216 L186 284 L308 148" pathLength={1} strokeDasharray="1 2" strokeDashoffset={off}
      opacity={off < 0.99 ? 1 : 0} fill="none" stroke="#fff" strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
};

/** 斜めの帯が横切って場面を切り替える。at の瞬間に画面が完全に隠れる */
export const Wipe: React.FC<{at: number; colors: [string, string]}> = ({at, colors}) => {
  const f = useCurrentFrame();
  if (Math.abs(f - at) > 16) return null;
  return <>{colors.map((c, i) => {
    const x = interpolate(f - (i ? 0 : -3), [at - 11, at, at + 11], [-3000, 0, 3000], clamp);
    return <div key={c} style={{position: 'absolute', left: -440, top: -20, width: 2800, height: 1120, background: c, transform: `translateX(${x}px) skewX(-16deg)`}} />;
  })}</>;
};

export const Dots: React.FC<{color: string}> = ({color}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', inset: 0, backgroundImage: `radial-gradient(${color} 5px, transparent 5.5px)`, backgroundSize: '60px 60px', backgroundPosition: `${f * 0.6}px ${f * 0.6}px`}} />;
};
