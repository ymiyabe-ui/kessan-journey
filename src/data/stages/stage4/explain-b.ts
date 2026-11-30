import type { ExplainScene } from "@/data/types";
import { AOSAGI, KAWASEMI_PL, PERIODS } from "../../company";
import { formatManYen } from "../../../lib/pl";
import {
  AOSAGI_BS_BOX,
  AOSAGI_DEBT,
  AOSAGI_RATIOS,
  AOSAGI_TOTALS,
  COMPARE_ROWS,
  GROSS_MARGINS,
  GROWTH_ROWS,
  KAWASEMI_RATIOS_47,
  SALES_GROWTH,
  SALES_GROWTH_47,
  SIZE_TIMES,
  pct1,
} from "./figures";

const fmt = (n: number) => n.toLocaleString("ja-JP");
const pct0 = (n: number) => `${Math.round(n)}%`;
const s46 = KAWASEMI_PL.第46期.sales;
const s47 = KAWASEMI_PL.第47期.sales;
const a = AOSAGI_RATIOS;
const k = KAWASEMI_RATIOS_47;

/** 核心④ 成長性と、3つを重ねて読む */
export const explainGrowth: ExplainScene = {
  kind: "explain",
  id: "s4-growth",
  eyebrow: "核心④ ／ 成長性と、重ねて読む",
  title: "伸びる力：売上の伸びは、もうけになったか",
  blocks: [
    {
      type: "p",
      text: "最後の項目は、伸びる力です。前の期と比べて売上が何％伸びたかを、**増収率**と呼びます。",
    },
    {
      type: "formula",
      parts: [
        { label: "今期 − 前期", sub: "売上の伸びた分" },
        { label: "前期の売上", sub: "物差し" },
        { label: "増収率" },
      ],
      ops: ["÷", "＝"],
      caption: "× 100 で％にする。営業利益に置きかえれば、営業利益の伸び率",
    },
    {
      type: "ratios",
      title: "かわせみ精工の3期（成長性）",
      columns: [...PERIODS],
      rows: GROWTH_ROWS,
      trend: true,
      caption: "第45期の伸び率は、その前の期の数字がここにないので「—」",
    },
    {
      type: "drill",
      question: "第47期の**増収率**を計算してください（小数第1位まで）。",
      given: [
        { label: "第46期の売上高", value: `${fmt(s46)}万円` },
        { label: "第47期の売上高", value: `${fmt(s47)}万円` },
      ],
      answer: SALES_GROWTH_47,
      unit: "%",
      decimals: 1,
      tolerance: 0.05,
      hint: `伸びた分（${fmt(s47)} − ${fmt(s46)}）を、前期の売上で割ります。`,
      explanation: `（${fmt(s47)} − ${fmt(s46)}）÷ ${fmt(s46)} × 100 ＝ **${pct1(SALES_GROWTH_47)}**。売上は、${pct1(SALES_GROWTH[1] as number)}・${pct1(SALES_GROWTH_47)}と、毎年5%あまり伸びています。成長性だけを見れば、元気な会社です。`,
    },
    {
      type: "chain",
      title: "3つの項目を、重ねて読むと",
      nodes: [
        { emoji: "📈", label: "売上は、毎年5%あまり伸びている（成長性）" },
        {
          emoji: "🧱",
          label: `でも、粗利率は${pct0(GROSS_MARGINS[0])}から${pct0(GROSS_MARGINS[2])}に下がった（収益性）`,
          linkLabel: "でも",
        },
        { emoji: "⚖️", label: "伸びた売上の分を、材料の値上がりが食べている" },
        {
          emoji: "🔎",
          label: "営業利益は横ばい。伸びが、もうけにつながっていない",
          tone: "bad",
        },
      ],
    },
    {
      type: "callout",
      tone: "point",
      title: "指標は、一つで決めない",
      text: "増収率だけなら「伸びている会社」、粗利率だけなら「弱っている会社」に見えます。**重ねると「売上は伸びているのに、値上げできずに、もうけが増えない会社」という一つの物語になります**。健康診断でも、一つの数値ではなく、いくつかを組み合わせて診断しますよね。",
    },
    {
      type: "callout",
      tone: "warn",
      title: "大口の注文も、同じ目で",
      text: "社長が迷っている大口の注文で、売上がさらに2割伸びたとします。それでも粗利率が下がり続けるなら、伸びたほどには、もうけは増えません。そのうえ第3章で見たとおり、入金までのお金が先に出ていきます。**受けるなら、値上げとセットで**。社長の「条件を詰めるついでに、値上げも頼む」は、筋の通った一手です。",
    },
  ],
};

