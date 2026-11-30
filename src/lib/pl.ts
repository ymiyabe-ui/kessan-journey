import type { PLFigures, PLMetric, PLRowKey } from "../data/types";

/**
 * 損益計算書（P/L）の計算。段ごとの利益は、ここで上から引き算して出す。
 * （テスト tests/numbers.test.ts からも読むので、import は相対パスにしている）
 */
export interface PLResult extends PLFigures {
  /** 売上総利益（粗利）＝ 売上高 − 売上原価 */
  gross: number;
  /** 営業利益 ＝ 粗利 − 販管費 */
  operating: number;
  /** 経常利益 ＝ 営業利益 ＋ 営業外収益 − 営業外費用 */
  ordinary: number;
  /** 税引前当期純利益 ＝ 経常利益 ＋ 特別利益 − 特別損失 */
  pretax: number;
  /** 当期純利益 ＝ 税引前当期純利益 − 法人税等 */
  net: number;
}

export function computePL(f: PLFigures): PLResult {
  const gross = f.sales - f.cogs;
  const operating = gross - f.sga;
  const ordinary = operating + f.nonOpIncome - f.nonOpExpense;
  const pretax = ordinary + f.extraGain - f.extraLoss;
  const net = pretax - f.tax;
  return { ...f, gross, operating, ordinary, pretax, net };
}

/** 売上高に対する割合（%）。売上が0なら0 */
export function ratio(part: number, sales: number): number {
  return sales === 0 ? 0 : (part / sales) * 100;
}

export function metricValue(f: PLFigures, m: PLMetric): number {
  const r = computePL(f);
  switch (m) {
    case "grossMargin":
      return ratio(r.gross, r.sales);
    case "operatingMargin":
      return ratio(r.operating, r.sales);
    case "netMargin":
      return ratio(r.net, r.sales);
    default:
      return r[m];
  }
}

export function isPercentMetric(m: PLMetric): boolean {
  return m === "grossMargin" || m === "operatingMargin" || m === "netMargin";
}

/** P/Lの並び。sign は「上の段から見て足すか引くか」、result は計算で出す利益の段 */
export const PL_ROWS: { key: PLRowKey; label: string; sign: 1 | -1 | 0; result?: boolean }[] = [
  { key: "sales", label: "売上高", sign: 0 },
  { key: "cogs", label: "売上原価", sign: -1 },
  { key: "gross", label: "売上総利益（粗利）", sign: 0, result: true },
  { key: "sga", label: "販売費及び一般管理費", sign: -1 },
  { key: "operating", label: "営業利益", sign: 0, result: true },
  { key: "nonOpIncome", label: "営業外収益", sign: 1 },
  { key: "nonOpExpense", label: "営業外費用", sign: -1 },
  { key: "ordinary", label: "経常利益", sign: 0, result: true },
  { key: "extraGain", label: "特別利益", sign: 1 },
  { key: "extraLoss", label: "特別損失", sign: -1 },
  { key: "pretax", label: "税引前当期純利益", sign: 0, result: true },
  { key: "tax", label: "法人税等", sign: -1 },
  { key: "net", label: "当期純利益", sign: 0, result: true },
];

export const METRIC_LABEL: Record<PLMetric, string> = {
  ...(Object.fromEntries(PL_ROWS.map((r) => [r.key, r.label])) as Record<PLRowKey, string>),
  grossMargin: "粗利率",
  operatingMargin: "営業利益率",
  netMargin: "純利益率",
};

/** 3桁カンマ。マイナスは「△」ではなく「−」で出す */
export function formatAmount(n: number): string {
  const s = Math.abs(Math.round(n)).toLocaleString("ja-JP");
  return n < 0 ? `−${s}` : s;
}

/** 万円単位の数を「2億4,000万円」「1億円」「9,000万円」と書く（本文用） */
export function formatManYen(man: number): string {
  const oku = Math.floor(man / 10000);
  const rest = man % 10000;
  if (oku === 0) return `${rest.toLocaleString("ja-JP")}万円`;
  return rest === 0 ? `${oku}億円` : `${oku}億${rest.toLocaleString("ja-JP")}万円`;
}

export function formatPercent(n: number, digits = 1): string {
  return `${n.toFixed(digits)}%`;
}
