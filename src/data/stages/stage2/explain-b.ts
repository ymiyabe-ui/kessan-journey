import type { ExplainScene } from "@/data/types";
import { KAWASEMI_BS, KAWASEMI_CF_47, LATEST_PL } from "../../company";
import { formatManYen } from "../../../lib/pl";
import { KAWASEMI_BS_BOX, KAWASEMI_DEBT_47, KAWASEMI_TOTALS_47 as T } from "./figures";

const b = KAWASEMI_BS.第47期;
const y = formatManYen;
/** 売掛金が、売上の何か月分か */
const receivableMonths = (b.receivables / LATEST_PL.sales) * 12;

/** 核心④ かわせみ精工の左側：お金の使い道 */
export const explainLeft: ExplainScene = {
  kind: "explain",
  id: "s2-left",
  eyebrow: "核心④ ／ かわせみ精工の左側",
  title: "お金は、工場と機械の形をしている",
  blocks: [
    {
      type: "p",
      text: "では、かわせみ精工の第47期末（決算日）のB/Sを開きます。まずは左側、お金の使い道です。",
    },
    {
      type: "bsbox",
      title: "かわせみ精工 第47期末のB/S",
      unit: "万円",
      left: KAWASEMI_BS_BOX.left,
      right: KAWASEMI_BS_BOX.right,
      highlight: ["流動資産", "固定資産"],
    },
    {
      type: "p",
      text: `左側の合計は${y(T.assets)}。そのうち固定資産が${y(T.fixedAssets)}で、**ほぼ半分**です。中身は工場の建物・機械と土地。部品を削る会社なので、集めたお金の多くが、機械や工場の形になっています。社長が見せてくれた1,400万円の機械も、ここに入っています。`,
    },
    {
      type: "callout",
      tone: "example",
      title: "まだお金になっていないもの",
      text: `流動資産の中で目立つのは、売掛金${y(b.receivables)}と在庫${y(b.inventory)}。売掛金は、部品を納めたけれど、まだ入金されていない代金です。棚に並んでいた部品や材料は、在庫です。どちらも、いずれお金になるはずのものですが、**今はまだ現金ではありません**。`,
    },
    {
      type: "drill",
      question: "売掛金は、売上高の**何か月分**にあたるでしょう？（1年＝12か月として計算）",
      given: [
        { label: "売掛金など", value: `${b.receivables.toLocaleString("ja-JP")}万円` },
        { label: "売上高（1年）", value: `${LATEST_PL.sales.toLocaleString("ja-JP")}万円` },
      ],
      answer: receivableMonths,
      unit: "か月",
      decimals: 1,
      tolerance: 0.05,
      hint: "売上高 ÷ 12 で「1か月分の売上」を出し、売掛金がその何個分かを計算します。",
      explanation: `1か月分の売上は ${LATEST_PL.sales.toLocaleString("ja-JP")} ÷ 12 ＝ ${(LATEST_PL.sales / 12).toLocaleString("ja-JP")}万円。売掛金 ${b.receivables.toLocaleString("ja-JP")} ÷ ${(LATEST_PL.sales / 12).toLocaleString("ja-JP")} ＝ **${receivableMonths.toFixed(1)}か月分**。売上のおよそ2か月分が、まだ入金待ちということです。売ってから入金までの間は、会社が自分のお金で立て替えています（第3章でつながります）。`,
    },
    {
      type: "callout",
      tone: "point",
      title: "左を見れば、商売の形が分かる",
      text: "機械や工場が多いのは製造業。在庫が多いのは、ものを仕入れて売る商売。持ち物がほとんどないのは、人が中心のサービス業。**資産の形は、その会社がどうやって稼いでいるかを映しています**。",
    },
  ],
};

