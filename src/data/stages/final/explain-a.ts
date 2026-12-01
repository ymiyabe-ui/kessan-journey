import type { ExplainScene } from "@/data/types";
import { KAWASEMI_PL_LIST, PERIODS } from "../../company";
import { formatManYen } from "../../../lib/pl";
import { OPERATING_CF } from "../stage3/figures";
import { ADJUSTED_BS_BOX } from "../stage5/figures";
import {
  BIG_ORDER_SALES_UP,
  BS_ROWS,
  DEBT_47,
  EBITDA_47,
  EQUITY_ADJUSTED,
  EQUITY_BOOK,
  GROSS_GAP,
  LAND_GAIN_47,
  NET_47,
  NET_ASSETS_47,
  NORMAL_47,
  OPERATING,
  OWNER_EXPENSES_47,
  OWNER_PAY,
  OWNER_PAY_DIFF,
  REPAYMENT,
  RETIREMENT_ACCRUAL,
  SIX_EYES,
  SUCCESSOR_PAY,
} from "./figures";
import { BIG_ORDER, RETIREMENT_OBLIGATION_47 } from "../../company";
import { pct1 } from "../stage4/figures";

const fmt = (n: number) => n.toLocaleString("ja-JP");

/** 核心① 6つの目で、3期の決算書を通しで読む */
export const explainRead: ExplainScene = {
  kind: "explain",
  id: "f-read",
  eyebrow: "核心① ／ 3期を通しで読む",
  title: "6つの目で、3期の決算書を通しで読む",
  blocks: [
    {
      type: "p",
      text: "役員会の前に、かわせみ精工の決算書を、もう一度最初から通しで読みます。使うのは、6つの章で手に入れた目です。",
    },
    {
      type: "periods",
      title: "かわせみ精工の3期のP/L",
      unit: "万円",
      columns: [...PERIODS],
      figures: KAWASEMI_PL_LIST,
      rows: [
        { metric: "sales" },
        { metric: "grossMargin" },
        { metric: "operating", strong: true },
        { metric: "ordinary" },
        { metric: "extraGain" },
        { metric: "net", strong: true },
      ],
      caption: "右端の矢印は、第45期から第47期への動き",
    },
    {
      type: "ratios",
      title: "かわせみ精工の3期末のB/S",
      columns: [...PERIODS],
      rows: BS_ROWS,
      trend: true,
      caption: "借入は毎年1,000万円ずつ返し、純資産は利益の分だけ積み上がっている",
    },
    {
      type: "cards",
      title: "6つの目で読むと",
      items: SIX_EYES,
    },
    {
      type: "p",
      text: "6つを重ねると、一つの姿が見えてきます。**売上は伸び、職人の腕で稼ぐ力はある。けれど材料の値上がりを売値に乗せきれず、もうけは横ばい。財産は厚く、借金は返せている。社長が抜けても、ふだん年1,900万円を稼げる会社**。",
    },
    {
      type: "callout",
      tone: "why",
      title: "なぜ、通しで読んでおくのか",
      text: "役員は、かわせみ精工の決算書を初めて見ます。一つの数字だけを見ると、純利益からは「勢いのある会社」、粗利率からは「弱っている会社」と、印象がばらばらになります。先に通しで読んで、**会社の姿を一つにまとめておけば、どの質問にも同じ芯から答えられます**。答えのたびに話がぶれないことが、説明する人への信頼になります。",
    },
    {
      type: "mentor",
      mood: "smile",
      text: "質問は6つでも、答えの芯は一つ。それを先に決めておこう。",
    },
  ],
};

/** 核心② 役員会の質問（稼ぐ力）：Q1・Q2・Q4 と、答えの型 */
export const explainEarn: ExplainScene = {
  kind: "explain",
  id: "f-earn",
  eyebrow: "核心② ／ 役員会の質問（稼ぐ力）",
  title: "「稼げる会社か」を確かめる、3つの質問",
  blocks: [
    {
      type: "p",
      text: "担当者が送ってくれた6つの質問のうち、3つは稼ぐ力についてです。どの質問にも、同じ型で答えます。",
    },
    {
      type: "formula",
      parts: [
        { label: "結論", sub: "最初の一言で" },
        { label: "数字", sub: "決算書のどこを見たか" },
        { label: "理由", sub: "なぜそうなったか" },
        { label: "手当て", sub: "どうするか" },
      ],
      ops: ["＋", "＋", "＋"],
      caption: "1つの答えは20秒ほど。長くなったら、数字を減らす",
    },
    {
      type: "callout",
      tone: "example",
      title: "Q1「純利益が前の期のほぼ倍。勢いのある会社ですか？」",
      text: `「**勢いで伸びたのではありません**。第47期の純利益${fmt(NET_47)}万円のうち${fmt(LAND_GAIN_47)}万円は、使っていない土地を売った一度きりの利益です。続くもうけの営業利益は、${OPERATING.map(fmt).join(" → ")}万円と横ばいです。来期の目安には、営業利益をご覧ください」`,
    },
    {
      type: "compare",
      left: {
        label: "よくない答え",
        emoji: "🎈",
        items: ["「はい、前の期のほぼ倍に伸びました」", "役員の手元にも、同じ決算書がある", "土地の売却益だと気づかれると、ほかの数字まで疑われる"],
      },
      right: {
        label: "よい答え",
        emoji: "🧭",
        items: ["「一度きりの利益を含みます」と、先に言う", "続くもうけ（営業利益）を見る場所まで示す", "都合の悪いことを先に言う人の数字は、信じてもらえる"],
      },
      caption: "第1章：一度きりの利益は、分けて読む",
    },
    {
      type: "callout",
      tone: "example",
      title: "Q2「売上は伸びているのに、なぜ利益が増えないのですか？」",
      text: `「**値上げが追いついていないからです**。粗利率は27% → 26% → 25%と下がりました。鋼材の値上がりを、大手の取引先への売値に乗せきれていません。27%のままなら、第47期の粗利は${fmt(GROSS_GAP)}万円多かった計算です。いま、大口の注文の条件と合わせて、取引先と値上げを交渉しています」`,
    },
    {
      type: "callout",
      tone: "example",
      title: "Q4「社長が抜けても、同じだけ稼げますか？」",
      text: `「**はい。社長が退かれたあとの姿で数えてあります**。社長の報酬${fmt(OWNER_PAY)}万円を、後任の方の見込み${fmt(SUCCESSOR_PAY)}万円に置き換えて差の${fmt(OWNER_PAY_DIFF)}万円を足し、社長のための経費${fmt(OWNER_EXPENSES_47)}万円を外し、載っていない退職金の約束の毎年の増え分${fmt(RETIREMENT_ACCRUAL)}万円を費用に入れると、ふだん稼ぐ力は${fmt(NORMAL_47)}万円です。減価償却費を足したEBITDAは${fmt(EBITDA_47)}万円です」`,
    },
    {
      type: "callout",
      tone: "why",
      title: "なぜ、結論から答えるのか",
      text: "役員の質問は、どれも「この会社を迎えて、大丈夫か」の言い換えです。最初の一言で、大丈夫かどうかの見立てが伝わります。数字と理由は、その見立ての根拠です。結論が最後だと、聞き手は数字を聞きながら、自分で答えを探し始めてしまいます。**結論を先に言うのは、相手の判断を助けるため**です。",
    },
  ],
};

