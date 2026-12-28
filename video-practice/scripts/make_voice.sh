#!/bin/bash
# 仮ナレーションを作る。使い方: scripts/make_voice.sh <声のファイル.htsvoice>
# 本番は public/voice/ の同じ名前のwavを、声優やVOICEVOXの音声に差し替える
set -e
cd "$(dirname "$0")/.."; mkdir -p public/voice
say() { # 名前 速さ 文
  echo "$3" | open_jtalk -x /var/lib/mecab/dic/open-jtalk/naist-jdic -m "$VOICE" -r "$2" -fm 1 -jf 1.3 -a 0.55 -ow /tmp/v.wav
  ffmpeg -v error -y -i /tmp/v.wav -af "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,highpass=f=90,loudnorm=I=-17:TP=-2,aresample=48000" -ac 1 "public/voice/$1.wav"
  echo "$1 $(ffprobe -v error -show_entries format=duration -of csv=p=0 public/voice/$1.wav)"
}
VOICE=$1
say 1a 1.1 "とるだけで、経費精算おわり。"
say 1b 1.05 "だから、早く帰れる。"
say 2a 1.1 "レシートの山。"
say 2b 1.1 "入力ミスで、やり直し。"
say 2c 1.1 "月末は、いつも残業。"
say 3a 1.1 "ホーホー精算なら、レシートをとるだけ。"
say 3b 1.1 "金額も日付も、自動で入力。"
say 3c 1.1 "あとは、申請ボタンを押すだけです。"
say 4a 1.1 "月末の作業が、ぐっと短く。"
say 5a 1.05 "経費精算は、ホーホー精算。"
say 5b 1.1 "まずは無料で、お試しください。"
