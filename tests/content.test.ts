/**
 * 章のデータの点検。用語チップのキー、章と用語の対応、記法の閉じ忘れ、
 * 分岐の結末の分布、本文に書いた数字と計算の一致を確かめる。
 * 実行：npm test
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { ALL_STAGES, STAGES } from "../src/data/stages/index.ts";
import { GLOSSARY } from "../src/data/glossary.ts";
import { pickEnding, countMatches } from "../src/lib/choice.ts";
import { computePL } from "../src/lib/pl.ts";
import { KAWASEMI_PL_LIST } from "../src/data/company.ts";
import { PAN_PL } from "../src/data/stages/stage1/figures.ts";
import type { ChoiceScene, QuizScene, Stage, TermsScene } from "../src/data/types.ts";

const ready = ALL_STAGES.filter((s) => s.status === "ready");

/** データの中の文字列を、場所つきで全部集める */
function strings(v: unknown, path = ""): { path: string; s: string }[] {
  if (typeof v === "string") return [{ path, s: v }];
  if (Array.isArray(v)) return v.flatMap((x, i) => strings(x, `${path}[${i}]`));
  if (v && typeof v === "object") return Object.entries(v).flatMap(([k, x]) => strings(x, `${path}.${k}`));
  return [];
}

const fmt = (n: number) => n.toLocaleString("ja-JP");

test("本文の [[用語]] は、すべて用語集にある", () => {
  for (const st of ready) {
    for (const { path, s } of strings(st)) {
      for (const m of s.matchAll(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g)) {
        assert.ok(GLOSSARY[m[1]], `${st.id}${path}: 用語集にない [[${m[1]}]]`);
      }
    }
  }
});

test("記法の閉じ忘れ・未知の {} ・半角の？！がない", () => {
  for (const st of [...ready, ...ALL_STAGES.filter((s) => s.status === "coming")]) {
    for (const { path, s } of strings(st)) {
      assert.equal((s.match(/\*\*/g) ?? []).length % 2, 0, `${st.id}${path}: ** が閉じていない`);
      assert.equal((s.match(/\[\[/g) ?? []).length, (s.match(/\]\]/g) ?? []).length, `${st.id}${path}: [[ ]] の数が合わない`);
      for (const m of s.matchAll(/\{([^}]*)\}/g)) {
        assert.ok(["san", "name"].includes(m[1]), `${st.id}${path}: 未知の {${m[1]}}`);
      }
      assert.ok(!/[ぁ-んァ-ヶ一-龠][?!]/.test(s), `${st.id}${path}: 半角の ? ! がある`);
    }
  }
});

test("章の termKeys ＝ 用語の場面の用語。用語はちょうど1つの章で教える", () => {
  const taught = new Map<string, number>();
  for (const st of ready) {
    const termScenes = st.scenes.filter((s): s is TermsScene => s.kind === "terms");
    const inScenes = termScenes.flatMap((s) => s.terms);
    assert.deepEqual([...inScenes].sort(), [...st.termKeys].sort(), `第${st.id}章の termKeys と用語の場面が食い違う`);
    for (const k of st.termKeys) {
      assert.ok(!taught.has(k), `${k} を2つの章で教えている`);
      taught.set(k, st.id);
      assert.equal(GLOSSARY[k].stage, st.id, `${k} の stage が章と違う`);
    }
    assert.equal(st.termPreview.length, st.termKeys.length, `第${st.id}章の termPreview の数`);
  }
  for (const [k, e] of Object.entries(GLOSSARY)) {
    assert.ok(taught.has(k), `${k} はどの章でも教えていない`);
    for (const f of ["plain", "everyday", "essence", "inStory"] as const) assert.ok(e[f].trim(), `${k}.${f} が空`);
  }
});

test("ステージの形：本編のある章は12場面・標準フロー、まとめに面接の一言", () => {
  const order = ["story", "explain", "terms", "choice", "quiz", "summary"];
  for (const st of ready.filter((s) => !s.final)) {
    assert.equal(st.scenes.length, 12, `第${st.id}章の場面の数`);
    const kinds = st.scenes.map((s) => order.indexOf(s.kind));
    assert.deepEqual(kinds, [...kinds].sort((a, b) => a - b), `第${st.id}章の場面の並び`);
    const sum = st.scenes.find((s) => s.kind === "summary");
    assert.ok(sum && sum.kind === "summary" && sum.interview, `第${st.id}章に「面接で言える一言」がない`);
    // 30〜60秒：日本語で1秒に5〜6文字として、おおよそ150〜330文字
    const len = sum.interview!.answer.length;
    assert.ok(len >= 150 && len <= 330, `第${st.id}章の面接の一言が ${len} 文字`);
  }
  assert.equal(STAGES.length, 6);
});

