import type { PLFigures } from "../../types";

/**
 * 第1章のたとえ話「駅前のたい焼き屋さんの1年」（単位：万円。架空）。
 * 売上100 − 材料30 ＝ 粗利70 − 家賃とアルバイト代50 ＝ 営業利益20
 * − 借入の利息2 ＝ 経常利益18 ＋ 古い焼き台が売れた3 ＝ 税引前21 − 税金6 ＝ 純利益15
 * （税金は、学習用に「税引前の3割」を四捨五入している）
 */
export const TAIYAKI_PL: PLFigures = {
  sales: 100,
  cogs: 30,
  sga: 50,
  nonOpIncome: 0,
  nonOpExpense: 2,
  extraGain: 3,
  extraLoss: 0,
  tax: 6,
};

/**
 * 第1章のクイズ「町のパン屋さんの1年」（単位：万円。架空）。
 * 売上2,000 − 原価700 ＝ 粗利1,300 − 販管費1,000 ＝ 営業利益300 − 支払利息50 ＝ 経常利益250
 */
export const PAN_PL: PLFigures = {
  sales: 2000,
  cogs: 700,
  sga: 1000,
  nonOpIncome: 0,
  nonOpExpense: 50,
  extraGain: 0,
  extraLoss: 0,
  tax: 0,
};
