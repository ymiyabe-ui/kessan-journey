import type { StoryScene } from "@/data/types";

/** 場面1：社長と通帳。「1,260万円は、どこへ消えた？」 */
export const storyPassbook: StoryScene = {
  kind: "story",
  id: "s3-passbook",
  place: "川沿いの工場街 ─ かわせみ精工の事務所",
  time: "翌週 午後4:00",
  lines: [
    {
      who: "narrator",
      text: "事務所の机の上に、銀行の通帳と、第47期の決算書が並んでいる。社長は老眼鏡を額に上げて、二人を待っていた。",
    },
    {
      who: "owner",
      mood: "think",
      text: "先週の話で、借金のことは分かった。だが、もう一つ分からんことがある。",
    },
    {
      who: "owner",
      mood: "worry",
      text: "決算書には、去年の利益は**1,260万円**とある。ところが通帳を見ると、1年で増えた金は**210万円**ぽっちだ。残りの1,000万円以上は、どこへ消えたんだ？",
    },
    { who: "you", mood: "surprise", text: "（たしかに…。利益が出たなら、そのぶん通帳のお金も増えそうなのに）" },
    {
      who: "mentor",
      mood: "smile",
      text: "社長、ご安心ください。お金は消えていません。ただ、**利益とお金は、別の物差し**なんです。",
    },
    {
      who: "owner",
      text: "別の物差し、ねえ。…実はな、それと関係あるかもしれん話がある。取引先の大手メーカーから、来年から**大口の注文**を出したいと言われているんだ。",
    },
    {
      who: "owner",
      mood: "proud",
      text: "今の売上が2割は増える。利益も増える。悪い話じゃないだろう？",
    },
    {
      who: "mentor",
      mood: "think",
      text: "いいお話ですね。ただ、受ける前に、お金の流れだけは確かめさせてください。来週、通帳の謎と一緒にご説明します。",
    },
  ],
};

/** 場面2：事務所で、C/Fを組み立てる */
export const storyBuildCF: StoryScene = {
  kind: "story",
  id: "s3-build",
  place: "みなせM&Aアドバイザリー ─ 窓際の打ち合わせ机",
  time: "同じ日 午後6:00",
  lines: [
    {
      who: "you",
      mood: "think",
      text: "千秋さん、決算書のファイルを全部めくったんですけど、キャッシュフロー計算書が見当たりません。",
    },
    {
      who: "mentor",
      mood: "smile",
      text: "いいところに気づいたね。上場していない中小企業には、C/Fを作る決まりがないの。だから、ないことのほうが多い。",
    },
    { who: "you", mood: "worry", text: "えっ。じゃあ、お金の流れは分からないんですか？" },
    {
      who: "mentor",
      mood: "proud",
      text: "分かるよ。**P/LとB/Sが2期分あれば、C/Fは組み立てられる**。今日はそれを一緒にやってみよう。",
    },
    {
      who: "mentor",
      text: "その前に、大事な前提を一つ。P/Lの利益は、B/Sのどこに行くと思う？",
    },
    { who: "you", mood: "think", text: "利益…。先週の「利益剰余金」ですか？" },
    { who: "mentor", mood: "smile", text: "正解。そこから始めよう。" },
  ],
};