test("実践の分岐：27通りの結末の分布と、最高の結末への道が1本だけ", () => {
  for (const st of ready) {
    const sc = st.scenes.find((s): s is ChoiceScene => s.kind === "choice");
    if (!sc) continue;
    const ids = sc.steps.map((s) => s.options.map((o) => o.id));
    const combos: string[][] = ids.reduce<string[][]>((acc, opts) => acc.flatMap((a) => opts.map((o) => [...a, o])), [[]]);
    const dist: Record<string, number> = {};
    for (const c of combos) {
      const e = pickEnding(sc, c);
      dist[e.id] = (dist[e.id] ?? 0) + 1;
    }
    const best = sc.endings.reduce((a, b) => (a.quality >= b.quality ? a : b));
    assert.equal(dist[best.id], 1, `第${st.id}章：最高の結末への道が ${dist[best.id]} 本`);
    for (const e of sc.endings) assert.ok(dist[e.id], `第${st.id}章：結末 ${e.id} に届く道がない`);
    // 2つ目以降の選択肢は、すべて requires を持つ（つながりを判定できる）
    for (const step of sc.steps.slice(1)) for (const o of step.options) assert.ok(o.requires?.length, `${o.id} に requires がない`);
    assert.equal(countMatches(sc, combos[0]), sc.steps.length - 1);
    console.log(`  第${st.id}章の結末の分布`, dist);
  }
});

test("クイズ：正解の番号が選択肢の範囲内で、選択肢ごとにフィードバックがある", () => {
  for (const st of ready) {
    for (const q of st.scenes.filter((s): s is QuizScene => s.kind === "quiz").flatMap((s) => s.questions)) {
      assert.ok(q.answer >= 0 && q.answer < q.options.length, `${q.id} の answer`);
      for (const o of q.options) assert.ok(o.feedback.trim(), `${q.id} のフィードバックが空`);
    }
  }
});

// ───────── 第1章：本文に手で書いた数字が、計算と合っているか ─────────
const stage1 = ready.find((s) => s.id === 1) as Stage;

test("第1章：3期の並びの本文の数字が、P/Lの計算と一致する", () => {
  const [a, b, c] = KAWASEMI_PL_LIST.map(computePL);
  const all = strings(stage1).map((x) => x.s).join("\n");
  assert.ok(all.includes(`${fmt(a.net)}万円 → ${fmt(b.net)}万円 → ${fmt(c.net)}万円`), "純利益の並び");
  assert.ok(all.includes(`${fmt(a.operating)}万円 → ${fmt(b.operating)}万円 → ${fmt(c.operating)}万円`), "営業利益の並び");
  assert.ok(all.includes("27% → 26% → 25%"), "粗利率の並び");
  assert.ok(all.includes(`特別利益${fmt(c.extraGain)}万円`), "特別利益");
  const gl = strings(GLOSSARY).map((x) => x.s).join(" / ");
  assert.ok(gl.includes(`経常利益は${fmt(c.ordinary)}万円`), "経常利益（用語集）");
  assert.ok(gl.includes(`${fmt(a.operating)}万円 → ${fmt(b.operating)}万円 → ${fmt(c.operating)}万円`), "営業利益（用語集）");
});

test("第1章のクイズ：パン屋さんの数字が、正解の選択肢と一致する", () => {
  const p = computePL(PAN_PL);
  const quiz = stage1.scenes.find((s): s is QuizScene => s.kind === "quiz")!;
  const q2 = quiz.questions.find((q) => q.id === "q2")!;
  assert.equal(q2.options[q2.answer].text, `${fmt(p.operating)}万円`);
  assert.ok(q2.options.some((o) => o.text === `${fmt(p.gross)}万円`));
  assert.ok(q2.options.some((o) => o.text === `${fmt(p.ordinary)}万円`));
  assert.ok(q2.scenario!.includes(`売上高 ${fmt(p.sales)}`));
});

test("P/Lの階段で隠した行は、0円の行だけ", () => {
  for (const st of ready) {
    for (const sc of st.scenes) {
      if (sc.kind !== "explain") continue;
      for (const b of sc.blocks) {
        if (b.type !== "plstairs") continue;
        for (const k of b.hide ?? []) assert.equal(b.figures[k], 0, `${sc.id}：隠した ${k} が0ではない`);
      }
    }
  }
});

// ───────── 第2章 ─────────
import { HOME_BS, HOME_BS_SPLIT, KAWASEMI_BS_BOX, KAWASEMI_DEBT_47, QUIZ_BS } from "../src/data/stages/stage2/figures.ts";
import { KAWASEMI_BS, KAWASEMI_CF_47, bsTotals } from "../src/data/company.ts";
import { formatManYen } from "../src/lib/pl.ts";
import type { BSGroup } from "../src/data/types.ts";

const gsum = (gs: BSGroup[]) => gs.reduce((a, g) => a + g.items.reduce((x, i) => x + i.value, 0), 0);

test("B/Sの箱：どの章でも、左右の合計がそろう", () => {
  let n = 0;
  for (const st of ready) {
    for (const sc of st.scenes) {
      if (sc.kind !== "explain") continue;
      for (const b of sc.blocks) {
        if (b.type !== "bsbox") continue;
        n++;
        assert.equal(gsum(b.left), gsum(b.right), `${sc.id}：B/Sの箱の左右が合わない`);
      }
    }
  }
  assert.ok(n >= 4, `B/Sの箱が ${n} 個しかない`);
});

