import type { BridgeStep, RangeRow, RatioRow } from "../../types";
import {
  DEAL,
  KAWASEMI_BS,
  MARKET_VALUE_47,
  RETIREMENT_OBLIGATION_47,
  VALUATION_47,
  bsTotals,
} from "../../company";
import { TAIYAKI_PL } from "../stage1/figures";
import { YATAI, YATAI_DEPRECIATION } from "../stage3/figures";
import { computePL } from "../../../lib/pl";
import { EBITDA_BOOK, EBITDA_NORMAL, NON_OP_NET_47, NORMAL_OPERATING } from "../stage5/figures";

/**
 * 第6章の数字（単位：万円。すべて架空）。
 * かわせみ精工の数字は company.ts と第5章の数字から計算する。本文の数字との一致は tests で確かめる。
 */

const b47 = KAWASEMI_BS.第47期;
const M = MARKET_VALUE_47;
const V = VALUATION_47;

// ───────── 核心① たい焼き屋さんを譲る ─────────

/**
 * 駅前のたい焼き屋さん（第1章）を、店主が引退して譲る。屋台は第3章の300万円・5年のもの。
 * 2年使ったので帳簿の値段は180万円、中古で売るなら150万円。毎年のもうけは第1章の営業利益20万円。
 */
export const TAIYAKI_SHOP = {
  yataiBook: YATAI.price - YATAI_DEPRECIATION * 2, // 180
  yataiNow: 150,
  profit: computePL(TAIYAKI_PL).operating, // 20
  years: 3,
};
/** たい焼き屋さんの値段の目安（150 ＋ 20 × 3 ＝ 210） */
export const TAIYAKI_PRICE = TAIYAKI_SHOP.yataiNow + TAIYAKI_SHOP.profit * TAIYAKI_SHOP.years;

// ───────── 核心② 時価純資産 ─────────

export const BOOK_NET_ASSETS = bsTotals(b47).netAssets; // 10,000
export const LAND_BOOK = b47.land; // 3,000
export const INSURANCE_BOOK = b47.insuranceReserve; // 1,200
export const LAND_GAIN = M.land - b47.land; // ＋2,500
export const INSURANCE_GAIN = M.insuranceSurrender - b47.insuranceReserve; // ＋300
export const IDLE_MACHINE_LOSS = M.idleMachineNow - M.idleMachineBook; // −300
/** 時価純資産（10,500） */
export const MARKET_NET_ASSETS =
  BOOK_NET_ASSETS + LAND_GAIN + INSURANCE_GAIN + IDLE_MACHINE_LOSS - RETIREMENT_OBLIGATION_47;

const yen = (n: number) => n.toLocaleString("ja-JP");

/** 帳簿の値段と、今の値段の2列の表 */
export const MARKET_ROWS: RatioRow[] = [
  { label: "工場の土地", formula: "近くの取引の値段・公示地価などから", values: [b47.land, M.land], unit: "万円", better: "up" },
  { label: "保険積立金", formula: "今解約したら戻るお金（解約返戻金）", values: [b47.insuranceReserve, M.insuranceSurrender], unit: "万円", better: "up" },
  { label: "使っていない古い機械", formula: "倉庫に置いてある。売っても値がつかない", values: [M.idleMachineBook, M.idleMachineNow], unit: "万円", better: "up" },
  { label: "退職金の約束（負債）", formula: "第5章。帳簿には載っていない", values: [0, RETIREMENT_OBLIGATION_47], unit: "万円", better: "down" },
  { label: "純資産", formula: "資産 − 負債", values: [BOOK_NET_ASSETS, MARKET_NET_ASSETS], unit: "万円", better: "up", strong: true },
];

/** 帳簿の純資産から、時価純資産への橋 */
export const MARKET_BRIDGE = {
  start: { label: "純資産（帳簿の値段）", value: BOOK_NET_ASSETS, note: "第47期末のB/S。第2章の1億円" },
  steps: [
    { tag: "含み益", label: "工場の土地を、今の値段に", value: LAND_GAIN, note: `${yen(b47.land)}万円 → ${yen(M.land)}万円` },
    { tag: "含み益", label: "保険積立金を、解約返戻金に", value: INSURANCE_GAIN, note: `${yen(b47.insuranceReserve)}万円 → ${yen(M.insuranceSurrender)}万円` },
    { tag: "含み損", label: "使っていない古い機械を、0円に", value: IDLE_MACHINE_LOSS, note: `${yen(M.idleMachineBook)}万円 → 0円` },
    { tag: "載っていない", label: "退職金の約束を、負債に入れる", value: -RETIREMENT_OBLIGATION_47, note: "第5章で見つけた簿外債務" },
  ] as BridgeStep[],
  end: { label: "時価純資産", note: "今の値段で見た、会社が持っているもの" },
};

