/**
 * 物語の数字の検算。P/Lの各段、B/Sの左右、C/Fと現金の増減、章をまたぐつながりを確かめる。
 * 実行：npm test
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { computePL, ratio } from "../src/lib/pl.ts";
import {
  AOSAGI_BS_62,
  AOSAGI_PL,
  CAPEX_46,
  DEPRECIATION_46,
  DEPRECIATION_47,
  KAWASEMI_BS,
  KAWASEMI_CF_47,
  KAWASEMI_PL,
  LAND_SALE,
  bsTotals,
  sum,
} from "../src/data/company.ts";
import {
  currentRatio,
  equityRatio,
  grossMargin,
  growthRate,
  operatingMargin,
  salesGrowth,
} from "../src/lib/ratios.ts";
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

// ───────── 第4章：第45期末のB/S・あおさぎ機工・指標 ─────────

test("B/S：第45期末も左右がそろい、利益剰余金が第46期末につながる", () => {
  const b45 = KAWASEMI_BS.第45期;
  const t = bsTotals(b45);
  assert.equal(t.assets, t.liabilitiesAndNetAssets);
  assert.deepEqual([t.assets, t.liabilities, t.netAssets], [23594, 15540, 8054]);
  assert.equal(b45.retainedEarnings, 7054);
  assert.equal(KAWASEMI_BS.第46期.retainedEarnings, b45.retainedEarnings + pl46.net);
  // 借入は毎年1,000ずつ返している：11,000 → 10,000 → 9,000
  const debt = [b45, KAWASEMI_BS.第46期, KAWASEMI_BS.第47期].map((b) => b.shortTermDebt + b.longTermDebt);
  assert.deepEqual(debt, [11000, 10000, 9000]);
});

test("C/F：第46期の現金の動きも、B/Sの動きから説明できる（本文には出さない）", () => {
  const b0 = KAWASEMI_BS.第45期;
  const b1 = KAWASEMI_BS.第46期;
  const operating =
    pl46.pretax +
    DEPRECIATION_46 -
    (b1.receivables - b0.receivables) -
    (b1.inventory - b0.inventory) +
    (b1.payables - b0.payables) -
    (b0.incomeTaxPayable + pl46.tax - b1.incomeTaxPayable);
  assert.equal(b1.buildingsMachinery, b0.buildingsMachinery + CAPEX_46 - DEPRECIATION_46);
  assert.equal(b1.land, b0.land);
  const investing = -CAPEX_46 - (b1.insuranceReserve - b0.insuranceReserve);
  const financing = b1.shortTermDebt + b1.longTermDebt - (b0.shortTermDebt + b0.longTermDebt);
  assert.equal(operating, 1546);
  assert.equal(operating + investing + financing, b1.cash - b0.cash);
  for (const k of ["otherCurrentAssets", "otherFixedAssets", "accrued", "otherCurrentLiabilities", "otherFixedLiabilities", "capital"] as const) {
    assert.equal(b1[k], b0[k], `${k} は動かしていない`);
  }
});

test("あおさぎ機工：P/Lの各段・税・B/Sの左右", () => {
  const a61 = computePL(AOSAGI_PL.第61期);
  const a62 = computePL(AOSAGI_PL.第62期);
  assert.deepEqual([a61.gross, a61.operating, a61.ordinary, a61.net], [90000, 16500, 15000, 10500]);
  assert.deepEqual([a62.gross, a62.operating, a62.ordinary, a62.net], [99000, 19800, 18000, 12600]);
  for (const p of [a61, a62]) assert.equal(p.tax, Math.round(p.pretax * 0.3));
  const t = bsTotals(AOSAGI_BS_62);
  assert.equal(t.assets, t.liabilitiesAndNetAssets);
  assert.deepEqual([t.assets, t.currentAssets, t.currentLiabilities, t.liabilities, t.netAssets], [300000, 150000, 120000, 204000, 96000]);
  assert.equal(AOSAGI_BS_62.shortTermDebt + AOSAGI_BS_62.longTermDebt, 125000);
});

const r1 = (n: number) => Math.round(n * 10) / 10;

test("指標：かわせみ精工の3期（本文に書いた数字と一致する）", () => {
  const pls = [KAWASEMI_PL.第45期, KAWASEMI_PL.第46期, KAWASEMI_PL.第47期];
  const bss = [KAWASEMI_BS.第45期, KAWASEMI_BS.第46期, KAWASEMI_BS.第47期];
  assert.deepEqual(pls.map(grossMargin).map(r1), [27, 26, 25]);
  assert.deepEqual(pls.map(operatingMargin).map(r1), [4.4, 4.2, 4]);
  assert.deepEqual(bss.map(equityRatio).map(r1), [34.1, 37.4, 41.7]);
  assert.deepEqual(bss.map(currentRatio).map(Math.round), [211, 203, 202]);
  assert.deepEqual([salesGrowth(pls[0], pls[1]), salesGrowth(pls[1], pls[2])].map(r1), [5.6, 5.3]);
  assert.deepEqual([growthRate(pl45.operating, pl46.operating), growthRate(pl46.operating, pl47.operating)].map(r1), [1.7, -0.8]);
  // どの期も流動比率は200%を超え、自己資本比率は年々上がる（本文の主張）
  for (const b of bss) assert.ok(currentRatio(b) > 200);
  assert.ok(equityRatio(bss[0]) < equityRatio(bss[1]) && equityRatio(bss[1]) < equityRatio(bss[2]));
});

test("指標：あおさぎ機工は、稼ぐ力と伸びる力は上、倒れにくさは薄い", () => {
  const a61 = AOSAGI_PL.第61期;
  const a62 = AOSAGI_PL.第62期;
  assert.deepEqual([grossMargin(a61), grossMargin(a62)].map(r1), [30, 30]);
  assert.deepEqual([operatingMargin(a61), operatingMargin(a62)].map(r1), [5.5, 6]);
  assert.equal(r1(equityRatio(AOSAGI_BS_62)), 32);
  assert.equal(r1(currentRatio(AOSAGI_BS_62)), 125);
  assert.equal(r1(salesGrowth(a61, a62)), 10);
  const k47 = KAWASEMI_PL.第47期;
  const kb = KAWASEMI_BS.第47期;
  assert.ok(operatingMargin(a62) > operatingMargin(k47));
  assert.ok(salesGrowth(a61, a62) > salesGrowth(KAWASEMI_PL.第46期, k47));
  assert.ok(equityRatio(AOSAGI_BS_62) < equityRatio(kb));
  assert.ok(currentRatio(AOSAGI_BS_62) < currentRatio(kb) && currentRatio(AOSAGI_BS_62) > 100);
  // 借入が純資産より多い（本文の主張）
  assert.ok(AOSAGI_BS_62.shortTermDebt + AOSAGI_BS_62.longTermDebt > bsTotals(AOSAGI_BS_62).netAssets);
  // 営業利益だけで、かわせみ精工の売上の半分を超える（物語の台詞）
  assert.ok(computePL(a62).operating > k47.sales / 2);
  assert.equal(Math.round(a62.sales / k47.sales), 11);
});

// ───────── 第5章：M&Aの目で読み直す ─────────
import {
  GUARANTEED_DEBT_47,
  NORMALIZATION_47,
  RETIREMENT_OBLIGATION_47,
  SGA_47,
} from "../src/data/company.ts";
import {
  ADJUSTED_BS_BOX,
  ALL_ADDBACK,
  EBITDA_BOOK,
  EBITDA_NORMAL,
  EQUITY_RATIO_ADJUSTED,
  NORMAL_BRIDGE,
  NORMAL_OPERATING,
  OP_MARGIN_NORMAL,
  PAN_NORMAL,
  PAN_OPERATING_LOW,
  SGA_AFTER,
  SGA_ROWS,
  QUIZ_N_ANSWER,
} from "../src/data/stages/stage5/figures.ts";

test("第5章：販管費の内訳の合計が P/L と一致し、社長の経費は内数に収まる", () => {
  assert.equal(sum(SGA_47), KAWASEMI_PL.第47期.sga);
  assert.ok(NORMALIZATION_47.ownerCar < SGA_47.vehicle);
  assert.ok(NORMALIZATION_47.ownerEntertainment < SGA_47.entertainment);
  assert.ok(NORMALIZATION_47.successorPay < SGA_47.officerPay);
});

test("第5章：正常収益力の橋は、税引前1,800から営業利益1,200を通って1,900に届く", () => {
  const s = NORMAL_BRIDGE.steps;
  assert.equal(NORMAL_BRIDGE.start.value, pl47.pretax);
  // 一度きりと本業の外を外すと、営業利益に戻る
  assert.equal(NORMAL_BRIDGE.start.value + s[0].value + s[1].value, pl47.operating);
  assert.equal(-s[0].value, LAND_SALE.gain);
  const end = s.reduce((a, x) => a + x.value, NORMAL_BRIDGE.start.value);
  assert.equal(end, NORMAL_OPERATING);
  assert.equal(NORMAL_OPERATING, 1900);
  // 販管費の2列の表とも一致する（買い手のもとの販管費5,600 → 営業利益1,900）
  assert.equal(SGA_AFTER, 5600);
  assert.equal(pl47.gross - SGA_AFTER, NORMAL_OPERATING);
  const opRow = SGA_ROWS.find((r) => r.label === "営業利益")!;
  assert.deepEqual(opRow.values, [pl47.operating, NORMAL_OPERATING]);
  const totalRow = SGA_ROWS.find((r) => r.label === "販管費の合計")!;
  const items = SGA_ROWS.filter((r) => r !== opRow && r !== totalRow);
  for (const col of [0, 1]) {
    assert.equal(items.reduce((a, r) => a + (r.values[col] as number), 0), totalRow.values[col], `販管費の表の列${col}`);
  }
  assert.equal(Math.round(OP_MARGIN_NORMAL * 10) / 10, 6.3);
});

test("第5章：EBITDA・簿外債務・個人保証・実践とクイズの数字", () => {
  assert.equal(EBITDA_BOOK, 2300);
  assert.equal(EBITDA_NORMAL, 3000);
  assert.equal(EBITDA_NORMAL / pl47.sales, 0.1);
  assert.equal(RETIREMENT_OBLIGATION_47, 2000);
  assert.equal(Math.round(EQUITY_RATIO_ADJUSTED * 10) / 10, 33.3);
  assert.equal(GUARANTEED_DEBT_47, 9000);
  const g = (gs: { items: { value: number }[] }[]) => gs.reduce((a, x) => a + x.items.reduce((y, i) => y + i.value, 0), 0);
  assert.equal(g(ADJUSTED_BS_BOX.left), g(ADJUSTED_BS_BOX.right));
  assert.equal(ALL_ADDBACK, 3250);
  assert.equal(Math.round((ALL_ADDBACK / pl47.operating) * 10) / 10, 2.7);
  assert.equal(PAN_OPERATING_LOW, 600);
  assert.equal(PAN_NORMAL, 500);
  assert.equal(QUIZ_N_ANSWER, 1600);
});

test("第1章のたとえ（たい焼き屋）も、各段が合う", () => {
  const t = computePL(TAIYAKI_PL);
  assert.deepEqual([t.gross, t.operating, t.ordinary, t.pretax, t.net], [70, 20, 18, 21, 15]);
});
