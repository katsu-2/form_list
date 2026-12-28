import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, T} from './theme';

/** オリジナルキャラ。耳・羽・目が別パーツなので個別に動かせる */
export const Owl = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f - T.owl;
  const blink = f >= 79 && f <= 82 ? 0.1 : 1;
  // 耳は体より遅れて揺れる
  const ear = t < 0 ? 0 : Math.exp(-t / 9) * Math.sin(t / 2.2) * 26;
  const wingUp = spring({frame: f - T.receipt, fps, config: {damping: 9, stiffness: 170}});
  const wing = interpolate(wingUp, [0, 1], [0, 128]) + Math.sin(f / 5) * 2 * wingUp;
  const wave = t > 22 ? Math.sin((t - 22) / 3.2) * 9 : 0;
  const s = {stroke: C.ink, strokeWidth: 11, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
  return (
    <svg viewBox="-40 0 680 760" width={680} height={760} style={{overflow: 'visible'}}>
      {/* 羽(奥側から) */}
      <g transform={`rotate(${wing} 128 400)`}>
        <path d="M128 370 C60 400 30 480 52 570 C110 560 160 500 165 420 Z" fill={C.bodyDark} {...s} />
      </g>
      <g transform={`rotate(${-18 + wave} 472 400)`}>
        <path d="M472 370 C540 400 570 480 548 570 C490 560 440 500 435 420 Z" fill={C.bodyDark} {...s} />
      </g>
      {/* 耳 */}
      <g transform={`rotate(${ear} 175 170)`}>
        <path d="M128 215 L122 62 L262 138 Z" fill={C.bodyDark} {...s} />
      </g>
      <g transform={`rotate(${-ear} 425 170)`}>
        <path d="M472 215 L478 62 L338 138 Z" fill={C.bodyDark} {...s} />
      </g>
      {/* 体 */}
      <path d="M300 112 C440 112 502 210 502 350 C502 560 460 760 300 760 C140 760 98 560 98 350 C98 210 160 112 300 112 Z" fill={C.body} {...s} />
      <path d="M300 430 C400 430 425 500 415 600 C405 700 365 760 300 760 C235 760 195 700 185 600 C175 500 200 430 300 430 Z" fill={C.belly} />
      {/* 顔 */}
      <circle cx="212" cy="285" r="84" fill={C.belly} {...s} />
      <circle cx="388" cy="285" r="84" fill={C.belly} {...s} />
      {[222, 378].map((x) => (
        <g key={x} transform={`translate(${x} 288) scale(1 ${blink})`}>
          <ellipse rx="29" ry="35" fill={C.ink} />
          <circle cx="-9" cy="-13" r="10" fill="#fff" />
        </g>
      ))}
      <path d="M300 312 L329 342 Q300 392 271 342 Z" fill={C.accent} {...s} />
      <ellipse cx="146" cy="382" rx="25" ry="15" fill="#FF6F61" opacity=".55" />
      <ellipse cx="454" cy="382" rx="25" ry="15" fill="#FF6F61" opacity=".55" />
      {/* ネクタイ */}
      <path d="M276 432 L324 432 L314 468 L286 468 Z" fill={C.hill} {...s} />
      <path d="M286 468 L314 468 L334 580 L300 614 L266 580 Z" fill={C.hill} {...s} />
    </svg>
  );
};
