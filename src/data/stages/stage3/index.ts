import type { Stage } from "@/data/types";
import { storyPassbook, storyBuildCF } from "./story";
import { explainLink, explainHomeCF, explainGap } from "./explain-a";
import { explainOperating, explainCashBridge, explainWhyCF } from "./explain-b";
import { termsScene, choiceScene } from "./practice";
import { quizScene } from "./quiz";
import { summaryScene, clearInfo } from "./finish";

/**
 * 第3章「利益とお金はちがう」── 3つの表のつながり
 * 利益は利益剰余金（右側）に積み上がる → 家計のC/F（3つの箱）→ ずれる3つの理由（売掛金・在庫・減価償却）→
 * かわせみ精工の営業CF → 210万円の謎を3区分で解く → 黒字倒産と、なぜM&Aでお金の流れを見るか。
 */
export const stage3: Stage = {
  id: 3,
  title: "利益とお金はちがう",
  subtitle: "3つの表のつながり",
  theme: "P/L・B/S・C/Fのつながり",
  icon: "💧",
  accent: "#74b3ff",
  blurb:
    "「1,260万円もうかったのに、通帳は210万円しか増えていない。どこへ消えた？」。社長の疑問を、利益とお金がずれる理由と、お金の出入りを3つに分けるC/Fで解き明かします。大口の注文に潜む、黒字倒産の落とし穴も。",
  goals: [
    "P/Lの利益が、B/Sの純資産に積み上がるつながりが言える",
    "C/Fの3区分と、利益とお金がずれる3つの理由が言える",
    "黒字倒産が起きる理由と、M&Aでお金の流れを見る理由を説明できる",
  ],
  minutes: 25,
  termKeys: ["eigyo-cf", "toushi-cf", "zaimu-cf", "genka-shokyaku", "kuroji-tosan"],
  termPreview: ["営業キャッシュフロー", "投資キャッシュフロー", "財務キャッシュフロー", "減価償却費", "黒字倒産"],
  status: "ready",
  scenes: [
    storyPassbook,
    storyBuildCF,
    explainLink,
    explainHomeCF,
    explainGap,
    explainOperating,
    explainCashBridge,
    explainWhyCF,
    termsScene,
    choiceScene,
    quizScene,
    summaryScene,
  ],
  clear: clearInfo,
};
