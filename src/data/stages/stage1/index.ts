import type { Stage } from "@/data/types";
import { storyOffice, storyKawasemi, storyDesk } from "./story";
import { explainThree, explainStairs, explainKawasemiPL } from "./explain-a";
import { explainPeriods, explainWhy } from "./explain-b";
import { termsScene, choiceScene } from "./practice";
import { quizScene } from "./quiz";
import { summaryScene, clearInfo } from "./finish";

/**
 * 第1章「決算書は会社の通知表」── 3つの表とP/Lの階段
 * 入口は家計とたい焼き屋さんのたとえ。そこから、かわせみ精工の直前期のP/L、3期の並び、
 * 「続くもうけ」と「一度きりのもうけ」を分ける理由まで進む。
 */
export const stage1: Stage = {
  id: 1,
  title: "決算書は会社の通知表",
  subtitle: "3つの表とP/Lの階段",
  theme: "決算書の全体像と損益計算書",
  icon: "📒",
  accent: "#ffc247",
  blurb:
    "入社初日。最初のお客さんは、後継ぎのいない川沿いの町工場。社長の「去年は過去最高の利益だった」は、どの利益のことなのか。決算書の3つの表を家計にたとえ、P/Lを上から引き算する階段で読み解きます。",
  goals: [
    "決算書の3つの表（P/L・B/S・C/F）が何を表すか、家計にたとえて言える",
    "P/Lの5つの利益が、それぞれ何を表すか言える",
    "M&Aで「続くもうけ」と「一度きりのもうけ」を分けて読む理由を説明できる",
  ],
  minutes: 25,
  termKeys: ["pl", "bs", "cf", "arari", "eigyo-rieki", "keijo-rieki", "tokubetsu"],
  termPreview: ["損益計算書（P/L）", "貸借対照表（B/S）", "キャッシュフロー計算書（C/F）", "売上総利益（粗利）", "営業利益", "経常利益", "特別利益・特別損失"],
  status: "ready",
  scenes: [
    storyOffice,
    storyKawasemi,
    storyDesk,
    explainThree,
    explainStairs,
    explainKawasemiPL,
    explainPeriods,
    explainWhy,
    termsScene,
    choiceScene,
    quizScene,
    summaryScene,
  ],
  clear: clearInfo,
};
