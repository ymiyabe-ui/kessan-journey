import type { Metadata } from "next";
import { FinalScreen } from "@/components/final/FinalScreen";

export const metadata: Metadata = { title: "最終総合ステージ ─ 決算書の旅" };

export default function FinalPage() {
  return <FinalScreen />;
}
