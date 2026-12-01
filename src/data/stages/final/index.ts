import type { Stage } from "@/data/types";
import { storyRequest, storyOwner } from "./story";
import { explainRead, explainEarn, explainMoney } from "./explain-a";
import { explainPrice, explainBuild, explainSpeech } from "./explain-b";
import { choiceScene } from "./practice";
import { quizScene } from "./quiz";
import { summaryScene, clearInfo } from "./finish";

/**
 * 最終ステージ「買い手に説明する」── 3期の決算書を、3分で語る
 * あおさぎ機工の役員会（基本合意とDDへ進むかを決める場）で、かわせみ精工を3分で説明する。
 * 3期を6つの目で通しで読む → 役員の6つの質問（稼ぐ力・お金と義務・値段）→ 値段は手の内ではなく根拠で →
 * 3分の組み立て → 実践（4ステップ）→ できあがりの3分 → 最終クイズ6問 → 旅のふりかえり。
 * 新しい用語は出さない（termKeys は空）。再生・クリアの画面は章と同じものを使う（final: true で表記だけ変わる）。
 */
export const stageFinal: Stage = {
  id: 7,
  final: true,
  title: "買い手に説明する",
  subtitle: "3期の決算書を、3分で語る",
  theme: "総合ケース",
  icon: "🤝",
  accent: "#ffc247",
  blurb:
    "かわせみ精工の3期分の決算書を6つの目で通しで読み、あおさぎ機工の役員会で、会社の状態と値段の根拠を3分で説明します。役員から出る6つの質問に答え、社長の手の内は守る。6つの章で身につけた目を、すべて使う最終ステージです。",
  goals: [
    "3期の決算書を6つの目で通しで読み、会社の姿を一つにまとめられる",
    "役員の質問に、結論・数字・理由・手当ての順で答えられる",
    "値段の質問に、社長の手の内ではなく根拠で答えられる",
  ],
  minutes: 30,
  termKeys: [],
  termPreview: [],
  status: "ready",
  scenes: [
    storyRequest,
    storyOwner,
    explainRead,
    explainEarn,
    explainMoney,
    explainPrice,
    explainBuild,
    choiceScene,
    explainSpeech,
    quizScene,
    summaryScene,
  ],
  clear: clearInfo,
};
