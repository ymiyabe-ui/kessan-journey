import type { BridgeStep, CardItem, RatioRow } from "../../types";
import {
  BIG_ORDER,
  DEAL,
  KAWASEMI_BS,
  KAWASEMI_CF_47,
  KAWASEMI_PL,
  LAND_SALE,
  NORMALIZATION_47,
  RETIREMENT_OBLIGATION_47,
  SGA_47,
  VALUATION_47,
  bsTotals,
} from "../../company";
import { computePL, formatManYen } from "../../../lib/pl";
import { equityRatio, currentRatio } from "../../../lib/ratios";
import { OPERATING_CF } from "../stage3/figures";
import { GROSS_GAP_47, GROSS_MARGINS, pct1 } from "../stage4/figures";
import {
  ALL_ADDBACK,
  EBITDA_NORMAL,
  EQUITY_RATIO_ADJUSTED,
  EQUITY_RATIO_BOOK,
  NORMAL_OPERATING,
  OFFICER_PAY_DIFF,
  OWNER_EXPENSES,
} from "../stage5/figures";
import { MARKET_NET_ASSETS, NORMAL_NET, PROPOSED_HIGH, PROPOSED_LOW } from "../stage6/figures";

/**
 * 最終ステージの数字（単位：万円。すべて架空）。
 * かわせみ精工の数字は company.ts と第1〜6章の数字から計算する。本文の数字との一致は tests で確かめる。
 */

const fmt = (n: number) => n.toLocaleString("ja-JP");
const pct0 = (n: number) => `${Math.round(n)}%`;

const pl45 = computePL(KAWASEMI_PL.第45期);
const pl46 = computePL(KAWASEMI_PL.第46期);
const pl47 = computePL(KAWASEMI_PL.第47期);
const b45 = KAWASEMI_BS.第45期;
const b46 = KAWASEMI_BS.第46期;
const b47 = KAWASEMI_BS.第47期;
const t47 = bsTotals(b47);

// ───────── 3期を通しで読む ─────────

export const SALES = [pl45.sales, pl46.sales, pl47.sales]; // 27,000 → 30,000
export const OPERATING = [pl45.operating, pl46.operating, pl47.operating]; // 1,190 → 1,210 → 1,200
export const NET = [pl45.net, pl46.net, pl47.net]; // 651 → 686 → 1,260
export const DEBT = [b45, b46, b47].map((b) => b.shortTermDebt + b.longTermDebt); // 11,000 → 10,000 → 9,000
export const NET_ASSETS = [b45, b46, b47].map((b) => bsTotals(b).netAssets); // 8,054 → 8,740 → 10,000
export const DEBT_47 = DEBT[2];
export const REPAYMENT = -KAWASEMI_CF_47.financing.debtRepayment; // 1,000
export const CAPEX_47 = -KAWASEMI_CF_47.investing.capex; // 1,400
export const ASSETS_47 = t47.assets; // 24,000
export const NET_ASSETS_47 = t47.netAssets; // 10,000

/** B/Sの3期末（純資産・借入金・自己資本比率・流動比率） */
export const BS_ROWS: RatioRow[] = [
  { label: "純資産（万円）", values: NET_ASSETS, unit: "万円", better: "up" },
  { label: "借入金（万円）", values: DEBT, unit: "万円", better: "down" },
  { label: "自己資本比率", formula: "純資産 ÷ 資産合計", values: [b45, b46, b47].map(equityRatio), better: "up", strong: true },
  { label: "流動比率", formula: "流動資産 ÷ 流動負債", values: [b45, b46, b47].map(currentRatio), better: "up" },
];

