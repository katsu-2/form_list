import '@fontsource/zen-maru-gothic/900.css';
import {useEffect, useState} from 'react';
import {
  AbsoluteFill, Audio, Easing, continueRender, delayRender, cancelRender,
  interpolate, spring, staticFile, useCurrentFrame, useVideoConfig,
} from 'remotion';
import {C, COPY, T} from './theme';
import {Owl} from './Owl';

const FONT = '"Zen Maru Gothic"';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const useFont = () => {
  const [handle] = useState(() => delayRender('font'));
  useEffect(() => {
    document.fonts.load(`900 100px ${FONT}`, Object.values(COPY).join('') + '¥')
      .then(() => continueRender(handle)).catch(cancelRender);
  }, [handle]);
};

/** 1文字ずつ弾んで出る */
const PopText: React.FC<{text: string; start: number; size: number; step?: number}> = ({text, start, size, step = 2}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <span style={{display: 'inline-flex', fontSize: size, lineHeight: 1.15}}>
      {[...text].map((c, i) => {
        const p = spring({frame: f - start - i * step, fps, config: {damping: 13, stiffness: 210, mass: 0.7}});
        return (
          <span key={i} style={{display: 'inline-block', transformOrigin: '50% 90%', opacity: p > 0.02 ? 1 : 0,
            transform: `translateY(${(1 - p) * 45}px) scale(${p}) rotate(${(1 - p) * -14}deg)`}}>{c}</span>
        );
      })}
    </span>
  );
};

const Marker: React.FC<{start: number}> = ({start}) => {
  const f = useCurrentFrame();
  const w = interpolate(f, [start, start + 9], [0, 100], {...clamp, easing: Easing.out(Easing.cubic)});
  return <div style={{position: 'absolute', left: -14, right: -14, bottom: 8, height: 46}}>
    <div style={{width: `${w}%`, height: '100%', background: C.accent, borderRadius: 23}} />
  </div>;
};

