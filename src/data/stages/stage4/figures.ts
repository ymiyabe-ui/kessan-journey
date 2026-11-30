import type { BSGroup, RatioRow } from "../../types";
import {
  AOSAGI_BS_62,
  AOSAGI_PL,
  KAWASEMI_BS,
  KAWASEMI_PL,
  bsTotals,
  type BSFigures,
} from "../../company";
import { computePL } from "../../../lib/pl";
import {
  currentRatio,
  equityRatio,
  grossMargin,
  growthRate,
  operatingMargin,
  salesGrowth,
} from "../../../lib/ratios";
import { TAIYAKI_PL } from "../stage1/figures";
import { HOME_BS } from "../stage2/figures";

/**
 * 第4章の数字（単位：万円。すべて架空）。
 * かわせみ精工・あおさぎ機工の数字は company.ts から計算する。本文の数字との一致は tests で確かめる。
 */

/** 小数1桁に丸めた％（本文に書く形） */
export const pct1 = (n: number) => `${n.toFixed(1)}%`;

const pl45 = KAWASEMI_PL.第45期;
const pl46 = KAWASEMI_PL.第46期;
const pl47 = KAWASEMI_PL.第47期;
const r45 = computePL(pl45);
const r46 = computePL(pl46);
const r47 = computePL(pl47);
const b45 = KAWASEMI_BS.第45期;
const b46 = KAWASEMI_BS.第46期;
const b47 = KAWASEMI_BS.第47期;

// ───────── 核心① 金額ではなく、率で比べる ─────────

/** 駅前のたい焼き屋さん（第1章の数字）と、駅ビルのたい焼きチェーン店 */
export const TAIYAKI = { sales: TAIYAKI_PL.sales, operating: computePL(TAIYAKI_PL).operating };
export const CHAIN = { sales: 1000, operating: 80 };
export const TAIYAKI_MARGIN = (TAIYAKI.operating / TAIYAKI.sales) * 100; // 20%
export const CHAIN_MARGIN = (CHAIN.operating / CHAIN.sales) * 100; // 8%

// ───────── 核心② 収益性 ─────────

export const GROSS_MARGINS = [pl45, pl46, pl47].map(grossMargin); // 27, 26, 25
export const OPERATING_MARGINS = [pl45, pl46, pl47].map(operatingMargin); // 4.4, 4.2, 4.0

/** 粗利率が第45期の27%のままだったら、第47期の粗利はいくら多かったか（＝ 600万円） */
export const GROSS_AT_45_MARGIN = Math.round((r47.sales * GROSS_MARGINS[0]) / 100);
export const GROSS_GAP_47 = GROSS_AT_45_MARGIN - r47.gross;

// ───────── 核心③ 安全性 ─────────

export const EQUITY_RATIOS = [b45, b46, b47].map(equityRatio); // 34.1, 37.4, 41.7
export const CURRENT_RATIOS = [b45, b46, b47].map(currentRatio); // 211.1, 203.4, 201.7
export const T45 = bsTotals(b45);
export const T47 = bsTotals(b47);
export const DEBT = [b45, b46, b47].map((b) => b.shortTermDebt + b.longTermDebt); // 11,000 → 10,000 → 9,000

/** 第2章の家計：持ち物2,500万円のうち、自分の分（純資産）700万円 */
const homeSum = (gs: BSGroup[], kind: BSGroup["kind"]) =>
  gs.filter((g) => g.kind === kind).reduce((a, g) => a + g.items.reduce((x, i) => x + i.value, 0), 0);
export const HOME = {
  assets: homeSum(HOME_BS.left, "asset"),
  netAssets: homeSum(HOME_BS.right, "equity"),
};
export const HOME_EQUITY_RATIO = (HOME.netAssets / HOME.assets) * 100; // 28%

export const SAFETY_ROWS: RatioRow[] = [
  {
    label: "自己資本比率",
    formula: "純資産 ÷ 資産合計",
    values: EQUITY_RATIOS,
    better: "up",
    strong: true,
  },
  {
    label: "流動比率",
    formula: "流動資産 ÷ 流動負債",
    values: CURRENT_RATIOS,
    better: "up",
  },
  { label: "借入金（万円）", values: DEBT, unit: "万円", better: "down" },
];

// ───────── 核心④ 成長性 ─────────

export const SALES_GROWTH = [null, salesGrowth(pl45, pl46), salesGrowth(pl46, pl47)]; // —, 5.6, 5.3
export const OPERATING_GROWTH = [null, growthRate(r45.operating, r46.operating), growthRate(r46.operating, r47.operating)]; // —, 1.7, −0.8
export const SALES_GROWTH_47 = SALES_GROWTH[2] as number;

export const GROWTH_ROWS: RatioRow[] = [
  { label: "売上高（万円）", values: [r45.sales, r46.sales, r47.sales], unit: "万円", better: "up" },
  { label: "増収率", formula: "売上高の伸び", values: SALES_GROWTH, better: "up", strong: true },
  { label: "営業利益（万円）", values: [r45.operating, r46.operating, r47.operating], unit: "万円", better: "up" },
  { label: "営業利益の伸び率", values: OPERATING_GROWTH, better: "up" },
];

