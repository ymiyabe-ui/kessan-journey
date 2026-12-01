import type { ExplainScene } from "@/data/types";
import { MARKET_VALUE_47, RETIREMENT_OBLIGATION_47 } from "../../company";
import { formatManYen } from "../../../lib/pl";
import {
  BOOK_NET_ASSETS,
  EARNINGS_BRIDGE,
  INSURANCE_GAIN,
  IDLE_MACHINE_LOSS,
  LAND_BOOK,
  LAND_GAIN,
  MARKET_BRIDGE,
  MARKET_NET_ASSETS,
  MARKET_ROWS,
  NENBAI_COLUMNS,
  NENBAI_HIGH,
  NENBAI_LOW,
  NENBAI_MID,
  NENBAI_ROWS,
  NORMAL_NET,
  NORMAL_OPERATING_47,
  OWNER_RULE_PRICE,
  OWNER_RULE_YEARS,
  TAIYAKI_PRICE,
  TAIYAKI_SHOP,
  YEARS_HIGH,
  YEARS_LOW,
  YEARS_MID,
} from "./figures";

const fmt = (n: number) => n.toLocaleString("ja-JP");
const T = TAIYAKI_SHOP;

/** 核心① 値段は「持っているもの」＋「稼ぐ力」 */
export const explainBuild: ExplainScene = {
  kind: "explain",
  id: "s6-build",
  eyebrow: "核心① ／ 値段の組み立て",
  title: "値段は「持っているもの」＋「稼ぐ力」",
  blocks: [
    {
      type: "p",
      text: "第1章の、駅前のたい焼き屋さんを思い出してください。店主が引退して、お店を誰かに譲るとします。値段は、どう決めればいいでしょう。",
    },
    {
      type: "compare",
      left: {
        label: "屋台と道具",
        emoji: "🛒",
        items: [`帳簿の値段 ${fmt(T.yataiBook)}万円`, `中古で売るなら ${fmt(T.yataiNow)}万円`],
        note: "持っているもの",
      },
      right: {
        label: "常連さんのついたお店",
        emoji: "🐟",
        items: [`毎年のもうけ ${fmt(T.profit)}万円`, "新しく始めても、すぐには稼げない"],
        note: "稼ぐ力",
      },
      caption: "屋台は、第3章の300万円・5年の屋台。2年使ったので、帳簿の値段は180万円",
    },
    {
      type: "p",
      text: "買う人が手に入れるのは、屋台だけではありません。常連さんがついていて、**明日から毎年もうけが出るお店**です。ゼロから屋台を出して常連さんを集めるより、早くて確かです。その分を、もうけの何年分かで値段に乗せます。",
    },
    {
      type: "formula",
      parts: [
        { label: "持っているもの", sub: `屋台の今の値段 ${fmt(T.yataiNow)}万円` },
        { label: "稼ぐ力", sub: `もうけ${fmt(T.profit)}万円 × ${T.years}年分` },
        { label: "値段の目安", sub: `${fmt(TAIYAKI_PRICE)}万円` },
      ],
      ops: ["＋", "＝"],
      caption: "第1章で予告した考え方。持っているものは、帳簿ではなく今の値段で数える",
    },
    {
      type: "callout",
      tone: "point",
      title: "時価純資産 ＋ 営業権",
      text: "会社でいえば、持っているものをB/Sから今の値段で数え直したのが**時価純資産**、稼ぐ力の何年分かが**営業権**です。営業権を「利益 × 年数」で出す方法を、**年買法**（ねんがいほう）と呼びます。未上場の中小企業のM&Aでは、この「時価純資産 ＋ 営業権」がよく使われます。",
    },
    {
      type: "cards",
      title: "値段の見方は、大きく3つ",
      items: [
        {
          emoji: "🏠",
          title: "持っているもの",
          sub: "時価純資産法",
          text: "B/Sを今の値段に直して、資産から負債を引く。",
          tone: "sky",
        },
        {
          emoji: "📊",
          title: "相場",
          sub: "類似会社比較法（倍率法）",
          text: "似た会社が、利益の何倍の値段をつけられているかを借りてくる。",
          tone: "lantern",
        },
        {
          emoji: "🔭",
          title: "将来のお金",
          sub: "DCF法",
          text: "これから生まれるお金を、今の値段に直して足し合わせる。",
          tone: "sea",
        },
      ],
      caption: "年買法は、持っているものに稼ぐ力を足す組み合わせ",
    },
    {
      type: "callout",
      tone: "why",
      title: "なぜ、値段に「根拠」が要るのか",
      text: "会社の値段は、売り手と買い手が話し合って、最後に**合意した金額**で決まります。計算した数字が、そのまま値段になるわけではありません。だからこそ、どの数字にも「何を見て、どう数えたか」の根拠が要ります。**根拠のない数字は、交渉の最初の一言で崩れます**。",
    },
    {
      type: "mentor",
      text: "持っているものと、稼ぐ力。会社の値段も、たい焼き屋さんと同じ考え方から始まるよ。",
    },
  ],
};