test("第2章：家計のたとえの数字（本文と一致）", () => {
  assert.equal(gsum(HOME_BS.left), 2500);
  assert.equal(gsum(HOME_BS.right), 2500);
  assert.equal(gsum(HOME_BS_SPLIT.left), 2500);
  // 分け直しても、ローンの合計と純資産は同じ
  const loans = (gs: BSGroup[]) => gs.filter((g) => g.kind === "liability").reduce((a, g) => a + g.items.reduce((x, i) => x + i.value, 0), 0);
  assert.equal(loans(HOME_BS_SPLIT.right), loans(HOME_BS.right));
  const cur = HOME_BS_SPLIT.right.find((g) => g.label === "流動負債")!;
  assert.equal(cur.items.reduce((a, i) => a + i.value, 0), 120, "来年返す分は120");
});

test("第2章：かわせみ精工のB/Sの箱は company.ts と一致し、本文の数字も合う", () => {
  const t = bsTotals(KAWASEMI_BS.第47期);
  assert.equal(gsum(KAWASEMI_BS_BOX.left), t.assets);
  assert.equal(gsum(KAWASEMI_BS_BOX.right), t.liabilitiesAndNetAssets);
  assert.equal(KAWASEMI_DEBT_47, 9000);
  const st2 = ready.find((s) => s.id === 2) as Stage;
  const all = strings(st2).map((x) => x.s).join(" / ");
  for (const s of [
    formatManYen(t.assets), // 2億4,000万円
    formatManYen(t.liabilities), // 1億4,000万円
    formatManYen(t.netAssets), // 1億円
    formatManYen(t.fixedAssets), // 1億1,900万円
    formatManYen(t.currentLiabilities), // 6,000万円
    formatManYen(t.currentAssets), // 1億2,100万円
    formatManYen(KAWASEMI_DEBT_47), // 9,000万円
    formatManYen(KAWASEMI_BS.第47期.retainedEarnings),
    formatManYen(KAWASEMI_BS.第47期.cash),
    formatManYen(-KAWASEMI_CF_47.financing.debtRepayment), // 1,000万円
    `${formatManYen(KAWASEMI_BS.第47期.shortTermDebt).replace("万円", "")}万円・長期${formatManYen(KAWASEMI_BS.第47期.longTermDebt)}`,
  ]) {
    assert.ok(all.includes(s), `第2章の本文に ${s} がない`);
  }
  // 社長が見せた機械（1,400万円）は、第47期の設備投資と同じ
  assert.ok(all.includes(formatManYen(-KAWASEMI_CF_47.investing.capex)), "機械の購入額");
  const gl = strings(GLOSSARY).map((x) => x.s).join(" / ");
  assert.ok(gl.includes(`第46期末は${formatManYen(KAWASEMI_BS.第46期.retainedEarnings)}`));
});

test("第2章のクイズ：純資産の計算が正解の選択肢と一致する", () => {
  const st2 = ready.find((s) => s.id === 2) as Stage;
  const quiz = st2.scenes.find((s): s is QuizScene => s.kind === "quiz")!;
  const q3 = quiz.questions.find((q) => q.id === "q3")!;
  assert.equal(q3.options[q3.answer].text, formatManYen(QUIZ_BS.assets - QUIZ_BS.liabilities));
  assert.ok(q3.scenario!.includes(`資産合計 ${QUIZ_BS.assets.toLocaleString("ja-JP")}万円`));
  assert.ok(q3.scenario!.includes(`負債合計 ${QUIZ_BS.liabilities.toLocaleString("ja-JP")}万円`));
});

// ───────── 第3章 ─────────
import {
  CASH_BRIDGE,
  CASH_CHANGE,
  FINANCING_CF,
  INVESTING_CF,
  OPERATING_BRIDGE,
  OPERATING_CF,
  RETAINED_BRIDGE,
  YATAI,
  YATAI_DEPRECIATION,
} from "../src/data/stages/stage3/figures.ts";
import type { BridgeStep } from "../src/data/types.ts";

const bridgeEnd = (start: number, steps: BridgeStep[]) => steps.reduce((a, s) => a + s.value, start);

test("第3章：お金の橋の終わりが、B/S と C/F の数字に届く", () => {
  const b46 = KAWASEMI_BS.第46期;
  const b47 = KAWASEMI_BS.第47期;
  assert.equal(bridgeEnd(RETAINED_BRIDGE.start.value, RETAINED_BRIDGE.steps), b47.retainedEarnings, "利益剰余金の橋");
  assert.equal(bridgeEnd(OPERATING_BRIDGE.start.value, OPERATING_BRIDGE.steps), OPERATING_CF, "営業CFの橋");
  assert.equal(bridgeEnd(CASH_BRIDGE.start.value, CASH_BRIDGE.steps), b47.cash, "現金の橋");
  assert.equal(OPERATING_CF + INVESTING_CF + FINANCING_CF, CASH_CHANGE);
  assert.deepEqual([OPERATING_CF, INVESTING_CF, FINANCING_CF, CASH_CHANGE], [1510, -300, -1000, 210]);
  assert.equal(b47.cash - b46.cash, 210);
});

test("第3章：土地の売却がなければ、現金は減っていた（本文の主張）", () => {
  assert.ok(CASH_CHANGE - KAWASEMI_CF_47.investing.landSale < 0);
});

test("第3章：屋台の減価償却（300万円・5年 → 60万円）", () => {
  assert.equal(YATAI.price, 300);
  assert.equal(YATAI.years, 5);
  assert.equal(YATAI_DEPRECIATION, 60);
});

