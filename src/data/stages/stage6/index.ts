import type { Stage } from "@/data/types";
import { storyWarehouse, storyDesk } from "./story";
import { explainBuild, explainMarket, explainGoodwill } from "./explain-a";
import { explainMultiple, explainDcf, explainRange } from "./explain-b";
import { termsScene, choiceScene } from "./practice";
import { quizScene } from "./quiz";
import { summaryScene, clearInfo } from "./finish";

/**
 * 第6章「値段をつける」── 時価純資産＋営業権・倍率・DCF
 * 倉庫の古い機械・先代の土地・保険と、社長の「2億円にはなるだろう？」から入る。
 * 値段の組み立て（持っているもの＋稼ぐ力）→ 時価純資産 → 営業権（年買法）→ 倍率法（事業の値段から株の値段へ）→
 * DCF法（将来のお金を今の値段に）→ 値段を幅で出すなぜ。
 */
export const stage6: Stage = {
  id: 6,
  title: "値段をつける",
  subtitle: "時価純資産＋営業権・倍率・DCF",
  theme: "中小企業の企業価値評価",
  icon: "🏷️",
  accent: "#ffd67c",
  blurb:
    "土地の今の値段、倉庫で眠る古い機械、保険の解約返戻金。B/Sを今の値段に直し、ふだん稼ぐ力の数年分を足し、相場とも比べて、かわせみ精工の値段を「幅」で出します。社長の「2億円にはなるだろう？」に、根拠をもって答えます。",
  goals: [
    "B/Sを今の値段に直して時価純資産を出し、営業権（年買法）を足して値段の目安を出せる",
    "倍率法で事業の値段から株の値段を出せ、DCF法の考え方が言える",
    "値段を一つの数字ではなく、根拠のある幅で出す理由を説明できる",
  ],
  minutes: 25,
  termKeys: ["jika-junshisan", "eigyoken", "ruiji-kaisha-hikaku", "dcf"],
  termPreview: ["時価純資産", "営業権", "類似会社比較法", "DCF法"],
  status: "ready",
  scenes: [
    storyWarehouse,
    storyDesk,
    explainBuild,
    explainMarket,
    explainGoodwill,
    explainMultiple,
    explainDcf,
    explainRange,
    termsScene,
    choiceScene,
    quizScene,
    summaryScene,
  ],
  clear: clearInfo,
};
