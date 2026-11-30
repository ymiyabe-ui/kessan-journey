import type { ExplainScene } from "@/data/types";
import { AOSAGI, DEPRECIATION_47, KAWASEMI_CF_47, RETIREMENT_OBLIGATION_47 } from "../../company";
import { formatManYen } from "../../../lib/pl";
import {
  ADJUSTED_BS_BOX,
  ASSETS_47,
  EBITDA_BOOK,
  EBITDA_NORMAL,
  EBITDA_ROWS,
  EQUITY_RATIO_ADJUSTED,
  EQUITY_RATIO_BOOK,
  GUARANTEED_DEBT,
  LONG_DEBT_47,
  NET_ASSETS_47,
  NET_ASSETS_ADJUSTED,
  NORMAL_OPERATING,
  OPERATING_47,
  OP_MARGIN_NORMAL,
  SHORT_DEBT_47,
} from "./figures";
import { AOSAGI_RATIOS } from "../stage4/figures";

const fmt = (n: number) => n.toLocaleString("ja-JP");
const pct1 = (n: number) => `${n.toFixed(1)}%`;

/** 核心④ EBITDA */
export const explainEbitda: ExplainScene = {
  kind: "explain",
  id: "s5-ebitda",
  eyebrow: "核心④ ／ EBITDA",
  title: "EBITDA：本業がお金を生む力の目安",
  blocks: [
    {
      type: "p",
      text: "第3章の最後で「本業のもうけ（営業利益）に減価償却費を足すと、本業がお金を生む力のおおよその目安になる」と予告しました。この目安には名前があります。**EBITDA**（イービットディーエー）です。",
    },
    {
      type: "formula",
      parts: [
        { label: "営業利益", sub: "本業のもうけ" },
        { label: "減価償却費", sub: "お金の出ていかない費用" },
        { label: "EBITDA" },
      ],
      ops: ["＋", "＝"],
      caption: "もとは「利息・税金・減価償却費を引く前の利益」。中小企業のM&Aでは、営業利益 ＋ 減価償却費で簡単に出すことが多い",
    },
    {
      type: "ratios",
      title: "かわせみ精工 第47期",
      columns: ["決算書のまま", "直したあと"],
      rows: EBITDA_ROWS,
      trend: true,
      caption: "「直したあと」は、核心③の正常収益力から出したもの",
    },
    {
      type: "drill",
      question: "直したあとの**EBITDA**を計算してください。",
      given: [
        { label: "正常収益力（直したあとの営業利益）", value: `${fmt(NORMAL_OPERATING)}万円` },
        { label: "減価償却費", value: `${fmt(DEPRECIATION_47)}万円` },
      ],
      answer: EBITDA_NORMAL,
      unit: "万円",
      hint: "営業利益 ＋ 減価償却費です。",
      explanation: `${fmt(NORMAL_OPERATING)} ＋ ${fmt(DEPRECIATION_47)} ＝ **${fmt(EBITDA_NORMAL)}万円**。売上3億円のちょうど10%です。決算書のままの${fmt(EBITDA_BOOK)}万円（${fmt(OPERATING_47)} ＋ ${fmt(DEPRECIATION_47)}）より、${fmt(EBITDA_NORMAL - EBITDA_BOOK)}万円大きくなりました。`,
    },
    {
      type: "callout",
      tone: "why",
      title: "なぜ、減価償却費を足すのか",
      text: "減価償却費は費用なのに、その年にお金は出ていきません（第3章）。しかも、機械を何年で、どんな方法で費用にするかは、会社によって違います。**減価償却費を足して戻すと、その違いが消えて、本業がお金を生む力どうしで比べられます**。第6章で値段をつけるとき、「EBITDAの何倍」という物差しにも使います。",
    },
    {
      type: "callout",
      tone: "warn",
      title: "EBITDAは、自由に使えるお金ではない",
      text: `工場の機械は、いつか買い替えます。第2章で社長が見せてくれた${fmt(-KAWASEMI_CF_47.investing.capex)}万円の機械のように、製造業は設備にお金がかかり続けます。**EBITDAが大きくても、設備投資の分は手元に残りません**。製造業の会社を見るときは、EBITDAと一緒に、毎年の設備投資の額も確かめます。`,
    },
    {
      type: "callout",
      tone: "point",
      title: "直した数字は、直した数字どうしで比べる",
      text: `直したあとの営業利益率${pct1(OP_MARGIN_NORMAL)}は、第4章で見た${AOSAGI.name}の${pct1(AOSAGI_RATIOS.operatingMargin)}より高く見えます。でも、${AOSAGI.name}の数字は直していない決算書のまま。**片方だけ直して比べても、意味がありません**。比べるなら、相手も同じ物差しで直してからです。`,
    },
  ],
};