/** 核心③ 役員会の質問（お金・義務・保証）：Q3・Q5 */
export const explainMoney: ExplainScene = {
  kind: "explain",
  id: "f-money",
  eyebrow: "核心③ ／ 役員会の質問（お金・義務・保証）",
  title: "「迎えたあとで困らないか」に、先回りして答える",
  blocks: [
    {
      type: "p",
      text: "残る質問のうち2つは、お金と義務についてです。買い手がいちばん恐れるのは、会社を迎えたあとで、思ってもいなかったお金が出ていくことです。",
    },
    {
      type: "callout",
      tone: "example",
      title: "Q3「大口の注文を受けたら、お金は回りますか？」",
      text: `「**今の本業のお金の流れなら回っていますが、大口の注文には、先にお金の手当てが要ります**。第47期、本業が生んだお金（営業キャッシュフロー）は${fmt(OPERATING_CF)}万円で、借入の返済${fmt(REPAYMENT)}万円をまかなえています。ただ、大口の注文で売上が2割、年${fmt(BIG_ORDER_SALES_UP)}万円ほど増えると、材料は先に買い、入金は${BIG_ORDER.collectionMonths}か月先。その間、売掛金がふくらむ分だけ、お金が先に出ていきます」`,
    },
    {
      type: "chain",
      title: "大口の注文と、お金の流れ（第3章）",
      nodes: [
        { emoji: "📈", label: "大口の注文で、売上が2割増える" },
        { emoji: "🧾", label: `材料は先に買う。入金は${BIG_ORDER.collectionMonths}か月先`, linkLabel: "でも" },
        { emoji: "💸", label: "売掛金がふくらみ、お金が先に出ていく" },
        { emoji: "🤝", label: "受ける前に、入金までのお金を手当てする", tone: "goal", linkLabel: "だから" },
      ],
    },
    {
      type: "callout",
      tone: "example",
      title: "Q5「借金と、載っていない義務、保証はどうなりますか？」",
      text: `「**数えたうえで、お伝えします**。借入${fmt(DEBT_47)}万円に対して、純資産は${formatManYen(NET_ASSETS_47)}。借入は毎年${fmt(REPAYMENT)}万円ずつ減っています。B/Sに載っていない退職金の約束が${fmt(RETIREMENT_OBLIGATION_47)}万円あり、入れ直すと自己資本比率は${pct1(EQUITY_BOOK)}から${pct1(EQUITY_ADJUSTED)}になります。借入にはすべて社長の個人保証が付いているので、株をお引き受けいただく日に外れるよう、銀行へのご相談にお力添えをお願いしたいと考えています」`,
    },
    {
      type: "bsbox",
      title: "退職金の約束を入れ直したB/S（第5章）",
      unit: "万円",
      left: ADJUSTED_BS_BOX.left,
      right: ADJUSTED_BS_BOX.right,
      highlight: ["載っていない約束"],
      showItems: false,
      caption: "数えてある義務は、もう「隠れた義務」ではない",
    },
    {
      type: "callout",
      tone: "warn",
      title: "載っていない義務を、聞かれるまで黙っていると",
      text: "会社の中身を詳しく調べる段階（DD）で見つかれば、値下げや、売ったあとの社長への補償の請求につながります（第5章）。先に言えば、**すでに数えてある数字**として受け止めてもらえます。",
    },
    {
      type: "callout",
      tone: "why",
      title: "なぜ、保証のお願いを役員会でするのか",
      text: "保証を外すかどうかは、最後は銀行が決めます。けれど、借り換えや、銀行に出す資料など、**買い手の協力がなければ進みません**。役員会は、買い手の会社として協力を決められる場です。社長の、売ったあとの暮らしを守る条件を、値段と同じ重さで伝えます。",
    },
    {
      type: "mentor",
      mood: "smile",
      text: "お金と義務の話は、聞かれる前に。役員の顔が、少し安心するはずだよ。",
    },
  ],
};
