import type { Stage } from "@/data/types";
import { storyFactory, storyDeskBS } from "./story";
import { explainHome, explainRight, explainOneYear } from "./explain-a";
import { explainLeft, explainRightKawasemi, explainWhyBS } from "./explain-b";
import { termsScene, choiceScene } from "./practice";
import { quizScene } from "./quiz";
import { summaryScene, clearInfo } from "./finish";

/**
 * 第2章「今、何を持っているか」── 貸借対照表（B/S）の3つの箱
 * 家計のB/S（左＝使い道、右＝集め方）→ 右側の2つ（負債と純資産）→ 流動と固定 →
 * かわせみ精工の左側・右側 → 株式譲渡では借金も引き継ぐので、値段の土台は純資産。
 */
export const stage2: Stage = {
  id: 2,
  title: "今、何を持っているか",
  subtitle: "貸借対照表（B/S）の3つの箱",
  theme: "貸借対照表",
  icon: "⚖️",
  accent: "#3cc9b6",
  blurb:
    "工場の建物、削るための機械、そして銀行からの借入9,000万円。「こんな借金のある会社、誰が買う？」という社長の心配に答えるために、B/Sを「使い道」と「集め方」の左右で読み解きます。",
  goals: [
    "B/Sの左右（お金の使い道と集め方）と、3つの箱（資産・負債・純資産）の意味が言える",
    "流動と固定を「1年」で分ける理由が言える",
    "株式譲渡では借金も引き継ぐので、値段の土台が純資産になる理由を説明できる",
  ],
  minutes: 25,
  termKeys: ["shisan", "fusai", "junshisan", "ryudo-kotei", "rieki-joyokin"],
  termPreview: ["資産", "負債", "純資産", "流動と固定", "利益剰余金"],
  status: "ready",
  scenes: [
    storyFactory,
    storyDeskBS,
    explainHome,
    explainRight,
    explainOneYear,
    explainLeft,
    explainRightKawasemi,
    explainWhyBS,
    termsScene,
    choiceScene,
    quizScene,
    summaryScene,
  ],
  clear: clearInfo,
};