/** 核心⑤ 買い手の候補を、同じ物差しで診る */
export const explainBuyer: ExplainScene = {
  kind: "explain",
  id: "s4-buyer",
  eyebrow: "核心⑤ ／ 買い手の候補を診る",
  title: `${AOSAGI.name}を、同じ物差しで診る`,
  blocks: [
    {
      type: "p",
      text: `いよいよ、社長の二つ目の質問です。${AOSAGI.name}は、隣の県の${AOSAGI.city}にある、食品工場向けの包装機や充填機のメーカー。社員は約${AOSAGI.employees}名、売上は${formatManYen(a.sales)}で、かわせみ精工の約${Math.round(SIZE_TIMES)}倍です。金額では比べられないので、率で並べます。`,
    },
    {
      type: "ratios",
      title: "2社の健康診断（直前期）",
      columns: ["かわせみ精工", AOSAGI.name],
      rows: COMPARE_ROWS,
      caption: "決算の時期はほぼ同じ。かわせみ精工は第47期、あおさぎ機工は第62期",
    },
    {
      type: "p",
      text: `稼ぐ力（営業利益率${pct1(a.operatingMargin)}）と伸びる力（増収率${pct1(a.salesGrowth)}）は、${AOSAGI.name}が上。でも倒れにくさ（自己資本比率・流動比率）は、**かわせみ精工のほうが厚い**のです。`,
    },
    {
      type: "bsbox",
      title: `${AOSAGI.name} 第62期末のB/S`,
      unit: "万円",
      left: AOSAGI_BS_BOX.left,
      right: AOSAGI_BS_BOX.right,
      highlight: ["純資産"],
      showItems: false,
      caption: `新工場を建てるために借りた借入金が${formatManYen(AOSAGI_DEBT)}。純資産は、箱の3割あまり`,
    },
    {
      type: "callout",
      tone: "warn",
      title: "粗利率の差は、業種の違い",
      text: `粗利率は、かわせみ精工${pct1(k.grossMargin)}、${AOSAGI.name}${pct1(a.grossMargin)}。でも、部品を削って納める会社と、機械を組み上げて売る会社とでは、もともと粗利率の水準が違います。この差だけで「かわせみ精工は稼ぐ力が弱い」とは言えません。**比べる相手は、何を比べたいかで選ぶ**。粗利率なら、同じ部品加工の会社や、自社の過去と比べるのが筋です。なお${AOSAGI.name}は、同じ鋼材の値上がりの中でも、粗利率を2期続けて${pct0(a.grossMarginPrev)}に保っていました。完成品のメーカーは、値上げを通しやすい立場にあるのです。`,
    },
    {
      type: "callout",
      tone: "why",
      title: "大きい会社＝倒れにくい、ではない",
      text: `売上はかわせみ精工の約${Math.round(SIZE_TIMES)}倍でも、借入金は${formatManYen(AOSAGI_DEBT)}で、純資産（${formatManYen(AOSAGI_TOTALS.netAssets)}）より多い。新工場を借入で建てて、受注を伸ばしているところです。流動比率は100%を上回っているので、すぐに危ない数字ではありません。けれど、**大きさと倒れにくさは別もの**。指標で診て、はじめて分かることです。`,
    },
    {
      type: "callout",
      tone: "point",
      title: "社長への答え",
      text: "「稼ぐ力と伸びる力は、かわせみ精工より上の会社です。倒れにくさは、かわせみ精工より薄い。借入で伸びている会社なので、かわせみ精工を買うお金を借入で用意するのか、手元のお金でまかなうのかを、トップ面談（社長どうしが初めて会う場）で確かめましょう」。**買い手の体力は、そのまま社員の皆さんの行き先の体力**です。",
    },
  ],
};

/** 核心⑥ なぜM&Aで健康診断をするのか */
export const explainWhyCheckup: ExplainScene = {
  kind: "explain",
  id: "s4-why",
  eyebrow: "核心⑥ ／ いちばん大事な「なぜ」",
  title: "なぜ、M&Aで会社の健康診断をするのか",
  blocks: [
    {
      type: "p",
      text: "買い手は、ふつう1社だけを見て決めるわけではありません。いくつもの会社の決算書を、同じ指標で並べて見比べます。そこで、売り手のアドバイザーがすべきことは何でしょう。",
    },
    {
      type: "chain",
      title: "買い手は、指標で見比べる",
      nodes: [
        { emoji: "🗂️", label: "買い手は、何社もの決算書を、同じ指標で並べる" },
        { emoji: "📉", label: "下がり続けている指標は、すぐに目に留まる（かわせみ精工なら粗利率）" },
        {
          emoji: "💴",
          label: "理由の分からない弱点は「これからも悪くなる」と見られ、値段や条件に響く",
          linkLabel: "そして",
        },
        { emoji: "🧭", label: "だから、売り手の側が弱点を先に見つけ、理由と手当てを用意する" },
        { emoji: "🤝", label: "買い手が調べて見つける前に話せば、弱点が信頼に変わる", tone: "goal" },
      ],
    },
    {
      type: "callout",
      tone: "why",
      title: "健康診断は、悪いところ探しではない",
      text: "粗利率の低下を隠しても、買い手が会社の中身を調べるとき（DD）に、必ず見つかります。そこで「なぜ言わなかったのか」となれば、値下げだけでなく、話そのものが壊れるかもしれません。**弱点を、理由と手当てとセットで先に伝える**。それが、売り手の社長を守ることです。第1章の「分けて読む」と同じ考え方です。",
    },
    {
      type: "callout",
      tone: "point",
      title: "この先の章で",
      text: "指標は、決算書の数字が会社の実態を表している前提で計算しています。でも中小企業の決算書は、社長の報酬や、会社で払っている個人の経費のせいで、営業利益が実態とずれていることがあります。**指標のもとになる利益そのものを「ふだん稼ぐ力」に直す**のが、第5章です。",
    },
    {
      type: "mentor",
      mood: "proud",
      text: "率にして、比べて、重ねて読む。そして、動いた理由を社長に確かめる。この順番を守れば、どんな会社の決算書でも健康診断ができるよ。",
    },
  ],
};
