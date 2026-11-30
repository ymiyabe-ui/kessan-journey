import type { BridgeStep, BSGroup, RatioRow } from "../../types";
import {
  DEPRECIATION_47,
  GUARANTEED_DEBT_47,
  KAWASEMI_BS,
  KAWASEMI_PL,
  LAND_SALE,
  NORMALIZATION_47,
  RETIREMENT_OBLIGATION_47,
  SGA_47,
  bsTotals,
  sum,
} from "../../company";
import { computePL } from "../../../lib/pl";
import { PAN_PL } from "../stage1/figures";
import { KAWASEMI_BS_BOX } from "../stage2/figures";

/**
 * 第5章の数字（単位：万円。すべて架空）。
 * かわせみ精工の数字は company.ts から計算する。本文の数字との一致は tests で確かめる。
 */

const pl = KAWASEMI_PL.第47期;
const r = computePL(pl);
const N = NORMALIZATION_47;
const b47 = KAWASEMI_BS.第47期;

export const SALES_47 = r.sales; // 30,000
export const GROSS_47 = r.gross; // 7,500
export const OPERATING_47 = r.operating; // 1,200
export const PRETAX_47 = r.pretax; // 1,800
export const NET_47 = r.net; // 1,260
/** 営業外の出入り（営業外費用 − 営業外収益）。借入の利息など */
export const NON_OP_NET_47 = pl.nonOpExpense - pl.nonOpIncome; // 200

// ───────── 核心① パン屋さんのたとえ（第1章のクイズの数字） ─────────

/** 販管費1,000のうち、店主が自分に払う報酬が600。雇った店長に任せるなら400 */
export const PAN = {
  sales: PAN_PL.sales, // 2,000
  sga: PAN_PL.sga, // 1,000
  operating: computePL(PAN_PL).operating, // 300
  ownerPay: 600,
  ownerPayLow: 300,
  managerPay: 400,
};
/** 店主の報酬を300にしたときの営業利益（600） */
export const PAN_OPERATING_LOW = PAN.operating + (PAN.ownerPay - PAN.ownerPayLow);
/** 店長に任せたときの、ふだん稼ぐ力（500） */
export const PAN_NORMAL = PAN.operating + (PAN.ownerPay - PAN.managerPay);

// ───────── 核心②③ 正常収益力 ─────────

/** 社長の報酬と、後任の報酬の差（600） */
export const OFFICER_PAY_DIFF = SGA_47.officerPay - N.successorPay;
/** 社長のための経費（250 ＝ 車200 ＋ 私的な付き合い50） */
export const OWNER_EXPENSES = N.ownerCar + N.ownerEntertainment;
/** 正常収益力（営業利益の段。1,900） */
export const NORMAL_OPERATING = OPERATING_47 + OFFICER_PAY_DIFF + OWNER_EXPENSES - N.retirementAccrual;
/** 決算書より、いくら大きいか（700） */
export const NORMAL_GAP = NORMAL_OPERATING - OPERATING_47;

/** 買い手のもとでの販管費（5,600） */
export const SGA_AFTER = sum(SGA_47) - OFFICER_PAY_DIFF - OWNER_EXPENSES + N.retirementAccrual;

const row = (label: string, before: number, after: number, extra: Partial<RatioRow> = {}): RatioRow => ({
  label,
  values: [before, after],
  unit: "万円",
  better: "down",
  ...extra,
});

/** 販管費を「決算書」と「買い手のもとで」の2列に並べた表 */
export const SGA_ROWS: RatioRow[] = [
  row("役員報酬（社長）", SGA_47.officerPay, N.successorPay, { formula: "後任に払う見込みの額に", strong: true }),
  row("給料・賞与", SGA_47.salaries, SGA_47.salaries, { formula: "事務・営業の社員" }),
  row("法定福利費など", SGA_47.welfare, SGA_47.welfare),
  row("運賃", SGA_47.freight, SGA_47.freight, { formula: "部品の配送" }),
  row("車両費", SGA_47.vehicle, SGA_47.vehicle - N.ownerCar, { formula: `うち社長の車${N.ownerCar}` }),
  row("交際費", SGA_47.entertainment, SGA_47.entertainment - N.ownerEntertainment, {
    formula: `うち私的な付き合い${N.ownerEntertainment}`,
  }),
  row("地代家賃・水道光熱など", SGA_47.rentUtilities, SGA_47.rentUtilities),
  row("その他", SGA_47.other, SGA_47.other),
  row("退職金の約束の増え分", 0, N.retirementAccrual, { formula: "決算書に載っていない" }),
  row("販管費の合計", sum(SGA_47), SGA_AFTER, { strong: true }),
  row("営業利益", OPERATING_47, GROSS_47 - SGA_AFTER, { formula: `粗利${GROSS_47.toLocaleString("ja-JP")} − 販管費`, better: "up", strong: true }),
];