/** 核心② 時価純資産：B/Sを今の値段に直す */
export const explainMarket: ExplainScene = {
  kind: "explain",
  id: "s6-market",
  eyebrow: "核心② ／ 時価純資産",
  title: "B/Sを、今の値段に直す",
  blocks: [
    {
      type: "p",
      text: "第2章で、B/Sの土地は**買ったときの値段**のまま載っている、と書きました。値段をつけるには、B/Sを**今の値段**に直し、B/Sに載っていないもの（退職金の約束など）も数え入れます。かわせみ精工で、帳簿と今の値段が大きく違いそうなのは、社長が見せてくれた3つと、第5章で見つけた退職金の約束です。",
    },
    {
      type: "ratios",
      title: "第47期末の、帳簿の値段と今の値段（単位：万円）",
      columns: ["帳簿の値段", "今の値段"],
      rows: MARKET_ROWS,
      trend: true,
      caption: "右端の矢印：青緑は純資産が増える向き、赤は減る向き",
    },
    {
      type: "bridge",
      title: "帳簿の純資産から、時価純資産へ",
      unit: "万円",
      start: MARKET_BRIDGE.start,
      steps: MARKET_BRIDGE.steps,
      end: MARKET_BRIDGE.end,
      caption: "札は、直した理由（含み益・含み損・載っていない）",
    },
    {
      type: "drill",
      question: "かわせみ精工の**時価純資産**を計算してください。",
      given: [
        { label: "純資産（帳簿の値段）", value: `${fmt(BOOK_NET_ASSETS)}万円` },
        { label: "土地の含み益（今の値段 − 帳簿）", value: `${fmt(LAND_GAIN)}万円` },
        { label: "保険の含み益（解約返戻金 − 帳簿）", value: `${fmt(INSURANCE_GAIN)}万円` },
        { label: "使っていない機械（帳簿の値段。今は0円）", value: `${fmt(-IDLE_MACHINE_LOSS)}万円` },
        { label: "退職金の約束（載っていない負債）", value: `${fmt(RETIREMENT_OBLIGATION_47)}万円` },
      ],
      answer: MARKET_NET_ASSETS,
      unit: "万円",
      hint: "含み益は足し、含み損と載っていない約束は引きます。",
      explanation: `${fmt(BOOK_NET_ASSETS)} ＋ ${fmt(LAND_GAIN)} ＋ ${fmt(INSURANCE_GAIN)} − ${fmt(-IDLE_MACHINE_LOSS)} − ${fmt(RETIREMENT_OBLIGATION_47)} ＝ **${fmt(MARKET_NET_ASSETS)}万円**。帳簿の${formatManYen(BOOK_NET_ASSETS)}より${fmt(MARKET_NET_ASSETS - BOOK_NET_ASSETS)}万円大きくなりました。土地の含み益が、退職金の約束をのみ込んだ形です。`,
    },
    {
      type: "callout",
      tone: "example",
      title: "土地の今の値段の調べ方",
      text: `近くで実際に売り買いされた土地の値段や、国が毎年公表する土地の値段（公示地価）などから見積もります。金額が大きく、値段の話の土台になるときは、不動産鑑定士に鑑定を頼むこともあります。かわせみ精工の工場の土地は、先代が昭和の終わりに買ったもの。帳簿の${fmt(LAND_BOOK)}万円は、そのときの値段です。`,
    },
    {
      type: "callout",
      tone: "point",
      title: "機械は、どう数える？",
      text: `すべてを今の値段に直すには、手間とお金がかかります。中小企業庁の中小M&Aガイドラインの参考資料も、値段への影響が大きく、今の値段がつかみやすい土地などだけを直す方法（修正簿価純資産法）がよく使われる、としています。この章でも、使い続ける機械は帳簿の値段のまま置きました。ただし、**使っていない機械**は別です。倉庫の古い機械は、帳簿ではまだ${fmt(MARKET_VALUE_47.idleMachineBook)}万円ですが、売っても値がつかないので0円にします。直すのは、上にも下にも（第5章と同じ）。`,
    },
    {
      type: "callout",
      tone: "warn",
      title: "含み益にかかる税金",
      text: "土地を今の値段で売れば、含み益に税金がかかります。そのため、時価純資産から、含み益にかかる税金の分を引く考え方もあります（中小M&Aガイドラインの参考資料でも、税金の影響を考えに入れる例を示しています）。この章では、話を簡単にするため、税金は引かずに進めます。",
    },
    {
      type: "callout",
      tone: "why",
      title: "なぜ、今の値段に直すのか",
      text: "株式譲渡で買い手が手に入れるのは、会社が持っているものの**今の値打ち**です。帳簿のままでは、昔に買った土地を持つ会社ほど安く見え、使えない機械や載っていない約束を抱えた会社ほど高く見えます。社長の土地の値上がりを値段に乗せるのも、退職金の約束を正直に引くのも、どちらも**本当の中身で値段の話をするため**です。",
    },
    {
      type: "mentor",
      mood: "smile",
      text: "第2章の「土地は、買ったときの値段のまま」。あの予告を、今日やっと回収できたね。",
    },
  ],
};

