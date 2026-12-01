import type { Block, ExplainScene } from "@/data/types";
import { formatManYen } from "../../../lib/pl";
import { RANGE_ROWS } from "../stage6/figures";
import { RETIREMENT_OBLIGATION_47 } from "../../company";
import { OPERATING_CF } from "../stage3/figures";
import {
  DEBT_47,
  EBITDA_47,
  LAND_GAIN_47,
  LOI_BRIDGE,
  LOI_PREMIUM,
  LOI_PRICE,
  LOI_YEARS_1,
  MARKET_NET_ASSETS,
  NET_47,
  NET_ASSETS,
  NORMAL_47,
  NORMAL_NET,
  OWNER_PAY,
  PROPOSED_HIGH,
  PROPOSED_LOW,
  REPAYMENT,
  SALES,
  SUCCESSOR_PAY,
} from "./figures";

const fmt = (n: number) => n.toLocaleString("ja-JP");
const proposed = `${formatManYen(PROPOSED_LOW).replace(/円$/, "")}〜${formatManYen(PROPOSED_HIGH)}`;

/** 核心④ いちばん大事な「なぜ」：値段の質問には、手の内ではなく根拠で答える */
export const explainPrice: ExplainScene = {
  kind: "explain",
  id: "f-price",
  eyebrow: "核心④ ／ いちばん大事な「なぜ」",
  title: "値段の質問には、手の内ではなく根拠で答える",
  blocks: [
    {
      type: "p",
      text: `最後の質問は、値段です。「${formatManYen(LOI_PRICE)}は、高くないか？」。社長が心配していたとおり、ここで先月の${proposed}という幅を話すべきでしょうか。`,
    },
    {
      type: "range",
      title: "手元にある図（第6章で、社長と握った幅）",
      unit: "万円",
      rows: RANGE_ROWS,
      markers: [{ label: "意向表明の金額", value: LOI_PRICE }],
      band: { label: "社長と握った幅", low: PROPOSED_LOW, high: PROPOSED_HIGH },
      caption: "この図は、社長と値段を話すためのもの",
    },
    {
      type: "callout",
      tone: "warn",
      title: "この図を、買い手に見せない",
      text: `幅の下の端（${formatManYen(PROPOSED_LOW)}）は、社長が「このくらいまでなら」と考える線に近い数字です。いわば**社長の手の内**。見せれば、買い手は下の端を目指して、値段を下げてきます。売り手のアドバイザーは、**社長の側に立って話す**人です。`,
    },
    {
      type: "p",
      text: `代わりに答えるのは、${formatManYen(LOI_PRICE)}が**どこから来た数字か**です。買い手の担当者が意向表明で出した金額を、決算書の数字で支えます。`,
    },
    {
      type: "bridge",
      title: "買い手に見せる橋",
      unit: "万円",
      start: LOI_BRIDGE.start,
      steps: LOI_BRIDGE.steps,
      end: LOI_BRIDGE.end,
    },
    {
      type: "drill",
      title: "計算ドリル",
      question: `意向表明の${formatManYen(LOI_PRICE)}は、時価純資産${formatManYen(MARKET_NET_ASSETS)}に、ふだんの税引後の利益${fmt(NORMAL_NET)}万円の**何年分**を上乗せした金額でしょう？（小数第1位まで）`,
      given: [
        { label: "意向表明の金額", value: `${fmt(LOI_PRICE)}万円` },
        { label: "時価純資産", value: `${fmt(MARKET_NET_ASSETS)}万円` },
        { label: "ふだんの税引後の利益", value: `${fmt(NORMAL_NET)}万円` },
      ],
      answer: LOI_YEARS_1,
      unit: "年分",
      tolerance: 0.05,
      decimals: 1,
      hint: `まず上乗せの額を出してから、${fmt(NORMAL_NET)}万円で割ろう`,
      explanation: `上乗せは ${fmt(LOI_PRICE)} − ${fmt(MARKET_NET_ASSETS)} ＝ ${fmt(LOI_PREMIUM)}万円。${fmt(LOI_PREMIUM)} ÷ ${fmt(NORMAL_NET)} ＝ **約${LOI_YEARS_1}年分**です。第6章で見た参考資料の「通常1年〜3年」の中に入る年数です。`,
    },
    {
      type: "callout",
      tone: "example",
      title: `Q6「${formatManYen(LOI_PRICE)}は、高くないですか？」`,
      text: `「**高すぎる値段ではないと考えています**。持っているものを今の値段で数えると、時価純資産だけで${formatManYen(MARKET_NET_ASSETS)}あります。上乗せの${fmt(LOI_PREMIUM)}万円は、ふだんの税引後の利益${fmt(NORMAL_NET)}万円の約${LOI_YEARS_1}年分。中小企業のM&Aでよく使われる考え方で、年数も、よく見られる範囲の中です」`,
    },
    {
      type: "compare",
      left: {
        label: "手の内（社長と話すこと）",
        emoji: "🔒",
        items: [`社長と握った幅（${proposed}）`, "「ここより下なら売らない」という線", "社長が最初に聞いてきた2億円"],
      },
      right: {
        label: "根拠（買い手に話すこと）",
        emoji: "📐",
        items: [
          `時価純資産${formatManYen(MARKET_NET_ASSETS)}と、その中身`,
          `上乗せの${fmt(LOI_PREMIUM)}万円は、手元に残るもうけの約${LOI_YEARS_1}年分`,
          "弱いところと、その手当て",
        ],
      },
      caption: "うそはつかない。でも、全部を話すわけではない",
    },
    {
      type: "callout",
      tone: "why",
      title: "なぜ、手の内を見せないのか",
      text: "値段は、売り手と買い手が話し合い、最後に合意した金額で決まります（第6章）。売り手の手の内を見せることは、交渉の中で、社長の立場を弱くすることです。根拠は、すべて見せて正直に答える。けれど、どこまでなら売るかを決めるのは社長です。**正直に話すことと、社長の手の内を守ることは、両立します**。",
    },
    {
      type: "mentor",
      mood: "proud",
      text: "根拠は全部見せる。手の内は社長のもの。それが、売り手のアドバイザーの話し方だよ。",
    },
  ],
};

