// 色と文言はここ、時間は timeline.json を直せば全体に反映される
export const C = {
  bg: '#FFF3DC', hill: '#1F8A70', hillDark: '#17705B', accent: '#FFC145',
  body: '#F28C5B', bodyDark: '#D96F3F', belly: '#FFE6C7',
  paper: '#FFFFFF', ink: '#25332E', night: '#2C4A5A', nightDark: '#22394A', red: '#E4572E', gray: '#D9DED9',
};
export const FONT = '"Zen Maru Gothic"';
export const COPY = {
  line1: '撮るだけで', line2: '経費精算おわり', badgeSmall: 'だから', badgeBig: '早く帰れる！',
  pains: ['レシートの山', '入力ミスでやり直し', '月末はいつも残業'],
  service: 'ホーホー精算',
  steps: ['撮るだけ', '自動で入力', '押して申請'],
  fields: [['金額', '¥1,280'], ['日付', '12月18日'], ['科目', '交通費']],
  submit: '申請する', done: '申請完了！', camera: 'レシートを撮影',
  effectTitle: '月末の作業が', effectBig: 'ぐっと短く！', before: 'これまで', after: '導入後', hour: '時間',
  tagline: '撮るだけで、経費精算おわり。', cta: 'まずは無料でお試し',
  note: '※数値は架空の設定です',
  credit: '※架空のサービスの制作サンプルです',
  creditVoice: '音声：HTS Voice "Mei" © Nagoya Institute of Technology（CC BY 3.0）',
};
export const ALL_TEXT = JSON.stringify(COPY) + '0123456789¥';
// 冒頭シーンの動き(フレーム)
export const T = {line1: 3, line2: 18, shift: 54, owl: 56, receipt: 63, badge: 70, zoom: 119};