test("第3章：本文・実践・用語集の数字が、計算と一致する", () => {
  const st3 = ready.find((s) => s.id === 3) as Stage;
  const all = strings(st3).map((x) => x.s).join(" / ");
  const fmt3 = (n: number) => n.toLocaleString("ja-JP");
  const pl47 = computePL(KAWASEMI_PL_LIST[2]);
  for (const s of [
    `${fmt3(pl47.net)}万円`, // 1,260万円
    `${fmt3(CASH_CHANGE)}万円`, // 210万円
    `${fmt3(OPERATING_CF)}万円`, // 1,510万円
    `${fmt3(-KAWASEMI_CF_47.investing.capex)}万円`, // 1,400万円
    `${fmt3(KAWASEMI_CF_47.investing.landSale)}万円`, // 1,200万円
    `${fmt3(-KAWASEMI_CF_47.financing.debtRepayment)}万円`, // 1,000万円
    `${fmt3(KAWASEMI_CF_47.operating.depreciation)}万円`, // 1,100万円
    `${fmt3(KAWASEMI_BS.第46期.cash)}万円 → ${fmt3(KAWASEMI_BS.第47期.cash)}万円`,
    `売掛金が${fmt3(-KAWASEMI_CF_47.operating.receivablesChange)}万円`,
    `在庫が${fmt3(-KAWASEMI_CF_47.operating.inventoryChange)}万円`,
    `買掛金が${fmt3(KAWASEMI_CF_47.operating.payablesChange)}万円`,
    `残りの1,000万円以上`, // 1,260 − 210 ＝ 1,050
  ]) {
    assert.ok(all.includes(s), `第3章の本文に ${s} がない`);
  }
  assert.ok(pl47.net - CASH_CHANGE >= 1000 && pl47.net - CASH_CHANGE < 1100, "「1,000万円以上」");
  const gl = strings(GLOSSARY).map((x) => x.s).join(" / ");
  assert.ok(gl.includes(`営業CFは＋${fmt3(OPERATING_CF)}万円`));
  assert.ok(gl.includes(`投資CFは−${fmt3(-INVESTING_CF)}万円`));
  assert.ok(gl.includes(`財務CFは−${fmt3(-FINANCING_CF)}万円`));
});

// ───────── 第4章 ─────────
import {
  AOSAGI_RATIOS,
  COMPARE_ROWS,
  CURRENT_RATIOS,
  EQUITY_RATIOS,
  GROSS_GAP_47,
  OPERATING_MARGINS,
  QUIZ_A,
  QUIZ_B,
  QUIZ_CR,
  SALES_GROWTH_47,
  SAFETY_ROWS,
  GROWTH_ROWS,
} from "../src/data/stages/stage4/figures.ts";
import { AOSAGI_BS_62, AOSAGI_PL } from "../src/data/company.ts";
import type { ExplainScene } from "../src/data/types.ts";

const p1 = (n: number) => `${n.toFixed(1)}%`;
const p0 = (n: number) => `${Math.round(n)}%`;

test("第4章：本文・実践・まとめ・用語集の数字が、計算と一致する", () => {
  const st4 = ready.find((s) => s.id === 4) as Stage;
  const all = strings(st4).map((x) => x.s).join(" / ");
  const [a, b, c] = KAWASEMI_PL_LIST.map(computePL);
  const a62 = computePL(AOSAGI_PL.第62期);
  for (const s of [
    "27% → 26% → 25%",
    OPERATING_MARGINS.map(p1).join(" → "), // 4.4% → 4.2% → 4.0%
    EQUITY_RATIOS.map(p1).join(" → "), // 34.1% → 37.4% → 41.7%
    CURRENT_RATIOS.map(p0).join(" → "), // 211% → 203% → 202%
    `**${fmt(GROSS_GAP_47)}万円**`, // 600万円
    `${fmt(GROSS_GAP_47)}万円分`, // 実践の読み
    `**${p1(SALES_GROWTH_47)}**`, // 5.3%
    `${formatManYen(a62.sales)}`, // 33億円
    "12億5,000万円",
    "9億6,000万円",
    "約11倍",
    `営業利益率${p1(AOSAGI_RATIOS.operatingMargin)}`, // 6.0%
    `増収率${p1(AOSAGI_RATIOS.salesGrowth)}`, // 10.0%
    `${fmt(a.operating)}万円 → ${fmt(b.operating)}万円 → ${fmt(c.operating)}万円`, // 実践のメモ
    "27%から25%", // 実践の答え・まとめ
    `${p1(EQUITY_RATIOS[0])}から${p1(EQUITY_RATIOS[2])}`, // まとめ
    `営業利益率${p1(OPERATING_MARGINS[2])}`, // 実践の選択肢
    `粗利率${p0(AOSAGI_RATIOS.grossMargin)}`, // 実践のメモ（30%）
  ]) {
    assert.ok(all.includes(s), `第4章の本文に ${s} がない`);
  }
  // 「2ポイント」：粗利率 27% → 25%
  assert.equal(Math.round(computePL(KAWASEMI_PL_LIST[0]).gross / KAWASEMI_PL_LIST[0].sales * 100) - Math.round(c.gross / c.sales * 100), 2);
  assert.ok(all.includes("2ポイント"));
  // 600万円は営業利益の「半分」
  assert.equal(GROSS_GAP_47 * 2, c.operating);
  // 「売上は毎年5%あまり」
  assert.ok(SALES_GROWTH_47 >= 5 && SALES_GROWTH_47 < 6);

  const gl = strings(GLOSSARY).map((x) => x.s).join(" / ");
  for (const s of [
    EQUITY_RATIOS.map(p1).join(" → "),
    CURRENT_RATIOS.map(p0).join(" → "),
    OPERATING_MARGINS.map(p1).join(" → "),
    "27% → 26% → 25%",
    `${fmt(GROSS_GAP_47)}万円`,
    `あおさぎ機工は${p1(AOSAGI_RATIOS.operatingMargin)}`,
    `あおさぎ機工は${p1(AOSAGI_RATIOS.equityRatio)}`,
    `あおさぎ機工は${p0(AOSAGI_RATIOS.currentRatio)}`,
    `あおさぎ機工は${p1(AOSAGI_RATIOS.salesGrowth)}`,
    "5.6%・5.3%",
  ]) {
    assert.ok(gl.includes(s), `用語集（第4章）に ${s} がない`);
  }
});

