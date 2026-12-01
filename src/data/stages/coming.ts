import type { ClearInfo, Stage } from "@/data/types";

/**
 * まだ本編のない章。地図とステージ詳細で「準備中」として紹介だけ出す。
 * 本編を書いたら、stageN/ を作って index.ts の STAGES で差し替える。
 */
const placeholderClear: ClearInfo = {
  perspective: { icon: "✨", name: "", tagline: "", description: "", checks: [] },
  mentor: [],
  teaser: "",
};

function coming(s: Omit<Stage, "status" | "scenes" | "clear" | "termKeys">): Stage {
  return { ...s, status: "coming", scenes: [], clear: placeholderClear, termKeys: [] };
}

export const finalComing = coming({
  id: 7,
  title: "買い手に説明する",
  subtitle: "3期の決算書を、3分で語る",
  theme: "総合ケース",
  icon: "🤝",
  accent: "#ffc247",
  final: true,
  blurb:
    "かわせみ精工の3期分の決算書を通しで読み、買い手の候補に、会社の状態と値段の幅を3分で説明します。6つの章で身につけた目を、すべて使う最終ステージです。",
  goals: ["3期の決算書から、会社の状態と値段の幅を3分で説明できる"],
  minutes: 30,
  termPreview: [],
});
