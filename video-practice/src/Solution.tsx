import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {C, COPY} from './theme';
import {Burst, Check, clamp, Dots, ease, LINE, PopText, Receipt, usePop} from './lib';
import {Owl} from './Owl';

// このシーン内のフレーム。声(3a:12 / 3b:98 / 3c:182)に合わせている
const K = {shot: 72, form: 90, press: 226, done: 234, out: 272};
const STEP_AT = [44, 98, 182];

const Phone = () => {
  const f = useCurrentFrame();
  const pop = usePop();
  const flash = interpolate(f, [K.shot, K.shot + 2, K.shot + 9], [0, 1, 0], clamp);
  const form = ease(f, K.form, K.form + 10);
  const press = interpolate(f, [K.press - 4, K.press, K.press + 5], [1, 0.9, 1], clamp);
  const done = ease(f, K.done, K.done + 8);
  const abs = {position: 'absolute', inset: 0} as const;
  return (
    <div style={{position: 'relative', width: 450, height: 860, background: C.ink, borderRadius: 70, padding: 24, boxSizing: 'border-box', boxShadow: `18px 18px 0 ${C.hillDark}`}}>
      <div style={{position: 'relative', width: '100%', height: '100%', background: C.paper, borderRadius: 50, overflow: 'hidden'}}>
        {/* 1 撮影画面 */}
        <div style={{...abs, background: '#46574F'}}>
          <div style={{position: 'absolute', top: 44, width: '100%', textAlign: 'center', color: '#fff', fontSize: 40}}>{COPY.camera}</div>
          <div style={{position: 'absolute', left: 76, top: 170, transform: `scale(${pop(34, 13, 170)})`}}><Receipt width={250} /></div>
          <svg style={{position: 'absolute', left: 30, top: 130}} width={342} height={430} fill="none">
            {['M8 78 V8 H78', 'M264 8 H334 V78', 'M334 352 V422 H264', 'M78 422 H8 V352'].map((d) => <path key={d} d={d} {...LINE} stroke={C.accent} strokeWidth={13} />)}
            {f > 40 && f < K.shot && <path d={`M20 ${215 + Math.sin((f - 40) / 5) * 170} H322`} {...LINE} stroke={C.accent} strokeWidth={9} />}
          </svg>
          <div style={{position: 'absolute', left: 148, bottom: 60, width: 106, height: 106, borderRadius: 60, background: '#fff', border: `9px solid ${C.accent}`, boxSizing: 'border-box',
            transform: `scale(${interpolate(f, [K.shot - 4, K.shot, K.shot + 5], [1, 0.78, 1], clamp)})`}} />
        </div>
        {/* 2 入力画面 */}
        <div style={{...abs, background: C.bg, transform: `translateX(${(1 - form) * 100}%)`}}>
          <div style={{background: C.hill, color: '#fff', fontSize: 40, height: 116, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{COPY.service}</div>
          {COPY.fields.map(([k, v], i) => {
            const at = 106 + i * 18;
            return <div key={k} style={{position: 'absolute', left: 30, right: 30, top: 146 + i * 142}}>
              <div style={{fontSize: 30, color: C.hillDark, lineHeight: 1.3}}>{k}</div>
              <div style={{height: 78, background: '#fff', border: `7px solid ${f >= at ? C.hill : C.gray}`, borderRadius: 22, padding: '0 20px', fontSize: 44, display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxSizing: 'border-box'}}>
                <span>{v.slice(0, Math.max(0, Math.floor((f - at) / 1.6)))}</span>
                <span style={{transform: `scale(${pop(at + 14, 11, 220)})`}}><Check size={42} start={at + 14} /></span>
              </div>
            </div>;
          })}
          <div style={{position: 'absolute', left: 30, right: 30, bottom: 62, height: 118, borderRadius: 60, background: C.accent, border: `9px solid ${C.ink}`, boxSizing: 'border-box',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 50, transform: `scale(${press * (1 + (f > 182 && f < K.press - 4 ? Math.sin((f - 182) / 3.5) * 0.03 : 0))})`}}>{COPY.submit}</div>
        </div>
        {/* 3 完了画面 */}
        <div style={{...abs, background: C.bg, clipPath: `circle(${done * 130}% at 50% 84%)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 40}}>
          <div style={{transform: `scale(${pop(K.done + 4, 10, 190)})`}}><Check size={230} start={K.done + 8} /></div>
          <div style={{fontSize: 58}}>{COPY.done}</div>
        </div>
        <div style={{...abs, background: '#fff', opacity: flash}} />
      </div>
    </div>
  );
};

export const Solution = () => {
  const f = useCurrentFrame();
  const pop = usePop();
  const enter = pop(6, 14, 130);
  const fly = ease(f, 22, 38, 0, 1, Easing.inOut(Easing.cubic)); // 手元のレシートがスマホへ
  const active = STEP_AT.filter((a) => f >= a).length - 1;
  const tap = ease(f, 200, K.press - 2, 0, 1, Easing.inOut(Easing.cubic));
  const out = ease(f, K.out, 283, 0, 1, Easing.in(Easing.cubic));
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Dots color={C.accent + '55'} />
      <div style={{position: 'absolute', left: -800, top: 915, width: 3500, height: 900, borderRadius: '50%', background: C.hill, borderTop: `11px solid ${C.ink}`}} />
      <Burst start={K.shot + 1} x={730} y={440} r={400} color={C.accent} n={16} />
      <Burst start={K.done + 6} x={730} y={480} r={400} color={C.accent} n={18} />
      <div style={{position: 'absolute', left: 40, top: 480 + (1 - enter) * 700, transform: `scaleX(-1) scaleY(${1 + Math.sin(f / 7) * 0.01})`, transformOrigin: '50% 100%'}}>
        <Owl width={450} left={f < 34 ? 128 : 128 - 100 * ease(f, 34, 44)} right={f > K.done ? -110 + Math.sin(f / 2.5) * 14 : -18} mood={f > K.done ? 'smile' : 'happy'} look={-14} />
      </div>
      <div style={{position: 'absolute', left: 505, top: 100 + (1 - enter) * 1100, transform: `rotate(${(1 - enter) * 12}deg)`}}><Phone /></div>
      {fly < 1 && <div style={{position: 'absolute', left: 385 + 235 * fly, top: 480 + (1 - enter) * 700 - 120 * fly - Math.sin(fly * Math.PI) * 130, transform: `rotate(${12 + 348 * fly}deg) scale(${1 - fly * 0.55})`}}><Receipt width={190} /></div>}
      <div style={{position: 'absolute', left: 1070, top: 88, fontSize: 88, whiteSpace: 'nowrap', color: C.hillDark}}><PopText text={COPY.service} start={14} size={96} /></div>
      {COPY.steps.map((t, i) => {
        const on = i === active;
        const p = pop(STEP_AT[i], 13, 180);
        const past = i < active;
        return <div key={t} style={{position: 'absolute', left: 1070, top: 262 + i * 208, width: 700, height: 160, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 34, padding: '0 32px',
          background: on ? C.accent : '#fff', border: `11px solid ${C.ink}`, borderRadius: 48, boxShadow: on ? `12px 12px 0 ${C.hillDark}` : 'none', transformOrigin: '0 50%',
          opacity: p > 0.02 ? 1 : 0, transform: `translateX(${(1 - p) * 220}px) scale(${on ? 1 : 0.94})`}}>
          <div style={{width: 92, height: 92, borderRadius: 50, background: C.hill, color: '#fff', fontSize: 58, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
            {past ? <Check size={96} start={STEP_AT[i + 1]} /> : i + 1}
          </div>
          <PopText text={t} start={STEP_AT[i] + 3} size={88} />
        </div>;
      })}
      {f > 198 && f < K.done + 4 && <svg style={{position: 'absolute', left: 1000 - 235 * tap, top: 1010 - 165 * tap, overflow: 'visible', transform: `scale(${interpolate(f, [K.press - 4, K.press, K.press + 5], [1, 0.85, 1], clamp)})`}} width={110} height={130} viewBox="0 0 110 130">
        <path d="M34 62 V20 a13 13 0 0 1 26 0 V52 L88 58 q14 4 12 20 L94 122 H44 L14 84 q-6 -14 8 -16 Z" fill="#fff" {...LINE} strokeWidth={9} /></svg>}
      {out > 0 && <div style={{position: 'absolute', left: 730, top: 440, width: 2, height: 2}}>
        <div style={{position: 'absolute', left: -1500, top: -1500, width: 3000, height: 3000, borderRadius: '50%', background: C.hill, transform: `scale(${out})`}} /></div>}
    </AbsoluteFill>
  );
};
