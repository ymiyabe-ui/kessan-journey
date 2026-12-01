import type { ClearInfo, Stage } from "@/data/types";

/**
 * まだ本編のない章を、地図とステージ詳細で「準備中」として紹介だけ出すための形。
 * 2026-12-01 に最終ステージまで本編がそろったので、今は使っていない（章を足すときのために残す）。
 * 使うときは、ここで coming({...}) を作り、index.ts の STAGES（または FINAL_STAGE）に入れる。
 */
const placeholderClear: ClearInfo = {
  perspective: { icon: "✨", name: "", tagline: "", description: "", checks: [] },
  mentor: [],
  teaser: "",
};

export function coming(s: Omit<Stage, "status" | "scenes" | "clear" | "termKeys">): Stage {
  return { ...s, status: "coming", scenes: [], clear: placeholderClear, termKeys: [] };
}
