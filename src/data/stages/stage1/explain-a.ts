import type { ExplainScene } from "@/data/types";
import { LATEST_PL } from "../../company";
import { computePL, ratio } from "../../../lib/pl";
import { TAIYAKI_PL } from "./figures";

const latest = computePL(LATEST_PL);

/** 核心① 決算書は3つの表。家計にたとえる */
export const explainThree: ExplainScene = {
  kind: "explain",
  id: "s1-three",
  eyebrow: "核心① ／ 3つの表",
  title: "決算書は、3つの表でできている",
  blocks: [
    {
      type: "mentor",
      mood: "smile",
      text: "分厚いファイルも、柱になっているのは3つの表だけ。まずは、わが家の家計にたとえてみよう。",
    },
    {
      type: "p",
      text: "「わが家のお金の状態を教えて」と聞かれたら、何を見せますか？ 1年分の家計簿、年末の預金や家・ローンの一覧、そして通帳のお金の出入り。会社の決算書も、この3つにそっくりです。",
    },
    {
      type: "cards",
      items: [
        {
          emoji: "📒",
          title: "[[pl|損益計算書（P/L）]]",
          sub: "1年分の家計簿",
          text: "1年間で、いくら売って、いくら使い、**いくら残ったか（もうけ）**。会社の「稼ぐ力」を見る表。",
          tone: "lantern",
        },
        {
          emoji: "🏠",
          title: "[[bs|貸借対照表（B/S）]]",
          sub: "年末の、持ち物と借り入れの一覧",
          text: "決算日の時点で、**何を持っていて、そのお金をどう集めたか**。会社の「体力」を見る表。",
          tone: "sea",
        },
        {
          emoji: "👛",
          title: "[[cf|キャッシュフロー計算書（C/F）]]",
          sub: "通帳のお金の出入り",
          text: "1年間に、**現金が何で入って、何で出ていったか**。会社の「お金の流れ」を見る表。",
          tone: "sky",
        },
      ],
    },
    {
      type: "callout",
      tone: "point",
      title: "「1年の動き」と「ある1日の姿」",
      text: "P/LとC/Fは、1年間の**動き**（動画）。B/Sは、決算日という**1日の姿**（写真）。動きと姿を合わせて見て、はじめて会社が分かります。",
    },
    {
      type: "callout",
      tone: "why",
      title: "なぜ、3つも要るの？",
      text: "1つだけでは、だまされるからです。家計簿が毎年黒字でも、ローンが家の値段より大きければ安心できません（B/S）。黒字なのに通帳の残高が足りず、支払いが止まることもあります（C/F）。**稼ぐ力・体力・お金の流れは、それぞれ別もの**。だから3つの表で、別々の角度から確かめるのです。",
    },
    {
      type: "mentor",
      mood: "think",
      text: "今日は、このうち最初に読む **P/L** に集中するよ。社長の「過去最高の利益」も、P/Lに書いてあるからね。",
    },
  ],
};

/** 核心② P/Lは上から引き算していく階段（たい焼き屋さんで、動かして確かめる） */
export const explainStairs: ExplainScene = {
  kind: "explain",
  id: "s1-stairs",
  eyebrow: "核心② ／ P/Lの階段",
  title: "P/Lは、上から引き算していく階段",
  blocks: [
    {
      type: "p",
      text: "P/Lは、いちばん上の「売上」から、かかったお金を順番に引いていく表です。引くたびに「〇〇利益」という段ができるので、**利益は1つではなく5つ**あります。まずは、駅前のたい焼き屋さんの1年で見てみましょう。",
    },
    {
      type: "plstairs",
      title: "駅前のたい焼き屋さんの1年",
      unit: "万円",
      figures: TAIYAKI_PL,
      hide: ["nonOpIncome", "extraLoss"],
      editable: ["sales", "cogs", "sga"],
      taxRate: 0.3,
      notes: {
        sales: "たい焼きが1年で売れた金額",
        cogs: "粉・あんこ・包み紙",
        gross: "たい焼きそのものの稼ぐ力",
        sga: "お店の家賃と、アルバイト代",
        operating: "本業（たい焼き屋）のもうけ",
        nonOpExpense: "屋台を買ったときの借入の利息",
        ordinary: "借金の利息まで払った、ふだんのもうけ",
        extraGain: "古い焼き台が売れた（一度きり）",
        tax: "税金",
        net: "最後に手元に残るもうけ",
      },
    },
    {
      type: "callout",
      tone: "example",
      title: "試してみよう",
      text: "「売上原価」を30から45に書きかえてみてください。粉やあんこが値上がりした、という場面です。売上は同じでも、粗利から下の段が**すべて**下がります。**上の段で起きたことは、下の段に全部伝わる**。これが階段の読み方の基本です。",
    },
    {
      type: "list",
      style: "number",
      title: "5つの利益が答えてくれる問い",
      items: [
        "**売上総利益（粗利）**：商品そのものに、稼ぐ力はあるか",
        "**営業利益**：本業で、もうかっているか",
        "**経常利益**：借金の利息なども払ったうえで、ふだんもうかっているか",
        "**税引前当期純利益**：一度きりの出来事も入れると、いくらか",
        "**当期純利益**：税金も払って、最後にいくら残ったか",
      ],
    },
    {
      type: "callout",
      tone: "why",
      title: "なぜ、段に分けるの？",
      text: "「最後にいくら残ったか」だけを見ても、**どこで稼いで、どこで削られたのか**が分かりません。材料費が高いのか、家賃が重いのか、借金の利息なのか、一度きりの出来事なのか。段に分けるから、もうけの**理由**が読めるのです。",
    },
    {
      type: "mentor",
      text: "階段を上から読むのは、川を上流から下るのと同じ。どこで水が減ったか、順番に見ていけば分かるよ。",
    },
  ],
};