test("第4章：指標の表と計算ドリルの答えが、company.ts から出した値と一致する", () => {
  assert.equal(GROSS_GAP_47, 600);
  assert.equal(Math.round(SALES_GROWTH_47 * 10) / 10, 5.3);
  assert.equal(Math.round(EQUITY_RATIOS[2] * 10) / 10, 41.7);
  // 2社の表：かわせみ精工の列と、あおさぎ機工の列
  const byLabel = Object.fromEntries(COMPARE_ROWS.map((r) => [r.label, r.values]));
  assert.deepEqual(byLabel["自己資本比率"]!.map((v) => Math.round(v! * 10) / 10), [41.7, 32]);
  assert.deepEqual(byLabel["流動比率"]!.map((v) => Math.round(v!)), [202, 125]);
  assert.equal(byLabel["売上高（万円）"]![1], AOSAGI_PL.第62期.sales);
  // 表の行は、値の数が列の数とそろう
  const st4 = ready.find((s) => s.id === 4) as Stage;
  let n = 0;
  for (const sc of st4.scenes.filter((s): s is ExplainScene => s.kind === "explain")) {
    for (const blk of sc.blocks) {
      if (blk.type !== "ratios") continue;
      n++;
      for (const r of blk.rows) assert.equal(r.values.length, blk.columns.length, `${sc.id}：${r.label} の値の数`);
    }
  }
  assert.equal(n, 3, "指標の表は3つ");
  assert.equal(SAFETY_ROWS.length + GROWTH_ROWS.length, 7);
  assert.ok(AOSAGI_BS_62.capital > 0);
});

// ───────── 第5章 ─────────
import {
  ALL_ADDBACK,
  EBITDA_BOOK,
  EBITDA_NORMAL,
  EQUITY_RATIO_ADJUSTED,
  EQUITY_RATIO_BOOK,
  NORMAL_OPERATING,
  OFFICER_PAY_DIFF,
  OWNER_EXPENSES,
  QUIZ_N,
  QUIZ_N_ANSWER,
} from "../src/data/stages/stage5/figures.ts";
import { NORMALIZATION_47, RETIREMENT_OBLIGATION_47, SGA_47 } from "../src/data/company.ts";

test("第5章：本文・実践・まとめ・用語集の数字が、計算と一致する", () => {
  const st5 = ready.find((s) => s.id === 5) as Stage;
  const all = strings(st5).map((x) => x.s).join(" / ");
  const c = computePL(KAWASEMI_PL_LIST[2]);
  for (const s of [
    `${fmt(SGA_47.officerPay)}万円`, // 1,800万円
    `${fmt(NORMALIZATION_47.successorPay)}万円`, // 1,200万円
    `差の${fmt(OFFICER_PAY_DIFF)}万円`, // 600万円
    `${fmt(OWNER_EXPENSES)}万円`, // 250万円
    `**${fmt(NORMAL_OPERATING)}万円**`, // ドリル 1,900万円
    `**${fmt(EBITDA_NORMAL)}万円**`, // ドリル 3,000万円
    `${fmt(EBITDA_BOOK)}万円`, // 2,300万円
    `**${p1(EQUITY_RATIO_ADJUSTED)}**`, // 33.3%
    `${p1(EQUITY_RATIO_BOOK)}から`, // 41.7%から
    formatManYen(RETIREMENT_OBLIGATION_47), // 2,000万円
    `${fmt(ALL_ADDBACK)}万円`, // 3,250万円
    "2.7倍",
    "9,000万円",
    "短期1,200万円・長期7,800万円",
    "営業利益1,200万円", // まとめ
    "正常収益力1,900万円", // まとめ
    "2,300万円から3,000万円", // まとめ
    `${p1(EQUITY_RATIO_BOOK)}から${p1(EQUITY_RATIO_ADJUSTED)}`, // まとめ 41.7%から33.3%
    "1,800万円と、ふだん稼ぐ力1,900万円", // まとめの台詞
  ]) {
    assert.ok(all.includes(s), `第5章の本文に ${s} がない`);
  }
  // 「税引前の利益1,800万円」：まとめの台詞の数字は P/L の税引前利益
  assert.equal(c.pretax, 1800);
  // 「売上3億円のちょうど10%」
  assert.equal(EBITDA_NORMAL * 10, c.sales);
  // 「8ポイントあまり下がる」
  assert.ok(EQUITY_RATIO_BOOK - EQUITY_RATIO_ADJUSTED >= 8 && EQUITY_RATIO_BOOK - EQUITY_RATIO_ADJUSTED < 9);
  assert.ok(all.includes("8ポイントあまり"));

  const gl = strings(GLOSSARY).map((x) => x.s).join(" / ");
  for (const s of [
    `正常収益力${fmt(NORMAL_OPERATING)}万円`,
    `社長の報酬の差${fmt(OFFICER_PAY_DIFF)}万円`,
    `社長のための経費${fmt(OWNER_EXPENSES)}万円`,
    `増え分${NORMALIZATION_47.retirementAccrual}万円`,
    `1,200 ＋ 1,100 ＝ ${fmt(EBITDA_BOOK)}万円`,
    `1,900 ＋ 1,100 ＝ ${fmt(EBITDA_NORMAL)}万円`,
    `払う額は${fmt(RETIREMENT_OBLIGATION_47)}万円`,
    `${p1(EQUITY_RATIO_BOOK)}から${p1(EQUITY_RATIO_ADJUSTED)}`,
    "1億円から8,000万円",
    "9,000万円",
  ]) {
    assert.ok(gl.includes(s), `用語集（第5章）に ${s} がない`);
  }
});

