import type { Metadata } from "next";
import { NotebookScreen } from "@/components/notebook/NotebookScreen";

export const metadata: Metadata = { title: "学びのノート ─ 決算書の旅" };

export default function NotebookPage() {
  return <NotebookScreen />;
}
