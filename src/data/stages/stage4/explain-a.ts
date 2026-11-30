import type { ExplainScene } from "@/data/types";
import { KAWASEMI_PL_LIST, PERIODS } from "../../company";
import { formatManYen } from "../../../lib/pl";
import {
  CHAIN,
  CHAIN_MARGIN,
  CURRENT_RATIOS,
  DEBT,
  EQUITY_RATIOS,
  GROSS_AT_45_MARGIN,
  GROSS_GAP_47,
  GROSS_MARGINS,
  HOME,
  HOME_EQUITY_RATIO,
  OPERATING_MARGINS,
  SAFETY_ROWS,
  T47,
  TAIYAKI,
  TAIYAKI_MARGIN,
  pct1,
} from "./figures";

const fmt = (n: number) => n.toLocaleString("ja-JP");
const pct0 = (n: number) => `${Math.round(n)}%`;
const sales47 = KAWASEMI_PL_LIST[2].sales;
const gross47 = sales47 - KAWASEMI_PL_LIST[2].cogs;
const op47 = gross47 - KAWASEMI_PL_LIST[2].sga;

/** 核心① 金額ではなく、率で比べる */
export const explainRatio: ExplainScene = {
  kind: "explain",
  id: "s4-ratio",
  eyebrow: "核心① ／ 率で比べる",
  title: "金額ではなく、率で比べる",
  blocks: [
    {
      type: "p",
      text: `第1章の、駅前のたい焼き屋さんを覚えていますか。売上${fmt(TAIYAKI.sales)}万円で、営業利益は${fmt(TAIYAKI.operating)}万円でした。駅ビルには同じたい焼きのチェーン店があって、売上${fmt(CHAIN.sales)}万円・営業利益${fmt(CHAIN.operating)}万円です。本業で上手に稼いでいるのは、どちらでしょう？`,
    },
    {
      type: "compare",
      left: {
        label: "駅前のたい焼き屋さん",
        emoji: "🐟",
        items: [`売上 ${fmt(TAIYAKI.sales)}万円`, `営業利益 ${fmt(TAIYAKI.operating)}万円`, `100円売ると、${TAIYAKI_MARGIN}円残る`],
        note: `営業利益率 ${pct0(TAIYAKI_MARGIN)}`,
      },
      right: {
        label: "駅ビルのチェーン店",
        emoji: "🏬",
        items: [`売上 ${fmt(CHAIN.sales)}万円`, `営業利益 ${fmt(CHAIN.operating)}万円`, `100円売ると、${CHAIN_MARGIN}円残る`],
        note: `営業利益率 ${pct0(CHAIN_MARGIN)}`,
      },
      caption: `金額ではチェーン店が${CHAIN.operating / TAIYAKI.operating}倍。でも率では、駅前のお店が${TAIYAKI_MARGIN / CHAIN_MARGIN}倍`,
    },
    {
      type: "formula",
      parts: [
        { label: "見たい数字", sub: "営業利益など" },
        { label: "物差しの数字", sub: "売上高など" },
        { label: "指標（率）" },
      ],
      ops: ["÷", "＝"],
      caption: "× 100 で％にする。大きさの違いを消して比べるための道具",
    },
    {
      type: "callout",
      tone: "why",
      title: "なぜ、率にするのか",
      text: "金額は、会社の大きさに引っぱられます。売上が10倍の会社は、利益も大きくて当たり前。**率にすると大きさの違いが消えて、中身の良し悪しが見えてきます**。大きさの違う2社だけでなく、売上の伸びた同じ会社の、今年と3年前を比べるときにも役立ちます。",
    },
    {
      type: "cards",
      title: "会社の健康診断、3つの項目",
      items: [
        {
          emoji: "💪",
          title: "収益性",
          sub: "稼ぐ力",
          text: "売上から、どれだけもうけを残せるか。粗利率・営業利益率で見る。",
          tone: "sea",
        },
        {
          emoji: "🛡️",
          title: "安全性",
          sub: "倒れにくさ",
          text: "借金や目先の支払いに耐えられるか。自己資本比率・流動比率で見る。",
          tone: "sky",
        },
        {
          emoji: "🌱",
          title: "成長性",
          sub: "伸びる力",
          text: "会社が大きくなっているか。増収率で見る。",
          tone: "lantern",
        },
      ],
    },
    {
      type: "callout",
      tone: "point",
      title: "何と比べるか：3つの物差し",
      text: "指標は、一つだけ見ても良し悪しが分かりません。比べる相手は3つ。**過去の自分**（3期の並び）、**相手**（同じ業種の会社や、買い手の候補）、**目安**（流動比率の100%のような、意味の決まった線）。第1章で「営業利益率4%の良し悪しは、比べて初めて分かる」と言ったのは、このことです。",
    },
    {
      type: "mentor",
      text: "体重計の数字だけで「太りすぎ」と言うお医者さんはいないよね。率にして、比べて、はじめて診断になるの。",
    },
  ],
};

