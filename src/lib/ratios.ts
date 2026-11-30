import { bsTotals, type BSFigures } from "../data/company";
import type { PLFigures } from "../data/types";
import { computePL, ratio } from "./pl";

/**
 * 経営分析の指標（第4章）。すべて％で返す。
 * テスト tests/numbers.test.ts からも読むので、値の import は相対パスにしている。
 */

/** 粗利率 ＝ 売上総利益 ÷ 売上高 × 100 */
export function grossMargin(f: PLFigures): number {
  const r = computePL(f);
  return ratio(r.gross, r.sales);
}

/** 営業利益率 ＝ 営業利益 ÷ 売上高 × 100 */
export function operatingMargin(f: PLFigures): number {
  const r = computePL(f);
  return ratio(r.operating, r.sales);
}

/** 自己資本比率 ＝ 純資産 ÷ 資産合計 × 100（中小企業の決算書では、純資産をそのまま自己資本とみなす） */
export function equityRatio(b: BSFigures): number {
  const t = bsTotals(b);
  return t.assets === 0 ? 0 : (t.netAssets / t.assets) * 100;
}

/** 流動比率 ＝ 流動資産 ÷ 流動負債 × 100 */
export function currentRatio(b: BSFigures): number {
  const t = bsTotals(b);
  return t.currentLiabilities === 0 ? 0 : (t.currentAssets / t.currentLiabilities) * 100;
}

/** 伸び率 ＝（今期 − 前期）÷ 前期 × 100。増収率なら売上高を入れる */
export function growthRate(prev: number, cur: number): number {
  return prev === 0 ? 0 : ((cur - prev) / prev) * 100;
}

/** 増収率（前期の売上高から、今期の売上高がどれだけ伸びたか） */
export function salesGrowth(prev: PLFigures, cur: PLFigures): number {
  return growthRate(prev.sales, cur.sales);
}