/** 核心⑤ 3分の説明を、5つの文で組み立てる */
export const explainBuild: ExplainScene = {
  kind: "explain",
  id: "f-build",
  eyebrow: "核心⑤ ／ 3分の組み立て",
  title: "3分の説明を、5つの文で組み立てる",
  blocks: [
    {
      type: "p",
      text: "6つの質問への答えがそろったら、最初の3分の説明を組み立てます。話す速さを1分300字ほどとすると、3分で約900字。6つの章で読んだことを、全部は入れられません。",
    },
    {
      type: "list",
      style: "number",
      title: "3分で話す、5つの文",
      items: [
        "**ひとことで**（約20秒）：どんな会社で、何が強みか。結論を最初に",
        "**3期の動き**（約40秒）：売上・続くもうけ・お金の流れ。一度きりの利益は先に分ける",
        `**直した稼ぐ力と財産**（約40秒）：社長が抜けたあとの${fmt(NORMAL_47)}万円と、時価純資産`,
        "**弱点と手当て**（約40秒）：粗利率・退職金の約束・保証。理由と手当てとセットで",
        `**値段とお願い**（約40秒）：${formatManYen(LOI_PRICE)}の根拠と、次の段階へ進んでほしいというお願い`,
      ],
    },
    {
      type: "chain",
      title: "5つの文を「だから」でつなぐ",
      nodes: [
        { emoji: "🏭", label: `ひとことで：職人の腕で、ふだん年${fmt(NORMAL_47)}万円を稼ぐ会社` },
        { emoji: "📊", label: "3期の動き：売上は伸び、続くもうけは横ばい", linkLabel: "なぜなら" },
        { emoji: "🔧", label: `直した稼ぐ力と財産：社長が抜けても${fmt(NORMAL_47)}万円、時価純資産${formatManYen(MARKET_NET_ASSETS)}`, linkLabel: "しかも" },
        { emoji: "🩹", label: "弱点と手当て：粗利率には値上げ、保証は外す段取り", linkLabel: "ただし" },
        { emoji: "🤝", label: `値段とお願い：${formatManYen(LOI_PRICE)}の根拠と、次の段階へ`, linkLabel: "だから", tone: "goal" },
      ],
    },
    {
      type: "callout",
      tone: "point",
      title: "数字は、絞る",
      text: "3分で耳に残る数字は、多くありません。出す数字は、役員の判断に要るものだけ。販管費の内訳や、直した中身の細かい足し引きは、質疑や資料で答えます。",
    },
    {
      type: "callout",
      tone: "why",
      title: "なぜ、弱点を値段の前に話すのか",
      text: "弱点を値段のあとに話すと、値段を下げる材料に聞こえます。値段の前に、理由と手当てとセットで話しておけば、値段は**弱点を織り込んだうえでの数字**として聞いてもらえます。第4章で見た「弱点を先に伝える」は、ここでも効きます。",
    },
    {
      type: "mentor",
      mood: "smile",
      text: "次は、{san}が組み立てる番だよ。私は答えを言わないからね。",
    },
  ],
};

// ───────── できあがりの3分（実践のあと） ─────────