/** 核心⑤ 簿外債務 */
export const explainOffBalance: ExplainScene = {
  kind: "explain",
  id: "s5-offbs",
  eyebrow: "核心⑤ ／ 簿外債務",
  title: "決算書に載っていない借金を探す",
  blocks: [
    {
      type: "p",
      text: "二つ目の仕事は、探すことです。退職金の約束の増え分は、毎年の費用としてP/Lに出ていませんでした。では、これまでに積み上がった約束の全体は、B/Sに載っているでしょうか。",
    },
    {
      type: "p",
      text: `規程で計算すると、今、社員18人が全員自分から辞めたら、払う退職金は**${formatManYen(RETIREMENT_OBLIGATION_47)}**。でも、かわせみ精工のB/Sには、その約束はどこにも載っていません。このように、支払う義務があるのに決算書に載っていないものを、**簿外債務**と呼びます。`,
    },
    {
      type: "bsbox",
      title: "退職金の約束を入れ直した、第47期末のB/S",
      unit: "万円",
      left: ADJUSTED_BS_BOX.left,
      right: ADJUSTED_BS_BOX.right,
      highlight: ["載っていない約束", "純資産"],
      showItems: false,
      caption: `資産は同じ${formatManYen(ASSETS_47)}。約束の${formatManYen(RETIREMENT_OBLIGATION_47)}が右に入り、純資産は${formatManYen(NET_ASSETS_47)}から${formatManYen(NET_ASSETS_ADJUSTED)}に`,
    },
    {
      type: "drill",
      question: "退職金の約束を入れ直すと、第47期末の**自己資本比率**は何％になるでしょう（小数第1位まで）。",
      given: [
        { label: "純資産（入れ直したあと）", value: `${fmt(NET_ASSETS_ADJUSTED)}万円` },
        { label: "資産合計", value: `${fmt(ASSETS_47)}万円` },
      ],
      answer: EQUITY_RATIO_ADJUSTED,
      unit: "%",
      decimals: 1,
      tolerance: 0.05,
      hint: "純資産 ÷ 資産合計 × 100 です。持ち物（資産）は変わりません。",
      explanation: `${fmt(NET_ASSETS_ADJUSTED)} ÷ ${fmt(ASSETS_47)} × 100 ＝ **${pct1(EQUITY_RATIO_ADJUSTED)}**。第4章で見た${pct1(EQUITY_RATIO_BOOK)}から、8ポイントあまり下がります。第4章で「指標は、決算書の数字が会社の実態を表している前提で計算している」と書いたのは、このことです。`,
    },
    {
      type: "list",
      style: "check",
      title: "ほかにも探す、載っていないもの",
      items: [
        "未払いの残業代（働いた時間の記録と、払った額が合っているか）",
        "リースで借りている機械（これから毎年払う約束）",
        "ほかの会社や人の借金の保証",
        "工場の土の汚れ（切削油などを長く使ってきた土地）",
        "取引先との揉めごとや、訴えられそうな話",
      ],
    },
    {
      type: "callout",
      tone: "why",
      title: "なぜ、売り手の側から探すのか",
      text: "株式譲渡では、会社の借金も約束も、まるごと買い手に引き継がれます（第2章）。だから買い手は、DDで載っていない義務を必ず探します。そこで初めて見つかれば、値下げになるだけでなく「ほかにも隠していないか」と疑われます。しかも最終契約では、売り手が「載っていない借金はありません」と約束する（表明保証）ことが多く、**売ったあとに見つかれば、社長がお金で補うことになりかねません**。",
    },
    {
      type: "callout",
      tone: "point",
      title: "社長への伝え方",
      text: "退職金の約束を決算書に載せていない中小企業は、少なくありません。隠すと危ないけれど、**先に金額まで出しておけば、値段の話の中で落ち着いて扱えます**。社員の皆さんの退職金を、買い手にきちんと引き継いでもらうためでもあります。",
    },
  ],
};

