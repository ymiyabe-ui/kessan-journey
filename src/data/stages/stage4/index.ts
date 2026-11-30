import type { Stage } from "@/data/types";
import { storyOffer, storyDesk } from "./story";
import { explainRatio, explainProfit, explainSafety } from "./explain-a";
import { explainGrowth, explainBuyer, explainWhyCheckup } from "./explain-b";
import { termsScene, choiceScene } from "./practice";
import { quizScene } from "./quiz";
import { summaryScene, clearInfo } from "./finish";

/**
 * 第4章「会社の健康診断」── 収益性・安全性・成長性
 * 買い手の候補（あおさぎ機工）の登場と、社長の2つの質問から入る。金額ではなく率で比べる →
 * かわせみ精工の3期を収益性・安全性・成長性で診る → 重ねて読む → あおさぎ機工を同じ物差しで診る →
 * なぜM&Aで健康診断をするか（弱点を、理由と手当てとセットで先に伝える）。
 */
export const stage4: Stage = {
  id: 4,
  title: "会社の健康診断",
  subtitle: "収益性・安全性・成長性",
  theme: "経営分析の指標",
  icon: "🩺",
  accent: "#ff8c7c",
  blurb:
    "粗利率はなぜ下がったのか。借入に耐える体力はあるか。買い手の候補が現れ、社長は「向こうはうちをどう見る？」「あの会社に社員を任せて大丈夫か？」と尋ねます。かわせみ精工の3期と買い手の候補を、同じ指標で健康診断します。",
  goals: [
    "金額ではなく率で比べる理由と、収益性・安全性・成長性の代表的な指標の式と意味が言える",
    "3期の並びと他社との比較から、指標を重ねて会社の変化を読める",
    "M&Aで、弱点を理由と手当てとセットで先に伝える理由を説明できる",
  ],
  minutes: 25,
  termKeys: ["arari-ritsu", "eigyo-rieki-ritsu", "jiko-shihon-hiritsu", "ryudo-hiritsu", "zoshu-ritsu"],
  termPreview: ["粗利率", "営業利益率", "自己資本比率", "流動比率", "増収率"],
  status: "ready",
  scenes: [
    storyOffer,
    storyDesk,
    explainRatio,
    explainProfit,
    explainSafety,
    explainGrowth,
    explainBuyer,
    explainWhyCheckup,
    termsScene,
    choiceScene,
    quizScene,
    summaryScene,
  ],
  clear: clearInfo,
};
