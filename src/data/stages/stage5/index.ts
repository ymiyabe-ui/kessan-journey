import type { Stage } from "@/data/types";
import { storyLedger, storyDesk } from "./story";
import { explainNormal, explainSga, explainBridge } from "./explain-a";
import { explainEbitda, explainOffBalance, explainGuarantee } from "./explain-b";
import { termsScene, choiceScene } from "./practice";
import { quizScene } from "./quiz";
import { summaryScene, clearInfo } from "./finish";

/**
 * 第5章「M&Aの目で読み直す」── 正常収益力と、決算書に載らないもの
 * 販管費の中身（社長の報酬・会社の車・退職金）と、社長の個人保証の質問から入る。
 * なぜ利益を直すか → 販管費を2列で読み直す → 決算書の利益から正常収益力への橋 → EBITDA →
 * 簿外債務（退職金の約束）→ 個人保証と「直す・探す・外す」のなぜ。
 */
export const stage5: Stage = {
  id: 5,
  title: "M&Aの目で読み直す",
  subtitle: "正常収益力と、決算書に載らないもの",
  theme: "正常収益力・EBITDA・簿外債務・個人保証",
  icon: "🔍",
  accent: "#d6bb7e",
  blurb:
    "社長の報酬、休みの日にも使う会社の車、一度きりの売却益。決算書の利益を「ふだん稼ぐ力」に直し、決算書に載っていない退職金の約束や、社長の個人保証まで、買い手の目で読み直します。",
  goals: [
    "正常収益力の調整（一度きりの損益・社長の報酬・社長のための経費・載っていない費用）ができ、EBITDAの意味が言える",
    "簿外債務がなぜ大事か、売り手の側から先に探す理由を説明できる",
    "個人保証が株式譲渡で自動では外れないことと、外す段取りを説明できる",
  ],
  minutes: 25,
  termKeys: ["seijo-shueki-ryoku", "ebitda", "bogai-saimu", "kojin-hosho"],
  termPreview: ["正常収益力", "EBITDA", "簿外債務", "個人保証"],
  status: "ready",
  scenes: [
    storyLedger,
    storyDesk,
    explainNormal,
    explainSga,
    explainBridge,
    explainEbitda,
    explainOffBalance,
    explainGuarantee,
    termsScene,
    choiceScene,
    quizScene,
    summaryScene,
  ],
  clear: clearInfo,
};
