import type { PLFigures } from "./types";

/**
 * 物語の会社「かわせみ精工」の決算書（すべて架空。単位は万円）。
 * 章をまたいで同じ数字を使うので、数字はここだけに書き、章のデータはここから読む。
 * 数字を変えたら `npm test`（tests/numbers.test.ts）で検算する。
 *
 * 会社の設定：水瀬町の川沿いの町工場。金属部品の切削加工。創業は先代（社長の父）、
 * いまの川瀬社長（68歳）は二代目。社員18名。娘は別の仕事をしていて継がない。
 * 第47期が直前期（いちばん新しい決算）。
 */

export const PERIODS = ["第45期", "第46期", "第47期"] as const;
export const PERIOD_NOTE = ["3期前", "2期前", "直前期"] as const;

/**
 * P/L（3期分）。
 * 筋書き：売上は少しずつ伸びている（2.7億→3億）。ただ材料の値上がりで粗利率が下がり（27%→25%）、
 * 本業のもうけ（営業利益）は約1,200万円で横ばい。第47期は使っていない土地を売った「一度きり」の
 * 売却益800万円が特別利益に入り、当期純利益だけが前の期のほぼ倍に見える。
 * 法人税等は、学習用にざっくり「税引前利益の3割」としている。
 */
export const KAWASEMI_PL: Record<(typeof PERIODS)[number], PLFigures> = {
  第45期: {
    sales: 27000,
    cogs: 19710,
    sga: 6100,
    nonOpIncome: 40,
    nonOpExpense: 300,
    extraGain: 0,
    extraLoss: 0,
    tax: 279,
  },
  第46期: {
    sales: 28500,
    cogs: 21090,
    sga: 6200,
    nonOpIncome: 50,
    nonOpExpense: 280,
    extraGain: 0,
    extraLoss: 0,
    tax: 294,
  },
  第47期: {
    sales: 30000,
    cogs: 22500,
    sga: 6300,
    nonOpIncome: 60,
    nonOpExpense: 260,
    extraGain: 800,
    extraLoss: 0,
    tax: 540,
  },
};

export const KAWASEMI_PL_LIST: PLFigures[] = PERIODS.map((p) => KAWASEMI_PL[p]);
export const LATEST_PL = KAWASEMI_PL.第47期;

/** 第47期の、特別利益の中身 */
export const LAND_SALE = {
  /** 売った土地の帳簿の値段（簿価） */
  bookValue: 400,
  /** 売れた値段 */
  price: 1200,
  /** 売却益 ＝ 売れた値段 − 簿価（P/Lの特別利益と一致させる） */
  gain: 800,
};

/** 減価償却費（第47期）。第5章の EBITDA、第3章の C/F で使う */
export const DEPRECIATION_47 = 1100;

// ───────── 貸借対照表（B/S）。第2章・第3章で使う ─────────

export interface BSFigures {
  // 流動資産
  cash: number; // 現金預金
  receivables: number; // 売上債権（売掛金・受取手形）
  inventory: number; // 棚卸資産（在庫）
  otherCurrentAssets: number;
  // 固定資産
  buildingsMachinery: number; // 建物・機械装置（減価償却するもの）
  land: number; // 土地（簿価）
  insuranceReserve: number; // 保険積立金
  otherFixedAssets: number;
  // 流動負債
  payables: number; // 仕入債務（買掛金・支払手形）
  shortTermDebt: number; // 短期借入金（1年内に返す分を含む）
  accrued: number; // 未払金・未払費用
  incomeTaxPayable: number; // 未払法人税等
  otherCurrentLiabilities: number;
  // 固定負債
  longTermDebt: number; // 長期借入金
  otherFixedLiabilities: number;
  // 純資産
  capital: number; // 資本金
  retainedEarnings: number; // 利益剰余金
}

/** 第46期末（2期前の決算日）と第47期末（直前期の決算日）。配当はしていない */
export const KAWASEMI_BS: { 第46期: BSFigures; 第47期: BSFigures } = {
  第46期: {
    cash: 3990,
    receivables: 4700,
    inventory: 2500,
    otherCurrentAssets: 300,
    buildingsMachinery: 7000,
    land: 3400,
    insuranceReserve: 1100,
    otherFixedAssets: 400,
    payables: 3000,
    shortTermDebt: 1200,
    accrued: 900,
    incomeTaxPayable: 150,
    otherCurrentLiabilities: 400,
    longTermDebt: 8800,
    otherFixedLiabilities: 200,
    capital: 1000,
    retainedEarnings: 7740,
  },
  第47期: {
    cash: 4200,
    receivables: 5000,
    inventory: 2600,
    otherCurrentAssets: 300,
    buildingsMachinery: 7300,
    land: 3000,
    insuranceReserve: 1200,
    otherFixedAssets: 400,
    payables: 3200,
    shortTermDebt: 1200,
    accrued: 900,
    incomeTaxPayable: 300,
    otherCurrentLiabilities: 400,
    longTermDebt: 7800,
    otherFixedLiabilities: 200,
    capital: 1000,
    retainedEarnings: 9000,
  },
};

/** 第47期のキャッシュフロー計算書（間接法を、学習用に簡略化したもの） */
export const KAWASEMI_CF_47 = {
  operating: {
    pretax: 1800, // 税引前当期純利益
    depreciation: 1100, // 減価償却費（お金が出ていかない費用なので足し戻す）
    gainOnLandSale: -800, // 土地の売却益（お金の入りは投資CFで数えるので引く）
    receivablesChange: -300, // 売上債権が増えた分（まだ入金されていない）
    inventoryChange: -100, // 在庫が増えた分
    payablesChange: 200, // 仕入債務が増えた分（まだ払っていない）
    taxPaid: -390, // 法人税等の支払額
  },
  investing: {
    capex: -1400, // 機械の購入
    landSale: 1200, // 土地の売却による収入
    insurance: -100, // 保険積立金の積み増し
  },
  financing: {
    debtRepayment: -1000, // 長期借入金の返済
  },
};

/** 合計の小さな関数（テストと画面の両方で使う） */
export const sum = (o: Record<string, number>) => Object.values(o).reduce((a, b) => a + b, 0);

export function bsTotals(b: BSFigures) {
  const currentAssets = b.cash + b.receivables + b.inventory + b.otherCurrentAssets;
  const fixedAssets = b.buildingsMachinery + b.land + b.insuranceReserve + b.otherFixedAssets;
  const currentLiabilities =
    b.payables + b.shortTermDebt + b.accrued + b.incomeTaxPayable + b.otherCurrentLiabilities;
  const fixedLiabilities = b.longTermDebt + b.otherFixedLiabilities;
  const netAssets = b.capital + b.retainedEarnings;
  return {
    currentAssets,
    fixedAssets,
    assets: currentAssets + fixedAssets,
    currentLiabilities,
    fixedLiabilities,
    liabilities: currentLiabilities + fixedLiabilities,
    netAssets,
    liabilitiesAndNetAssets: currentLiabilities + fixedLiabilities + netAssets,
  };
}