// ───────── 核心⑤ 買い手の候補と見比べる ─────────

const a61 = AOSAGI_PL.第61期;
const a62 = AOSAGI_PL.第62期;
const ar62 = computePL(a62);
export const AOSAGI_TOTALS = bsTotals(AOSAGI_BS_62);
export const AOSAGI_DEBT = AOSAGI_BS_62.shortTermDebt + AOSAGI_BS_62.longTermDebt; // 125,000

export const AOSAGI_RATIOS = {
  sales: ar62.sales,
  grossMargin: grossMargin(a62), // 30.0
  grossMarginPrev: grossMargin(a61), // 30.0
  operatingMargin: operatingMargin(a62), // 6.0
  operatingMarginPrev: operatingMargin(a61), // 5.5
  equityRatio: equityRatio(AOSAGI_BS_62), // 32.0
  currentRatio: currentRatio(AOSAGI_BS_62), // 125.0
  salesGrowth: salesGrowth(a61, a62), // 10.0
};

export const KAWASEMI_RATIOS_47 = {
  sales: r47.sales,
  grossMargin: GROSS_MARGINS[2],
  operatingMargin: OPERATING_MARGINS[2],
  equityRatio: EQUITY_RATIOS[2],
  currentRatio: CURRENT_RATIOS[2],
  salesGrowth: SALES_GROWTH_47,
};

/** 売上の大きさ（あおさぎ機工は、かわせみ精工の何倍か） */
export const SIZE_TIMES = ar62.sales / r47.sales; // 11倍

const k = KAWASEMI_RATIOS_47;
const a = AOSAGI_RATIOS;
export const COMPARE_ROWS: RatioRow[] = [
  { label: "売上高（万円）", values: [k.sales, a.sales], unit: "万円" },
  { label: "粗利率", formula: "収益性", values: [k.grossMargin, a.grossMargin] },
  { label: "営業利益率", formula: "収益性", values: [k.operatingMargin, a.operatingMargin], strong: true },
  { label: "自己資本比率", formula: "安全性", values: [k.equityRatio, a.equityRatio], strong: true },
  { label: "流動比率", formula: "安全性", values: [k.currentRatio, a.currentRatio] },
  { label: "増収率", formula: "成長性", values: [k.salesGrowth, a.salesGrowth] },
];

/** B/Sの箱（第2章のかわせみ精工の箱と同じ組み方） */
function toBSBox(b: BSFigures): { left: BSGroup[]; right: BSGroup[] } {
  return {
    left: [
      {
        label: "流動資産",
        kind: "asset",
        note: "1年以内にお金になる",
        items: [
          { label: "現金預金", value: b.cash },
          { label: "売掛金など（売上債権）", value: b.receivables },
          { label: "在庫（棚卸資産）", value: b.inventory },
          { label: "その他", value: b.otherCurrentAssets },
        ],
      },
      {
        label: "固定資産",
        kind: "asset",
        note: "工場・機械・土地など",
        items: [
          { label: "建物・機械", value: b.buildingsMachinery },
          { label: "土地（買ったときの値段）", value: b.land },
          { label: "保険積立金", value: b.insuranceReserve },
          { label: "その他", value: b.otherFixedAssets },
        ],
      },
    ],
    right: [
      {
        label: "流動負債",
        kind: "liability",
        note: "1年以内に払う",
        items: [
          { label: "買掛金など（仕入債務）", value: b.payables },
          { label: "短期借入金（1年内に返す分を含む）", value: b.shortTermDebt },
          { label: "未払金・未払費用", value: b.accrued },
          { label: "未払法人税等", value: b.incomeTaxPayable },
          { label: "その他", value: b.otherCurrentLiabilities },
        ],
      },
      {
        label: "固定負債",
        kind: "liability",
        note: "長期借入金など",
        items: [
          { label: "長期借入金", value: b.longTermDebt },
          { label: "その他", value: b.otherFixedLiabilities },
        ],
      },
      {
        label: "純資産",
        kind: "equity",
        note: "返さなくてよいお金",
        items: [
          { label: "資本金", value: b.capital },
          { label: "利益剰余金（利益の積み上げ）", value: b.retainedEarnings },
        ],
      },
    ],
  };
}

export const AOSAGI_BS_BOX = toBSBox(AOSAGI_BS_62);

// ───────── クイズ ─────────

/** 1問目：大きさの違う2社（売上2億・営業利益1,600万 と 売上20億・営業利益6,000万） */
export const QUIZ_A = { sales: 20000, operating: 1600 };
export const QUIZ_B = { sales: 200000, operating: 6000 };
/** 2問目：流動比率（流動資産4,800・流動負債6,000 → 80%） */
export const QUIZ_CR = { currentAssets: 4800, currentLiabilities: 6000 };