/** 核心② 収益性：粗利率と営業利益率 */
export const explainProfit: ExplainScene = {
  kind: "explain",
  id: "s4-profit",
  eyebrow: "核心② ／ 収益性",
  title: "稼ぐ力：100円売って、いくら残る？",
  blocks: [
    {
      type: "p",
      text: "まずは稼ぐ力から。第1章で並べたかわせみ精工の3期を、今度は**率**に注目して見直します。",
    },
    {
      type: "periods",
      title: "かわせみ精工の3期（収益性）",
      unit: "万円",
      columns: [...PERIODS],
      figures: KAWASEMI_PL_LIST,
      rows: [
        { metric: "sales" },
        { metric: "gross", label: "粗利" },
        { metric: "grossMargin", strong: true },
        { metric: "operating" },
        { metric: "operatingMargin", strong: true },
      ],
      caption: "右端の矢印は、第45期から第47期への動き",
    },
    {
      type: "p",
      text: `粗利率は${GROSS_MARGINS.map(pct0).join(" → ")}、営業利益率は${OPERATING_MARGINS.map(pct1).join(" → ")}。売上は伸びているのに、**100円売って残るお金が、毎年少しずつ減っています**。`,
    },
    {
      type: "drill",
      question: `粗利率が第45期の**${pct0(GROSS_MARGINS[0])}のまま**だったら、第47期の粗利は、実際より**いくら多かった**でしょう？`,
      given: [
        { label: "第47期の売上高", value: `${fmt(sales47)}万円` },
        { label: "第47期の粗利（実際）", value: `${fmt(gross47)}万円` },
        { label: "第45期の粗利率", value: pct0(GROSS_MARGINS[0]) },
      ],
      answer: GROSS_GAP_47,
      unit: "万円",
      hint: `まず 売上高 × ${pct0(GROSS_MARGINS[0])} で、粗利率が下がらなかった場合の粗利を出し、そこから実際の粗利を引きます。`,
      explanation: `${fmt(sales47)} × ${pct0(GROSS_MARGINS[0])} ＝ ${fmt(GROSS_AT_45_MARGIN)}万円。${fmt(GROSS_AT_45_MARGIN)} − ${fmt(gross47)} ＝ **${fmt(GROSS_GAP_47)}万円**。第47期の営業利益は${fmt(op47)}万円なので、その**半分**にあたります。率ではたった2ポイントでも、金額にするとこれだけ大きいのです。`,
    },
    {
      type: "callout",
      tone: "example",
      title: "社長に聞いた、下がった理由",
      text: "鋼材の仕入れの値段が、この3年で上がりました。けれど、大手の取引先に値上げを言い出せず、売値はほとんど変わっていません。**材料は高くなったのに、売値に乗せられていない**。それが、粗利率の低下として数字に出ていたのです。",
    },
    {
      type: "callout",
      tone: "why",
      title: "買い手が、いちばん見るのは稼ぐ力",
      text: "会社の値段は、これから稼ぐもうけをもとに考えます（第5・6章）。だから買い手は、まず収益性を見ます。そして、率が**下がり続けているかどうか**を気にします。下がり続けるなら、これからのもうけも細っていくかもしれないからです。",
    },
  ],
};

