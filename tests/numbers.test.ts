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

// ───────── 第6章：値段をつける ─────────
import { MARKET_VALUE_47, VALUATION_47 } from "../src/data/company.ts";
import {
  BOOK_NET_ASSETS,
  DCF_EX_NOW,
  EARNINGS_BRIDGE,
  EV_HIGH,
  EV_LOW,
  GOODWILL_HIGH,
  GOODWILL_LOW,
  LOI_PRICE,
  MARKET_BRIDGE,
  MARKET_NET_ASSETS,
  MARKET_ROWS,
  MULTIPLE_BRIDGE,
  MULTIPLE_PRICE_HIGH,
  MULTIPLE_PRICE_LOW,
  NENBAI_HIGH,
  NENBAI_LOW,
  NENBAI_MID,
  NENBAI_ROWS,
  NET_DEBT_47,
  NORMAL_NET,
  NORMAL_ORDINARY,
  OWNER_RULE_PRICE,
  PROPOSED_HIGH,
  PROPOSED_LOW,
  QUIZ_E_ANSWER,
  QUIZ_M_ANSWER,
  RANGE_ROWS,
  TAIYAKI_PRICE,
  TAIYAKI_SHOP,
} from "../src/data/stages/stage6/figures.ts";

const end6 = (b: { start: { value: number }; steps: { value: number }[] }) => b.steps.reduce((a, s) => a + s.value, b.start.value);

test("第6章：時価純資産は、帳簿の純資産1億円から4つ直して1億500万円", () => {
  const b = KAWASEMI_BS.第47期;
  assert.equal(BOOK_NET_ASSETS, 10000);
  assert.equal(MARKET_BRIDGE.start.value, BOOK_NET_ASSETS);
  assert.equal(end6(MARKET_BRIDGE), MARKET_NET_ASSETS);
  assert.equal(MARKET_NET_ASSETS, 10500);
  // 使っていない機械は、建物・機械装置の内数に収まる。土地・保険は帳簿の値段から直している
  assert.ok(MARKET_VALUE_47.idleMachineBook < b.buildingsMachinery);
  assert.equal(MARKET_ROWS[0].values[0], b.land);
  assert.equal(MARKET_ROWS[1].values[0], b.insuranceReserve);
  // 2列の表の「純資産」の行は、資産の行の差と負債の行の差から計算した値と合う
  const diff = (r: (typeof MARKET_ROWS)[number]) => (r.values[1] as number) - (r.values[0] as number);
  const assets = MARKET_ROWS.slice(0, 3).reduce((a, r) => a + diff(r), 0);
  const liabilities = diff(MARKET_ROWS[3]);
  const net = MARKET_ROWS[4];
  assert.equal(net.values[0], BOOK_NET_ASSETS);
  assert.equal(net.values[1], BOOK_NET_ASSETS + assets - liabilities);
});

test("第6章：営業権（年買法）── 1,900 → 1,190、2〜4年分で1億2,880万〜1億5,260万円", () => {
  assert.equal(EARNINGS_BRIDGE.start.value, NORMAL_OPERATING);
  assert.equal(NORMAL_ORDINARY, 1700);
  assert.equal(end6(EARNINGS_BRIDGE), NORMAL_NET);
  assert.equal(NORMAL_NET, 1190);
  assert.equal(NORMAL_NET, NORMAL_ORDINARY * (1 - VALUATION_47.taxRate));
  assert.deepEqual([GOODWILL_LOW, GOODWILL_HIGH], [2380, 4760]);
  assert.deepEqual([NENBAI_LOW, NENBAI_MID, NENBAI_HIGH], [12880, 14070, 15260]);
  const price = NENBAI_ROWS.find((r) => r.label === "値段の目安")!;
  assert.deepEqual(price.values, [NENBAI_LOW, NENBAI_MID, NENBAI_HIGH]);
  // 社長の「純資産に利益の5年分」を、税引前の正常収益力のまま当てはめると、ちょうど2億円
  assert.equal(OWNER_RULE_PRICE, 20000);
  // 帳簿の純資産で計算すると1億9,500万円（場面2の電卓）
  assert.equal(BOOK_NET_ASSETS + NORMAL_OPERATING * VALUATION_47.ownerRuleYears, 19500);
});

test("第6章：倍率法 ── 事業の値段1億5,000万〜1億8,000万円から、株の値段9,700万〜1億2,700万円", () => {
  const b = KAWASEMI_BS.第47期;
  assert.deepEqual([EV_LOW, EV_HIGH], [15000, 18000]);
  assert.equal(NET_DEBT_47, b.shortTermDebt + b.longTermDebt - b.cash);
  assert.equal(NET_DEBT_47, 4800);
  assert.equal(MULTIPLE_BRIDGE.start.value, EV_LOW);
  assert.equal(end6(MULTIPLE_BRIDGE), MULTIPLE_PRICE_LOW);
  assert.deepEqual([MULTIPLE_PRICE_LOW, MULTIPLE_PRICE_HIGH], [9700, 12700]);
  assert.equal(MULTIPLE_PRICE_HIGH - MULTIPLE_PRICE_LOW, EBITDA_NORMAL);
});