/** 核心⑤ かわせみ精工の右側：お金の集め方 */
export const explainRightKawasemi: ExplainScene = {
  kind: "explain",
  id: "s2-right-kawasemi",
  eyebrow: "核心⑤ ／ かわせみ精工の右側",
  title: "9,000万円の借金を、右側で読む",
  blocks: [
    {
      type: "p",
      text: `次は右側、お金の集め方です。合計は左と同じ${y(T.liabilitiesAndNetAssets)}。負債が${y(T.liabilities)}、純資産が${y(T.netAssets)}です。`,
    },
    {
      type: "bsbox",
      title: "かわせみ精工 第47期末のB/S（右側に注目）",
      unit: "万円",
      left: KAWASEMI_BS_BOX.left,
      right: KAWASEMI_BS_BOX.right,
      highlight: ["固定負債", "純資産"],
      showItems: false,
    },
    {
      type: "list",
      style: "check",
      title: "社長の言う「9,000万円」の中身",
      items: [
        `借入金${y(KAWASEMI_DEBT_47)}は、**短期借入金${y(b.shortTermDebt)}**（1年以内に返す分）と、**長期借入金${y(b.longTermDebt)}**（何年もかけて返す分）の合計`,
        `第47期も、1年で${y(-KAWASEMI_CF_47.financing.debtRepayment)}を返している。決まったとおりに返済が進んでいる`,
        `純資産${y(T.netAssets)}のうち、資本金は${y(b.capital)}だけ。残りの**${y(b.retainedEarnings)}は利益剰余金**`,
      ],
    },
    {
      type: "drill",
      question: "かわせみ精工の**純資産**を、資産と負債から計算してください。",
      given: [
        { label: "資産合計", value: `${T.assets.toLocaleString("ja-JP")}万円` },
        { label: "負債合計", value: `${T.liabilities.toLocaleString("ja-JP")}万円` },
      ],
      answer: T.netAssets,
      unit: "万円",
      hint: "純資産 ＝ 資産 − 負債 です。",
      explanation: `${T.assets.toLocaleString("ja-JP")} − ${T.liabilities.toLocaleString("ja-JP")} ＝ **${T.netAssets.toLocaleString("ja-JP")}万円**。持ち物をすべてB/Sの値段でお金に換え、負債をすべて返したら、帳簿の上では${y(T.netAssets)}が残る、という意味です。`,
    },
    {
      type: "callout",
      tone: "point",
      title: `${y(b.retainedEarnings)}は、利益の積み上げ`,
      text: "利益剰余金は、創業からこれまでのもうけのうち、配当などで外に出さず、会社に残してきた分の合計です。先代と社長が、**長い年月をかけて会社に積み上げてきたもの**です。",
    },
    {
      type: "callout",
      tone: "why",
      title: "借金は、何と比べて重いのか",
      text: `9,000万円という金額だけを見ると、重く感じます。でも左側には${y(T.assets)}の持ち物があり、右側には返さなくてよい純資産が${y(T.netAssets)}あります。**借金の重さは、金額だけでは決まらない。持ち物と純資産の大きさと比べて、はじめて決まる**のです。`,
    },
  ],
};

/** 核心⑥ なぜM&AでB/Sを見るのか */
export const explainWhyBS: ExplainScene = {
  kind: "explain",
  id: "s2-why",
  eyebrow: "核心⑥ ／ いちばん大事な「なぜ」",
  title: "なぜ、M&AではB/Sが土台になるのか",
  blocks: [
    {
      type: "p",
      text: "中小企業のM&Aでは、オーナーが持っている会社の株を、買い手が買い取る**株式譲渡**がよく使われます。株を買うということは、会社を**まるごと**引き継ぐということです。",
    },
    {
      type: "chain",
      title: "株式譲渡で、買い手が引き継ぐもの",
      nodes: [
        { emoji: "🏭", label: "工場・機械・在庫・売掛金（資産）を引き継ぐ" },
        { emoji: "🏦", label: "借入金・買掛金（負債）も、一緒に引き継ぐ", linkLabel: "そして" },
        { emoji: "⚖️", label: "買い手にとっての中身は「資産 − 負債」" },
        { emoji: "🧮", label: "値段の土台は、純資産になる", tone: "goal" },
      ],
    },
    {
      type: "callout",
      tone: "why",
      title: "だから「借金がある＝売れない」ではない",
      text: `借入は、買い手が会社ごと引き継ぐか、値段から差し引いて精算します。**大事なのは借金があるかどうかではなく、借金を引いたあとに何が残るか**。かわせみ精工なら、帳簿の上では${y(T.netAssets)}が残っています。`,
    },
    {
      type: "callout",
      tone: "warn",
      title: "ただし、B/Sの数字には2つの「くせ」がある",
      text: "一つは、土地などが**買ったときの値段**のまま載っていること。先代が買った土地は、今ならもっと高いかもしれません（第6章で、今の値段に直します）。もう一つは、職人の腕や取引先との関係のように、価値があっても**B/Sに載らないもの**があること。反対に、社員の退職金の約束のように、**載っていない支払いの義務**が隠れていることもあります（第5章）。",
    },
    {
      type: "mentor",
      mood: "proud",
      text: "B/Sは値段の土台。でも、そのまま値段にはならない。どこを直せばいいかを知っているのが、アドバイザーの腕の見せどころだよ。",
    },
  ],
};