test("第5章のクイズ：1問目の数字が正解の選択肢と一致する", () => {
  const st5 = ready.find((s) => s.id === 5) as Stage;
  const quiz = st5.scenes.find((s): s is QuizScene => s.kind === "quiz")!;
  const q1 = quiz.questions.find((q) => q.id === "q1")!;
  assert.equal(q1.options[q1.answer].text, `${fmt(QUIZ_N_ANSWER)}万円`);
  assert.ok(q1.scenario!.includes(`営業利益 ${fmt(QUIZ_N.operating)}万円`));
  assert.ok(q1.scenario!.includes(`社長の報酬は ${fmt(QUIZ_N.ownerPay)}万円`));
  // 誤答の選択肢は、正解と重ならない
  assert.equal(new Set(q1.options.map((o) => o.text)).size, q1.options.length);
  // 3問の正解の位置がばらけている
  assert.deepEqual(quiz.questions.map((q) => q.answer), [1, 2, 0]);
});

test("第4章のクイズ：数字が正解の選択肢と一致する", () => {
  const st4 = ready.find((s) => s.id === 4) as Stage;
  const quiz = st4.scenes.find((s): s is QuizScene => s.kind === "quiz")!;
  const q1 = quiz.questions.find((q) => q.id === "q1")!;
  const ma = (QUIZ_A.operating / QUIZ_A.sales) * 100;
  const mb = (QUIZ_B.operating / QUIZ_B.sales) * 100;
  assert.ok(ma > mb);
  assert.ok(q1.options[q1.answer].text.includes(`${p0(ma)}`));
  assert.ok(q1.scenario!.includes(`売上高 ${formatManYen(QUIZ_A.sales)}・営業利益 ${formatManYen(QUIZ_A.operating)}`));
  assert.ok(q1.scenario!.includes(`売上高 ${formatManYen(QUIZ_B.sales)}・営業利益 ${formatManYen(QUIZ_B.operating)}`));
  assert.ok(q1.options.some((o) => o.feedback.includes(p0(mb))));
  const q2 = quiz.questions.find((q) => q.id === "q2")!;
  const cr = (QUIZ_CR.currentAssets / QUIZ_CR.currentLiabilities) * 100;
  assert.ok(q2.options[q2.answer].text.startsWith(p0(cr)));
  assert.ok(q2.scenario!.includes(`流動資産 ${fmt(QUIZ_CR.currentAssets)}万円、流動負債 ${fmt(QUIZ_CR.currentLiabilities)}万円`));
});

// ───────── 第6章 ─────────
import {
  BOOK_NET_ASSETS,
  EV_HIGH,
  EV_LOW,
  LOI_PRICE,
  MARKET_NET_ASSETS,
  MULTIPLE_PRICE_HIGH,
  MULTIPLE_PRICE_LOW,
  NENBAI_HIGH,
  NENBAI_LOW,
  NENBAI_MID,
  NORMAL_NET,
  OWNER_RULE_PRICE,
  PROPOSED_HIGH,
  PROPOSED_LOW,
  QUIZ_E,
  QUIZ_E_ANSWER,
  QUIZ_M,
  QUIZ_M_ANSWER,
  TAIYAKI_PRICE,
} from "../src/data/stages/stage6/figures.ts";
import { MARKET_VALUE_47 } from "../src/data/company.ts";