/** 6つの目で、かわせみ精工を読むと（章ごとに、わかったことを1つ） */
export const SIX_EYES: CardItem[] = [
  {
    emoji: "🪜",
    title: "階段で読む目",
    sub: "第1章",
    text: `純利益${fmt(pl47.net)}万円のうち${fmt(LAND_SALE.gain)}万円は、土地を売った一度きりの利益。続くもうけの営業利益は${OPERATING.map(fmt).join(" → ")}万円で横ばい。`,
    tone: "sea",
  },
  {
    emoji: "⚖️",
    title: "左右で読む目",
    sub: "第2章",
    text: `資産${formatManYen(ASSETS_47)}のうち、純資産は${formatManYen(NET_ASSETS_47)}。借入${fmt(DEBT_47)}万円は、毎年${fmt(REPAYMENT)}万円ずつ減っている。`,
    tone: "sky",
  },
  {
    emoji: "💧",
    title: "お金の流れで読む目",
    sub: "第3章",
    text: `本業が1年で生んだお金は${fmt(OPERATING_CF)}万円で、返済の${fmt(REPAYMENT)}万円はまかなえている。機械の${fmt(CAPEX_47)}万円は、土地を売ったお金で買えた。`,
    tone: "sea",
  },
  {
    emoji: "🩺",
    title: "健康診断の目",
    sub: "第4章",
    text: `売上は伸びているのに、粗利率は${GROSS_MARGINS.map(pct0).join(" → ")}。鋼材の値上がりを売値に乗せきれていない。倒れにくさ（自己資本比率${pct1(EQUITY_RATIO_BOOK)}）は厚い。`,
    tone: "lantern",
  },
  {
    emoji: "🔍",
    title: "買い手の目",
    sub: "第5章",
    text: `社長がいなくなったあとの姿に直すと、ふだん稼ぐ力は${fmt(NORMAL_OPERATING)}万円。載っていない退職金の約束が${fmt(RETIREMENT_OBLIGATION_47)}万円。借入${fmt(DEBT_47)}万円に社長の個人保証。`,
    tone: "coral",
  },
  {
    emoji: "🏷️",
    title: "値付けの目",
    sub: "第6章",
    text: `時価純資産は${formatManYen(MARKET_NET_ASSETS)}。値段の目安は、おおよそ${formatManYen(PROPOSED_LOW).replace(/円$/, "")}〜${formatManYen(PROPOSED_HIGH)}。意向表明は${formatManYen(DEAL.loiPrice)}。`,
    tone: "lantern",
  },
];

// ───────── 役員会の質問への答えに使う数字 ─────────

export const NET_47 = pl47.net; // 1,260
export const ORDINARY_47 = pl47.ordinary; // 1,000
export const LAND_GAIN_47 = LAND_SALE.gain; // 800
export const NET_46 = pl46.net; // 686
export const GROSS_GAP = GROSS_GAP_47; // 600
export const SUCCESSOR_PAY = NORMALIZATION_47.successorPay; // 1,200
export const OWNER_PAY = SGA_47.officerPay; // 1,800
export const OWNER_PAY_DIFF = OFFICER_PAY_DIFF; // 600
export const OWNER_EXPENSES_47 = OWNER_EXPENSES; // 250
export const RETIREMENT_ACCRUAL = NORMALIZATION_47.retirementAccrual; // 150
export const NORMAL_47 = NORMAL_OPERATING; // 1,900
export const EBITDA_47 = EBITDA_NORMAL; // 3,000
export const EQUITY_BOOK = EQUITY_RATIO_BOOK; // 41.7
export const EQUITY_ADJUSTED = EQUITY_RATIO_ADJUSTED; // 33.3
export const ALL_ADDBACK_47 = ALL_ADDBACK; // 3,250

/** 大口の注文：売上の増え分（年6,000）・ひと月分（500）・入金待ちでふくらむ売掛金（1,000） */
export const BIG_ORDER_SALES_UP = pl47.sales * BIG_ORDER.salesIncreaseRate;
export const BIG_ORDER_MONTHLY = BIG_ORDER_SALES_UP / 12;
export const BIG_ORDER_RECEIVABLES_UP = BIG_ORDER_MONTHLY * BIG_ORDER.collectionMonths;

// ───────── 値段の質問 ─────────

export const LOI_PRICE = DEAL.loiPrice; // 13,000
/** 時価純資産への上乗せ（2,500） */
export const LOI_PREMIUM = LOI_PRICE - MARKET_NET_ASSETS;
/** 上乗せは、ふだんの税引後の利益の何年分か（2.10…） */
export const LOI_YEARS = LOI_PREMIUM / NORMAL_NET;
/** 本文に書く形（小数1桁。2.1） */
export const LOI_YEARS_1 = Math.round(LOI_YEARS * 10) / 10;

/** 買い手に見せる橋：時価純資産 → ＋ 稼ぐ力への上乗せ → 意向表明の金額 */
export const LOI_BRIDGE = {
  start: { label: "時価純資産", value: MARKET_NET_ASSETS, note: "持っているものを、今の値段で数えると（第6章）" },
  steps: [
    {
      tag: "稼ぐ力",
      label: `手元に残るもうけの、約${LOI_YEARS_1}年分`,
      value: LOI_PREMIUM,
      note: `ふだんの税引後の利益${fmt(NORMAL_NET)}万円 × 約${LOI_YEARS_1}年`,
    },
  ] as BridgeStep[],
  end: { label: "意向表明の金額", note: "持っているものに、稼ぐ力への上乗せ" },
};

export { MARKET_NET_ASSETS, NORMAL_NET, PROPOSED_LOW, PROPOSED_HIGH };

// ───────── クイズ ─────────

/** 1問目：土地を売っていなかったら、第47期の純利益は（経常利益1,000 × 7割 ＝ 700） */
export const NET_WITHOUT_LAND = Math.round(pl47.ordinary * (1 - VALUATION_47.taxRate));
