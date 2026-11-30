import type { Metadata } from "next";
import { MapScreen } from "@/components/map/MapScreen";

export const metadata: Metadata = { title: "旅の地図 ─ 決算書の旅" };

export default function MapPage() {
  return <MapScreen />;
}