/** 3分の説明の5つの文（字数と数字は tests で確かめる） */
export const SCRIPT_PARTS: { title: string; text: string }[] = [
  {
    title: "① ひとことで（約20秒）",
    text: `かわせみ精工は、水瀬町で金属部品の切削を続けてきた、社員18名の町工場です。決まった取引先から注文を受け、毎年きちんと納めてきました。職人の腕で、社長が退かれたあとも、ふだん年${fmt(NORMAL_47)}万円を稼げる会社だと考えています。`,
  },
  {
    title: "② 3期の動き（約40秒）",
    text: `売上は3期で${formatManYen(SALES[0])}から${formatManYen(SALES[2])}に伸びました。続くもうけの営業利益は、3期とも1,200万円前後で横ばいです。第47期の純利益${fmt(NET_47)}万円には、使っていない土地を売った${fmt(LAND_GAIN_47)}万円が入っていますが、これは一度きりです。本業が1年で生んだお金は${fmt(OPERATING_CF)}万円で、借入を毎年${fmt(REPAYMENT)}万円ずつ返してきました。純資産も利益を積み上げ、3期で${formatManYen(NET_ASSETS[0])}から${formatManYen(NET_ASSETS[2])}に厚くなっています。`,
  },
  {
    title: "③ 直した稼ぐ力と財産（約40秒）",
    text: `決算書は、今の社長がいる前提で作られています。社長の報酬${fmt(OWNER_PAY)}万円を、後任の方の見込み${fmt(SUCCESSOR_PAY)}万円に置き換え、社長のための経費を外し、載っていない退職金の約束の増え分を費用に入れると、ふだん稼ぐ力は${fmt(NORMAL_47)}万円、減価償却費を足したEBITDAは${fmt(EBITDA_47)}万円です。財産は、工場の土地を今の値段に直し、退職金の約束${fmt(RETIREMENT_OBLIGATION_47)}万円を引いて、時価純資産で${formatManYen(MARKET_NET_ASSETS)}あります。`,
  },
  {
    title: "④ 弱点と手当て（約40秒）",
    text: `弱いところも、先にお伝えします。一つは粗利率で、3期で27%から25%に下がりました。鋼材の値上がりを売値に乗せきれていないためで、いま大口の注文の条件と合わせて、取引先と値上げを交渉しています。二つ目は、B/Sに載っていない退職金の約束ですが、先ほどの時価純資産で、すでに引いてあります。三つ目は、借入${fmt(DEBT_47)}万円のすべてに、社長の個人保証が付いていることです。株をお引き受けいただく日に外れるよう、銀行へのご相談に、お力添えをお願いいたします。`,
  },
  {
    title: "⑤ 値段とお願い（約40秒）",
    text: `意向表明の${formatManYen(LOI_PRICE)}は、時価純資産の${formatManYen(MARKET_NET_ASSETS)}に、ふだんの税引後の利益${fmt(NORMAL_NET)}万円の約${LOI_YEARS_1}年分を上乗せした額にあたります。弱いところも織り込んだうえで、無理のない値段だと考えています。職人たちの腕と、この稼ぐ力を確かめていただくために、基本合意と、会社の中身を詳しく調べる段階へ、ぜひ進んでいただけないでしょうか。`,
  },
];

/** 3分の説明の字数（tests で約900字かを確かめる） */
export const SCRIPT_LENGTH = SCRIPT_PARTS.reduce((a, p) => a + p.text.length, 0);

const scriptBlocks: Block[] = SCRIPT_PARTS.map((p) => ({ type: "callout", tone: "example", title: p.title, text: `「${p.text}」` }));

/** できあがった3分の説明（実践のあと） */
export const explainSpeech: ExplainScene = {
  kind: "explain",
  id: "f-speech",
  eyebrow: "できあがり ／ 3分で語る",
  title: "役員会で話す、3分の説明",
  blocks: [
    {
      type: "p",
      text: "5つの文をつなげると、こうなります。声に出して読むと、3分ほどです。",
    },
    ...scriptBlocks,
    {
      type: "callout",
      tone: "point",
      title: "声に出して、時間を計ってみよう",
      text: "スマホのストップウォッチで計りながら、声に出して読んでみてください。3分を大きく超えるなら、数字を一つ減らします。足りないなら、職人の腕や、決まった取引先に毎年きちんと納めてきたことなど、数字の外の強みを一言足します。",
    },
    {
      type: "callout",
      tone: "why",
      title: "社長の3つの心配への答え",
      text: "悪いところは、理由と手当てとセットで、値段の前に話しました。値段は、社長の手の内ではなく、根拠で話しました。そして、最初の一言と最後のお願いに、職人の腕を入れました。**数字で説明しながら、数字の向こうにいる人のことも伝える**。それが、会社を託す人と、託される人の間に立つ仕事です。",
    },
  ],
};
