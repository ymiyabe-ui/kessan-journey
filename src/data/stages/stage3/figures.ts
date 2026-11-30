import type { BridgeStep } from "../../types";
import { KAWASEMI_BS, KAWASEMI_CF_47, KAWASEMI_PL, LAND_SALE, sum } from "../../company";
import { computePL } from "../../../lib/pl";

/**
 * 第3章の数字（単位：万円。すべて架空）。
 * かわせみ精工の数字は company.ts から組み立てる。橋の終わりの値が合うかは tests で確かめる。
 */

/** たい焼き屋さんの屋台：300万円で買って、5年使う（定額で、毎年同じ額を費用にする） */
export const YATAI = { price: 300, years: 5 };
export const YATAI_DEPRECIATION = YATAI.price / YATAI.years;

const cf = KAWASEMI_CF_47;
const b46 = KAWASEMI_BS.第46期;
const b47 = KAWASEMI_BS.第47期;
const pl47 = computePL(KAWASEMI_PL.第47期);

export const OPERATING_CF = sum(cf.operating);
export const INVESTING_CF = sum(cf.investing);
export const FINANCING_CF = sum(cf.financing);
export const CASH_CHANGE = b47.cash - b46.cash;
export const NET_INCOME_47 = pl47.net;

/** 解説①：当期純利益は、利益剰余金に積み上がる */
export const RETAINED_BRIDGE = {
  start: { label: "利益剰余金（第46期末）", value: b46.retainedEarnings },
  steps: [{ label: "第47期の当期純利益", value: pl47.net, note: "P/Lのいちばん下の段が、そのまま足される" }] as BridgeStep[],
  end: { label: "利益剰余金（第47期末）", note: "B/Sの右側（純資産）に積み上がる" },
};

/** 解説④：税引前当期純利益から、営業CFへ */
export const OPERATING_BRIDGE = {
  start: { label: "税引前当期純利益（P/L）", value: cf.operating.pretax },
  steps: [
    { label: "減価償却費を足し戻す", value: cf.operating.depreciation, note: "費用だが、今年お金は出ていっていない" },
    {
      label: "土地の売却益を引く",
      value: cf.operating.gainOnLandSale,
      note: `本業の外。売ったお金${LAND_SALE.price.toLocaleString("ja-JP")}万円は投資CFで数える`,
    },
    { label: "売掛金が増えた分を引く", value: cf.operating.receivablesChange, note: "売ったのに、まだ入金されていない" },
    { label: "在庫が増えた分を引く", value: cf.operating.inventoryChange, note: "材料や部品に、お金が形を変えて残っている" },
    { label: "買掛金が増えた分を足す", value: cf.operating.payablesChange, note: "仕入れたのに、まだ払っていない" },
    { label: "法人税などを払った", value: cf.operating.taxPaid, note: "前の期の未払い分と、今期分の一部（中間納付）" },
  ] as BridgeStep[],
  end: { label: "営業キャッシュフロー", note: "本業が、1年で生んだお金" },
};

/** 解説⑤：期首の現金から、期末の現金へ（3区分） */
export const CASH_BRIDGE = {
  start: { label: "現金預金（第46期末）", value: b46.cash },
  steps: [
    { tag: "営業", label: "本業で生んだお金", value: OPERATING_CF },
    { tag: "投資", label: "新しい機械を買った", value: cf.investing.capex },
    { tag: "投資", label: "使っていない土地を売った", value: cf.investing.landSale },
    { tag: "投資", label: "保険の積み立て", value: cf.investing.insurance },
    { tag: "財務", label: "借入を返した", value: cf.financing.debtRepayment },
  ] as BridgeStep[],
  end: { label: "現金預金（第47期末）", note: `1年で増えたのは${CASH_CHANGE.toLocaleString("ja-JP")}万円だけ` },
};
