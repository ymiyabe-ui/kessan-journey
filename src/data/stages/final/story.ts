import type { StoryScene } from "@/data/types";
import { formatManYen } from "../../../lib/pl";
import { PROPOSED_HIGH, PROPOSED_LOW } from "./figures";

const proposed = `${formatManYen(PROPOSED_LOW).replace(/円$/, "")}〜${formatManYen(PROPOSED_HIGH)}`;

/** 場面1：あおさぎ機工から、役員会の段取りと「役員から出そうな6つの質問」が届く */
export const storyRequest: StoryScene = {
  kind: "story",
  id: "f-request",
  place: "水瀬町 ─ みなせM&Aアドバイザリー",
  time: "役員会の10日前 午前9:30",
  lines: [
    {
      who: "narrator",
      text: "意向表明書が届いて2週間。あおさぎ機工の担当者から、千秋さんあてにメールが届いた。",
    },
    { who: "mentor", mood: "smile", text: "{san}、読んでみて。" },
    {
      who: "narrator",
      text: "『来週の当社の役員会で、かわせみ精工さんについてご説明をお願いいたします。議題は、基本合意に進み、会社の中身を詳しく調べる段階（DD）に入るかどうかです。役員会は30分。ご説明は3分ほどで、残りは質疑にあてます。役員から出そうな質問を、下にまとめておきます』",
    },
    {
      who: "narrator",
      text: "メールの下には、6つの質問が並んでいた。純利益の伸び、利益が増えない理由、大口の注文とお金、社長が抜けたあとの稼ぐ力、借金と保証。そして、値段。",
    },
    { who: "you", mood: "surprise", text: "3分…。6つの章で読んできたことを、全部3分で？" },
    {
      who: "mentor",
      text: "役員の人たちは、かわせみ精工の決算書を初めて見るの。3分で知りたいのは、**「この会社を迎えて、大丈夫か」**。それだけだよ。",
    },
    { who: "mentor", mood: "smile", text: "それとね。今回は、{san}が話す番。私は隣で聞いてる。" },
    { who: "you", mood: "surprise", text: "わ、私がですか！" },
    {
      who: "mentor",
      mood: "proud",
      text: "6つの章で、全部読んできたでしょう。あとは、相手が判断に使える形に並べるだけ。",
    },
  ],
};

/** 場面2：社長の3つの心配（悪いところまで言うのか・値段の幅を言うのか・職人のこと）。答えはまだ出さない */
export const storyOwner: StoryScene = {
  kind: "story",
  id: "f-owner",
  place: "川沿いの工場街 ─ かわせみ精工の事務所",
  time: "同じ日 午後2:00",
  lines: [
    {
      who: "narrator",
      text: "役員会のことを伝えに、二人はかわせみ精工を訪ねた。事務所の窓の向こうから、旋盤の回る音が聞こえる。",
    },
    { who: "owner", mood: "think", text: "役員会か。…向こうのお偉いさんたちに、うちの何を話すんだ？" },
    { who: "you", text: "3期分の決算書から、会社の今の状態と、値段の根拠をお話しします。" },
    {
      who: "owner",
      mood: "worry",
      text: "悪いところまで言うのか？ 粗利が下がっていることも、退職金のことも。",
    },
    {
      who: "owner",
      mood: "worry",
      text: `それに、値段のことを聞かれたら、どう答える。先月の、${proposed}という話をするのか？`,
    },
    { who: "you", mood: "think", text: "（…あの幅を、そのまま話していいんだろうか）" },
    {
      who: "owner",
      text: "あとな。数字の話もいいが、うちの職人たちのことは、ちゃんと伝えてくれ。あいつらの腕が、この会社の全部なんだ。",
    },
    {
      who: "mentor",
      text: "社長、3つとも大事なお話です。{name}と一緒に答えを用意して、役員会の前にお見せしますね。",
    },
    { who: "owner", mood: "smile", text: "頼んだぞ。" },
  ],
};