/** 核心③ かわせみ精工の直前期P/Lを、同じ階段で読む */
export const explainKawasemiPL: ExplainScene = {
  kind: "explain",
  id: "s1-kawasemi-pl",
  eyebrow: "核心③ ／ かわせみ精工のP/L",
  title: "社長の「過去最高の利益」を、階段で読む",
  blocks: [
    {
      type: "p",
      text: "では、かわせみ精工の第47期（いちばん新しい決算。**直前期**と呼びます）のP/Lを、同じ階段で読んでみましょう。",
    },
    {
      type: "plstairs",
      title: "かわせみ精工 第47期のP/L",
      unit: "万円",
      figures: LATEST_PL,
      hide: ["extraLoss"],
      highlight: ["operating", "extraGain", "net"],
      notes: {
        sales: "金属部品の売上。約3億円",
        cogs: "材料費と、工場の職人の人件費・機械の費用など",
        gross: "商品そのものの稼ぐ力",
        sga: "営業・事務の人件費、社長の報酬、事務所の経費など",
        operating: "本業のもうけ",
        nonOpIncome: "預金の利息など",
        nonOpExpense: "借入の利息",
        ordinary: "借金の利息まで払った、ふだんのもうけ",
        extraGain: "使っていない土地を売った益",
        tax: "法人税など（ここでは、ざっくり3割）",
        net: "これが社長の言う「過去最高の利益」",
      },
    },
    {
      type: "mentor",
      mood: "think",
      text: `気づいた？ いちばん下の当期純利益${latest.net.toLocaleString("ja-JP")}万円は、本業のもうけの営業利益${latest.operating.toLocaleString("ja-JP")}万円より**大きい**の。`,
    },
    {
      type: "callout",
      tone: "warn",
      title: "純利益が、営業利益を追い越している",
      text: `ふつう、階段は下るほど小さくなります。それが逆転しているのは、途中で**特別利益${latest.extraGain.toLocaleString("ja-JP")}万円**が足されたから。中身は、使っていない土地を売って出た益です。土地は一度売ったら、もう売れません。**来年は入ってこないもうけ**です。`,
    },
    {
      type: "drill",
      question: "かわせみ精工の第47期の**営業利益率**（営業利益が、売上高の何％か）を計算してください。",
      given: [
        { label: "売上高", value: `${latest.sales.toLocaleString("ja-JP")}万円` },
        { label: "営業利益", value: `${latest.operating.toLocaleString("ja-JP")}万円` },
      ],
      answer: ratio(latest.operating, latest.sales),
      unit: "%",
      decimals: 1,
      tolerance: 0.05,
      hint: "営業利益 ÷ 売上高 × 100 です。",
      explanation: `${latest.operating.toLocaleString("ja-JP")} ÷ ${latest.sales.toLocaleString("ja-JP")} × 100 ＝ **${ratio(latest.operating, latest.sales).toFixed(1)}%**。100円売るごとに、本業で4円残る計算です。この数字の良し悪しは、同じ会社のほかの年や、同じ業種の会社と比べて、はじめて分かります（第4章）。`,
    },
    {
      type: "callout",
      tone: "point",
      title: "社長の言葉は、うそではない",
      text: "社長が「過去最高」と言ったのは、**当期純利益**のことでした。それ自体は本当です。ただ、M&Aで値段の目安のもとにするのは、**来年以降も続くもうけ**のほう。どの段の利益なのかを確かめるのが、アドバイザーの最初の仕事です。",
    },
  ],
};