test("第6章：本文・実践・まとめ・用語集の数字が、計算と一致する", () => {
  const st6 = ready.find((s) => s.id === 6) as Stage;
  const all = strings(st6).map((x) => x.s).join(" / ");
  for (const s of [
    `**${fmt(MARKET_NET_ASSETS)}万円**`, // ドリル 10,500万円
    `**${fmt(NENBAI_MID)}万円**`, // ドリル 14,070万円
    `**${fmt(MULTIPLE_PRICE_HIGH)}万円**`, // ドリル 12,700万円
    "**1,000万円**", // DCF のドリル
    `${fmt(TAIYAKI_PRICE)}万円`, // たい焼き屋さん 210万円
    `${fmt(NORMAL_NET)}万円`, // 1,190万円
    formatManYen(NENBAI_LOW), // 1億2,880万円
    formatManYen(NENBAI_HIGH), // 1億5,260万円
    `${fmt(MULTIPLE_PRICE_LOW)}万円`, // 9,700万円
    "1億5,000万〜1億8,000万円", // 事業の値段
    "9,700万〜1億2,700万円", // 倍率法の幅
    "1億〜1億5,000万円", // 伝える幅
    `**${formatManYen(OWNER_RULE_PRICE)}**`, // 2億円（年数を取り違えると）
    `${fmt(BOOK_NET_ASSETS + 9500)}万円`, // 場面2の電卓 19,500万円
    formatManYen(LOI_PRICE), // 意向表明 1億3,000万円
    `${formatManYen(OWNER_RULE_PRICE - LOI_PRICE)}も値切られた`, // 7,000万円
    `${fmt(MARKET_VALUE_47.idleMachineBook)}万円で載っていた`, // 倉庫の機械
    "時価純資産1億500万円", // まとめ
    "1億2,880万〜1億5,260万円", // まとめ
    "1億1,500万円", // 決算書のままのEBITDA × 5
    "3,500万円も小さく",
    "通常1年〜3年",
    "平均3.47年",
    "中小M&Aガイドライン（第3版）", // 参考資料2の原文で確かめた版
    "30%程度割り引く", // 非流動性ディスカウント（参考資料2）
    "修正簿価純資産法",
  ]) {
    assert.ok(all.includes(s), `第6章の本文に ${s} がない`);
  }
  // 事業の値段の幅（1億5,000万〜1億8,000万円）は計算と一致する
  assert.deepEqual([EV_LOW, EV_HIGH], [15000, 18000]);
  // 伝える幅（1億〜1億5,000万円）
  assert.deepEqual([PROPOSED_LOW, PROPOSED_HIGH], [10000, 15000]);
  // 「帳簿より500万円大きく」
  assert.ok(all.includes(`${fmt(MARKET_NET_ASSETS - BOOK_NET_ASSETS)}万円大きく`));

  const gl = strings(GLOSSARY).map((x) => x.s).join(" / ");
  for (const s of [
    "時価純資産1億500万円",
    `${fmt(NORMAL_NET)}万円の2〜4年分`,
    "2,380万〜4,760万円",
    "1億2,880万〜1億5,260万円",
    "1億5,000万〜1億8,000万円",
    "9,700万〜1億2,700万円",
  ]) {
    assert.ok(gl.includes(s), `用語集（第6章）に ${s} がない`);
  }
});

test("第6章のクイズ：1・2問目の数字が正解の選択肢と一致し、正解の位置がばらける", () => {
  const st6 = ready.find((s) => s.id === 6) as Stage;
  const quiz = st6.scenes.find((s): s is QuizScene => s.kind === "quiz")!;
  const q1 = quiz.questions.find((q) => q.id === "q1")!;
  assert.equal(q1.options[q1.answer].text, formatManYen(QUIZ_M_ANSWER));
  assert.ok(q1.scenario!.includes(`帳簿の純資産 ${fmt(QUIZ_M.bookNet)}万円`));
  const q2 = quiz.questions.find((q) => q.id === "q2")!;
  assert.equal(q2.options[q2.answer].text, formatManYen(QUIZ_E_ANSWER));
  assert.ok(q2.scenario!.includes(`借入が ${fmt(QUIZ_E.debt)}万円`));
  for (const q of [q1, q2]) assert.equal(new Set(q.options.map((o) => o.text)).size, q.options.length, `${q.id} の選択肢が重なる`);
  assert.deepEqual(quiz.questions.map((q) => q.answer), [2, 0, 1]);
});

// ───────── 最終ステージ ─────────
import { FINAL_STAGE } from "../src/data/stages/index.ts";
import { SCRIPT_LENGTH, SCRIPT_PARTS } from "../src/data/stages/final/explain-b.ts";
import {
  BIG_ORDER_RECEIVABLES_UP,
  LOI_YEARS_1,
  NET_WITHOUT_LAND,
  OPERATING as OPERATING_3,
} from "../src/data/stages/final/figures.ts";
import { GROSS_MARGINS } from "../src/data/stages/stage4/figures.ts";

test("最終ステージの形：11場面（物語2・解説5・実践・できあがり・クイズ6問・まとめ）、用語なし、面接の一言", () => {
  const st = FINAL_STAGE;
  assert.equal(st.status, "ready");
  assert.equal(st.final, true);
  assert.deepEqual(
    st.scenes.map((s) => s.kind),
    ["story", "story", "explain", "explain", "explain", "explain", "explain", "choice", "explain", "quiz", "summary"],
  );
  assert.deepEqual(st.termKeys, []);
  assert.deepEqual(st.termPreview, []);
  const sum = st.scenes.find((s) => s.kind === "summary");
  assert.ok(sum && sum.kind === "summary" && sum.interview, "最終ステージに「面接で言える一言」がない");
  const len = sum.interview!.answer.length;
  assert.ok(len >= 150 && len <= 330, `最終ステージの面接の一言が ${len} 文字`);
  const quiz = st.scenes.find((s): s is QuizScene => s.kind === "quiz")!;
  assert.equal(quiz.questions.length, 6);
});