// ───────── 核心③ 営業権（年買法） ─────────

/** ふだんの経常利益（正常収益力 − 利息など ＝ 1,700） */
export const NORMAL_ORDINARY = NORMAL_OPERATING - NON_OP_NET_47;
/** その税金（ざっくり3割 ＝ 510） */
export const NORMAL_TAX = Math.round(NORMAL_ORDINARY * V.taxRate);
/** ふだんの税引後の利益（1,190）。営業権に掛ける利益 */
export const NORMAL_NET = NORMAL_ORDINARY - NORMAL_TAX;

export const EARNINGS_BRIDGE = {
  start: { label: "正常収益力（第5章）", value: NORMAL_OPERATING, note: "営業利益の段で直した、ふだん稼ぐ力" },
  steps: [
    { tag: "利息", label: "借入の利息などを払う", value: -NON_OP_NET_47, note: "純資産は借金を引いたあとの数字。だから、足すもうけも利息を払ったあとにそろえる" },
    { tag: "税金", label: "税金を払う（ざっくり3割）", value: -NORMAL_TAX, note: `${yen(NORMAL_ORDINARY)}万円 × 30%` },
  ] as BridgeStep[],
  end: { label: "ふだんの税引後の利益", note: "株の持ち主（買い手）の手元に、毎年残るもうけ" },
};

export const [YEARS_LOW, YEARS_HIGH] = V.goodwillYears; // 2, 4
export const YEARS_MID = (YEARS_LOW + YEARS_HIGH) / 2; // 3
export const GOODWILL_LOW = NORMAL_NET * YEARS_LOW; // 2,380
export const GOODWILL_MID = NORMAL_NET * YEARS_MID; // 3,570
export const GOODWILL_HIGH = NORMAL_NET * YEARS_HIGH; // 4,760
export const NENBAI_LOW = MARKET_NET_ASSETS + GOODWILL_LOW; // 12,880
export const NENBAI_MID = MARKET_NET_ASSETS + GOODWILL_MID; // 14,070
export const NENBAI_HIGH = MARKET_NET_ASSETS + GOODWILL_HIGH; // 15,260

const YEARS = [YEARS_LOW, YEARS_MID, YEARS_HIGH];
export const NENBAI_COLUMNS = YEARS.map((y) => `${y}年分`);
export const NENBAI_ROWS: RatioRow[] = [
  { label: "時価純資産", formula: "核心②", values: YEARS.map(() => MARKET_NET_ASSETS), unit: "万円" },
  { label: "営業権", formula: `${yen(NORMAL_NET)}万円 × 年数`, values: YEARS.map((y) => NORMAL_NET * y), unit: "万円" },
  { label: "値段の目安", formula: "時価純資産 ＋ 営業権", values: YEARS.map((y) => MARKET_NET_ASSETS + NORMAL_NET * y), unit: "万円", strong: true },
];

/** 第5章の正常収益力（1,900）と、直したEBITDA（3,000）。本文で使うので、ここからも読めるようにする */
export const NORMAL_OPERATING_47 = NORMAL_OPERATING;
export const EBITDA_NORMAL_47 = EBITDA_NORMAL;
export const EBITDA_BOOK_47 = EBITDA_BOOK;

/** 社長が聞いてきた「純資産に利益の5年分」 */
export const OWNER_RULE_YEARS = V.ownerRuleYears;
/** それを、時価純資産に税引前の正常収益力のまま当てはめると（20,000） */
export const OWNER_RULE_PRICE = MARKET_NET_ASSETS + NORMAL_OPERATING * OWNER_RULE_YEARS;
/** 1か月後に、あおさぎ機工から届く意向表明書の金額（最高の結末。伝える幅の中。最終ステージでも使うので company.ts に置く） */
export const LOI_PRICE = DEAL.loiPrice;

// ───────── 核心④ 倍率法（類似会社比較法） ─────────