/** 核心③ 営業権：ふだん稼ぐ力の何年分 */
export const explainGoodwill: ExplainScene = {
  kind: "explain",
  id: "s6-goodwill",
  eyebrow: "核心③ ／ 営業権（年買法）",
  title: "稼ぐ力の、何年分を足すか",
  blocks: [
    {
      type: "p",
      text: `次は、稼ぐ力です。第5章で出した正常収益力は${fmt(NORMAL_OPERATING_47)}万円。ただ、これは利息も税金も払う前の、営業利益の段のもうけでした。営業権に使うときは、**株の持ち主の手元に残るもうけ**に直します。`,
    },
    {
      type: "bridge",
      title: "正常収益力から、ふだんの税引後の利益へ",
      unit: "万円",
      start: EARNINGS_BRIDGE.start,
      steps: EARNINGS_BRIDGE.steps,
      end: EARNINGS_BRIDGE.end,
      caption: "税金は、第1章から使っている「税引前の3割」",
    },
    {
      type: "callout",
      tone: "point",
      title: "なぜ、利息と税金を払ったあとのもうけか",
      text: "時価純資産は、資産から借金などの負債を引いたあとの数字でした。足すもうけも、借金の利息を払ったあとにそろえます。そして、株の持ち主の手元に残るのは、税金を払ったあとのもうけです。",
    },
    {
      type: "ratios",
      title: "年買法で出した、かわせみ精工の値段の目安（単位：万円）",
      columns: NENBAI_COLUMNS,
      rows: NENBAI_ROWS,
      caption: `営業権 ＝ ふだんの税引後の利益 ${fmt(NORMAL_NET)}万円 × 年数`,
    },
    {
      type: "drill",
      question: `**${YEARS_MID}年分**の営業権で、年買法の値段の目安を計算してください。`,
      given: [
        { label: "時価純資産", value: `${fmt(MARKET_NET_ASSETS)}万円` },
        { label: "ふだんの税引後の利益", value: `${fmt(NORMAL_NET)}万円` },
        { label: "年数", value: `${YEARS_MID}年` },
      ],
      answer: NENBAI_MID,
      unit: "万円",
      hint: "時価純資産 ＋ 利益 × 年数 です。",
      explanation: `${fmt(MARKET_NET_ASSETS)} ＋ ${fmt(NORMAL_NET)} × ${YEARS_MID} ＝ ${fmt(MARKET_NET_ASSETS)} ＋ ${fmt(NORMAL_NET * YEARS_MID)} ＝ **${fmt(NENBAI_MID)}万円**。${YEARS_LOW}年分なら${formatManYen(NENBAI_LOW)}、${YEARS_HIGH}年分なら${formatManYen(NENBAI_HIGH)}。年数が1年違うだけで、値段は${fmt(NORMAL_NET)}万円動きます。`,
    },
    {
      type: "callout",
      tone: "example",
      title: "何年分にするかは、交渉で決まる",
      text: `年数に決まりはありません。中小M&Aガイドライン（第3版）の参考資料は、足す利益の種類（税引後利益や経常利益など）と年数（通常1年〜3年）は事例ごとに違い、交渉で決まることが多い、としています。一方、2018年7月から2023年6月に成約した未上場の中小企業のM&A 1,800件の年数を調べた分析（京都大学経営管理大学院などの研究、2023年）では、平均3.47年で、3〜4年がいちばん多く、業種や地域、買い手の候補の数などで変わっていました。ここでは、その間を取って**${YEARS_LOW}〜${YEARS_HIGH}年分**で幅を出します。`,
    },
    {
      type: "callout",
      tone: "warn",
      title: "掛ける利益と年数を取り違えると",
      text: `社長が聞いてきた「純資産に、利益の${OWNER_RULE_YEARS}年分」。時価純資産${fmt(MARKET_NET_ASSETS)}万円に、正常収益力${fmt(NORMAL_OPERATING_47)}万円の${OWNER_RULE_YEARS}年分（${fmt(NORMAL_OPERATING_47 * OWNER_RULE_YEARS)}万円）を足すと、ちょうど**${formatManYen(OWNER_RULE_PRICE)}**になります。でも、利息も税金も払う前のもうけを、よく使われる年数より長く掛けています。**もっともらしい式でも、何を何年分掛けたかで、値段は大きくずれます**。`,
    },
    {
      type: "callout",
      tone: "why",
      title: "なぜ「数年分」なのか",
      text: `買い手から見ると、営業権は**稼ぐ力に先払いする分**です。${YEARS_MID}年分を払うなら、ふだんのもうけが${YEARS_MID}年続いて、ようやく先払いの元が取れます。だから、稼ぐ力が長く続きそうな会社ほど年数は長く、続くかどうか分からない会社ほど短くなります。第5章で一度きりの利益を除き、社長がいる前提を直したのは、**この「続く」もうけを正しく出すため**でした。`,
    },
  ],
};
