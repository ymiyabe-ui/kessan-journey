/**
 * 物語の数字の検算。P/Lの各段、B/Sの左右、C/Fと現金の増減、章をまたぐつながりを確かめる。
 * 実行：npm test
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { computePL, ratio } from "../src/lib/pl.ts";
import {
  DEPRECIATION_47,
  KAWASEMI_BS,
  KAWASEMI_CF_47,
  KAWASEMI_PL,
  LAND_SALE,
  bsTotals,
  sum,
} from "../src/data/company.ts";
import { TAIYAKI_PL } from "../src/data/stages/stage1/figures.ts";

const pl45 = computePL(KAWASEMI_PL.第45期);
const pl46 = computePL(KAWASEMI_PL.第46期);
const pl47 = computePL(KAWASEMI_PL.第47期);

test("P/L：各段の利益（本文に書いた数字と一致する）", () => {
  assert.deepEqual(
    [pl45.gross, pl45.operating, pl45.ordinary, pl45.pretax, pl45.net],
    [7290, 1190, 930, 930, 651],
  );
  assert.deepEqual(
    [pl46.gross, pl46.operating, pl46.ordinary, pl46.pretax, pl46.net],
    [7410, 1210, 980, 980, 686],
  );
  assert.deepEqual(
    [pl47.gross, pl47.operating, pl47.ordinary, pl47.pretax, pl47.net],
    [7500, 1200, 1000, 1800, 1260],
  );
});

test("P/L：粗利率は 27% → 26% → 25%、営業利益率は 4% 前後", () => {
  assert.equal(ratio(pl45.gross, pl45.sales), 27);
  assert.equal(ratio(pl46.gross, pl46.sales), 26);
  assert.equal(ratio(pl47.gross, pl47.sales), 25);
  assert.equal(ratio(pl47.operating, pl47.sales), 4);
});

test("P/L：法人税等は、学習用の約束どおり税引前利益の3割", () => {
  for (const p of [pl45, pl46, pl47]) assert.equal(p.tax, Math.round(p.pretax * 0.3));
});

test("P/L：第47期だけ純利益が営業利益を上回る（土地の売却益のため）", () => {
  assert.ok(pl47.net > pl47.operating);
  assert.ok(pl46.net < pl46.operating && pl45.net < pl45.operating);
  assert.equal(pl47.extraGain, LAND_SALE.gain);
  assert.equal(LAND_SALE.price - LAND_SALE.bookValue, LAND_SALE.gain);
});

test("B/S：左右がそろう（資産 ＝ 負債 ＋ 純資産）", () => {
  for (const b of [KAWASEMI_BS.第46期, KAWASEMI_BS.第47期]) {
    const t = bsTotals(b);
    assert.equal(t.assets, t.liabilitiesAndNetAssets);
  }
  const t47 = bsTotals(KAWASEMI_BS.第47期);
  assert.deepEqual([t47.assets, t47.liabilities, t47.netAssets], [24000, 14000, 10000]);
});

test("P/L → B/S：純利益が利益剰余金に積み上がる（配当なし）", () => {
  assert.equal(KAWASEMI_BS.第47期.retainedEarnings, KAWASEMI_BS.第46期.retainedEarnings + pl47.net);
});

test("C/F：3区分の合計が、現金の増減と一致する", () => {
  const cf = KAWASEMI_CF_47;
  const total = sum(cf.operating) + sum(cf.investing) + sum(cf.financing);
  assert.equal(total, KAWASEMI_BS.第47期.cash - KAWASEMI_BS.第46期.cash);
});

test("C/F：各行が P/L と B/S の動きから説明できる", () => {
  const b0 = KAWASEMI_BS.第46期;
  const b1 = KAWASEMI_BS.第47期;
  const cf = KAWASEMI_CF_47;
  assert.equal(cf.operating.pretax, pl47.pretax);
  assert.equal(cf.operating.depreciation, DEPRECIATION_47);
  assert.equal(cf.operating.gainOnLandSale, -LAND_SALE.gain);
  assert.equal(cf.operating.receivablesChange, -(b1.receivables - b0.receivables));
  assert.equal(cf.operating.inventoryChange, -(b1.inventory - b0.inventory));
  assert.equal(cf.operating.payablesChange, b1.payables - b0.payables);
  assert.equal(cf.operating.taxPaid, -(b0.incomeTaxPayable + pl47.tax - b1.incomeTaxPayable));
  assert.equal(cf.investing.landSale, LAND_SALE.price);
  assert.equal(b0.land - b1.land, LAND_SALE.bookValue);
  // 建物・機械 ＝ 前の期末 ＋ 買った分 − 減価償却費（capex はお金が出ていくのでマイナスで持っている）
  assert.equal(b1.buildingsMachinery, b0.buildingsMachinery - cf.investing.capex - DEPRECIATION_47);
  assert.equal(b1.insuranceReserve - b0.insuranceReserve, -cf.investing.insurance);
  assert.equal(
    b1.shortTermDebt + b1.longTermDebt - (b0.shortTermDebt + b0.longTermDebt),
    cf.financing.debtRepayment,
  );
  // 動かしていない科目
  assert.equal(b1.otherCurrentAssets, b0.otherCurrentAssets);
  assert.equal(b1.otherFixedAssets, b0.otherFixedAssets);
  assert.equal(b1.accrued, b0.accrued);
  assert.equal(b1.otherCurrentLiabilities, b0.otherCurrentLiabilities);
  assert.equal(b1.otherFixedLiabilities, b0.otherFixedLiabilities);
  assert.equal(b1.capital, b0.capital);
});

test("第1章のたとえ（たい焼き屋）も、各段が合う", () => {
  const t = computePL(TAIYAKI_PL);
  assert.deepEqual([t.gross, t.operating, t.ordinary, t.pretax, t.net], [70, 20, 18, 21, 15]);
});