export const [MULTIPLE_LOW, MULTIPLE_HIGH] = V.ebitdaMultiple; // 5, 6
export const EV_LOW = EBITDA_NORMAL * MULTIPLE_LOW; // 15,000
export const EV_HIGH = EBITDA_NORMAL * MULTIPLE_HIGH; // 18,000
export const DEBT_47 = b47.shortTermDebt + b47.longTermDebt; // 9,000
export const CASH_47 = b47.cash; // 4,200
/** 正味の借金（借入 − 現金 ＝ 4,800） */
export const NET_DEBT_47 = DEBT_47 - CASH_47;
/** 事業の値段から株の値段への足し引き（−5,300） */
export const EV_TO_EQUITY = -DEBT_47 + CASH_47 + M.insuranceSurrender - RETIREMENT_OBLIGATION_47;
export const MULTIPLE_PRICE_LOW = EV_LOW + EV_TO_EQUITY; // 9,700
export const MULTIPLE_PRICE_HIGH = EV_HIGH + EV_TO_EQUITY; // 12,700

const evSteps = (): BridgeStep[] => [
  { tag: "借金", label: "銀行からの借入を引く", value: -DEBT_47, note: "株式譲渡では、借金ごと引き継ぐ" },
  { tag: "お金", label: "会社にある現金を足す", value: CASH_47, note: `借入から現金を引いた、正味の借金は${yen(NET_DEBT_47)}万円` },
  { tag: "お金に近い", label: "保険の解約返戻金を足す", value: M.insuranceSurrender, note: "本業には使っていない。解約すればお金になる" },
  { tag: "載っていない", label: "退職金の約束を引く", value: -RETIREMENT_OBLIGATION_47, note: "借金と同じく、いずれ払うお金" },
];

export const MULTIPLE_BRIDGE = {
  start: {
    label: `事業の値段（EBITDA × ${MULTIPLE_LOW}倍）`,
    value: EV_LOW,
    note: `直したEBITDA ${yen(EBITDA_NORMAL)}万円 × ${MULTIPLE_LOW}`,
  },
  steps: evSteps(),
  end: { label: "株の値段", note: "社長が受け取る、株を売った代金の目安" },
};

// ───────── 核心⑤ DCF法 ─────────

/** 1年後の1,100万円を、年10%で割り引くと、今の1,000万円 */
export const DCF_EX = { future: 1100, rate: 0.1 };
export const DCF_EX_NOW = Math.round(DCF_EX.future / (1 + DCF_EX.rate));

// ───────── 核心⑥ 値段の幅 ─────────

export const RANGE_ROWS: RangeRow[] = [
  { label: "時価純資産", sub: "持っているもの", low: MARKET_NET_ASSETS, high: MARKET_NET_ASSETS, tone: "sky" },
  {
    label: "年買法",
    sub: `持っているもの ＋ 稼ぐ力の${YEARS_LOW}〜${YEARS_HIGH}年分`,
    low: NENBAI_LOW,
    high: NENBAI_HIGH,
    tone: "sea",
  },
  {
    label: "倍率法",
    sub: `相場（EBITDAの${MULTIPLE_LOW}〜${MULTIPLE_HIGH}倍）− 借金など`,
    low: MULTIPLE_PRICE_LOW,
    high: MULTIPLE_PRICE_HIGH,
    tone: "lantern",
  },
];

/** 社長に伝える幅：方法ごとの幅のいちばん下といちばん上を、1,000万円単位に丸めたもの（1億〜1億5,000万円） */
const allLows = RANGE_ROWS.map((r) => r.low);
const allHighs = RANGE_ROWS.map((r) => r.high);
export const PROPOSED_LOW = Math.round(Math.min(...allLows) / 1000) * 1000; // 10,000
export const PROPOSED_HIGH = Math.round(Math.max(...allHighs) / 1000) * 1000; // 15,000

// ───────── クイズ ─────────

/** 1問目：帳簿の純資産5,000、土地 帳簿1,000 → 今2,000、載っていない退職金の約束500 → 時価純資産5,500 */
export const QUIZ_M = { bookNet: 5000, landBook: 1000, landNow: 2000, retirement: 500 };
export const QUIZ_M_ANSWER = QUIZ_M.bookNet + (QUIZ_M.landNow - QUIZ_M.landBook) - QUIZ_M.retirement;

/** 2問目：事業の値段1億円、借入4,000、現金1,000 → 株の値段7,000 */
export const QUIZ_E = { ev: 10000, debt: 4000, cash: 1000 };
export const QUIZ_E_ANSWER = QUIZ_E.ev - QUIZ_E.debt + QUIZ_E.cash;