test("最終ステージの実践：4ステップ81通りの結末の分布（最高1・見栄え1・手の内1・ぶれ54・バラバラ24）", () => {
  const sc = FINAL_STAGE.scenes.find((s): s is ChoiceScene => s.kind === "choice")!;
  assert.equal(sc.steps.length, 4);
  const ids = sc.steps.map((s) => s.options.map((o) => o.id));
  const combos: string[][] = ids.reduce<string[][]>((acc, opts) => acc.flatMap((a) => opts.map((o) => [...a, o])), [[]]);
  assert.equal(combos.length, 81);
  const dist: Record<string, number> = {};
  for (const c of combos) {
    const e = pickEnding(sc, c);
    dist[e.id] = (dist[e.id] ?? 0) + 1;
  }
  assert.deepEqual(dist, { great: 1, "linked-show": 1, "linked-open": 1, half: 54, scattered: 24 });
  // 最高の結末だけが、星の判定（0.66以上）に届く
  for (const e of sc.endings) assert.equal(e.quality >= 0.66, e.id === "great", `${e.id} の質`);
  // 2つ目以降は、直前のステップの1つだけを requires に持つ
  for (const [i, step] of sc.steps.entries()) {
    if (i === 0) continue;
    for (const o of step.options) {
      assert.equal(o.requires?.length, 1, `${o.id} の requires`);
      assert.ok(sc.steps[i - 1].options.some((p) => p.id === o.requires![0]), `${o.id} の requires が直前のステップにない`);
    }
  }
});

test("最終ステージ：3分の説明は約900字で、本文に手で書いた数字が計算と一致する", () => {
  assert.equal(SCRIPT_PARTS.length, 5);
  assert.ok(SCRIPT_LENGTH >= 800 && SCRIPT_LENGTH <= 1000, `3分の説明が ${SCRIPT_LENGTH} 文字`);
  const all = strings(FINAL_STAGE).map((x) => x.s).join(" / ");
  const [g45, g46, g47] = GROSS_MARGINS.map((g) => `${Math.round(g)}%`);
  for (const s of [
    `${g45} → ${g46} → ${g47}`, // 粗利率の並び（Q2）
    `${g45}から${g47}`, // 粗利率（3分の説明・クイズ）
    `${g45}のままなら`,
    `約${LOI_YEARS_1}年分`, // 2.1年
    "通常1年〜3年", // 第6章の参考資料
    "1分300字ほど",
    "約900字",
    "Q1「", "Q2「", "Q3「", "Q4「", "Q5「", "Q6「", // 役員会の6つの質問
    "1億3,000万円は、高くないですか", // Q6 の見出し
    "社員18名",
  ]) {
    assert.ok(all.includes(s), `最終ステージの本文に ${s} がない`);
  }
  // 「1,200万円前後で横ばい」：3期の営業利益は、どれも1,200万円から20万円以内
  assert.ok(all.includes("1,200万円前後"));
  for (const v of OPERATING_3) assert.ok(Math.abs(v - 1200) <= 20, `営業利益 ${v} は1,200万円前後ではない`);
  // 社員18名のうち、職人だけの人数は決めていない
  assert.ok(!all.includes("職人18名"));
});

test("最終クイズ：計算の問いの正解が選択肢と一致し、正解の位置がばらける", () => {
  const quiz = FINAL_STAGE.scenes.find((s): s is QuizScene => s.kind === "quiz")!;
  const q = (id: string) => quiz.questions.find((x) => x.id === id)!;
  assert.equal(q("q1").options[q("q1").answer].text, `${fmt(NET_WITHOUT_LAND)}万円`);
  assert.equal(q("q3").options[q("q3").answer].text, `${fmt(BIG_ORDER_RECEIVABLES_UP)}万円`);
  assert.ok(q("q6").scenario!.includes(formatManYen(PROPOSED_LOW)), "q6 の「1億円なら」が伝える幅の下の端と違う");
  for (const x of quiz.questions) assert.equal(new Set(x.options.map((o) => o.text)).size, x.options.length, `${x.id} の選択肢が重なる`);
  assert.deepEqual(quiz.questions.map((x) => x.answer), [1, 0, 2, 3, 1, 2]);
});

test("第6章の予告・講評は、最終ステージで話すのが「値段の根拠」（手の内の幅ではない）とそろう", () => {
  const st6 = ready.find((s) => s.id === 6) as Stage;
  const all = [...strings(st6).map((x) => x.s), st6.clear.teaser].join(" / ");
  assert.ok(!/値段の幅を、?3分/.test(all), "第6章に「値段の幅を3分で」が残っている");
  assert.ok(all.includes("値段の根拠を、3分で説明しよう"));
  assert.ok(all.includes("値段の根拠を3分で説明します"));
});
