import type { BSGroup } from "../../types";
import { KAWASEMI_BS, bsTotals } from "../../company";

/**
 * 第2章の数字（単位：万円。すべて架空）。
 * B/Sの箱は、まとまりの合計を items から計算するので、左右がそろうかは tests で確かめる。
 */

/** 家計のB/S（年末）。家2,000・車200・預金300 ＝ 住宅ローン1,700・車のローン100・自分の分700 */
export const HOME_BS: { left: BSGroup[]; right: BSGroup[] } = {
  left: [
    {
      label: "持ち物（資産）",
      kind: "asset",
      items: [
        { label: "預金", value: 300 },
        { label: "家", value: 2000 },
        { label: "車", value: 200 },
      ],
    },
  ],
  right: [
    {
      label: "返すお金（負債）",
      kind: "liability",
      items: [
        { label: "住宅ローン", value: 1700 },
        { label: "車のローン", value: 100 },
      ],
    },
    {
      label: "自分の分（純資産）",
      kind: "equity",
      items: [{ label: "持ち物 − 返すお金", value: 700 }],
    },
  ],
};

/**
 * 同じ家計を「1年」の物差しで分け直したもの。
 * ローンのうち、来年1年で返す分（住宅80・車40）は流動負債、残りは固定負債になる。
 */
export const HOME_BS_SPLIT: { left: BSGroup[]; right: BSGroup[] } = {
  left: [
    { label: "流動資産", kind: "asset", note: "1年以内にお金になる", items: [{ label: "預金", value: 300 }] },
    {
      label: "固定資産",
      kind: "asset",
      note: "長く使う",
      items: [
        { label: "家", value: 2000 },
        { label: "車", value: 200 },
      ],
    },
  ],
  right: [
    {
      label: "流動負債",
      kind: "liability",
      note: "1年以内に返す",
      items: [
        { label: "住宅ローン（来年返す分）", value: 80 },
        { label: "車のローン（来年返す分）", value: 40 },
      ],
    },
    {
      label: "固定負債",
      kind: "liability",
      note: "返すのは1年より先",
      items: [
        { label: "住宅ローン（残り）", value: 1620 },
        { label: "車のローン（残り）", value: 60 },
      ],
    },
    { label: "純資産", kind: "equity", items: [{ label: "自分の分", value: 700 }] },
  ],
};

const b = KAWASEMI_BS.第47期;
export const KAWASEMI_TOTALS_47 = bsTotals(b);

/** かわせみ精工 第47期末のB/S（company.ts の数字から組み立てる） */
export const KAWASEMI_BS_BOX: { left: BSGroup[]; right: BSGroup[] } = {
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

/** 借入金の合計（短期＋長期） */
export const KAWASEMI_DEBT_47 = b.shortTermDebt + b.longTermDebt;

/** 第2章のクイズ「ある会社のB/S」 */
export const QUIZ_BS = { assets: 5000, liabilities: 3200 };