test("第6章：値段の幅・社長に伝える幅・意向表明・たとえ・クイズの数字", () => {
  for (const r of RANGE_ROWS) assert.ok(r.low <= r.high, `${r.label} の幅`);
  assert.deepEqual([PROPOSED_LOW, PROPOSED_HIGH], [10000, 15000]);
  // 伝える幅は、どの見方の幅とも重なり、社長の2億円は幅の外
  for (const r of RANGE_ROWS) assert.ok(r.high >= PROPOSED_LOW && r.low <= PROPOSED_HIGH, `${r.label} が伝える幅と重ならない`);
  assert.ok(OWNER_RULE_PRICE > Math.max(...RANGE_ROWS.map((r) => r.high)));
  assert.ok(LOI_PRICE >= PROPOSED_LOW && LOI_PRICE <= PROPOSED_HIGH);
  assert.equal(DCF_EX_NOW, 1000);
  assert.equal(TAIYAKI_SHOP.yataiBook, 180);
  assert.equal(TAIYAKI_SHOP.profit, computePL(TAIYAKI_PL).operating);
  assert.equal(TAIYAKI_PRICE, 210);
  assert.equal(QUIZ_M_ANSWER, 5500);
  assert.equal(QUIZ_E_ANSWER, 7000);
});

// ───────── 最終ステージ：買い手に説明する ─────────
import { BIG_ORDER, DEAL } from "../src/data/company.ts";
import {
  ALL_ADDBACK_47,
  BIG_ORDER_MONTHLY,
  BIG_ORDER_RECEIVABLES_UP,
  BIG_ORDER_SALES_UP,
  BS_ROWS,
  LOI_BRIDGE,
  LOI_PREMIUM,
  LOI_YEARS,
  LOI_YEARS_1,
  NET_WITHOUT_LAND,
} from "../src/data/stages/final/figures.ts";

test("最終：意向表明1億3,000万円は、時価純資産1億500万円 ＋ ふだんの税引後の利益の約2.1年分", () => {
  assert.equal(DEAL.loiPrice, 13000);
  assert.equal(LOI_PRICE, DEAL.loiPrice); // 第6章の意向表明も company.ts から読む
  assert.equal(LOI_PREMIUM, DEAL.loiPrice - MARKET_NET_ASSETS);
  assert.equal(LOI_PREMIUM, 2500);
  assert.equal(LOI_YEARS_1, 2.1);
  assert.ok(Math.abs(LOI_YEARS - LOI_YEARS_1) < 0.05);
  assert.equal(end6(LOI_BRIDGE), DEAL.loiPrice);
  // 2.1年は、物語の年買法の幅（2〜4年）の中で、参考資料の「通常1年〜3年」の中
  assert.ok(LOI_YEARS >= VALUATION_47.goodwillYears[0] && LOI_YEARS <= VALUATION_47.goodwillYears[1]);
  assert.ok(LOI_YEARS >= 1 && LOI_YEARS <= 3);
});

test("最終：大口の注文の売掛金・土地を売らなかったときの純利益・全部足し戻した利益・B/Sの3期末", () => {
  assert.equal(BIG_ORDER_SALES_UP, 6000);
  assert.equal(BIG_ORDER_MONTHLY, 500);
  assert.equal(BIG_ORDER_RECEIVABLES_UP, 1000);
  // 第2章：売掛金は売上の2か月分。大口の注文の入金までの月数とそろう
  const b = KAWASEMI_BS.第47期;
  assert.equal(Math.round((b.receivables / KAWASEMI_PL.第47期.sales) * 12), BIG_ORDER.collectionMonths);
  // 土地を売らなければ、税引前は経常利益1,000 → 税金3割を引いて700
  assert.equal(NET_WITHOUT_LAND, 700);
  // 売却益800にも税金3割がかかっていたので、純利益の差は560（800 そのものではない）
  assert.equal(computePL(KAWASEMI_PL.第47期).net - NET_WITHOUT_LAND, LAND_SALE.gain * (1 - VALUATION_47.taxRate));
  // 社長の報酬と社長のための経費を全部足し戻すと3,250（後任の報酬が入っていない）
  assert.equal(ALL_ADDBACK_47, 3250);
  assert.deepEqual(BS_ROWS[0].values, [8054, 8740, 10000]);
  assert.deepEqual(BS_ROWS[1].values, [11000, 10000, 9000]);
});
