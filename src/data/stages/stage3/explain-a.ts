import type { ExplainScene } from "@/data/types";
import { CASH_CHANGE, NET_INCOME_47, RETAINED_BRIDGE, YATAI, YATAI_DEPRECIATION } from "./figures";

const fmt = (n: number) => n.toLocaleString("ja-JP");

/** 核心① P/Lの利益は、B/Sの右側に積み上がる */
export const explainLink: ExplainScene = {
  kind: "explain",
  id: "s3-link",
  eyebrow: "核心① ／ P/LとB/Sのつながり",
  title: "利益は、B/Sの右側に積み上がる",
  blocks: [
    {
      type: "p",
      text: "P/Lのいちばん下の当期純利益は、決算のたびに、B/Sの利益剰余金に足されます。かわせみ精工の第47期で確かめてみましょう。",
    },
    {
      type: "bridge",
      title: "かわせみ精工の利益剰余金",
      unit: "万円",
      start: RETAINED_BRIDGE.start,
      steps: RETAINED_BRIDGE.steps,
      end: RETAINED_BRIDGE.end,
    },
    {
      type: "callout",
      tone: "point",
      title: "P/LとB/Sは、ここでつながっている",
      text: "1年間の動画（P/L）の結末が、決算日の写真（B/S）の右下に書き足される。だから、2つの表は別々のものではありません。**P/Lは、B/Sの純資産が1年でどれだけ増えたかの「理由の説明書」**でもあるのです。",
    },
    {
      type: "callout",
      tone: "warn",
      title: "でも、積み上がるのは「右側」",
      text: `利益剰余金はB/Sの右側、つまり**お金の集め方**の側です。「利益で集めたお金が${fmt(NET_INCOME_47)}万円ある」とは言えても、それが**今も現金のまま残っているか**は、右側を見ても分かりません。集めたお金が何に形を変えたかは、左側を見るしかないのです。`,
    },
    {
      type: "callout",
      tone: "why",
      title: "なぜ、ここが大事なの？",
      text: `社長の「利益が${fmt(NET_INCOME_47)}万円あるのに、通帳は${fmt(CASH_CHANGE)}万円しか増えていない」の答えは、ここにあります。**利益は、現金のほかに、機械にも、売掛金にも、在庫にも、借金の返済にも姿を変える**。その行き先を追いかけるのが、C/Fの仕事です。`,
    },
    {
      type: "mentor",
      text: "利益は「増えたお金の理由」、C/Fは「お金の行き先」。この2つを分けて考えるのが、今日のいちばんのコツだよ。",
    },
  ],
};

/** 核心② 家計のC/F：お金の出入りを、理由で3つに分ける */
export const explainHomeCF: ExplainScene = {
  kind: "explain",
  id: "s3-home-cf",
  eyebrow: "核心② ／ 3つの区分",
  title: "お金の出入りを、理由で3つに分ける",
  blocks: [
    {
      type: "p",
      text: "1年分の通帳を眺めると、給料、家賃、車の購入、ローンの返済…と、いろいろな出入りが日付順に並んでいます。このままでは、お金が増えた理由も減った理由も分かりません。そこで、出入りを**理由**で3つの箱に分けます。",
    },
    {
      type: "cards",
      items: [
        {
          emoji: "💼",
          title: "営業",
          sub: "ふだんの暮らし・本業",
          text: "給料が入り、生活費が出ていく。会社なら、売上の入金と、材料・人件費・税金の支払い。**本業がお金を生む力**。",
          tone: "sea",
        },
        {
          emoji: "🚗",
          title: "投資",
          sub: "長く使うものの売り買い",
          text: "車や家を買う・売る。会社なら、機械や工場、土地の売り買い。**未来のためのお金の使い方**。",
          tone: "sky",
        },
        {
          emoji: "🏦",
          title: "財務",
          sub: "借りる・返す",
          text: "ローンを借りる・返す。会社なら、借入や返済、株主への配当。**足りないお金の集め方と、返し方**。",
          tone: "coral",
        },
      ],
    },
    {
      type: "callout",
      tone: "example",
      title: "健康な家計の形",
      text: "給料で生活費をまかなって余りが出て（営業がプラス）、その余りで車を買い（投資がマイナス）、ローンを少しずつ返す（財務がマイナス）。**営業で生んだお金で、投資と返済をまかなえている**のが、いちばん安心できる形です。",
    },
    {
      type: "callout",
      tone: "why",
      title: "なぜ、理由で分けるの？",
      text: "同じ「お金が100万円増えた」でも、給料の余りで増えたのか、ローンを借りて増えたのか、車を売って増えたのかで、意味がまるで違います。借りて増えたお金は、いずれ返さなければなりません。**増えた・減ったの理由を分けると、その増え方が続くものかどうかが見える**のです。",
    },
  ],
};