const Receipt: React.FC<{fade: number}> = ({fade}) => (
  <svg viewBox="0 0 240 330" width={240} height={330} style={{overflow: 'visible', display: 'block'}}>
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

const Burst: React.FC<{start: number; x: number; y: number; r: number; color: string; n?: number}> = ({start, x, y, r, color, n = 12}) => {
  const f = useCurrentFrame() - start;
  if (f < 0 || f > 13) return null;
  const head = interpolate(f, [0, 10], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const tail = interpolate(f, [3, 13], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  return <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible'}} width={1} height={1}>
    {Array.from({length: n}, (_, i) => {
      const a = (i / n) * Math.PI * 2;
      const p = (k: number) => `${Math.cos(a) * r * (1 + k * 0.5)} ${Math.sin(a) * r * (1 + k * 0.5)}`;
      return <path key={i} d={`M${p(tail)} L${p(head)}`} stroke={color} strokeWidth={12} strokeLinecap="round" />;
    })}
  </svg>;
};

export const Opening = () => {
  useFont();
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  // 見出し:中央 → 左上へ
  const shift = spring({frame: f - T.shift, fps, config: {damping: 15, stiffness: 130}});
  const tx = interpolate(shift, [0, 1], [960, 545]);
  const ty = interpolate(shift, [0, 1], [500, 300]);
  const ts = interpolate(shift, [0, 1], [1.3, 0.95]);

  // 丘とキャラ
  const hill = spring({frame: f - T.shift, fps, config: {damping: 14, stiffness: 120}});
  const rise = spring({frame: f - T.owl, fps, config: {damping: 13, stiffness: 140}});
  const t = f - T.owl;
  const squash = t < 0 ? 0 : Math.exp(-t / 8) * Math.cos(t / 2.4) * 0.16;
  const idle = Math.sin(f / 7) * 0.008;

  // レシート:キャラの手元 → 画面全体
  const pop = spring({frame: f - T.receipt, fps, config: {damping: 9, stiffness: 170}});
  const z = interpolate(f, [T.zoom, T.zoom + 10], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
  const wind = interpolate(f, [T.zoom - 6, T.zoom, T.zoom + 3], [0, 1, 0], clamp); // 溜め
  const rx = interpolate(z, [0, 1], [1230, 960]);
  const ry = interpolate(z, [0, 1], [535, 540]);
  const rs = pop * (1 - wind * 0.14) * interpolate(z, [0, 1], [1, 13]);
  const rr = (-12 + Math.sin(f / 5) * 2) * (1 - z);

  const badge = spring({frame: f - T.badge, fps, config: {damping: 13, stiffness: 190}});
  const check = interpolate(f, [T.check, T.check + 7], [1, 0], {...clamp, easing: Easing.out(Easing.cubic)});
  const ring = spring({frame: f - T.check + 2, fps, config: {damping: 10, stiffness: 190}});

  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: FONT, fontWeight: 900, color: C.ink, overflow: 'hidden'}}>
      <AbsoluteFill style={{backgroundImage: `radial-gradient(${C.accent}55 5px, transparent 5.5px)`, backgroundSize: '60px 60px', backgroundPosition: `${f * 0.6}px ${f * 0.6}px`}} />

      <div style={{position: 'absolute', left: 1225, top: 310, transformOrigin: '50% 100%',
        transform: `translateY(${(1 - rise) * 860}px) scale(${1 + squash + idle}, ${1 - squash - idle})`}}>
        <Owl />
      </div>
      <div style={{position: 'absolute', left: -200, top: 850 + (1 - hill) * 300, width: 2700, height: 900, borderRadius: '50%', background: C.hill, borderTop: `11px solid ${C.ink}`}} />

      <div style={{position: 'absolute', left: tx, top: ty, transform: `translate(-50%, -50%) scale(${ts})`, whiteSpace: 'nowrap', textAlign: 'center'}}>
        <div><PopText text={COPY.line1} start={T.line1} size={104} /></div>
        <div style={{position: 'relative', display: 'inline-block'}}>
          <Marker start={T.line2 + 12} />
          <span style={{position: 'relative'}}><PopText text={COPY.line2} start={T.line2} size={128} /></span>
        </div>
      </div>

      <div style={{position: 'absolute', left: 545, top: 655, transform: `translate(-50%, -50%) rotate(-3deg) scale(${badge})`,
        background: C.accent, border: `11px solid ${C.ink}`, borderRadius: 48, padding: '18px 52px 26px', boxShadow: `14px 14px 0 ${C.hillDark}`, whiteSpace: 'nowrap', textAlign: 'center'}}>
        <div style={{fontSize: 54, lineHeight: 1.2}}>{COPY.badgeSmall}</div>
        <PopText text={COPY.badgeBig} start={T.badge + 4} size={112} step={1} />
      </div>
      <Burst start={T.receipt + 3} x={1230} y={535} r={210} color={C.hill} />

      <div style={{position: 'absolute', left: rx - 120, top: ry - 165, transform: `rotate(${rr}deg) scale(${rs})`}}>
        <Receipt fade={interpolate(z, [0, 0.35], [1, 0], clamp)} />
      </div>

      {f >= T.check - 2 && (
        <div style={{position: 'absolute', left: 960, top: 540, transform: `translate(-50%, -50%) scale(${ring})`}}>
          <svg width={420} height={420} viewBox="0 0 420 420" style={{display: 'block'}}>
            <circle cx="210" cy="210" r="196" fill={C.hill} stroke={C.ink} strokeWidth={14} />
            <path d="M118 216 L186 284 L308 148" pathLength={1} strokeDasharray="1 2" strokeDashoffset={check}
              opacity={check < 0.99 ? 1 : 0} fill="none" stroke="#fff" strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      )}
      <Burst start={T.check + 2} x={960} y={540} r={270} color={C.accent} n={16} />
      <Audio src={staticFile('sfx.wav')} />
    </AbsoluteFill>
  );
};
