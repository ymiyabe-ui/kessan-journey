import type { StoryScene } from "@/data/types";
import { MARKET_VALUE_47 } from "../../company";
import { BOOK_NET_ASSETS, NORMAL_OPERATING_47, OWNER_RULE_YEARS } from "./figures";

const fmt = (n: number) => n.toLocaleString("ja-JP");

/** 場面1：工場の裏の倉庫。古い機械・先代の土地・保険、そして社長の「2億円にはなるだろう？」 */
export const storyWarehouse: StoryScene = {
  kind: "story",
  id: "s6-warehouse",
  place: "川沿いの工場街 ─ かわせみ精工の裏の倉庫",
  time: "2週間後 午前10:00",
  lines: [
    {
      who: "narrator",
      text: "あおさぎ機工から「来月、買いたい値段と条件をまとめた意向表明書をお出ししたい」と連絡があった。千秋さんと{name}は、そのことを伝えに、かわせみ精工を訪ねた。",
    },
    { who: "owner", text: "そうか、いよいよ値段の話か。…ちょっと、こっちへ来てくれ。" },
    {
      who: "narrator",
      text: "社長が案内したのは、工場の裏の倉庫だった。シートをかぶった古い機械が一台、静かに眠っている。",
    },
    {
      who: "owner",
      text: "去年、新しい機械を入れたときに外したやつだ。まだ動くから、いつか使うかもしれんと思ってな。",
    },
    {
      who: "you",
      mood: "think",
      text: `（固定資産の台帳では、まだ${fmt(MARKET_VALUE_47.idleMachineBook)}万円で載っていた機械だ…）`,
    },
    {
      who: "owner",
      text: "それから、この土地だ。親父が昭和の終わりに買った。今はこのあたりも家が増えて、ずいぶん値上がりしたと聞く。",
    },
    {
      who: "owner",
      text: "保険もある。俺にかけている生命保険で、会社が毎年払ってきた。解約すれば、それなりに戻ってくるはずだ。",
    },
    {
      who: "owner",
      mood: "proud",
      text: `同業の仲間に聞いたら、会社の値段は「純資産に、利益の${OWNER_RULE_YEARS}年分を足す」のが相場だそうだ。うちなら、2億円にはなるだろう？`,
    },
    { who: "you", mood: "surprise", text: "（2億円…！）" },
    {
      who: "mentor",
      mood: "smile",
      text: "社長、大事な数字ですので、土地と保険と、この機械の分も調べてから、根拠と一緒にお持ちしますね。",
    },
    {
      who: "owner",
      mood: "worry",
      text: "ああ、頼む。家内にも、だいたいいくらになるのかと、毎日のように聞かれていてな。",
    },
  ],
};

/** 場面2：打ち合わせ机。1億9,500万円の電卓と、「値段は、いくつかの見方で出して、幅で出す」 */
export const storyDesk: StoryScene = {
  kind: "story",
  id: "s6-desk",
  place: "みなせM&Aアドバイザリー ─ 窓際の打ち合わせ机",
  time: "同じ日 午後3:00",
  lines: [
    { who: "narrator", text: "事務所に戻ると、{name}はさっそく電卓をたたき始めた。" },
    {
      who: "you",
      mood: "smile",
      text: `千秋さん。純資産${fmt(BOOK_NET_ASSETS)}万円に、正常収益力${fmt(NORMAL_OPERATING_47)}万円の${OWNER_RULE_YEARS}年分で${fmt(NORMAL_OPERATING_47 * OWNER_RULE_YEARS)}万円。足すと${fmt(BOOK_NET_ASSETS + NORMAL_OPERATING_47 * OWNER_RULE_YEARS)}万円。社長の2億円に、ほとんど届きます！`,
    },
    {
      who: "mentor",
      mood: "think",
      text: `計算は合ってる。でも、その${fmt(BOOK_NET_ASSETS)}万円は帳簿の値段だよね。それに${fmt(NORMAL_OPERATING_47)}万円は、利息も税金も払う前のもうけ。${OWNER_RULE_YEARS}年分という年数は、誰が決めたのかな。`,
    },
    { who: "you", mood: "think", text: "…同業の仲間の方から聞いた、とおっしゃっていました。" },
    {
      who: "mentor",
      text: "会社の値段に、決まった式はないの。だから、**いくつかの見方で出して、重ねて、幅で出す**。",
    },
    {
      who: "mentor",
      text: "見方は大きく3つ。会社が**持っているもの**を今の値段で数える。似た会社の値段、つまり**相場**と比べる。**将来のお金**から逆算する。中小企業のM&Aでよく使うのは、持っているものに、**稼ぐ力の何年分か**を足す方法だよ。",
    },
    { who: "you", text: "一つの数字で答えたら、だめなんですか？" },
    {
      who: "mentor",
      mood: "smile",
      text: "それを今日、一緒に考えよう。社長の「2億円」も、頭から否定はしない。どこから来た数字かを、ちゃんと確かめるところから始めようね。",
    },
  ],
};