/** 核心③ 利益とお金がずれる3つの理由（たい焼き屋さん） */
export const explainGap: ExplainScene = {
  kind: "explain",
  id: "s3-gap",
  eyebrow: "核心③ ／ ずれる理由",
  title: "利益とお金がずれる、3つの理由",
  blocks: [
    {
      type: "p",
      text: "では、利益とお金はなぜずれるのでしょう。駅前のたい焼き屋さんで考えてみます。お店は最近、近くの会社にもたい焼きを納めるようになりました。",
    },
    {
      type: "cards",
      items: [
        {
          emoji: "🧾",
          title: "売ったのに、入金がまだ",
          sub: "売掛金",
          text: "会社への納品分は、月末にまとめて請求して、入金は翌月。**P/Lでは売った月に売上になるのに、お金はまだ入っていない**。",
          tone: "coral",
        },
        {
          emoji: "📦",
          title: "仕入れたのに、まだ売れていない",
          sub: "在庫",
          text: "あんこと粉を多めに買い置きした。**お金はもう払ったのに、売れるまでは費用にならない**（在庫として左側に残る）。",
          tone: "lantern",
        },
        {
          emoji: "🛠️",
          title: "払った年と、費用にする年がずれる",
          sub: "減価償却",
          text: `${YATAI.price}万円の屋台を、${YATAI.years}年使うつもりで買った。**お金は買ったときに一度に出ていく**のに、費用は${YATAI.years}年に分けて、毎年少しずつ計上する。`,
          tone: "sky",
        },
      ],
    },
    {
      type: "drill",
      question: `${YATAI.price}万円の屋台を${YATAI.years}年使います。毎年、同じ額ずつ費用にするとき、1年あたりの**減価償却費**はいくらでしょう？`,
      given: [
        { label: "屋台の値段", value: `${YATAI.price}万円` },
        { label: "使う年数", value: `${YATAI.years}年` },
      ],
      answer: YATAI_DEPRECIATION,
      unit: "万円",
      hint: "買った値段 ÷ 使う年数 です。",
      explanation: `${YATAI.price} ÷ ${YATAI.years} ＝ **${YATAI_DEPRECIATION}万円**。買った年は、お金が${YATAI.price}万円出ていくのに、費用は${YATAI_DEPRECIATION}万円だけ。2年目から5年目は、お金は出ていかないのに、毎年${YATAI_DEPRECIATION}万円が費用になります。どちらの年も、利益とお金がずれます。`,
    },
    {
      type: "callout",
      tone: "why",
      title: "なぜ、わざわざ分けて費用にするの？",
      text: "屋台は5年間、毎年のもうけを生み出します。買った年に300万円を全部費用にすると、その年だけ大赤字、残りの4年は実際より大もうけに見えてしまう。**使う年数に費用を分けるのは、毎年の「本当のもうけ」を正しく見せるため**です。その代わり、利益とお金のタイミングがずれるのです。",
    },
    {
      type: "mentor",
      mood: "think",
      text: "売掛金、在庫、減価償却。この3つで、利益とお金のずれの大部分は説明できる。次は、かわせみ精工で実際に確かめよう。",
    },
  ],
};