/** 決算書の利益（税引前当期純利益）から、正常収益力への橋 */
export const NORMAL_BRIDGE = {
  start: {
    label: "税引前当期純利益（決算書）",
    value: PRETAX_47,
    note: "第3章のお金の橋と同じ出発点",
  },
  steps: [
    {
      tag: "一度きり",
      label: "土地の売却益を除く",
      value: -LAND_SALE.gain,
      note: "第1章の特別利益。毎年は起きない",
    },
    {
      tag: "本業の外",
      label: "借入の利息などを外す",
      value: NON_OP_NET_47,
      note: `営業外費用${pl.nonOpExpense}万円 − 営業外収益${pl.nonOpIncome}万円。借入をどうするかは買い手が決めるので、本業の力と分けて見る。**ここで営業利益${OPERATING_47.toLocaleString("ja-JP")}万円に戻る**`,
    },
    {
      tag: "社長",
      label: "社長の報酬を、後任の報酬にする",
      value: OFFICER_PAY_DIFF,
      note: `${SGA_47.officerPay.toLocaleString("ja-JP")}万円 → ${N.successorPay.toLocaleString("ja-JP")}万円の、差だけ`,
    },
    {
      tag: "社長",
      label: "社長のための経費を足し戻す",
      value: OWNER_EXPENSES,
      note: `会社の車${N.ownerCar}万円と、私的な付き合い${N.ownerEntertainment}万円。買い手のもとでは要らない`,
    },
    {
      tag: "載っていない",
      label: "退職金の約束の増え分を、費用に入れる",
      value: -N.retirementAccrual,
      note: "毎年かかっているのに、決算書に出ていない費用",
    },
  ] as BridgeStep[],
  end: { label: "正常収益力（ふだん稼ぐ力）", note: "買い手のもとで、ふつうに続けたときの毎年のもうけ" },
};

// ───────── 核心④ EBITDA ─────────

export const EBITDA_BOOK = OPERATING_47 + DEPRECIATION_47; // 2,300
export const EBITDA_NORMAL = NORMAL_OPERATING + DEPRECIATION_47; // 3,000
export const OP_MARGIN_BOOK = (OPERATING_47 / SALES_47) * 100; // 4.0
export const OP_MARGIN_NORMAL = (NORMAL_OPERATING / SALES_47) * 100; // 6.33
export const EBITDA_MARGIN_BOOK = (EBITDA_BOOK / SALES_47) * 100; // 7.67
export const EBITDA_MARGIN_NORMAL = (EBITDA_NORMAL / SALES_47) * 100; // 10.0

export const EBITDA_ROWS: RatioRow[] = [
  { label: "営業利益（万円）", values: [OPERATING_47, NORMAL_OPERATING], unit: "万円", better: "up" },
  {
    label: "減価償却費（万円）",
    formula: "工場の機械・建物など",
    values: [DEPRECIATION_47, DEPRECIATION_47],
    unit: "万円",
  },
  { label: "EBITDA（万円）", formula: "営業利益 ＋ 減価償却費", values: [EBITDA_BOOK, EBITDA_NORMAL], unit: "万円", better: "up", strong: true },
  { label: "営業利益率", values: [OP_MARGIN_BOOK, OP_MARGIN_NORMAL], better: "up" },
  { label: "EBITDA ÷ 売上高", values: [EBITDA_MARGIN_BOOK, EBITDA_MARGIN_NORMAL], better: "up" },
];

// ───────── 核心⑤ 簿外債務 ─────────

const t47 = bsTotals(b47);
export const ASSETS_47 = t47.assets; // 24,000
export const NET_ASSETS_47 = t47.netAssets; // 10,000
export const NET_ASSETS_ADJUSTED = t47.netAssets - RETIREMENT_OBLIGATION_47; // 8,000
export const EQUITY_RATIO_BOOK = (t47.netAssets / t47.assets) * 100; // 41.7
export const EQUITY_RATIO_ADJUSTED = (NET_ASSETS_ADJUSTED / t47.assets) * 100; // 33.3

/** 退職金の約束を入れ直した B/S の箱（左は第2章と同じ。右に「載っていない約束」を足し、純資産を減らす） */
export const ADJUSTED_BS_BOX: { left: BSGroup[]; right: BSGroup[] } = {
  left: KAWASEMI_BS_BOX.left,
  right: [
    ...KAWASEMI_BS_BOX.right.filter((g) => g.kind === "liability"),
    {
      label: "載っていない約束",
      kind: "liability",
      note: "退職金。決算書には出ていない",
      items: [{ label: "退職金の約束（今、全員が自分から辞めたら払う額）", value: RETIREMENT_OBLIGATION_47 }],
    },
    {
      label: "純資産",
      kind: "equity",
      note: "入れ直したあと",
      items: [
        { label: "資本金", value: b47.capital },
        { label: "利益剰余金（退職金の約束の分を引いたあと）", value: b47.retainedEarnings - RETIREMENT_OBLIGATION_47 },
      ],
    },
  ],
};

// ───────── 核心⑥ 個人保証 ─────────

export const GUARANTEED_DEBT = GUARANTEED_DEBT_47; // 9,000
export const SHORT_DEBT_47 = b47.shortTermDebt; // 1,200
export const LONG_DEBT_47 = b47.longTermDebt; // 7,800

// ───────── 実践 ─────────

/** 社長に関わる費用を全部足し戻したときの「正常収益力」（3,250。後任の報酬が入っていない） */
export const ALL_ADDBACK = OPERATING_47 + SGA_47.officerPay + OWNER_EXPENSES;
/** 決算書の営業利益の何倍か（2.7倍） */
export const ALL_ADDBACK_TIMES = ALL_ADDBACK / OPERATING_47;

// ───────── クイズ ─────────

/** 1問目：営業利益500・社長の報酬2,000 → 後任1,000・社長の車100 → 正常収益力1,600 */
export const QUIZ_N = { operating: 500, ownerPay: 2000, successorPay: 1000, ownerCar: 100 };
export const QUIZ_N_ANSWER = QUIZ_N.operating + (QUIZ_N.ownerPay - QUIZ_N.successorPay) + QUIZ_N.ownerCar;