/** 核心③ 安全性：自己資本比率と流動比率 */
export const explainSafety: ExplainScene = {
  kind: "explain",
  id: "s4-safety",
  eyebrow: "核心③ ／ 安全性",
  title: "倒れにくさ：借金に、どれだけ耐えられるか",
  blocks: [
    {
      type: "p",
      text: "次は倒れにくさです。第2章で社長は「9,000万円も借金のある会社を、誰が買うんだ？」と心配していました。決算書のファイルから第45期末のB/Sも取り出して、3期末を並べ、借金の重さを**割合**で見てみましょう。",
    },
    {
      type: "formula",
      parts: [
        { label: "純資産", sub: "返さなくてよいお金" },
        { label: "資産合計", sub: "持ち物の全部" },
        { label: "自己資本比率" },
      ],
      ops: ["÷", "＝"],
      caption: "× 100 で％にする。持ち物のうち、返さなくてよいお金でまかなっている割合",
    },
    {
      type: "ratios",
      title: "かわせみ精工の3期末（安全性）",
      columns: PERIODS.map((p) => `${p}末`),
      rows: SAFETY_ROWS,
      trend: true,
      caption: "右端の矢印は、よい向きなら青緑、悪い向きなら赤",
    },
    {
      type: "drill",
      question: "第47期末の**自己資本比率**を計算してください（小数第1位まで）。",
      given: [
        { label: "純資産", value: `${fmt(T47.netAssets)}万円` },
        { label: "資産合計", value: `${fmt(T47.assets)}万円` },
      ],
      answer: EQUITY_RATIOS[2],
      unit: "%",
      decimals: 1,
      tolerance: 0.05,
      hint: "純資産 ÷ 資産合計 × 100 です。",
      explanation: `${fmt(T47.netAssets)} ÷ ${fmt(T47.assets)} × 100 ＝ **${pct1(EQUITY_RATIOS[2])}**。持ち物の4割あまりを、返さなくてよいお金でまかなっています。第2章の家計なら、持ち物${fmt(HOME.assets)}万円のうち自分の分は${fmt(HOME.netAssets)}万円で、${pct0(HOME_EQUITY_RATIO)}でした。`,
    },
    {
      type: "callout",
      tone: "point",
      title: "社長の心配への、もう一つの答え",
      text: `借入は${DEBT.map(formatManYen).join(" → ")}と毎年1,000万円ずつ減り、利益は会社に積み上がってきました。だから自己資本比率は${EQUITY_RATIOS.map(pct1).join(" → ")}と、**年々厚くなっています**。9,000万円という金額だけでは重く見えても、割合で見れば、借金に頼る度合いは下がり続けているのです。`,
    },
    {
      type: "callout",
      tone: "example",
      title: "流動比率：目先の支払いの体力",
      text: `流動比率は、1年以内に払う流動負債に対して、1年以内にお金になる流動資産が何倍あるか（流動資産 ÷ 流動負債 × 100）。**100%を下回ると、1年以内の支払いを、1年以内にお金になるものだけでは払いきれません**。かわせみ精工は${CURRENT_RATIOS.map(pct0).join(" → ")}と少しずつ下がってはいますが、どの期も、1年以内の支払いの2倍を超えるお金のもとがあります。昔から「200%あれば安心」とよく言われる目安も、上回っています。`,
    },
    {
      type: "callout",
      tone: "warn",
      title: "第47期の厚みには、一度きりも混ざっている",
      text: "第47期の自己資本比率が上がったのには、土地の売却益（第1章の特別利益800万円）が利益剰余金に積み上がったことも効いています。**一度きりのもうけは、P/Lだけでなく、B/Sの指標にも混ざります**。指標が動いたら、どの数字が動かしたのかを確かめます。",
    },
  ],
};