/** 核心⑥ 個人保証と、いちばん大事な「なぜ」 */
export const explainGuarantee: ExplainScene = {
  kind: "explain",
  id: "s5-guarantee",
  eyebrow: "核心⑥ ／ いちばん大事な「なぜ」",
  title: "社長の個人保証を、売ったあとに残さない",
  blocks: [
    {
      type: "p",
      text: `三つ目の仕事は、外すことです。かわせみ精工の借入${formatManYen(GUARANTEED_DEBT)}（短期${fmt(SHORT_DEBT_47)}万円・長期${fmt(LONG_DEBT_47)}万円）には、すべて社長が**個人保証**をつけています。会社が返せなくなったら、社長が自分のお金で返す、という銀行との約束です。中小企業が銀行からお金を借りるとき、社長が保証人になるのは、よくあることです。`,
    },
    {
      type: "chain",
      title: "保証を外さずに会社を売ると",
      nodes: [
        { emoji: "📝", label: `株を買い手に渡す。借入${formatManYen(GUARANTEED_DEBT)}は、会社に残る` },
        {
          emoji: "🔗",
          label: "保証は社長と銀行の約束なので、株を売っても自動では外れない",
          linkLabel: "でも",
        },
        { emoji: "🚢", label: "会社の舵は、もう買い手が握っている" },
        {
          emoji: "⚠️",
          label: "会社が返せなくなれば、自分で動かせない会社の借金を、社長が払う",
          tone: "bad",
        },
      ],
    },
    {
      type: "callout",
      tone: "warn",
      title: "実際に起きていること",
      text: "経営の苦しい会社につけこんで買い、会社のお金を私的に持ち出したうえで、保証を外さないまま、借金を残して連絡を絶つ。中小企業庁は、そうした買い手が少なからず報告されているとして、売り手のアドバイザーに、このリスクを売り手へ丁寧に説明するよう求めています。**保証の扱いは、売り手の社長にとって、値段と同じくらい大事な条件**です。",
    },
    {
      type: "list",
      style: "number",
      title: "保証を外すための段取り",
      items: [
        "早めに、できれば最終契約より前に、銀行へ相談する。外すかどうかを最後に決めるのは銀行なので、買い手には、銀行が求める資料を出して協力してもらう",
        "いちばんよいのは、株を渡すのと同時に保証を外すこと。買い手のお金で借入を返して借り換えるのも、有効な手",
        "同時に外せないときは、最終契約で保証を外すことを買い手の義務にし、外れなかったときの取り決め（契約の解除や買い戻し、補償）も書く",
      ],
    },
    {
      type: "callout",
      tone: "example",
      title: "買い手の体力も、保証を外せるかに響く",
      text: `銀行は、引き継ぐ買い手の財務の状況も見て決めます。第4章で見たとおり、${AOSAGI.name}は借入で伸びている会社です。**借り換えたり、保証を引き受けたりできる体力があるか**を、トップ面談の前に確かめておきます。買い手が保証を外す協力に応じないなら、その買い手と話を進めるか、考え直すべきサインです。なお、銀行の側にも「経営者保証に関するガイドライン」があり、事業承継のときの特則では、前の社長と新しい社長の両方から保証を取ることは原則しない、前の社長の保証は見直しや解除を考える、とされています。`,
    },
    {
      type: "callout",
      tone: "why",
      title: "直す・探す・外す。なぜ、M&Aの目で読み直すのか",
      text: "決算書は、今の社長がいて、会社を続けていく前提で作られています。でもM&Aで売り買いするのは、**社長がいなくなったあとの会社**です。利益を直すのは、買い手に正しい値段の土台を渡すため。載っていない義務を探すのは、売ったあとに社長がお金で補う事態を防ぐため。保証を外すのは、社長の、売ったあとの暮らしを守るため。**3つとも、売り手の社長を守ることにつながっています**。",
    },
    {
      type: "mentor",
      mood: "proud",
      text: "社長の「家族にも、そこだけは確かめてくれと言われている」。あの一言にきちんと答えられるのが、売り手のアドバイザーの仕事だよ。",
    },
  ],
};
